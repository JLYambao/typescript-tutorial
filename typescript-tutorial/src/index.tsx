import React from 'react';
import ReactDOM from 'react-dom/client';
// Suppress TypeScript error for side-effect CSS import when no type declarations exist
// @ts-ignore: Implicit any for CSS module
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
