export * from "./supabase_types.js";

export const PROFILE_FORMS = {
  PERSONAL_DETAILS: "personalDetails",
  LOCATION: "location",
  PREFERENCES: "preferences",
  EDUCATION: "education",
  MEDIA_LINKS: "mediaLinks",

  LANGUAGES: "languages",
  SKILLS: "skills",
  WORK_EXPERIENCE: "workExperience",
} as const;

export enum JobPlatforms {
  INDEED = "indeed",
  LINKEDIN = "linkedin",
}

export enum ChannelEvents {
  PREVIEW_READY = "live preview is ready",
  HUMAN_INTERVENTION_REQUIRED = "Human in the loop actions required",
  UPDATE = "latest update",
  STOP_SESSION = "stop session",
  SESSION_ENDED_SUCCESSFULLY = "session ended successfully",
  SWITCH_TO_MAIN_TAB = "make iframe preview the main tab",
  SWITCH_TO_SECONDARY_TAB = "make iframe preview the secondary tab",
}

export enum WorkExperienceFormFields {
  JOB_TITLE = "jobTitle",
  COMPANY = "company",
  YEARS = "years",
  CURRENTLY_THERE = "currentlyThere"
}

export enum SkillsFormFields {
  NAME = "name",
  YEARS = "years"
}

export enum LanguagesFormFields {
  LANGUAGE = "language",
  PROFICIENCY = "proficiency"
}

export enum SupabaseRealtimeModes {
  BROADCAST = "broadcast",
  PRESENCE = "presence",
  POSTGRES_CHANGES = "postgres_changes"
}

export type JobSearchFilters = {
  role: string;
  jobLocation: string;
  selectedProfile: string;
  datePosted: string;
  salary: string;
  experienceLevel: string;
  remote: string;
  jobType: string;
};

export enum MessageHistoryRoles {
  WORKER_SERVICE = "worker_service", // the worker
  QUEUE_API_SERVICE = "queue_api_service", // the enqueue api
  USER = "user", // the user
}

export const LINKEDIN_JOBHUNT_QUEUE_NAME = "linkedin-jobhunt-session";
export const LINKEDIN_FIRST_LOGIN_QUEUE_NAME = "linkedin-first-login-session";

export const MESSAGE_HISTORY_TABLE_NAME = "jobhuntSessionMessages"