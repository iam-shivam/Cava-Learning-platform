import { User } from './user.entity';
import { Course } from './course.entity';
import { CourseSection } from './course-section.entity';
import { Lesson } from './lesson.entity';
import { Enrollment } from './enrollment.entity';
import { LessonProgress } from './lesson-progress.entity';
import { Webinar } from './webinar.entity';
import { WebinarRegistration } from './webinar-registration.entity';
import { Payment } from './payment.entity';

export {
  User,
  Course,
  CourseSection,
  Lesson,
  Enrollment,
  LessonProgress,
  Webinar,
  WebinarRegistration,
  Payment,
};

export const entities = [
  User,
  Course,
  CourseSection,
  Lesson,
  Enrollment,
  LessonProgress,
  Webinar,
  WebinarRegistration,
  Payment,
];
