'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/Header';

interface AnalyticsSummary {
  metrics: {
    pageViews: number;
    quizStarts: number;
    quizCompletes: number;
    leadSubmits: number;
    addToCarts: number;
    checkoutStarts: number;
    orderCompletes: number;
    totalLeads: number;
    totalOrders: number;
  };
  conversionRates: {
    quizCompletion: number;
    leadConversion: number;
    addToCart: number;
    checkout: number;
    orderCompletion: number;
    overall: number;
  };
  revenue: {
    total: number;
    averageOrderValue: number;
  };
  programBreakdown: {
    acne: number;
    rosacea: number;
    atopic: number;
    sebderm: number;
    hairloss: number;
    psoriasis: number;
  };
}

export default function AdminAnalyticsPage() {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const response = await fetch('/api/admin/summary');
        if (response.ok) {
          const data = await response.json();
          setSummary(data);
        }
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchSummary();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container py-24 text-center">
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container py-24 text-center">
          <p className="text-gray-600">Failed to load analytics</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">Onfy Skincare Landing Performance</p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Page Views"
            value={summary.metrics.pageViews}
            icon="👁️"
          />
          <MetricCard
            title="Quiz Completions"
            value={summary.metrics.quizCompletes}
            subtitle={`${summary.conversionRates.quizCompletion.toFixed(1)}% completion rate`}
            icon="📋"
          />
          <MetricCard
            title="Leads Generated"
            value={summary.metrics.totalLeads}
            subtitle={`${summary.conversionRates.leadConversion.toFixed(1)}% conversion`}
            icon="✉️"
          />
          <MetricCard
            title="Orders Requested"
            value={summary.metrics.totalOrders}
            subtitle={`${summary.conversionRates.overall.toFixed(2)}% overall CVR`}
            icon="🎯"
          />
        </div>

        {/* Revenue */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Revenue</h3>
            <div className="text-4xl font-bold text-primary-600 mb-2">
              €{summary.revenue.total.toFixed(2)}
            </div>
            <p className="text-gray-600">
              Average Order Value: €{summary.revenue.averageOrderValue.toFixed(2)}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Program Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Acne Leads</span>
                <span className="font-bold text-xl">{summary.programBreakdown.acne}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Rosacea Leads</span>
                <span className="font-bold text-xl">{summary.programBreakdown.rosacea}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Atopic Leads</span>
                <span className="font-bold text-xl">{summary.programBreakdown.atopic}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Sebderm Leads</span>
                <span className="font-bold text-xl">{summary.programBreakdown.sebderm}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Hairloss Leads</span>
                <span className="font-bold text-xl">{summary.programBreakdown.hairloss}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Psoriasis Leads</span>
                <span className="font-bold text-xl">{summary.programBreakdown.psoriasis}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Funnel */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h3 className="text-xl font-semibold mb-6">Conversion Funnel</h3>
          
          <div className="space-y-4">
            <FunnelStep
              label="Page Views"
              value={summary.metrics.pageViews}
              percentage={100}
            />
            <FunnelStep
              label="Quiz Starts"
              value={summary.metrics.quizStarts}
              percentage={summary.metrics.pageViews > 0 ? (summary.metrics.quizStarts / summary.metrics.pageViews * 100) : 0}
            />
            <FunnelStep
              label="Quiz Completions"
              value={summary.metrics.quizCompletes}
              percentage={summary.metrics.pageViews > 0 ? (summary.metrics.quizCompletes / summary.metrics.pageViews * 100) : 0}
              conversionRate={summary.conversionRates.quizCompletion}
            />
            <FunnelStep
              label="Lead Submissions"
              value={summary.metrics.leadSubmits}
              percentage={summary.metrics.pageViews > 0 ? (summary.metrics.leadSubmits / summary.metrics.pageViews * 100) : 0}
              conversionRate={summary.conversionRates.leadConversion}
            />
            <FunnelStep
              label="Add to Cart"
              value={summary.metrics.addToCarts}
              percentage={summary.metrics.pageViews > 0 ? (summary.metrics.addToCarts / summary.metrics.pageViews * 100) : 0}
              conversionRate={summary.conversionRates.addToCart}
            />
            <FunnelStep
              label="Checkout Started"
              value={summary.metrics.checkoutStarts}
              percentage={summary.metrics.pageViews > 0 ? (summary.metrics.checkoutStarts / summary.metrics.pageViews * 100) : 0}
              conversionRate={summary.conversionRates.checkout}
            />
            <FunnelStep
              label="Order Completed"
              value={summary.metrics.orderCompletes}
              percentage={summary.metrics.pageViews > 0 ? (summary.metrics.orderCompletes / summary.metrics.pageViews * 100) : 0}
              conversionRate={summary.conversionRates.orderCompletion}
            />
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4 text-blue-900">Optimization Recommendations</h3>
          <ul className="space-y-2 text-blue-800">
            {summary.conversionRates.quizCompletion < 50 && (
              <li>• Quiz completion rate is low. Consider shortening the quiz or improving UX.</li>
            )}
            {summary.conversionRates.addToCart < 30 && (
              <li>• Add-to-cart rate is low. Review bundle positioning and value proposition.</li>
            )}
            {summary.conversionRates.orderCompletion < 50 && (
              <li>• Checkout abandonment is high. Simplify the checkout flow.</li>
            )}
            {summary.metrics.pageViews < 100 && (
              <li>• Low traffic volume. Consider increasing marketing efforts.</li>
            )}
            {summary.programBreakdown.acne + summary.programBreakdown.rosacea + summary.programBreakdown.atopic + summary.programBreakdown.sebderm + summary.programBreakdown.hairloss + summary.programBreakdown.psoriasis === 0 && (
              <li>• No leads yet. Ensure quiz and lead capture are working correctly.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, subtitle, icon }: { 
  title: string; 
  value: number; 
  subtitle?: string;
  icon: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-600 font-medium">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
    </div>
  );
}

function FunnelStep({ 
  label, 
  value, 
  percentage, 
  conversionRate 
}: { 
  label: string; 
  value: number; 
  percentage: number;
  conversionRate?: number;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium">{label}</span>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">{value}</span>
          {conversionRate !== undefined && (
            <span className="text-sm text-green-600 font-semibold">
              {conversionRate.toFixed(1)}% CVR
            </span>
          )}
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className="bg-primary-600 h-3 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}
