import { useEffect, useRef } from 'react';
import { useApi } from '../hooks/useApi';
import styles from './StatsPanel.module.css';

const animateValue = (element, start, end, duration = 1200) => {
  const startTime = performance.now();
  const animate = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (end - start) * eased);
    element.textContent = current.toLocaleString();
    if (progress < 1) requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
};

export default function StatsPanel() {
  const { data, loading, error, call } = useApi();
  const counterRef = useRef(null);
  const prevValueRef = useRef(0);

  const fetchStats = () => {
    call('http://localhost:3000/stats');
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (data && counterRef.current) {
      const newValue = data.totalRequests || 0;
      animateValue(counterRef.current, prevValueRef.current, newValue);
      prevValueRef.current = newValue;
    }
  }, [data]);

  if (loading && !data) {
    return (
      <div className={styles.panel}>
        <div className={styles.header}>
          <h2 className={styles.title}>Server Stats</h2>
        </div>
        <div className={styles.statCard}>
          <div className={`skeleton`} style={{ width: '100px', height: '14px', margin: '0 auto 16px' }} />
          <div className={`skeleton`} style={{ width: '150px', height: '48px', margin: '0 auto' }} />
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className={styles.panel}>
        <div className={styles.header}>
          <h2 className={styles.title}>Server Stats</h2>
        </div>
        <div className={styles.error}>
          <span>{error}</span>
          <button className={styles.retryBtn} onClick={fetchStats}>Retry</button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={styles.panel}>
        <div className={styles.header}>
          <h2 className={styles.title}>Server Stats</h2>
        </div>
        <div className={styles.empty}>No data yet — click fetch to load</div>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Server Stats</h2>
        <div className={styles.badge}>Auto-refresh every 5s</div>
      </div>
      <div className={styles.statCard}>
        <div className={styles.statLabel}>Total Requests</div>
        <div className={styles.statValue} ref={counterRef}>0</div>
        {data.uptime !== undefined && (
          <div className={styles.uptime}>
            Server uptime: {Math.floor(data.uptime / 60)} min {Math.floor(data.uptime % 60)}s
          </div>
        )}
      </div>
      {loading && (
        <div className={styles.refreshing}>Refreshing...</div>
      )}
    </div>
  );
}