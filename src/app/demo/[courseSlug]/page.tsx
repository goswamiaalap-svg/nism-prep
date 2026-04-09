import { courses, sampleQuestions } from '@/lib/data/courses';
import ExamPage from '@/components/pages/ExamPage';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ courseSlug: string }>;
}

export async function generateStaticParams() {
  return courses.map((c) => ({ courseSlug: c.slug }));
}

export default async function Page({ params }: Props) {
  const { courseSlug } = await params;
  const course = courses.find((c) => c.slug === courseSlug);
  if (!course) notFound();
  const questions = sampleQuestions[course.id] || [];
  return <ExamPage course={course} questions={questions} isDemo={true} />;
}
