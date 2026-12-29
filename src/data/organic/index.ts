export { ORGANIC_META, TREND_TABLE, SEVEN_SESSION_PLAN, ATLAS_CARDS } from './atlas';
export {
  REAGENT_MASTER_SHEET,
  OFFICIAL_PREPARATIONS,
  FUNCTIONAL_GROUP_TESTS,
  LASSAIGNE_TABLE,
} from './masterSheets';
import { ORGANIC_BLOCK_1 } from '../pyq/organicBlock1';
import { ORGANIC_BLOCK_2 } from '../pyq/organicBlock2';
import { ORGANIC_BLOCK_3 } from '../pyq/organicBlock3';
import { ORGANIC_BLOCK_4 } from '../pyq/organicBlock4';
import { OrganicMCQ } from '../../types/organic';

export interface OrganicBlockMeta {
  id: 'org-1' | 'org-2' | 'org-3' | 'org-4';
  shortTitle: string;
  title: string;
  units: string;
  rangeLabel: string;
}

export const ORGANIC_BLOCKS: OrganicBlockMeta[] = [
  {
    id: 'org-1',
    shortTitle: 'Block 1: GOC & Hydro.',
    title: 'Block 1 · GOC, Isomerism & Hydrocarbons',
    units: 'Units 13–15',
    rangeLabel: 'Q1–Q30',
  },
  {
    id: 'org-2',
    shortTitle: 'Block 2: Halides & OH',
    title: 'Block 2 · Haloalkanes, Haloarenes, Alcohols, Phenols & Ethers',
    units: 'Units 16–17',
    rangeLabel: 'Q31–Q60',
  },
  {
    id: 'org-3',
    shortTitle: 'Block 3: Carbonyls',
    title: 'Block 3 · Aldehydes, Ketones & Carboxylic Acids',
    units: 'Unit 18',
    rangeLabel: 'Q61–Q90',
  },
  {
    id: 'org-4',
    shortTitle: 'Block 4: Amines & Bio',
    title: 'Block 4 · Amines, Diazonium, Biomolecules & POC',
    units: 'Units 19–20',
    rangeLabel: 'Q91–Q120',
  },
];

export const ORGANIC_QUESTIONS: OrganicMCQ[] = [
  ...ORGANIC_BLOCK_1,
  ...ORGANIC_BLOCK_2,
  ...ORGANIC_BLOCK_3,
  ...ORGANIC_BLOCK_4,
];

export { ORGANIC_BLOCK_1, ORGANIC_BLOCK_2, ORGANIC_BLOCK_3, ORGANIC_BLOCK_4 };
