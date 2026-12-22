import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/global.css';
import { BuyerApp } from '@/pages/BuyerApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BuyerApp />
  </StrictMode>
);
document.getElementById('boot-shell-css')?.remove();
