import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

window.onerror = function(message, source, lineno, colno, error) {
  document.body.innerHTML = `<div style="color:red; padding:20px; font-size:18px;">
    <h2>Runtime Error!</h2>
    <p>${message}</p>
    <p>${source}:${lineno}:${colno}</p>
    <pre>${error ? error.stack : ''}</pre>
  </div>`;
};
window.onunhandledrejection = function(event) {
  document.body.innerHTML = `<div style="color:red; padding:20px; font-size:18px;">
    <h2>Unhandled Promise Rejection!</h2>
    <p>${event.reason}</p>
  </div>`;
};

import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{color: 'red', padding: '20px', backgroundColor: 'black', minHeight: '100vh', zIndex: 9999, position: 'relative'}}>
          <h2>React Render Error!</h2>
          <p>{this.state.error && this.state.error.toString()}</p>
          <pre style={{whiteSpace: 'pre-wrap'}}>{this.state.errorInfo && this.state.errorInfo.componentStack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
