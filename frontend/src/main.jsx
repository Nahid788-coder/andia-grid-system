import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { CursorProvider } from './context/CursorContext.jsx';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <HashRouter>
            <AuthProvider>
                <CursorProvider>
                    <App />
                    <Toaster
                        position="bottom-right"
                        toastOptions={{
                            style: {
                                background: '#0e0e0e',
                                color: '#FAFF00',
                                border: '1px solid #FAFF00',
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: 12,
                                fontWeight: 600,
                                letterSpacing: 0.5,
                                borderRadius: 0,
                                padding: '14px 18px',
                            },
                        }}
                    />
                </CursorProvider>
            </AuthProvider>
        </HashRouter>
    </StrictMode>
);
