import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseSlug: string }> }
) {
  try {
    const { courseSlug } = await params;

    const course = await (prisma.course as any).findFirst({
      where: { slug: courseSlug },
    });

    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    const testPapers = await (prisma.testPaper as any).findMany({
      where: { courseId: course.id, isActive: true },
      orderBy: { paperNumber: 'asc' },
    });

    return NextResponse.json({ testPapers, courseId: course.id });
  } catch (error: any) {
    console.error('Failed to fetch test papers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch test papers', details: error.message },
      { status: 500 }
    );
  }
}
