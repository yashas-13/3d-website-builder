import { NextResponse } from 'next/server';
import { getDB, getObjectId } from '@/lib/mongodb';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy', {
  apiVersion: '2023-10-16' as any,
});

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const sig = req.headers.get('stripe-signature')!;
    
    let event;
    try {
      event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
    } catch {
      return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
    }

    const db = await getDB();
    const users = db.collection('users');

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        const userId = session.metadata?.userId;
        if (userId) {
          const priceId = session.line_items?.data[0]?.price?.id;
          const plan = priceId === process.env.STRIPE_PRO_PRICE_ID ? 'pro' : 'business';
          await users.updateOne(
            { _id: await getObjectId(userId) },
            { $set: { plan, stripeCustomerId: session.customer as string } }
          );
        }
        break;
      }
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as any;
        const customerId = subscription.customer as string;
        const status = subscription.status;
        if (status === 'canceled' || status === 'unpaid') {
          await users.updateOne(
            { stripeCustomerId: customerId },
            { $set: { plan: 'free' } }
          );
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 400 });
  }
}
