import type { Metadata } from 'next';
import CourseDetailPage, { generateMetadata as courseMetadata } from '../[slug]/page';

// /courses/teacher-training uses the shared course template so it matches every other course page.
const params = Promise.resolve({ slug: 'teacher-training' });

export async function generateMetadata(): Promise<Metadata> {
  return courseMetadata({ params });
}

export default async function TeacherTrainingPage() {
  return CourseDetailPage({ params });
}
