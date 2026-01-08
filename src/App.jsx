import React from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import Chatbot from './components/Chatbot';

import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ExpenseProvider } from './context/ExpenseContext';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import Chatbot from './components/Chatbot';

const UnauthenticatedApp = () => {
    const { signInWithGoogle } = useAuth();

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Quản Lý Chi Tiêu AI</h1>
                <p>Đăng nhập để bắt đầu quản lý tài chính hiệu quả</p>
                <button onClick={signInWithGoogle} className="login-btn">
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                    Đăng nhập bằng Google
                </button>
            </div>
            <style>{`
                .login-container {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    background: var(--bg-primary);
                }
                .login-card {
                    background: var(--bg-secondary);
                    padding: 3rem;
                    border-radius: 1rem;
                    text-align: center;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                    border: 1px solid rgba(255,255,255,0.05);
                }
                .login-card h1 {
                    margin-bottom: 0.5rem;
                    background: var(--accent-gradient);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .login-card p {
                    color: var(--text-secondary);
                    margin-bottom: 2rem;
                }
                .login-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.75rem;
                    background: white;
                    color: #333;
                    border: none;
                    padding: 0.75rem 1.5rem;
                    border-radius: 0.5rem;
                    font-weight: 500;
                    cursor: pointer;
                    transition: transform 0.2s;
                    width: 100%;
                }
                .login-btn:hover {
                    transform: translateY(-2px);
                }
                .login-btn img {
                    width: 20px;
                    height: 20px;
                }
            `}</style>
        </div>
    );
};

const AuthenticatedApp = () => {
    const { logout, currentUser } = useAuth();

    return (
        <ExpenseProvider>
            <div className="app-container">
                <header className="app-header">
                    <div className="container header-content">
                        <div>
                            <h1>Quản Lý Chi Tiêu AI</h1>
                            <p style={{ color: 'var(--text-secondary)' }}>Xin chào, {currentUser.displayName}</p>
                        </div>
                        <button onClick={logout} className="logout-btn">Đăng xuất</button>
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
          .header-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .logout-btn {
            background: transparent;
            border: 1px solid rgba(255,255,255,0.2);
            color: var(--text-primary);
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            cursor: pointer;
          }
          .logout-btn:hover {
            background: rgba(255,255,255,0.05);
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

const Main = () => {
    const { currentUser } = useAuth();
    return currentUser ? <AuthenticatedApp /> : <UnauthenticatedApp />;
};

function App() {
    return (
        <AuthProvider>
            <Main />
        </AuthProvider>
    );
}

export default App;
