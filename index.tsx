import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Fallback if Flask didn't inject data (e.g. standalone dev)
const initialData = window.FLASK_DATA || {
  email: "guest@comicverse.com",
  comics: []
};

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App serverData={initialData} />
  </React.StrictMode>
);