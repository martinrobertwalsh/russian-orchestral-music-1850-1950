import {initMenuModalReturn} from './lib/menuModalReturn';
import {initComposerHistory} from './utils/composerHistory';
import {initPageLoadRecovery} from './lib/pageLoadRecovery';
import {initModalScrollLock} from './lib/modalScrollLock';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {initAnalytics} from './lib/analytics';

initPageLoadRecovery();
initAnalytics();
initComposerHistory();
initModalScrollLock();
initMenuModalReturn();

createRoot(document.getElementById('root')!).render(<App />);
