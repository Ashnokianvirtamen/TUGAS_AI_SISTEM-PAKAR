import { useMemo, useState } from 'react';
import { CAUSES, RULES, SYMPTOMS, SYMPTOM_CATEGORIES } from '../data/knowledgeBase';

export default function KnowledgeBaseView() {
  const [subTab, setSubTab] = useState('causes');

  const categoryMap = useMemo(
    () => Object.fromEntries(SYMPTOM_CATEGORIES.map((c) => [c.id, c.label])),
    []
  );
  const causeMap = useMemo(() => Object.fromEntries(CAUSES.map((c) => [c.id, c])), []);
  const symptomMap = useMemo(() => Object.fromEntries(SYMPTOMS.map((s) => [s.id, s])), []);

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '1.65rem', marginBottom: '6px' }}>Basis Pengetahuan (Knowledge Base)</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
          Daftar lengkap entitas penyebab penurunan FPS, gejala yang diamati, dan aturan IF-THEN beserta bobot
          Certainty Factor pakar.
        </p>
      </div>

      <div className="pill-group" style={{ marginBottom: '18px' }}>
        <button className={`pill ${subTab === 'causes' ? 'active' : ''}`} onClick={() => setSubTab('causes')}>
          Daftar Penyebab ({CAUSES.length})
        </button>
        <button className={`pill ${subTab === 'symptoms' ? 'active' : ''}`} onClick={() => setSubTab('symptoms')}>
          Daftar Gejala ({SYMPTOMS.length})
        </button>
        <button className={`pill ${subTab === 'rules' ? 'active' : ''}`} onClick={() => setSubTab('rules')}>
          Aturan Inferensi ({RULES.length})
        </button>
      </div>

      {subTab === 'causes' && (
        <div className="two-col">
          {CAUSES.map((cause) => (
            <div key={cause.id} className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span className="code-tag">{cause.id}</span>
                <span
                  className={`badge ${
                    cause.severity === 'Tinggi'
                      ? 'badge-high'
                      : cause.severity === 'Sedang'
                        ? 'badge-medium'
                        : 'badge-low'
                  }`}
                >
                  Prioritas {cause.severity}
                </span>
              </div>
              <h2 style={{ fontSize: '1.12rem', marginBottom: '6px' }}>{cause.name}</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                {cause.description}
              </p>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>Solusi Utama:</div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {cause.solutions.map((sol, idx) => (
                  <li key={idx} style={{ marginBottom: '4px' }}>
                    {sol}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {subTab === 'symptoms' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrap" style={{ border: 'none' }}>
            <table>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Kategori</th>
                  <th>Pertanyaan / Indikasi Gejala</th>
                  <th>Panduan Pengecekan</th>
                </tr>
              </thead>
              <tbody>
                {SYMPTOMS.map((symptom) => (
                  <tr key={symptom.id}>
                    <td className="mono" style={{ fontWeight: 600 }}>
                      {symptom.id}
                    </td>
                    <td>
                      <span className="category-tag">{categoryMap[symptom.category]}</span>
                    </td>
                    <td style={{ fontWeight: 500 }}>{symptom.question}</td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>{symptom.hint}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'rules' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrap" style={{ border: 'none' }}>
            <table>
              <thead>
                <tr>
                  <th>ID Rule</th>
                  <th>IF (Gejala)</th>
                  <th>THEN (Penyebab)</th>
                  <th>CF Pakar</th>
                </tr>
              </thead>
              <tbody>
                {RULES.map((rule) => (
                  <tr key={rule.id}>
                    <td className="mono">{rule.id}</td>
                    <td>
                      <span className="code-tag" style={{ marginRight: '8px' }}>
                        {rule.symptomId}
                      </span>
                      <span>{symptomMap[rule.symptomId]?.question}</span>
                    </td>
                    <td>
                      <span className="code-tag" style={{ marginRight: '8px' }}>
                        {rule.causeId}
                      </span>
                      <span style={{ fontWeight: 500 }}>{causeMap[rule.causeId]?.name}</span>
                    </td>
                    <td className="mono" style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
                      {rule.cfPakar.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
