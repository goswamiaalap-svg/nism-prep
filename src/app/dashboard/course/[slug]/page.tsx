import { courses } from '@/lib/data/courses'; // fallback if needed
import { sampleQuestions } from '@/lib/data/courses'; // still used for questions
import CourseDashboardComponent from '@/components/pages/CourseDashboardPage';
import { notFound, redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import { Course as DbCourse, Chapter } from '@prisma/client';

export type DashboardCourseType = DbCourse & { chapters: Chapter[] } & { testPapers?: number };

interface Props {
  params: Promise<{ slug: string }>;
}

export const revalidate = 0;

export default async function Page({ params }: Props) {
  const { slug } = await params;
  
  // 1. Fetch from database first
  // We use findFirst as a safer alternative to findUnique for flexible slug matching if needed
  const dbCourseRaw = await (prisma.course as any).findFirst({
    where: { 
      OR: [
        { slug: slug },
        { slug: slug.replace(/-va-/i, '-v-a-') } // Handle both formats
      ]
    },
    include: {
      chaptersRel: {
        orderBy: { order: 'asc' }
      },
      questions: {
        where: { isActive: true }
      }
    }
  });

  const dbCourse = dbCourseRaw as any;

  // 2. Fallback to static if not found in DB (e.g. not seeded yet)
  const staticCourse = courses.find((c) => c.slug === slug);
  
  if (!dbCourse && !staticCourse) notFound();

  // 3. Merge data (mix db data with static testPapers count if missing)
  const courseData = dbCourse || staticCourse;

  // 4. Format questions from DB
  const dbQuestions = (dbCourse?.questions || []).map((q: any) => ({
    question: q.questionText,
    options: [q.optionA, q.optionB, q.optionC, q.optionD],
    correct: q.correctAnswer,
    explanation: q.explanation,
    chapter: q.chapter
  }));

  // 5. Get static questions using static ID (e.g. 'nism-va')
  const staticQuestions = staticCourse ? (sampleQuestions[staticCourse.id] || []) : [];
  
  // 6. Use DB questions if available for this specific course, fallback to static
  const allQuestions = dbQuestions.length > 0 ? dbQuestions : staticQuestions;
  
  // Format data for component
  const formattedCourse = {
    ...(courseData as any),
    chapters: (dbCourse ? dbCourse.chaptersRel : (staticCourse?.chapters || [])) as any,
    testPapers: staticCourse?.testPapers || dbCourse?.testPapers || 3,
    features: (courseData as any).features || staticCourse?.features || [],
    allQuestions: allQuestions
  };

  // MOCK AUTH & PURCHASE CHECK FOR NOW
  // In real implementation: 
  // const session = await getServerSession(authOptions);
  // if (!session) redirect('/login');
  // const purchase = await prisma.purchase.findFirst({ where: { userId: session.user.id, courseId: (courseData as any).id, status: 'PAID' } });
  // if (!purchase || new Date(purchase.expiresAt) < new Date()) redirect(`/checkout/${(courseData as any).id}`);

  return <CourseDashboardComponent course={formattedCourse as any} />;
}


