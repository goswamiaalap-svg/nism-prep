import type { Metadata } from 'next';
import HomePage from '@/components/pages/HomePage';

export const metadata: Metadata = {
  title: 'India\'s #1 NISM Exam Prep | 1000+ Questions | Prices from ₹299',
  description: 'Clear your NISM exam on the first attempt. India\'s most affordable NISM prep platform with 1,000+ questions per module. Prices from ₹299 only. 30+ modules covered.',
};

export default function Page() {
  return <HomePage />;
}
