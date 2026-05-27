import { NextResponse } from 'next/server';

export async function POST() {
  return new NextResponse('Stripe checkout route has been deprecated. Please use Razorpay checkout endpoints.', { status: 410 });
}
