import DashboardPage from '@/components/pages/DashboardPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Dashboard | NISMaster',
  description: 'Track your NISM exam preparation progress, test scores, streaks, and analytics.',
};

export default function Page() {
  return <DashboardPage />;
}
