import Stripe from 'stripe';
import { getDB, getObjectId } from './mongodb';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16' as any,
  typescript: true,
});

export const PLANS = {
  free: { priceId: null, name: 'Free', credits: 5 },
  pro: { priceId: process.env.STRIPE_PRO_PRICE_ID!, name: 'Pro', credits: 100 },
  business: { priceId: process.env.STRIPE_BUSINESS_PRICE_ID!, name: 'Business', credits: -1 },
} as const;

export async function createCheckoutSession(userId: string, priceId: string) {
  const db = await getDB();
  const users = db.collection('users');
  
  const user = await users.findOne({ _id: await getObjectId(userId) });
  if (!user) throw new Error('User not found');

  let customerId = user.stripeCustomerId;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email!,
      metadata: { userId },
    });
    customerId = customer.id;
    await users.updateOne(
      { _id: await getObjectId(userId) },
      { $set: { stripeCustomerId: customerId } }
    );
  }

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXTAUTH_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
    metadata: { userId },
  });

  return session;
}
