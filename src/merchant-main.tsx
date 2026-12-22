import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/global.css';
import { MerchantApp } from '@/pages/MerchantApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MerchantApp />
  </StrictMode>
);
