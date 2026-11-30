import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProvider } from './contexts/AppContext';
import { MainDashboard } from './pages/MainDashboard';
import { FloatingCompanionApp } from './components/FloatingCompanionApp';
import './styles/index.css';

const isCompanionWindow = window.location.search.includes('window=companion');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isCompanionWindow ? (
      <FloatingCompanionApp />
    ) : (
      <AppProvider>
        <MainDashboard />
      </AppProvider>
    )}
  </React.StrictMode>
);
