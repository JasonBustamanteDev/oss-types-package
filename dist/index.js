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
};
export var JobPlatforms;
(function (JobPlatforms) {
    JobPlatforms["INDEED"] = "indeed";
    JobPlatforms["LINKEDIN"] = "linkedin";
})(JobPlatforms || (JobPlatforms = {}));
export var ChannelEvents;
(function (ChannelEvents) {
    // Events emitted by the worker (no prefix)
    ChannelEvents["PREVIEW_READY"] = "live preview is ready";
    ChannelEvents["HUMAN_INTERVENTION_REQUIRED"] = "Human in the loop actions required";
    ChannelEvents["AUTH_WALLED"] = "user is not authenticated when they should be";
    ChannelEvents["NOT_AUTH_WALLED"] = "user is authenticated when they should not be";
    ChannelEvents["SESSION_ENDED_SUCCESSFULLY"] = "session ended successfully";
    ChannelEvents["SESSION_ENDED_IN_FAILURE"] = "session ended in failure";
    ChannelEvents["UPDATE"] = "latest update";
    ChannelEvents["REFRESH_IFRAME"] = "re-render iframe";
    ChannelEvents["NEW_TAB_OPENED"] = "new tab opened";
    ChannelEvents["LOCK_IFRAME"] = "lock the iframe";
    ChannelEvents["UNLOCK_IFRAME"] = "unlock the iframe";
    ChannelEvents["SWITCH_TO_MAIN_TAB"] = "make iframe preview the main tab";
    ChannelEvents["SWITCH_TO_SECONDARY_TAB"] = "make iframe preview the secondary tab";
    ChannelEvents["RESUME_NOT_UPLOADED"] = "user must upload their resume before continuing";
    // Events emitted by Nuxt Client (prefix __)
    ChannelEvents["__STOP_LINKEDIN_FIRST_AUTH_SESSION"] = "stop linkedin first auth session";
    ChannelEvents["__STOP_LINKEDIN_JOBHUNT_SESSION"] = "stop linkedin automated jobhunt session";
    ChannelEvents["__USER_CLAIMS_FINISHED_LINKEDIN_AUTH"] = "user says they are done logging in";
    ChannelEvents["__USER_CLAIMS_FINISHED_INDEED_AUTH"] = "user says they are done logging in";
})(ChannelEvents || (ChannelEvents = {}));
export var WorkExperienceFormFields;
(function (WorkExperienceFormFields) {
    WorkExperienceFormFields["JOB_TITLE"] = "jobTitle";
    WorkExperienceFormFields["COMPANY"] = "company";
    WorkExperienceFormFields["YEARS"] = "years";
    WorkExperienceFormFields["CURRENTLY_THERE"] = "currentlyThere";
})(WorkExperienceFormFields || (WorkExperienceFormFields = {}));
export var SkillsFormFields;
(function (SkillsFormFields) {
    SkillsFormFields["NAME"] = "name";
    SkillsFormFields["YEARS"] = "years";
})(SkillsFormFields || (SkillsFormFields = {}));
export var LanguagesFormFields;
(function (LanguagesFormFields) {
    LanguagesFormFields["LANGUAGE"] = "language";
    LanguagesFormFields["PROFICIENCY"] = "proficiency";
})(LanguagesFormFields || (LanguagesFormFields = {}));
export var SupabaseRealtimeModes;
(function (SupabaseRealtimeModes) {
    SupabaseRealtimeModes["BROADCAST"] = "broadcast";
    SupabaseRealtimeModes["PRESENCE"] = "presence";
    SupabaseRealtimeModes["POSTGRES_CHANGES"] = "postgres_changes";
})(SupabaseRealtimeModes || (SupabaseRealtimeModes = {}));
export var MessageHistoryRoles;
(function (MessageHistoryRoles) {
    MessageHistoryRoles["WORKER_SERVICE"] = "worker_service";
    MessageHistoryRoles["QUEUE_API_SERVICE"] = "queue_api_service";
    MessageHistoryRoles["USER"] = "user";
})(MessageHistoryRoles || (MessageHistoryRoles = {}));
export var LinkedInQueueNames;
(function (LinkedInQueueNames) {
    LinkedInQueueNames["FIRST_AUTH"] = "linkedin-first-authentication";
    LinkedInQueueNames["BROWSER_AUTOMATION"] = "linkedin-automated-job-applications";
})(LinkedInQueueNames || (LinkedInQueueNames = {}));
export var PostgresTables;
(function (PostgresTables) {
    PostgresTables["MESSAGE_HISTORY"] = "jobhuntSessionMessages";
    PostgresTables["PROFILES"] = "jobSearchProfiles";
})(PostgresTables || (PostgresTables = {}));
