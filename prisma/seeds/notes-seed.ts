
import { PrismaClient } from '@prisma/client';
import { nismVAData } from '../../src/lib/data/nism-v-a-seed';
import { nismVIIIData } from '../../src/lib/data/nism-viii-seed';
import { nismXVData } from '../../src/lib/data/nism-xv-seed';
import { nismIData } from '../../src/lib/data/nism-i-seed';
import { ic38Data } from '../../src/lib/data/ic-38-seed';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Starting Notes & Video Seeding ---');

  const allCoursesData = [
    nismVAData,
    nismVIIIData,
    nismXVData,
    nismIData,
    ic38Data
  ];

  for (const courseData of allCoursesData) {
    // 1. Upsert the Course
    const course = await prisma.course.upsert({
      where: { slug: courseData.course.slug },
      update: {
        ...courseData.course,
      } as any,
      create: {
        ...courseData.course,
      } as any,
    });

    console.log(`✓ Course "${course.title}" ready.`);

    // 2. Upsert Chapters
    for (const chData of courseData.chapters) {
      await prisma.chapter.upsert({
        where: {
          id: `chapter-${course.id}-${chData.order}`
        },
        update: {
          title: chData.title,
          order: chData.order,
          youtubeVideoId: chData.youtubeVideoId,
          notes: chData.notes,
        },
        create: {
          id: `chapter-${course.id}-${chData.order}`,
          courseId: course.id,
          title: chData.title,
          order: chData.order,
          youtubeVideoId: chData.youtubeVideoId,
          notes: chData.notes,
          content: "", // Existing schema requires this
        },
      });
    }
    console.log(`  - Seeded ${courseData.chapters.length} chapters for "${course.title}".`);
  }

  console.log('--- Seeding Completed Successfully ---');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
