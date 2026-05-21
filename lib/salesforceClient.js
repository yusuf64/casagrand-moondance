import { getLeadApiUrl } from "@/lib/leadApi";

function getFrontendProjectConfig() {
  return {
    salesforceProjectName:
      process.env.NEXT_PUBLIC_SALESFORCE_PROJECT_NAME || "CG Moondance",
    tertiarySource:
      process.env.NEXT_PUBLIC_SALESFORCE_TERTIARY_SOURCE ||
      "CG Moondance - Microsite",
    websiteId: process.env.NEXT_PUBLIC_SALESFORCE_WEBSITE_ID || "2",
    leadSource: "Digital",
    unitType: "Residential",
  };
}

export function buildMoondanceLeadPayload(values, utmContext = {}) {
  return {
    fullName: String(values.fullName || "").trim(),
    email: String(values.email || "").trim(),
    phone: String(values.phone || "").trim(),
    projectConfig: getFrontendProjectConfig(),
    ...utmContext,
  };
}

export async function submitSalesforceLead(body) {
  const response = await fetch(getLeadApiUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid response from lead API");
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Lead submission failed");
  }

  return result;
}
