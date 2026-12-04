import { Activity, BookOpen, Cpu, Stethoscope } from 'lucide-react';

export default function Navbar({ activeTab, onNavigate, selectedCount, hasResult }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button className="brand" onClick={() => onNavigate('home')}>
          <div className="brand-icon">
            <Cpu size={20} />
          </div>
          <div>
            <div className="brand-title">Sistem Pakar PC Gaming</div>
            <div className="brand-subtitle">Diagnosis Penurunan FPS &amp; Bottleneck Performa</div>
          </div>
        </button>

        <nav className="nav-tabs" aria-label="Navigasi Utama">
          <button
            className={`nav-tab ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            <Activity size={16} />
            <span>Beranda</span>
          </button>

          <button
            className={`nav-tab ${activeTab === 'diagnosis' || activeTab === 'result' ? 'active' : ''}`}
            onClick={() => onNavigate(hasResult && activeTab === 'result' ? 'result' : 'diagnosis')}
          >
            <Stethoscope size={16} />
            <span>Konsultasi</span>
            {selectedCount > 0 && <span className="nav-badge">{selectedCount}</span>}
          </button>

          <button
            className={`nav-tab ${activeTab === 'knowledge' ? 'active' : ''}`}
            onClick={() => onNavigate('knowledge')}
          >
            <BookOpen size={16} />
            <span>Basis Pengetahuan</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
