import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import styles from './StatusBar.module.css';

export default function StatusBar() {
  const { data, loading, error, call } = useApi();
  const [isOnline, setIsOnline] = useState(null);

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const checkStatus = () => {
    call('http://localhost:3000/system');
  };

  useEffect(() => {
    if (!loading && data) {
      setIsOnline(true);
    } else if (!loading && error) {
      setIsOnline(false);
    }
  }, [loading, data, error]);

  return (
    <header className={styles.statusBar} role="status" aria-live="polite">
      <div className={styles.left}>
        <div className={`${styles.indicator} ${isOnline === true ? styles.online : isOnline === false ? styles.offline : ''}`} />
        <span className={styles.statusText}>
          {isOnline === true ? 'Server Online' : isOnline === false ? 'Server Offline' : 'Checking...'}
        </span>
      </div>
      <div className={styles.right}>
        {isOnline !== null && (
          <span className={styles.lastCheck}>
            Last checked: {new Date().toLocaleTimeString()}
          </span>
        )}
      </div>
    </header>
  );
}