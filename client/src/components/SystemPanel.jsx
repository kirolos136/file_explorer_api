import { useEffect, useRef } from 'react';
import { useApi } from '../hooks/useApi';
import styles from './SystemPanel.module.css';

const formatBytes = (bytes) => (bytes / 1024 / 1024 / 1024).toFixed(2) + ' GB';

const animateValue = (el, from, to, duration = 800) => {
  const start = performance.now();
  const frame = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(from + (to - from) * eased).toLocaleString();
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};

const animateBytes = (el, toBytes, duration = 800) => {
  const toGb = toBytes / 1024 / 1024 / 1024;
  const start = performance.now();
  const frame = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (toGb * eased).toFixed(2) + ' GB';
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};

const StatCard = ({ label, value, isBytes = false }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && value !== undefined && value !== null) {
      if (isBytes) {
        animateBytes(ref.current, value);
      } else if (typeof value === 'number') {
        animateValue(ref.current, 0, value);
      } else {
        ref.current.textContent = String(value);
      }
    }
  }, [value, isBytes]);

  return (
    <div className={styles.statCard}>
      <div className={styles.statLabel}>{label}</div>
      <div className={styles.statValue} ref={ref}>0</div>
    </div>
  );
};

export default function SystemPanel() {
  const { data, loading, error, call } = useApi();

  useEffect(() => {
    call('http://localhost:3000/system');
  }, [call]);

  if (loading) {
    return (
      <div className={styles.panel}>
        <div className={styles.header}>
          <h2 className={styles.title}>System Information</h2>
        </div>
        <div className={styles.grid}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.statCard}>
              <div className={`${styles.statLabel} skeleton`} style={{ width: '80px', height: '12px' }} />
              <div className={`${styles.statValue} skeleton`} style={{ width: '120px', height: '32px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.panel}>
        <div className={styles.error}>
          <span>{error}</span>
          <button className={styles.retryBtn} onClick={() => call('http://localhost:3000/system')}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={styles.panel}>
        <div className={styles.empty}>No data yet — click fetch to load</div>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>System Information</h2>
        <button className={styles.refreshBtn} onClick={() => call('http://localhost:3000/system')}>
          Refresh
        </button>
      </div>
      <div className={styles.grid}>
        <StatCard label="Platform" value={data.platform} />
        <StatCard label="Architecture" value={data.arch} />
        <StatCard label="Hostname" value={data.hostname} />
        <StatCard label="CPU Model" value={data.cpu?.[0]?.model || 'Unknown'} />
        <StatCard label="Total Memory" value={data.totalMem} isBytes />
        <StatCard label="Free Memory" value={data.freeMem} isBytes />
      </div>
      {data.cpu && data.cpu.length > 1 && (
        <div className={styles.cpuDetails}>
          <h3 className={styles.sectionTitle}>CPU Cores</h3>
          <div className={styles.cpuGrid}>
            {data.cpu.map((core, i) => (
              <div key={i} className={styles.cpuCard}>
                <div className={styles.cpuCoreLabel}>Core {i}</div>
                <div className={styles.cpuCoreSpeed}>{core.speed} MHz</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}