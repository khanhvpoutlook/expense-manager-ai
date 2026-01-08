import React from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import Chatbot from './components/Chatbot';

function App() {
    return (
        <ExpenseProvider>
            <div className="app-container">
                <header className="app-header">
                    <div className="container">
                        <h1>Quản Lý Chi Tiêu AI</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Quản lý tài chính với sự hỗ trợ của AI</p>
                    </div>
                </header>

                <main className="container main-content">
                    <div className="grid-layout">
                        <div className="main-column">
                            <Dashboard />
                        </div>
                        <div className="sidebar-column">
                            <ExpenseForm />
                        </div>
                    </div>
                </main>

                <Chatbot />

                <style>{`
          .app-container {
            min-height: 100vh;
            padding-bottom: 4rem;
          }
          .app-header {
            background: var(--bg-secondary);
            padding: 2rem 0;
            border-bottom: 1px solid rgba(255,255,255,0.05);
            margin-bottom: 2rem;
          }
          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1.5rem;
          }
          h1 {
            background: var(--accent-gradient);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-size: 2rem;
            margin-bottom: 0.5rem;
          }
          .grid-layout {
            display: grid;
            grid-template-columns: 1fr 350px;
            gap: 2rem;
          }
          @media (max-width: 900px) {
            .grid-layout {
              grid-template-columns: 1fr;
            }
          }
        `}</style>
            </div>
        </ExpenseProvider>
    );
}

export default App;
