import type { Metadata } from 'next';
import CoursesPage from '@/components/pages/CoursesPage';

export const metadata: Metadata = {
  title: 'All NISM Courses & Modules | 30+ Exams | Prices from ₹299',
  description: 'Browse all 30+ NISM and Insurance exam prep courses. Series V-A, VIII, XV, X-A, IC-38 and more. 1,000+ questions per module, prices starting ₹299.',
};

export default function Page() {
  return <CoursesPage />;
}
