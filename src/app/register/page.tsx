import type { Metadata } from 'next';
import AuthPage from '@/components/pages/AuthPage';

export const metadata: Metadata = {
  title: 'Create Account | NISMaster',
  description: 'Create your free NISMaster account and start preparing for NISM exams today.',
};

export default function Page() {
  return <AuthPage mode="register" />;
}
