import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getDB, getObjectId } from '@/lib/mongodb';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy', {
  apiVersion: '2023-10-16' as any,
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { priceId } = await req.json();
    if (!priceId) {
      return NextResponse.json({ success: false, error: 'Price ID required' }, { status: 400 });
    }

    const db = await getDB();
    const users = db.collection('users');
    
    let user = await users.findOne({ _id: await getObjectId(session.user.id) });
    if (!user) return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });

    let customerId = user.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { userId: session.user.id },
      });
      customerId = customer.id;
      await users.updateOne(
        { _id: await getObjectId(session.user.id) },
        { $set: { stripeCustomerId: customerId } }
      );
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: process.env.NEXTAUTH_URL + '/dashboard?success=true',
      cancel_url: process.env.NEXTAUTH_URL + '/pricing?canceled=true',
      metadata: { userId: session.user.id },
    });

    return NextResponse.json({ success: true, data: { url: checkoutSession.url } });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ success: false, error: 'Checkout failed' }, { status: 500 });
  }
}
