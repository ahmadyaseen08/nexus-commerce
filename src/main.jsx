import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { initializeData } from './services/storage';

import './styles/variables.css';
import './styles/reset.css';
import './styles/global.css';
import './styles/utilities.css';

// Seed demo data before the first render so contexts read real data.
initializeData();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
