export type Uuid = string;

export type IsoDateTime = `${number}-${number}-${number}T${string}Z`;

export type TimeOfDay = `${number}:${number}`;

export type ActionResult<T> = { ok: true; data: T } | { ok: false; error: string };

export type UserRole = "teacher" | "coordinator" | "student" | "guardian";

export type StudentStatus = "active" | "inactive" | "transferred";

export type AttitudeResult = "highlight" | "neutral" | "needs_development";

export type EducationSegment = "elementary_1" | "elementary_2" | "high_school" | "technical_high_school";

export type ManagementFunction = "course_coordinator" | "pedagogical_center" | "educational_guidance";

export type Weekday = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

export type SelfAssessmentScale = "need_help" | "sometimes" | "almost_always" | "always";

export type ConversationType = "dispute" | "question" | "feedback_reply";

export type DisputeReason = "did_not_happen_that_way" | "missing_context" | "want_to_understand";

export type ConversationStatus = "open" | "under_review" | "answered" | "escalated" | "resolved";

export type MediationOutcome = "keep_record" | "adjust_to_neutral" | "remove_record";

export type AlertCriterionType = "attitude_drop" | "absences" | "performance";

export type AlertLevel = "attention" | "priority";

export type InterventionType = "student_conversation" | "family_contact" | "educational_guidance" | "classroom_plan" | "conversation_circle";

export type InterventionStatus = "planned" | "in_progress" | "completed";

export type NotificationType = "new_feedback" | "conversation_reply" | "intervention" | "self_assessment";

export type AuditAction = "created" | "edited" | "voided" | "viewed" | "exported" | "replied" | "decided" | "alert_generated";

export type Student = {
  id: Uuid;
  name: string;
  registration: string;
  birthDate: IsoDateTime;
  status: StudentStatus;
  classId: Uuid;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

type UserBase = {
  id: Uuid;
  name: string;
  email: string;
  active: boolean;
  lastAccessAt: IsoDateTime | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type Teacher = UserBase & { role: "teacher" };

export type Coordinator = UserBase & {
  role: "coordinator";
  managementFunction: ManagementFunction;
};

export type Guardian = UserBase & {
  role: "guardian";
  phone: string | null;
};

export type StudentUser = UserBase & {
  role: "student";
  studentId: Uuid;
};

export type User = Teacher | Coordinator | Guardian | StudentUser;

export type GuardianStudent = {
  id: Uuid;
  guardianId: Uuid;
  studentId: Uuid;
  createdAt: IsoDateTime;
};

export type Course = {
  id: Uuid;
  name: string;
  segment: EducationSegment;
  coordinatorId: Uuid | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type SchoolClass = {
  id: Uuid;
  name: string;
  grade: string;
  schoolYear: number;
  courseId: Uuid;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type Subject = {
  id: Uuid;
  name: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type Lesson = {
  id: Uuid;
  teacherId: Uuid;
  classId: Uuid;
  subjectId: Uuid;
  weekday: Weekday;
  startTime: TimeOfDay;
  endTime: TimeOfDay;
  createdAt: IsoDateTime;
};

export type AcademicTerm = {
  id: Uuid;
  name: string;
  number: number;
  schoolYear: number;
  startDate: IsoDateTime;
  endDate: IsoDateTime;
  createdAt: IsoDateTime;
};

export type AttitudeCategory = {
  id: Uuid;
  name: string;
  description: string;
  bnccCompetency: string | null;
  caselCompetency: string | null;
  active: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type AttitudeIndicator = {
  id: Uuid;
  categoryId: Uuid;
  description: string;
  active: boolean;
  createdAt: IsoDateTime;
};

export type AttitudeAssessment = {
  id: Uuid;
  studentId: Uuid;
  teacherId: Uuid;
  categoryId: Uuid;
  indicatorId: Uuid | null;
  subjectId: Uuid | null;
  termId: Uuid;
  assessedAt: IsoDateTime;
  result: AttitudeResult;
  note: string | null;
  voidedAt: IsoDateTime | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type SelfAssessment = {
  id: Uuid;
  teacherId: Uuid;
  classId: Uuid;
  termId: Uuid;
  subjectId: Uuid | null;
  dueAt: IsoDateTime;
  createdAt: IsoDateTime;
};

export type SelfAssessmentQuestion = {
  id: Uuid;
  selfAssessmentId: Uuid;
  categoryId: Uuid | null;
  prompt: string;
  order: number;
};

export type SelfAssessmentAnswer = {
  id: Uuid;
  questionId: Uuid;
  studentId: Uuid;
  answer: SelfAssessmentScale;
  comment: string | null;
  answeredAt: IsoDateTime;
};

export type Feedback = {
  id: Uuid;
  studentId: Uuid;
  teacherId: Uuid;
  termId: Uuid;
  subjectId: Uuid | null;
  strengths: string;
  toDevelop: string;
  agreements: string | null;
  familySupport: string | null;
  sharedWithGuardian: boolean;
  sentAt: IsoDateTime;
  readConfirmedAt: IsoDateTime | null;
  createdAt: IsoDateTime;
};

type ConversationSubject = { assessmentId: Uuid; feedbackId: null } | { assessmentId: null; feedbackId: Uuid };

type ConversationKind = { type: "dispute"; reason: DisputeReason } | { type: Exclude<ConversationType, "dispute">; reason: null };

export type Conversation = {
  id: Uuid;
  openedById: Uuid;
  status: ConversationStatus;
  openedAt: IsoDateTime;
  closedAt: IsoDateTime | null;
} & ConversationSubject & ConversationKind;

export type Message = {
  id: Uuid;
  conversationId: Uuid;
  authorId: Uuid;
  text: string;
  sentAt: IsoDateTime;
};

export type MediationDecision = {
  id: Uuid;
  conversationId: Uuid;
  coordinatorId: Uuid;
  decision: MediationOutcome;
  justification: string;
  decidedAt: IsoDateTime;
};

export type AcademicPerformance = {
  id: Uuid;
  studentId: Uuid;
  termId: Uuid;
  absenceRate: number;
  averageGrade: number;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type AlertCriterion = {
  id: Uuid;
  type: AlertCriterionType;
  threshold: number;
  windowWeeks: number | null;
  active: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type EarlyAlert = {
  id: Uuid;
  studentId: Uuid;
  level: AlertLevel;
  resolved: boolean;
  generatedAt: IsoDateTime;
};

export type EarlyAlertCriterion = {
  id: Uuid;
  alertId: Uuid;
  criterionId: Uuid;
  createdAt: IsoDateTime;
};

type InterventionTarget = { studentId: Uuid; classId: null } | { studentId: null; classId: Uuid };

export type Intervention = {
  id: Uuid;
  conductedById: Uuid;
  alertId: Uuid | null;
  type: InterventionType;
  description: string;
  date: IsoDateTime;
  status: InterventionStatus;
  nextFollowUpAt: IsoDateTime | null;
  notifyFamily: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
} & InterventionTarget;

export type InterventionEvidence = {
  id: Uuid;
  interventionId: Uuid;
  assessmentId: Uuid;
  createdAt: IsoDateTime;
};

export type LgpdConsent = {
  id: Uuid;
  userId: Uuid;
  authorizedByGuardianId: Uuid | null;
  termsVersion: string;
  acceptedAt: IsoDateTime;
};

export type AuditLog = {
  id: Uuid;
  userId: Uuid | null;
  action: AuditAction;
  target: string;
  detail: string | null;
  occurredAt: IsoDateTime;
};

export type Notification = {
  id: Uuid;
  recipientId: Uuid;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: IsoDateTime;
};
