import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Printer,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import { getConfidenceBadge } from '../engine/inference';

function getSeverityBadgeClass(severity) {
  if (severity === 'Tinggi') return 'badge-high';
  if (severity === 'Sedang') return 'badge-medium';
  return 'badge-low';
}

export default function ResultView({ result, onEditAnswers, onNewConsultation }) {
  const [checkedSolutions, setCheckedSolutions] = useState({});
  const [showTrace, setShowTrace] = useState(true);

  if (!result || !result.primaryDiagnosis) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px 24px' }}>
        <AlertTriangle size={36} style={{ color: 'var(--accent-amber)', marginBottom: '12px' }} />
        <h2 style={{ marginBottom: '8px' }}>Belum Ada Gejala yang Dipilih</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Silakan pilih minimal satu gejala pada halaman konsultasi untuk menjalankan mesin inferensi.
        </p>
        <button className="btn btn-primary" onClick={onEditAnswers}>
          <ArrowLeft size={16} />
          <span>Kembali ke Konsultasi</span>
        </button>
      </div>
    );
  }

  const { primaryDiagnosis, secondaryDiagnoses, activeFacts } = result;
  const { cause, percentage, cfFinal, matchedRules, combineSteps } = primaryDiagnosis;
  const confidence = getConfidenceBadge(percentage);

  const toggleSolution = (idx) => {
    setCheckedSolutions((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div
        className="no-print"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}
      >
        <div>
          <h1 style={{ fontSize: '1.65rem', marginBottom: '4px' }}>Hasil Diagnosa Sistem Pakar</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Berdasarkan <span className="mono">{activeFacts.length}</span> gejala yang terdeteksi menggunakan metode
            Forward Chaining &amp; Certainty Factor.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={onEditAnswers}>
            <ArrowLeft size={16} />
            <span>Ubah Gejala</span>
          </button>
          <button className="btn btn-secondary" onClick={() => window.print()}>
            <Printer size={16} />
            <span>Cetak Laporan</span>
          </button>
          <button className="btn btn-ghost" onClick={onNewConsultation}>
            <RotateCcw size={16} />
            <span>Konsultasi Baru</span>
          </button>
        </div>
      </div>

      {/* Primary Diagnosis */}
      <section className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '16px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span className="badge badge-emerald">Penyebab Utama</span>
              <span className="code-tag">{cause.id}</span>
              <span className={`badge ${getSeverityBadgeClass(cause.severity)}`}>
                Prioritas {cause.severity}
              </span>
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{cause.name}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '72ch' }}>{cause.summary}</p>
          </div>

          <div
            className="card-elevated"
            style={{ minWidth: '190px', textAlign: 'center', borderColor: 'rgba(16, 185, 129, 0.35)' }}
          >
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Tingkat Keyakinan (CF)
            </div>
            <div
              className="mono"
              style={{ fontSize: '2.15rem', fontWeight: 700, color: 'var(--accent-emerald)', lineHeight: 1.15, margin: '4px 0' }}
            >
              {percentage}%
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {confidence.label} (<span className="mono">{cfFinal}</span>)
            </div>
          </div>
        </div>

        <div className="progress-track" style={{ marginBottom: '18px' }}>
          <div className="progress-fill" style={{ width: `${percentage}%` }} />
        </div>

        <p style={{ color: 'var(--text-primary)', fontSize: '0.94rem', marginBottom: '20px' }}>{cause.description}</p>

        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 600 }}>
            Tools Diagnosa yang Disarankan:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {cause.tools.map((tool) => (
              <span key={tool} className="code-tag" style={{ padding: '4px 10px' }}>
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.08rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Wrench size={18} style={{ color: 'var(--accent-emerald)' }} />
            <span>Langkah Perbaikan yang Direkomendasikan</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {cause.solutions.map((step, index) => {
              const isChecked = Boolean(checkedSolutions[index]);
              return (
                <div
                  key={index}
                  className={`solution-item ${isChecked ? 'checked' : ''}`}
                  onClick={() => toggleSolution(index)}
                  role="checkbox"
                  aria-checked={isChecked}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleSolution(index);
                    }
                  }}
                >
                  {isChecked ? (
                    <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <Circle size={18} style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <span
                    style={{
                      fontSize: '0.92rem',
                      textDecoration: isChecked ? 'line-through' : 'none',
                      color: isChecked ? 'var(--text-secondary)' : 'var(--text-primary)',
                    }}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inference Trace */}
      <section className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            gap: '12px',
          }}
          onClick={() => setShowTrace((prev) => !prev)}
        >
          <div>
            <h3 style={{ fontSize: '1.08rem' }}>Rincian Inferensi &amp; Perhitungan Certainty Factor ({cause.id})</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Transparansi aturan yang terpicu dan proses kombinasi nilai CF
            </p>
          </div>
          <button type="button" className="btn btn-ghost" style={{ padding: '6px 10px' }}>
            {showTrace ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>

        {showTrace && (
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Rule</th>
                    <th>Gejala</th>
                    <th>CF Pakar</th>
                    <th>CF User</th>
                    <th>CF Gejala (Pakar × User)</th>
                  </tr>
                </thead>
                <tbody>
                  {matchedRules.map((rule) => (
                    <tr key={rule.ruleId}>
                      <td className="mono">{rule.ruleId}</td>
                      <td>
                        <span className="code-tag" style={{ marginRight: '8px' }}>
                          {rule.symptomId}
                        </span>
                        <span>{rule.symptomQuestion}</span>
                      </td>
                      <td className="mono">{rule.cfPakar.toFixed(2)}</td>
                      <td className="mono">{rule.cfUser.toFixed(2)}</td>
                      <td className="mono" style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
                        {rule.cfGejala.toFixed(4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card-elevated">
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-secondary)' }}>
                Tahapan Kombinasi Sekuensial (<span className="mono">CF_combine = CF1 + CF2 × (1 - CF1)</span>):
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {combineSteps.map((st) => (
                  <div key={st.step} className="mono" style={{ fontSize: '0.82rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Tahap {st.step}:</span> {st.formula} ={' '}
                    <strong style={{ color: 'var(--accent-emerald)' }}>{st.result.toFixed(4)}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Secondary Diagnoses */}
      {secondaryDiagnoses.length > 0 && (
        <section className="card">
          <h3 style={{ fontSize: '1.08rem', marginBottom: '12px' }}>Kemungkinan Penyebab Lainnya</h3>
          <div className="two-col">
            {secondaryDiagnoses.map((item) => (
              <div key={item.cause.id} className="card-elevated">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="code-tag">{item.cause.id}</span>
                    <span className={`badge ${getSeverityBadgeClass(item.cause.severity)}`}>
                      {item.cause.severity}
                    </span>
                  </div>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>
                    {item.percentage}%
                  </span>
                </div>

                <div style={{ fontWeight: 600, marginBottom: '6px' }}>{item.cause.name}</div>
                <div className="progress-track" style={{ height: '6px', marginBottom: '8px' }}>
                  <div className="progress-fill" style={{ width: `${item.percentage}%` }} />
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  {item.cause.summary}
                </p>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Gejala cocok: <span className="mono">{item.matchedRules.map((r) => r.symptomId).join(', ')}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
