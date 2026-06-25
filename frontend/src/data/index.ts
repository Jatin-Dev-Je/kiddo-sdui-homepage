import { HomePayload, HomePayloadSchema } from "../contracts";
import { basePayload } from "./basePayload";
import { backToSchoolPayload } from "./campaigns/backToSchool";
import { mysteryCarnivalPayload } from "./campaigns/mysteryCarnival";
import { summerPlayhousePayload } from "./campaigns/summerPlayhouse";

const emptyFallback: HomePayload = {
  campaignId: "empty",
  theme: {
    primary: "#FF7A1A",
    background: "#FFF7EA",
    text: "#1F2933",
  },
  blocks: [],
};

const baseResult = HomePayloadSchema.safeParse(basePayload);
const safeBasePayload = baseResult.success ? baseResult.data : emptyFallback;

if (__DEV__ && !baseResult.success) {
  console.warn("[SDUI] base payload failed validation", baseResult.error.issues);
}

const payloads: Record<string, unknown> = {
  base: basePayload,
  back_to_school: backToSchoolPayload,
  summer_playhouse: summerPlayhousePayload,
  mystery_carnival: mysteryCarnivalPayload,
};

export function getPayload(campaignId: string): HomePayload {
  const raw = payloads[campaignId] ?? payloads.base;
  const result = HomePayloadSchema.safeParse(raw);

  if (!result.success) {
    if (__DEV__) {
      console.warn("[SDUI] payload failed validation", result.error.issues);
    }
    return safeBasePayload;
  }

  return result.data;
}

export const campaignList = [
  { id: "base", label: "Default" },
  { id: "back_to_school", label: "School" },
  { id: "summer_playhouse", label: "Summer" },
  { id: "mystery_carnival", label: "Carnival" },
];
