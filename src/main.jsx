import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/forum/400.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource/nunito/300.css';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/600.css';
import './styles.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
