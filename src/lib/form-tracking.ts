// Client-side CRM form tracking. Keep this module free of server-only imports.

export const TRACKING_ID = "tk_33a83127f4e1485cac8808dac05f704a";
export const LOCATION_ID = "1KvHnXedrYTv933VuU0t";
export const PROJECT_ID = "1796757947080027040";

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };

type TrackingPayload = Record<string, unknown> & {
  formData: Record<StandardTrackingFieldKey, unknown>;
  formLabels: Record<StandardTrackingFieldKey, string>;
};

const postTrackingEvent = (
  trackingPayload: TrackingPayload,
  options: { customFields?: Record<RegisteredCustomFieldId, TrackingCustomField> } = {},
) => {
  const { customFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    headers: { version: "2021-07-28" },
    body,
  }).catch(() => {
    // Fire-and-forget: tracking must never block the visitor's form submission.
  });
};

const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {
    // Sandboxed iframes may throw on document.cookie; fall back below.
  }
  return crypto.randomUUID();
};

export function trackQuoteSubmission(input: {
  firstName: string;
  lastName: string;
  phone: string;
  interest: string;
  interestFieldId: string;
  details: string;
  detailsFieldId: string;
}) {
  const payload: TrackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: "contact-quote-form",
    formData: {
      first_name: input.firstName,
      last_name: input.lastName,
      phone: input.phone,
    },
    formLabels: {
      first_name: "First Name",
      last_name: "Last Name",
      phone: "Phone",
    },
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: "Contact Quote Form",
    },
  };

  postTrackingEvent(payload, {
    customFields: {
      [input.interestFieldId]: { value: input.interest, label: "Interested In" },
      [input.detailsFieldId]: { value: input.details, label: "Project Details" },
    },
  });
}
