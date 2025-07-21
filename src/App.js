import React from 'react';
import Chatbot from './components/Chatbot';
import './styles.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>AsekosiGo ChartBot Assistant</h1>
      </header>
      <main className="app-main">
        <Chatbot />
      </main>
    </div>
  );
}

export default App;