import { NextResponse } from 'next/server';
import { getRazorpay } from '@/lib/razorpay';

export async function POST(req: Request) {
  try {
    const razorpay = getRazorpay();
    const { amount, currency = 'INR', receipt } = await req.json();

    const options = {
      amount: Math.round(amount * 100), // convert to paise
      currency,
      receipt,
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Order creation failed' }, { status: 500 });
  }
}
