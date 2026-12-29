import type { Locale } from '../data/site';
import type { CourseId, OfferingId } from './ids';

/** Public marketing record. Safe to render on the static site. */
export type PublicCourse = {
  id: CourseId;
  slug: 'onsite' | 'online' | 'ebook';
  delivery: 'onsite' | 'online' | 'ebook';
  publicPath: string;
  enrollment: 'closed' | 'open';
  publicationStatus: 'draft' | 'tentative' | 'confirmed' | 'archived';
};

export type PublicOffering = {
  id: OfferingId;
  courseId: CourseId;
  status: 'draft' | 'tentative' | 'confirmed' | 'archived' | 'cancelled';
  startDate: string | null;
  endDate: string | null;
  enrollment: 'closed' | 'open';
};

/**
 * Future LMS records. Types only — no persistence, auth, or UI in this phase.
 * A later application can store these behind the platform boundary.
 */
export type FutureUserAccount = {
  id: string;
  role: 'learner' | 'instructor' | 'admin';
  locale: Locale;
};

export type FutureEnrollment = {
  id: string;
  userId: string;
  offeringId: OfferingId;
  status: 'pending' | 'active' | 'completed' | 'withdrawn';
};

export type FutureLesson = {
  id: string;
  courseId: CourseId;
  order: number;
  kind: 'video' | 'reading' | 'activity';
};

export type FutureProgress = {
  userId: string;
  lessonId: string;
  state: 'not-started' | 'in-progress' | 'completed';
};

export type FutureQuiz = {
  id: string;
  courseId: CourseId;
  lessonId: string | null;
};

export type FutureCertificate = {
  id: string;
  userId: string;
  courseId: CourseId;
  verificationCode: string;
};
