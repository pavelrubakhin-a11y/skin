import { NextRequest, NextResponse } from 'next/server';
import { Lead } from '@/types';
import fs from 'fs/promises';
import path from 'path';
import nodemailer from 'nodemailer';

const DATA_DIR = path.join(process.cwd(), 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.jsonl');

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (e) {
    // Directory might already exist
  }
}

async function sendLeadEmail(lead: Lead) {
  const adminEmail = process.env.ADMIN_EMAIL || 'rubakhin@joom.com';
  const provider = process.env.EMAIL_PROVIDER;

  // If no email provider configured, skip sending
  if (!provider) {
    console.log('No email provider configured. Lead saved to file only.');
    return;
  }

  let transporter;

  if (provider === 'resend' && process.env.RESEND_API_KEY) {
    // Resend uses SMTP
    transporter = nodemailer.createTransport({
      host: 'smtp.resend.com',
      port: 465,
      secure: true,
      auth: {
        user: 'resend',
        pass: process.env.RESEND_API_KEY
      }
    });
  } else if (provider === 'sendgrid' && process.env.SENDGRID_API_KEY) {
    transporter = nodemailer.createTransport({
      host: 'smtp.sendgrid.net',
      port: 587,
      auth: {
        user: 'apikey',
        pass: process.env.SENDGRID_API_KEY
      }
    });
  } else if (provider === 'mailgun' && process.env.MAILGUN_API_KEY && process.env.MAILGUN_DOMAIN) {
    transporter = nodemailer.createTransport({
      host: 'smtp.mailgun.org',
      port: 587,
      auth: {
        user: `postmaster@${process.env.MAILGUN_DOMAIN}`,
        pass: process.env.MAILGUN_API_KEY
      }
    });
  } else {
    console.log('Email provider not properly configured');
    return;
  }

  const programLabels: Record<string, string> = {
    'acne': 'Akne/Unreinheiten',
    'rosacea': 'Rosacea',
    'atopic': 'Neurodermitis/Ekzem',
    'sebderm': 'Seborrhoisches Ekzem',
    'hairloss': 'Haarausfall',
    'psoriasis': 'Psoriasis'
  };
  
  const programLabel = programLabels[lead.recommendedProgram] || lead.recommendedProgram;
  const subject = `Neue Lead: ${programLabel} - ${lead.email}`;
  
  const html = `
    <h2>Neue Lead von Onfy Skincare Landing</h2>
    <p><strong>Email:</strong> ${lead.email}</p>
    <p><strong>Sprache:</strong> ${lead.language}</p>
    <p><strong>Programm:</strong> ${programLabel}</p>
    <p><strong>Empfohlenes Bundle:</strong> ${lead.recommendedBundleId}</p>
    <p><strong>Zeitstempel:</strong> ${new Date(lead.timestamp).toLocaleString('de-DE')}</p>
    
    <h3>Quiz Antworten:</h3>
    <ul>
      ${lead.quizAnswers.map(a => `<li>${a.questionId}: ${JSON.stringify(a.value)}</li>`).join('')}
    </ul>
    
    <p><strong>Consent gegeben:</strong> ${lead.consent ? 'Ja' : 'Nein'}</p>
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@onfy.de',
      to: adminEmail,
      subject,
      html
    });
    console.log('Lead email sent successfully');
  } catch (error) {
    console.error('Failed to send lead email:', error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Transform quiz answers from Record to array format if needed
    const quizAnswers = data.answers 
      ? Object.entries(data.answers).map(([questionId, value]) => ({
          questionId,
          value: value as string
        }))
      : [];

    // Extract program from bundle_id mapping
    const bundleToProgram: Record<string, string> = {
      'BND_ACNE_PREMIUM': 'acne',
      'BND_ROSACEA_PREMIUM': 'rosacea',
      'BND_ATOPIC_PREMIUM': 'atopic',
      'BND_SEBDERM_PREMIUM': 'sebderm',
      'BND_HAIRLOSS_PREMIUM': 'hairloss',
      'BND_PSORIASIS_PREMIUM': 'psoriasis'
    };

    // Get the recommended bundle from answers
    const mainConcern = data.answers?.q1_main_concern;
    
    // Create lead object
    const lead: Lead = {
      email: data.email,
      language: data.language,
      timestamp: data.timestamp || Date.now(),
      quizAnswers: quizAnswers,
      recommendedProgram: (mainConcern && bundleToProgram[mainConcern]) as any || 'acne',
      recommendedBundleId: mainConcern || '',
      consent: data.consent || false
    };

    // Validate lead
    if (!lead.email || !lead.language) {
      return NextResponse.json(
        { error: 'Invalid lead data' },
        { status: 400 }
      );
    }

    await ensureDataDir();

    // Save to JSONL file
    const line = JSON.stringify(lead) + '\n';
    await fs.appendFile(LEADS_FILE, line, 'utf-8');

    // Try to send email
    await sendLeadEmail(lead);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to save lead:', error);
    return NextResponse.json(
      { error: 'Failed to save lead' },
      { status: 500 }
    );
  }
}
