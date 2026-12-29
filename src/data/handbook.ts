import { ChapterData, HandbookMeta } from '../types/handbook';
import { modernPhysicsChapter } from './chapters/modernPhysics';
import { emiChapter } from './chapters/emi';
import { currentElectricityChapter } from './chapters/currentElectricity';
import { electrostaticsChapter } from './chapters/electrostatics';

export const HANDBOOK_META: HandbookMeta = {
  title: 'JEE Main Physics',
  subtitle: 'Study & Practice Handbook — High-Yield Electrodynamics & Modern Physics',
  edition: 'Latest NTA Syllabus Edition · 2022–2026 Pattern',
  syllabusNote:
    'Strictly aligned with the rationalized NTA JEE Main syllabus. Deleted NCERT topics (Potentiometer, Radioactivity & Decay Law, Davisson–Germer, Color Code, Eddy Currents, Q-Factor, Van de Graaff) are completely excluded.',
  workflow: [
    {
      step: '01',
      title: 'Read Map',
      detail: 'Scan the 1-page Concept & Formula Map and Hinglish trap boxes in 10 min before touching questions.',
    },
    {
      step: '02',
      title: 'Attempt MCQs',
      detail: 'Solve Q1–Q15 under a strict 35-minute timer in Attempt Mode. No peeking at solutions mid-drill.',
    },
    {
      step: '03',
      title: 'Error Log',
      detail: 'Check the Answer Key, tag every silly mistake or concept gap directly into your persistent Error Log.',
    },
    {
      step: '04',
      title: 'PYQ Drill',
      detail: 'Re-solve flagged subtopics from the Topic Map table alongside 2022–2026 shift PYQs for 99+ %ile recall.',
    },
  ],
  excludedSummary: [
    { chapter: 'Modern Physics', excluded: 'Radioactivity (α, β, γ), Decay Law, Half/Mean Life, Davisson–Germer' },
    { chapter: 'Electromagnetic Induction', excluded: 'Eddy Currents, AC Quality Factor (Q-factor)' },
    { chapter: 'Current Electricity', excluded: 'Potentiometer (all apps), Carbon Resistor Color Code' },
    { chapter: 'Electrostatics', excluded: 'Van de Graaff Generator' },
  ],
};

export const CHAPTERS: ChapterData[] = [
  modernPhysicsChapter,
  emiChapter,
  currentElectricityChapter,
  electrostaticsChapter,
];
