import type { Metadata } from 'next';
import CheckoutPageComponent from '@/components/pages/CheckoutPage';

export const metadata: Metadata = {
  title: 'Checkout | NISMaster',
  description: 'Complete your purchase and get instant access to NISM exam preparation material.',
};

interface Props {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ plan?: string }>;
}

export default async function Page({ params, searchParams }: Props) {
  const { courseId } = await params;
  const { plan = '30' } = await searchParams;
  return <CheckoutPageComponent courseId={courseId} plan={plan} />;
}
