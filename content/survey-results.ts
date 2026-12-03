/**
 * Community survey results (pilot, n = 13). The numbers come ONLY from survey-results.json.
 * Never edit counts here; update the JSON. Importing this module re-runs the integrity check,
 * so a mismatch fails the build (scripts/check-survey.mjs also runs before every build).
 */
import raw from "./survey-results.json";
import { HEADLINE_SOURCES, checkSurvey } from "./survey-derivations.mjs";

export interface SurveyOption {
  label: string;
  count: number;
}
export interface SurveyQuestion {
  text: string;
  multi: boolean;
  scale?: boolean;
  options: SurveyOption[];
  mean?: number;
  median?: number;
}
export interface SurveyOpenText {
  text: string;
  multi: boolean;
  responses: number;
  themes: SurveyOption[];
}
export interface Headline {
  id: string;
  value: number;
  of: number;
  text: string;
}
export interface SurveyResults {
  meta: { title: string; instrument: string; n: number; collectedFrom: string; collectedTo: string; status: string };
  sample: { respondentType: SurveyOption[]; location: SurveyOption[]; language: SurveyOption[] };
  questions: {
    q4_heardOfDeepshikha: SurveyQuestion;
    q5_whereLookFirst: SurveyQuestion;
    q6_barriers: SurveyQuestion;
    q7_firstContact: SurveyQuestion;
    q8_earlySignsKnowledge: SurveyQuestion;
    q9_hardestSupport: SurveyQuestion;
    q10_travel: SurveyQuestion;
    q11_infoWanted: SurveyQuestion;
    q12_stigma: SurveyQuestion;
    q13_awarenessChannels: SurveyQuestion;
    q14_wouldShare: SurveyQuestion;
    q15_whatWouldMakeSupport: SurveyQuestion;
    q16_openText: SurveyOpenText;
  };
  headlines: Headline[];
  limitations: string[];
}

export const survey = raw as unknown as SurveyResults;
export const N = survey.meta.n;
export { HEADLINE_SOURCES };

const problems = checkSurvey(survey);
if (problems.length) {
  throw new Error(`Survey data integrity failed:\n - ${problems.join("\n - ")}`);
}

/** Options sorted by count, highest first (stable for ties). */
export const sorted = (opts: SurveyOption[]) => [...opts].sort((a, b) => b.count - a.count);

/** Share of all respondents, one decimal, e.g. "53.8%". */
export const pct = (count: number) => `${((count / N) * 100).toFixed(1)}%`;

export const headline = (id: string) => survey.headlines.find((h) => h.id === id) as Headline;

/** Top barrier, derived from the data (used by the spotlight). */
export const topBarrier = sorted(survey.questions.q6_barriers.options)[0];
