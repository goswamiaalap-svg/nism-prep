import type { Metadata } from 'next';
import BlogPage from '@/components/pages/BlogPage';

export const metadata: Metadata = {
  title: 'NISM Exam Tips & Study Guides | NISMaster Blog',
  description: 'Free study guides, NISM exam tips, and resources for all NISM series. Learn how to pass NISM Series V-A, VIII, XV and more.',
};

export default function Page() {
  return <BlogPage />;
}
