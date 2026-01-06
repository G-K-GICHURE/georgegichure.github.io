import React from 'react';
import { createRoot } from 'react-dom/client';
import Portfolio from './components/Portfolio';
import './styles.css';

const container = document.getElementById('root')!;
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
);
