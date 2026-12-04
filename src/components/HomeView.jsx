import { ArrowRight, BookOpen, Cpu, Flame, HardDrive, Play, Zap } from 'lucide-react';
import { CAUSES, RULES, SYMPTOMS } from '../data/knowledgeBase';

const PRESET_SCENARIOS = [
  {
    id: 'thermal',
    title: 'Simulasi: Overheating / Thermal Throttling',
    description: 'Suhu CPU/GPU > 85°C, FPS turun setelah 15 menit, kipas bising.',
    icon: Flame,
    answers: { G01: 1.0, G02: 0.8, G03: 0.8, G15: 0.6 },
  },
  {
    id: 'ram',
    title: 'Simulasi: RAM Penuh & Stuttering',
    description: 'RAM 95%+, patah-patah saat pindah area, aplikasi background banyak.',
    icon: HardDrive,
    answers: { G07: 1.0, G08: 0.8, G09: 0.6, G17: 0.8 },
  },
  {
    id: 'driver',
    title: 'Simulasi: Konflik Driver GPU',
    description: 'FPS turun setelah update Windows/driver, muncul glitch/driver crash.',
    icon: Zap,
    answers: { G10: 0.8, G11: 1.0, G12: 0.6 },
  },
];

export default function HomeView({ onStartDiagnosis, onRunPreset, onOpenKnowledge }) {
  return (
    <div>
      <section className="hero">
        <div className="card">
          <span className="badge badge-emerald">
            <Cpu size={14} />
            <span>Forward Chaining &amp; Certainty Factor</span>
          </span>

          <h1 className="hero-title">
            Sistem Pakar Diagnosa Penurunan FPS PC Gaming
          </h1>

          <p className="hero-desc">
            Identifikasi akar penyebab frame rate drop, micro-stutter, dan performa gaming tidak stabil secara
            terstruktur. Pilih gejala yang Anda amati beserta tingkat keyakinannya untuk mendapatkan diagnosis akurat
            lengkap dengan jejak perhitungan dan langkah perbaikan.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onStartDiagnosis}>
              <span>Mulai Konsultasi Diagnosa</span>
              <ArrowRight size={17} />
            </button>

            <button className="btn btn-secondary" onClick={onOpenKnowledge}>
              <BookOpen size={17} />
              <span>Lihat Basis Pengetahuan</span>
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-value">{SYMPTOMS.length}</div>
              <div className="stat-label">Gejala Terdaftar</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{CAUSES.length}</div>
              <div className="stat-label">Kategori Penyebab</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{RULES.length}</div>
              <div className="stat-label">Aturan Inferensi (IF-THEN)</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>Uji Cepat Skenario Kasus</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
              Ingin langsung melihat cara kerja mesin inferensi? Pilih salah satu simulasi kasus di bawah ini.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {PRESET_SCENARIOS.map((preset) => {
                const Icon = preset.icon;
                return (
                  <button
                    key={preset.id}
                    className="card-elevated"
                    style={{
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      color: 'var(--text-primary)',
                    }}
                    onClick={() => onRunPreset(preset.answers)}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <div
                        style={{
                          padding: '8px',
                          borderRadius: '8px',
                          background: 'var(--accent-emerald-soft)',
                          color: 'var(--accent-emerald)',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '2px' }}>
                          {preset.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          {preset.description}
                        </div>
                      </div>
                    </div>
                    <Play size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: '10px',
              background: 'rgba(56, 189, 248, 0.08)',
              border: '1px solid rgba(56, 189, 248, 0.22)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            <strong style={{ color: '#7dd3fc' }}>Rumus Certainty Factor:</strong>{' '}
            <span className="mono">CF(H,E) = CF_pakar × CF_user</span>, lalu digabung dengan{' '}
            <span className="mono">CF_combine = CF1 + CF2 × (1 - CF1)</span>.
          </div>
        </div>
      </section>

      <section className="three-col">
        <div className="card">
          <div className="code-tag" style={{ display: 'inline-block', marginBottom: '10px' }}>
            01 / INPUT GEJALA
          </div>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>Observasi Kondisi PC</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Pilih gejala penurunan FPS dari 5 kategori mulai dari suhu, beban CPU/GPU, RAM/VRAM, storage, hingga
            pengaturan grafis game.
          </p>
        </div>

        <div className="card">
          <div className="code-tag" style={{ display: 'inline-block', marginBottom: '10px' }}>
            02 / FORWARD CHAINING
          </div>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>Penelusuran Aturan &amp; CF</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Mesin inferensi mencocokkan fakta gejala terhadap 30 aturan pakar dan menghitung bobot keyakinan secara
            transparan.
          </p>
        </div>

        <div className="card">
          <div className="code-tag" style={{ display: 'inline-block', marginBottom: '10px' }}>
            03 / SOLUSI TERARAH
          </div>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>Rekomendasi Perbaikan</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Dapatkan peringkat penyebab paling dominan, daftar alat monitoring yang disarankan, serta checklist langkah
            perbaikan.
          </p>
        </div>
      </section>
    </div>
  );
}
