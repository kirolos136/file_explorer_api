import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import styles from './ReadPanel.module.css';

export default function ReadPanel() {
  const { data, loading, error, call } = useApi();
  const [filename, setFilename] = useState('');

  const fetchFile = () => {
    if (!filename.trim()) return;
    call(`http://localhost:3000/read?file=${encodeURIComponent(filename.trim())}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchFile();
  };

  const content = data?.content || '';
  const lines = content.split('\n');

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Read File</h2>
      </div>
      <form className={styles.readForm} onSubmit={handleSubmit}>
        <label className={styles.inputLabel}>Filename</label>
        <div className={styles.inputRow}>
          <input
            type="text"
            className={styles.input}
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            placeholder="e.g. notes.txt"
          />
          <button type="submit" className={styles.readBtn} disabled={!filename.trim()}>
            Read
          </button>
        </div>
      </form>
      {loading && (
        <div className={styles.preview}>
          <div className={`skeleton`} style={{ width: '200px', height: '14px', marginBottom: '8px' }} />
          <div className={`skeleton`} style={{ width: '100%', height: '14px', marginBottom: '8px' }} />
          <div className={`skeleton`} style={{ width: '80%', height: '14px', marginBottom: '8px' }} />
          <div className={`skeleton`} style={{ width: '60%', height: '14px' }} />
        </div>
      )}
      {error && (
        <div className={styles.error}>
          <span>{error}</span>
          <button className={styles.retryBtn} onClick={fetchFile}>Retry</button>
        </div>
      )}
      {!loading && !error && !data && (
        <div className={styles.empty}>
          <p className={styles.emptyIcon}>📄</p>
          <p>No data yet — enter a filename and click Read</p>
        </div>
      )}
      {!loading && !error && data && (
        <div className={styles.fileInfo}>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Filename</span>
            <span className={styles.metaValue}>{data.filename}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Size</span>
            <span className={styles.metaValue}>{data.sizeBytes} bytes</span>
          </div>
        </div>
      )}
      {!loading && !error && data && content && (
        <div className={styles.codeBlock}>
          <div className={styles.lineNumbers}>
            {lines.map((_, i) => (
              <div key={i} className={styles.lineNumber}>{i + 1}</div>
            ))}
          </div>
          <pre className={styles.codeContent}>{content}</pre>
        </div>
      )}
    </div>
  );
}