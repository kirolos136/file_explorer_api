import { useState } from 'react';
import Sidebar from './components/Sidebar';
import StatusBar from './components/StatusBar';
import SystemPanel from './components/SystemPanel';
import FilesPanel from './components/FilesPanel';
import ReadPanel from './components/ReadPanel';
import SearchPanel from './components/SearchPanel';
import StatsPanel from './components/StatsPanel';
import styles from './App.module.css';

const panels = {
  system: SystemPanel,
  files: FilesPanel,
  read: ReadPanel,
  search: SearchPanel,
  stats: StatsPanel,
};

export default function App() {
  const [activePanel, setActivePanel] = useState('system');

  const PanelComponent = panels[activePanel];

  return (
    <div className={styles.app}>
      <Sidebar activePanel={activePanel} setActivePanel={setActivePanel} />
      <div className={styles.main}>
        <StatusBar />
        <main className={styles.content}>
          <PanelComponent />
        </main>
      </div>
    </div>
  );
}