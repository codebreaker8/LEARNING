export { ORGANIC_META, TREND_TABLE, SEVEN_SESSION_PLAN, ATLAS_CARDS } from './atlas';
export {
  REAGENT_MASTER_SHEET,
  OFFICIAL_PREPARATIONS,
  FUNCTIONAL_GROUP_TESTS,
  LASSAIGNE_TABLE,
} from './masterSheets';
import { QUESTIONS_A1 } from './questionsA1';
import { QUESTIONS_A2 } from './questionsA2';
import { QUESTIONS_A3_B } from './questionsA3B';
import { QUESTIONS_EXTRA_20 } from './questionsExtra20';
import { QUESTIONS_PYQ_20 } from './questionsPyq20';
import { OrganicMCQ } from '../../types/organic';

export const ORGANIC_QUESTIONS: OrganicMCQ[] = [
  ...QUESTIONS_A1,
  ...QUESTIONS_A2,
  ...QUESTIONS_A3_B,
  ...QUESTIONS_EXTRA_20,
  ...QUESTIONS_PYQ_20,
];

export { QUESTIONS_A1, QUESTIONS_A2, QUESTIONS_A3_B, QUESTIONS_EXTRA_20, QUESTIONS_PYQ_20 };
