import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PrintsPage from './PrintsPage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrintsPage />
  </StrictMode>,
);
