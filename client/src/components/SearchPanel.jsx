import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import styles from './SearchPanel.module.css';

export default function SearchPanel() {
  const { data, loading, error, call } = useApi();
  const [dir, setDir] = useState('./');
  const [ext, setExt] = useState('.js');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!dir.trim() || !ext.trim()) return;
    call(`http://localhost:3000/search?dir=${encodeURIComponent(dir.trim())}&ext=${encodeURIComponent(ext.trim())}`);
  };

  const files = data?.filesWithSameExt || [];

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Search by Extension</h2>
      </div>
      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>Directory</label>
          <input
            type="text"
            className={styles.input}
            value={dir}
            onChange={(e) => setDir(e.target.value)}
            placeholder="e.g. ./"
          />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>Extension</label>
          <input
            type="text"
            className={styles.input}
            value={ext}
            onChange={(e) => setExt(e.target.value)}
            placeholder="e.g. .js"
          />
        </div>
        <button type="submit" className={styles.searchBtn} disabled={!dir.trim() || !ext.trim()}>
          Search
        </button>
      </form>
      {loading && (
        <div className={styles.results}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`skeleton`} style={{ width: '100%', height: '32px', marginBottom: '8px' }} />
          ))}
        </div>
      )}
      {error && (
        <div className={styles.error}>
          <span>{error}</span>
          <button className={styles.retryBtn} onClick={handleSubmit}>Retry</button>
        </div>
      )}
      {!loading && !error && !data && (
        <div className={styles.empty}>No data yet — enter a directory and extension, then click Search</div>
      )}
      {!loading && !error && data && (
        <div className={styles.resultsHeader}>
          Found {files.length} file{files.length !== 1 ? 's' : ''} with extension{' '}
          <span className={styles.extBadge}>{ext}</span>
        </div>
      )}
      {!loading && !error && data && files.length > 0 && (
        <div className={styles.results}>
          {files.map((file, i) => (
            <div key={i} className={styles.resultRow}>
              <span className={styles.resultIcon}>📄</span>
              <span className={styles.resultName}>{file}</span>
              <span className={styles.extBadge}>{ext}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}