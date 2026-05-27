import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { CartItem } from '@/store/useCartStore';

export async function POST(req: Request) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return new NextResponse('Razorpay credentials are not configured', { status: 401 });
    }

    const { items } = await req.json();

    if (!items || items.length === 0) {
      return new NextResponse('No items in checkout', { status: 400 });
    }

    // Calculate total amount in cents/paise
    const totalAmount = items.reduce((total: number, item: CartItem) => {
      return total + (item.price * item.quantity);
    }, 0);

    const amountInSubunits = Math.round(totalAmount * 100);

    // Validate minimum amount (100 paise/cents)
    if (amountInSubunits < 100) {
      return new NextResponse('Amount must be at least 100 cents/paise', { status: 400 });
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const receipt = `rcpt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const order = await razorpay.orders.create({
      amount: amountInSubunits,
      currency: 'USD',
      receipt: receipt,
    });

    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: unknown) {
    console.error('Razorpay Create Order Error:', error);
    
    const err = error as { statusCode?: number; message?: string };
    
    // Check for auth failures or standard status codes
    if (err.statusCode === 401 || (err.message && err.message.toLowerCase().includes('auth'))) {
      return new NextResponse('Razorpay authentication failed', { status: 401 });
    }

    return new NextResponse(
      JSON.stringify({ error: err.message || 'Failed to create Razorpay order' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
