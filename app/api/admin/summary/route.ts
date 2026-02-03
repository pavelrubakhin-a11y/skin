import { NextRequest, NextResponse } from 'next/server';
import { AnalyticsEvent, Lead, Order } from '@/types';
import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const EVENTS_FILE = path.join(DATA_DIR, 'events.jsonl');
const LEADS_FILE = path.join(DATA_DIR, 'leads.jsonl');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

async function readEvents(): Promise<AnalyticsEvent[]> {
  try {
    const content = await fs.readFile(EVENTS_FILE, 'utf-8');
    const lines = content.trim().split('\n').filter(line => line);
    return lines.map(line => JSON.parse(line));
  } catch (e) {
    return [];
  }
}

async function readLeads(): Promise<Lead[]> {
  try {
    const content = await fs.readFile(LEADS_FILE, 'utf-8');
    const lines = content.trim().split('\n').filter(line => line);
    return lines.map(line => JSON.parse(line));
  } catch (e) {
    return [];
  }
}

async function readOrders(): Promise<Order[]> {
  try {
    const content = await fs.readFile(ORDERS_FILE, 'utf-8');
    return JSON.parse(content);
  } catch (e) {
    return [];
  }
}

export async function GET(request: NextRequest) {
  try {
    const events = await readEvents();
    const leads = await readLeads();
    const orders = await readOrders();

    // Count event types
    const pageViews = events.filter(e => e.type === 'page_view').length;
    const quizStarts = events.filter(e => e.type === 'quiz_start').length;
    const quizCompletes = events.filter(e => e.type === 'quiz_complete').length;
    const leadSubmits = events.filter(e => e.type === 'lead_submit').length;
    const addToCarts = events.filter(e => e.type === 'add_to_cart').length;
    const checkoutStarts = events.filter(e => e.type === 'checkout_start').length;
    const orderCompletes = events.filter(e => e.type === 'order_complete').length;

    // Calculate conversion rates
    const quizCompletionRate = quizStarts > 0 ? (quizCompletes / quizStarts * 100) : 0;
    const leadConversionRate = quizCompletes > 0 ? (leadSubmits / quizCompletes * 100) : 0;
    const addToCartRate = leadSubmits > 0 ? (addToCarts / leadSubmits * 100) : 0;
    const checkoutRate = addToCarts > 0 ? (checkoutStarts / addToCarts * 100) : 0;
    const orderCompletionRate = checkoutStarts > 0 ? (orderCompletes / checkoutStarts * 100) : 0;
    const overallConversionRate = pageViews > 0 ? (orderCompletes / pageViews * 100) : 0;

    // Calculate revenue
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const averageOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

    // Program breakdown (all 6 programs)
    const acneLeads = leads.filter(l => l.recommendedProgram === 'acne').length;
    const rosaceaLeads = leads.filter(l => l.recommendedProgram === 'rosacea').length;
    const atopicLeads = leads.filter(l => l.recommendedProgram === 'atopic').length;
    const sebdermLeads = leads.filter(l => l.recommendedProgram === 'sebderm').length;
    const hairlossLeads = leads.filter(l => l.recommendedProgram === 'hairloss').length;
    const psoriasisLeads = leads.filter(l => l.recommendedProgram === 'psoriasis').length;

    const summary = {
      metrics: {
        pageViews,
        quizStarts,
        quizCompletes,
        leadSubmits,
        addToCarts,
        checkoutStarts,
        orderCompletes,
        totalLeads: leads.length,
        totalOrders: orders.length
      },
      conversionRates: {
        quizCompletion: quizCompletionRate,
        leadConversion: leadConversionRate,
        addToCart: addToCartRate,
        checkout: checkoutRate,
        orderCompletion: orderCompletionRate,
        overall: overallConversionRate
      },
      revenue: {
        total: totalRevenue,
        averageOrderValue
      },
      programBreakdown: {
        acne: acneLeads,
        rosacea: rosaceaLeads,
        atopic: atopicLeads,
        sebderm: sebdermLeads,
        hairloss: hairlossLeads,
        psoriasis: psoriasisLeads
      },
      recentOrders: orders.slice(-10).reverse(),
      recentLeads: leads.slice(-10).reverse()
    };

    return NextResponse.json(summary);
  } catch (error) {
    console.error('Failed to generate analytics summary:', error);
    return NextResponse.json(
      { error: 'Failed to generate analytics summary' },
      { status: 500 }
    );
  }
}
