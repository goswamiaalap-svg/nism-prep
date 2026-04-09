import { courses } from '@/lib/data/courses';
import CourseDetailPage from '@/components/pages/CourseDetailPage';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};
  return {
    title: `${course.title} Mock Test | ${course.totalQuestions}+ Questions | ₹${course.price30}`,
    description: `${course.description} Get access to ${course.testPapers} full mock tests and ${course.totalQuestions}+ questions at just ₹${course.price30}.`,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();
  return <CourseDetailPage course={course} />;
}
