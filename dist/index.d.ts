export * from "./supabase_types.js";
export declare const PROFILE_FORMS: {
    readonly PERSONAL_DETAILS: "personalDetails";
    readonly LOCATION: "location";
    readonly PREFERENCES: "preferences";
    readonly EDUCATION: "education";
    readonly MEDIA_LINKS: "mediaLinks";
    readonly LANGUAGES: "languages";
    readonly SKILLS: "skills";
    readonly WORK_EXPERIENCE: "workExperience";
};
export declare enum JobPlatforms {
    INDEED = "indeed",
    LINKEDIN = "linkedin"
}
export declare enum ChannelEvents {
    PREVIEW_READY = "live preview is ready",
    HUMAN_INTERVENTION_REQUIRED = "Human in the loop actions required",
    AUTH_WALLED = "user is not authenticated when they should be",
    NOT_AUTH_WALLED = "user is authenticated when they should not be",
    SESSION_ENDED_SUCCESSFULLY = "session ended successfully",
    SESSION_ENDED_IN_FAILURE = "session ended in failure",
    UPDATE = "latest update",
    REFRESH_IFRAME = "re-render iframe",
    NEW_TAB_OPENED = "new tab opened",
    LOCK_IFRAME = "lock the iframe",
    UNLOCK_IFRAME = "unlock the iframe",
    SWITCH_TO_MAIN_TAB = "make iframe preview the main tab",
    SWITCH_TO_SECONDARY_TAB = "make iframe preview the secondary tab",
    RESUME_NOT_UPLOADED = "user must upload their resume before continuing",
    __STOP_LINKEDIN_FIRST_AUTH_SESSION = "stop linkedin first auth session",
    __STOP_LINKEDIN_JOBHUNT_SESSION = "stop linkedin automated jobhunt session",
    __USER_CLAIMS_FINISHED_LINKEDIN_AUTH = "user says they are done logging in",
    __USER_CLAIMS_FINISHED_INDEED_AUTH = "user says they are done logging in"
}
export declare enum WorkExperienceFormFields {
    JOB_TITLE = "jobTitle",
    COMPANY = "company",
    YEARS = "years",
    CURRENTLY_THERE = "currentlyThere"
}
export declare enum SkillsFormFields {
    NAME = "name",
    YEARS = "years"
}
export declare enum LanguagesFormFields {
    LANGUAGE = "language",
    PROFICIENCY = "proficiency"
}
export declare enum SupabaseRealtimeModes {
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
export declare enum MessageHistoryRoles {
    WORKER_SERVICE = "worker_service",// the worker
    QUEUE_API_SERVICE = "queue_api_service",// the enqueue api
    USER = "user"
}
export type QueueItemPayload = {
    authId: string;
    contextId: string;
    jobPlatform: JobPlatforms;
    searchFilters: JobSearchFilters;
    profileData: Record<string, any>;
    formFieldDescriptions: Record<string, string>;
    hasUserSignedIn: boolean;
};
export type EnqueueEndpointBodySchema = Omit<QueueItemPayload, 'authId' | 'contextId'>;
export declare enum LinkedInQueueNames {
    FIRST_AUTH = "linkedin-first-authentication",
    BROWSER_AUTOMATION = "linkedin-automated-job-applications"
}
export declare enum PostgresTables {
    MESSAGE_HISTORY = "jobhuntSessionMessages",
    PROFILES = "jobSearchProfiles"
}
