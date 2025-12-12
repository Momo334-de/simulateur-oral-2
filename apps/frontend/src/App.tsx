import React from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { PhaseDraw } from './components/PhaseDraw';
import { PhasePresentation } from './components/PhasePresentation';
import { PhaseInterview } from './components/PhaseInterview';
import { PhaseEvaluation } from './components/PhaseEvaluation';
import { useStore } from './store';

const App: React.FC = () => {
  const { currentPhase } = useStore();

  const renderPhase = () => {
    switch (currentPhase) {
      case 'dashboard':
        return <Dashboard />;
      case 'draw':
        return <PhaseDraw />;
      case 'presentation':
        return <PhasePresentation />;
      case 'interview':
        return <PhaseInterview />;
      case 'evaluation':
        return <PhaseEvaluation />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout>
      {renderPhase()}
    </Layout>
  );
};

export default App;