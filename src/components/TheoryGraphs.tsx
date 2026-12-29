import React from 'react';
import { TheoryGraphId } from '../types/tutor';
import { renderPhysicsTheoryGraph } from './TheoryGraphsPhysics';
import { renderChemMathsTheoryGraph } from './TheoryGraphsChemMaths';

export const TheoryGraph: React.FC<{ id: TheoryGraphId }> = ({ id }) => {
  return <>{renderPhysicsTheoryGraph(id) ?? renderChemMathsTheoryGraph(id)}</>;
};
