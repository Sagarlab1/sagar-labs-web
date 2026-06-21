import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import PitchDeck from './components/PitchDeck.tsx';
import './index.css';

const isPitch = window.location.pathname === '/investors' || window.location.search.includes('pitch=true');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isPitch ? <PitchDeck language="en" /> : <App />}
  </StrictMode>,
);
