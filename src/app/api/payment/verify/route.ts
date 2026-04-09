import { NextResponse } from 'next/server';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    // Dynamic import to avoid build-time issues
    const { default: prisma } = await import('@/lib/prisma');
    
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      userId,
      courseId,
      planType,
      amount,
      planDays,
      email,
      name
    } = await req.json();

    // 1. Verify Payment
    const secret = process.env.RAZORPAY_KEY_SECRET!;
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // 2. Grant Access (Create Purchase)
    const expiresAt = new Date(Date.now() + planDays * 24 * 60 * 60 * 1000);
    
    const purchase = await prisma.purchase.create({
      data: {
        userId,
        courseId,
        planType,
        expiresAt,
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        amount,
        status: 'PAID',
      },
    });

    // 3. Send Post-Purchase Email
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: '"NISMaster" <support@nismaster.in>',
        to: email,
        subject: "✅ Course Access Activated — [Course Name] | NISMaster",
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #D2D2D7; border-radius: 20px; overflow: hidden;">
            <div style="background: #1D1D1F; padding: 2rem; text-align: center; color: white;">
              <h2>NISMaster</h2>
            </div>
            <div style="padding: 2.5rem; background: #FFFFFF;">
              <h3>Hi ${name},</h3>
              <p style="font-size: 16px; color: #1D1D1F; line-height: 1.6;">Your payment of <strong>₹${(amount/100).toFixed(2)}</strong> was successful. Access to your course has been activated!</p>
              
              <div style="background: #F5F5F7; padding: 1.5rem; border-radius: 12px; margin: 1.5rem 0;">
                <p style="margin: 0; color: #6E6E73; font-size: 13px;">Course: <span style="color: #1D1D1F; font-weight: 600;">Series V-A: Mutual Fund Distributors</span></p>
                <p style="margin: 8px 0 0; color: #6E6E73; font-size: 13px;">Access Valid Until: <span style="color: #1D1D1F; font-weight: 600;">${expiresAt.toLocaleDateString()}</span></p>
                <p style="margin: 8px 0 0; color: #6E6E73; font-size: 13px;">Transaction ID: <span style="color: #1D1D1F; font-weight: 600;">${razorpay_payment_id}</span></p>
              </div>

              <div style="text-align: center; margin-top: 2.5rem;">
                <a href="https://nism-prep-two.vercel.app/dashboard/course/nism-va" style="background: #0071E3; color: white; padding: 12px 30px; border-radius: 25px; text-decoration: none; font-weight: 600; font-size: 15px;">Start Studying Now →</a>
              </div>
            </div>
            <div style="background: #F5F5F7; padding: 1.5rem; text-align: center; color: #86868B; font-size: 12px;">
              <p>&copy; 2026 NISMaster. All rights reserved.</p>
              <p>For support, email us at support@nismaster.in</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
    } catch (emailErr) {
      console.error('Email error:', emailErr);
    }

    return NextResponse.json({ success: true, purchaseId: purchase.id });
  } catch (error) {
    console.error('Error verifying payment:', error);
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }
}
