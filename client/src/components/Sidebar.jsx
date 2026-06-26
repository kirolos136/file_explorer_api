import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { id: 'system', label: 'System', icon: '⚙' },
  { id: 'files', label: 'Files', icon: '📁' },
  { id: 'read', label: 'Read File', icon: '📄' },
  { id: 'search', label: 'Search', icon: '🔍' },
  { id: 'stats', label: 'Stats', icon: '📊' },
];

export default function Sidebar({ activePanel, setActivePanel }) {
  return (
    <aside className={styles.sidebar} role="navigation" aria-label="Main navigation">
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🖥</span>
        <span className={styles.logoText}>Explorer</span>
      </div>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                className={`${styles.navItem} ${activePanel === item.id ? styles.active : ''}`}
                onClick={() => setActivePanel(item.id)}
                aria-current={activePanel === item.id ? 'page' : undefined}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.footer}>
        <span className={styles.version}>v1.0.0</span>
      </div>
    </aside>
  );
}