import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keySecret) {
      return new NextResponse('Razorpay secret key is not configured', { status: 500 });
    }

    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = await req.json();

    // Verify missing fields
    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
      return new NextResponse('Missing required verification fields', { status: 400 });
    }

    // Generate expected signature
    // Algorithm: HMAC-SHA256(order_id + "|" + payment_id, KEY_SECRET)
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(text)
      .digest('hex');

    // Compare signature
    if (expectedSignature === razorpay_signature) {
      return NextResponse.json({ verified: true, message: 'Payment verified successfully' });
    } else {
      console.warn('Razorpay Signature Mismatch!');
      return new NextResponse('Signature verification failed', { status: 400 });
    }
  } catch (error: unknown) {
    console.error('Razorpay Signature Verification Error:', error);
    const err = error as { message?: string };
    return new NextResponse(
      JSON.stringify({ error: err.message || 'Verification process encountered an error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
