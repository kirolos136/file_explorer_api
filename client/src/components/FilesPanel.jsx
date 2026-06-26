import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import styles from './FilesPanel.module.css';

const FILE_ICONS = {
  '.js': '🟨',
  '.ts': '🟦',
  '.jsx': '🟩',
  '.tsx': '🟩',
  '.json': '⬜',
  '.css': '🟪',
  '.html': '🟧',
  '.md': '📝',
  '.txt': '📄',
  '.yml': '📋',
  '.yaml': '📋',
  '.env': '🔒',
  '.gitignore': '🚫',
  'default': '📄',
};

const getFileIcon = (file) => {
  if (file.isDirectory) return '📁';
  return FILE_ICONS[file.extension] || FILE_ICONS.default;
};

const formatSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
};

const FileRow = ({ file }) => (
  <div className={`${styles.fileRow} ${file.isDirectory ? styles.dir : ''}`}>
    <span className={styles.fileIcon}>{getFileIcon(file)}</span>
    <span className={styles.fileName}>{file.name}</span>
    <span className={styles.fileSize}>{formatSize(file.sizeBytes)}</span>
    {file.extension && (
      <span className={styles.fileExt}>{file.extension}</span>
    )}
  </div>
);

export default function FilesPanel() {
  const { data, loading, error, call } = useApi();
  const [dir, setDir] = useState('./');

  const fetchFiles = () => {
    call(`http://localhost:3000/files?dir=${encodeURIComponent(dir)}`);
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchFiles();
  };

  const files = Array.isArray(data) ? data : [];
  const dirs = files.filter((f) => f.isDirectory);
  const fileItems = files.filter((f) => !f.isDirectory);

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>File Explorer</h2>
      </div>
      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <label className={styles.inputLabel}>Directory Path</label>
        <div className={styles.inputRow}>
          <input
            type="text"
            className={styles.input}
            value={dir}
            onChange={(e) => setDir(e.target.value)}
            placeholder="Enter directory path..."
          />
          <button type="submit" className={styles.goBtn}>Go</button>
        </div>
      </form>
      {loading && (
        <div className={styles.list}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.fileRow}>
              <span className="skeleton" style={{ width: '20px', height: '20px' }} />
              <span className="skeleton" style={{ flex: 1, height: '16px' }} />
            </div>
          ))}
        </div>
      )}
      {error && (
        <div className={styles.error}>
          <span>{error}</span>
          <button className={styles.retryBtn} onClick={fetchFiles}>Retry</button>
        </div>
      )}
      {!loading && !error && files.length === 0 && (
        <div className={styles.empty}>No data yet — click fetch to load</div>
      )}
      {!loading && !error && files.length > 0 && (
        <div className={styles.list}>
          <div className={styles.listHeader}>
            <span className={styles.colName}>Name</span>
            <span className={styles.colSize}>Size</span>
            <span className={styles.colExt}>Type</span>
          </div>
          {dirs.map((file, i) => (
            <FileRow key={`dir-${i}`} file={file} />
          ))}
          {fileItems.map((file, i) => (
            <FileRow key={`file-${i}`} file={file} />
          ))}
        </div>
      )}
    </div>
  );
}