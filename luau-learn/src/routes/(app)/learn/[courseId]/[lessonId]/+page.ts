import { error } from '@sveltejs/kit';
import { COURSES } from '$lib/data/courses';

export function load({ params }) {
  const { courseId, lessonId } = params;
  const course = COURSES.find(c => c.id === courseId);
  
  if (!course) throw error(404, 'Course not found');

  let lesson;
  for (const section of course.sections) {
    const l = section.lessons.find(l => l.id === lessonId);
    if (l) {
      lesson = l;
      break;
    }
    if (section.finalProject.id === lessonId) {
      lesson = section.finalProject;
      break;
    }
  }

  if (!lesson) throw error(404, 'Lesson not found');

  return {
    lesson,
    course
  };
}
