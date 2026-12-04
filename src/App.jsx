import { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import DiagnosisView from './components/DiagnosisView';
import ResultView from './components/ResultView';
import KnowledgeBaseView from './components/KnowledgeBaseView';
import { runDiagnosis } from './engine/inference';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [answers, setAnswers] = useState({});
  const [diagnosisResult, setDiagnosisResult] = useState(null);

  const selectedCount = useMemo(
    () => Object.values(answers).filter((val) => val > 0).length,
    [answers]
  );

  const handleChangeAnswer = (symptomId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [symptomId]: value,
    }));
  };

  const handleReset = () => {
    setAnswers({});
    setDiagnosisResult(null);
  };

  const handleSubmitDiagnosis = () => {
    const result = runDiagnosis(answers);
    setDiagnosisResult(result);
    setActiveTab('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRunPreset = (presetAnswers) => {
    setAnswers(presetAnswers);
    const result = runDiagnosis(presetAnswers);
    setDiagnosisResult(result);
    setActiveTab('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewConsultation = () => {
    handleReset();
    setActiveTab('diagnosis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        selectedCount={selectedCount}
        hasResult={Boolean(diagnosisResult)}
      />

      <main className="main-content">
        <div className="container">
          {activeTab === 'home' && (
            <HomeView
              onStartDiagnosis={() => setActiveTab('diagnosis')}
              onRunPreset={handleRunPreset}
              onOpenKnowledge={() => setActiveTab('knowledge')}
            />
          )}

          {activeTab === 'diagnosis' && (
            <DiagnosisView
              answers={answers}
              onChangeAnswer={handleChangeAnswer}
              onReset={handleReset}
              onSubmit={handleSubmitDiagnosis}
            />
          )}

          {activeTab === 'result' && (
            <ResultView
              result={diagnosisResult}
              onEditAnswers={() => setActiveTab('diagnosis')}
              onNewConsultation={handleNewConsultation}
            />
          )}

          {activeTab === 'knowledge' && <KnowledgeBaseView />}
        </div>
      </main>

      <footer className="footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <span>Sistem Pakar — Penurunan FPS PC Gaming</span>
          <span>Metode Inferensi: Forward Chaining &amp; Certainty Factor</span>
        </div>
      </footer>
    </div>
  );
}
