import type { ToolRecordInput } from "./types";
import { NEW_TOOLS } from "./stage2-discoveries";
import {
  STAGE3_TOOLS,
  CATEGORY_DEFINITIONS as STAGE3_CATEGORY_DEFS,
  REJECTED as STAGE3_REJECTED,
  CORRECTIONS as STAGE3_CORRECTIONS,
} from "./stage3-discoveries";
import { STAGE4_TOOLS, STAGE4_REJECTED } from "./stage4-discoveries";
import { generalAiAssistants } from "./general-ai-assistants";
import { aiCoding } from "./ai-coding";
import { studyLearning } from "./study-learning";
import { pdfResearch } from "./pdf-research";
import { writing } from "./writing";
import { dataAnalysis } from "./data-analysis";
import { imageGeneration } from "./image-generation";
import { videoAi } from "./video-ai";
import { voiceAi } from "./voice-ai";
import { audioMusic } from "./audio-music";
import { websiteBuilders } from "./website-builders";
import { uiux } from "./uiux";
import { presentations } from "./presentations";
import { productivity } from "./productivity";
import { career } from "./career";
import { aiAgents } from "./ai-agents";
import { automation } from "./automation";
import { cloudDevops } from "./cloud-devops";
import { mobileDevelopment } from "./mobile-development";
import { contentCreation } from "./content-creation";

export const verifiedData: ToolRecordInput[] = [
  // Stage 2 discoveries first so their dedupe keys claim their product surfaces
  ...NEW_TOOLS.map((t) => ({ ...t, reviewed: t.reviewed }) as ToolRecordInput),
  // Stage 3 maximum-discovery tools
  ...STAGE3_TOOLS.map((t) => ({ ...t, reviewed: t.reviewed }) as ToolRecordInput),
  // Stage 4 production-deployment pass
  ...STAGE4_TOOLS.map((t) => ({ ...t, reviewed: t.reviewed }) as ToolRecordInput),
  ...generalAiAssistants,
  ...aiCoding,
  ...studyLearning,
  ...pdfResearch,
  ...writing,
  ...dataAnalysis,
  ...imageGeneration,
  ...videoAi,
  ...voiceAi,
  ...audioMusic,
  ...websiteBuilders,
  ...uiux,
  ...presentations,
  ...productivity,
  ...career,
  ...aiAgents,
  ...automation,
  ...cloudDevops,
  ...mobileDevelopment,
  ...contentCreation,
];

// Stage 3 metadata consumed by the migration script.
export const stage3 = {
  categoryDefs: STAGE3_CATEGORY_DEFS,
  rejected: STAGE3_REJECTED,
  corrections: STAGE3_CORRECTIONS,
};

// Stage 4 metadata (no new categories or corrections this stage).
export const stage4 = {
  rejected: STAGE4_REJECTED,
};
