import type { Metadata } from 'next';
import AuthPage from '@/components/pages/AuthPage';

export const metadata: Metadata = {
  title: 'Login | NISMaster',
  description: 'Login to your NISMaster account to access your NISM exam preparation courses.',
};

export default function Page() {
  return <AuthPage mode="login" />;
}
