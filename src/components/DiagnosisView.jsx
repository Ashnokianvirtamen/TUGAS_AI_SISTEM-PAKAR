import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { SYMPTOMS, SYMPTOM_CATEGORIES, USER_CERTAINTY_LEVELS } from '../data/knowledgeBase';

export default function DiagnosisView({ answers, onChangeAnswer, onReset, onSubmit }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryMap = useMemo(
    () => Object.fromEntries(SYMPTOM_CATEGORIES.map((c) => [c.id, c.label])),
    []
  );

  const filteredSymptoms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYMPTOMS.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.question.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  const selectedCount = useMemo(
    () => Object.values(answers).filter((val) => val > 0).length,
    [answers]
  );

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '1.65rem', marginBottom: '6px' }}>Konsultasi Diagnosa Penurunan FPS</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
          Pilih tingkat keyakinan untuk setiap gejala yang Anda alami saat bermain game. Gejala yang tidak dialami dapat
          dibiarkan pada pilihan <strong>Tidak</strong>.
        </p>
      </div>

      <div className="filter-bar">
        <div className="pill-group">
          <button
            className={`pill ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            Semua ({SYMPTOMS.length})
          </button>
          {SYMPTOM_CATEGORIES.map((cat) => {
            const count = SYMPTOMS.filter((s) => s.category === cat.id).length;
            return (
              <button
                key={cat.id}
                className={`pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="search-input-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Cari kode atau gejala..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="symptom-list">
        {filteredSymptoms.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Tidak ada gejala yang cocok dengan filter pencarian Anda.
          </div>
        ) : (
          filteredSymptoms.map((symptom) => {
            const currentValue = answers[symptom.id] ?? 0;
            const isSelected = currentValue > 0;

            return (
              <div key={symptom.id} className={`symptom-card ${isSelected ? 'selected' : ''}`}>
                <div>
                  <div className="symptom-meta">
                    <span className="code-tag">{symptom.id}</span>
                    <span className="category-tag">{categoryMap[symptom.category]}</span>
                  </div>
                  <div className="symptom-question">{symptom.question}</div>
                  <div className="symptom-hint">{symptom.hint}</div>
                </div>

                <div className="cf-selector" role="group" aria-label={`Tingkat keyakinan ${symptom.id}`}>
                  {USER_CERTAINTY_LEVELS.map((level) => {
                    const isActive = currentValue === level.value;
                    let activeClass = '';
                    if (isActive) {
                      activeClass = level.value === 0 ? 'active-zero' : 'active-positive';
                    }

                    return (
                      <button
                        key={level.value}
                        type="button"
                        title={`${level.label} (${level.description})`}
                        className={`cf-btn ${activeClass}`}
                        onClick={() => onChangeAnswer(symptom.id, level.value)}
                      >
                        {level.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="sticky-action-bar">
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
            <span className="mono" style={{ color: 'var(--accent-emerald)' }}>
              {selectedCount}
            </span>{' '}
            dari {SYMPTOMS.length} gejala dipilih
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Skala CF User: 0.2 (Kurang Yakin) hingga 1.0 (Pasti Dialami)
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost" onClick={onReset} disabled={selectedCount === 0}>
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>

          <button type="button" className="btn btn-primary" onClick={onSubmit} disabled={selectedCount === 0}>
            <span>Analisis &amp; Diagnosa</span>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
