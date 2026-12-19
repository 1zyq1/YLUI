import { zhP0Docs } from "./p0";
import { zhP1Docs } from "./p1";
import { zhP2Docs } from "./p2";
import type { LocalizedDocContent } from "./helpers";

export const zhDocs: Record<string, LocalizedDocContent> = {
  ...zhP0Docs,
  ...zhP1Docs,
  ...zhP2Docs,
};
