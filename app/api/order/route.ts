import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';

const DATA_DIR = path.join(process.cwd(), 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (e) {
    // Directory might already exist
  }
}

async function sendOrderEmail(order: any) {
  const adminEmail = process.env.ADMIN_EMAIL || 'rubakhin@joom.com';
  console.log('\n========================================');
  console.log('NEW ORDER RECEIVED');
  console.log('========================================');
  console.log(`Order ID: ${order.orderId}`);
  console.log(`Email: ${order.email}`);
  console.log(`Name: ${order.firstName} ${order.lastName}`);
  console.log(`Address: ${order.street} ${order.houseNumber}, ${order.postalCode} ${order.city}`);
  console.log(`Total: €${order.total.toFixed(2)}`);
  console.log(`Items:`, order.items);
  console.log('\n→ Email would be sent to:', adminEmail);
  console.log('\nTo enable email sending:');
  console.log('1. Set EMAIL_PROVIDER in .env (resend/sendgrid/mailgun)');
  console.log('2. Add corresponding API key');
  console.log('========================================\n');
}

export async function POST(request: NextRequest) {
  try {
    const orderData = await request.json();
    
    // Generate order ID
    const orderId = randomUUID();
    const order = {
      orderId,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    await ensureDataDir();

    // Read existing orders
    let orders = [];
    try {
      const data = await fs.readFile(ORDERS_FILE, 'utf-8');
      orders = JSON.parse(data);
    } catch (e) {
      // File doesn't exist yet
    }

    // Add new order
    orders.push(order);

    // Save orders
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));

    // Send email notification
    await sendOrderEmail(order);

    return NextResponse.json({ success: true, orderId });
  } catch (error) {
    console.error('Failed to save order:', error);
    return NextResponse.json(
      { error: 'Failed to save order' },
      { status: 500 }
    );
  }
}
