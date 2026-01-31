import './bootstrap';

import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState('React работает! 🚀');

    return (
        <div style={{
            fontFamily: 'Arial, sans-serif',
            maxWidth: '800px',
            margin: '50px auto',
            padding: '30px',
            backgroundColor: '#f5f5f5',
            borderRadius: '10px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
            <h1 style={{
                color: '#333',
                textAlign: 'center',
                marginBottom: '30px'
            }}>
                Laravel + React ✅
            </h1>

            <div style={{
                backgroundColor: '#fff',
                padding: '20px',
                borderRadius: '8px',
                marginBottom: '20px',
                borderLeft: '4px solid #4CAF50'
            }}>
                <h2 style={{ color: '#4CAF50', marginBottom: '10px' }}>Статус:</h2>
                <p style={{ fontSize: '18px', color: '#666' }}>
                    <strong style={{ color: '#4CAF50' }}>{message}</strong>
                </p>
            </div>

            <div style={{
                backgroundColor: '#fff',
                padding: '20px',
                borderRadius: '8px',
                marginBottom: '20px',
                borderLeft: '4px solid #2196F3'
            }}>
                <h2 style={{ color: '#2196F3', marginBottom: '15px' }}>Тестовый счетчик:</h2>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <button
                        onClick={() => setCount(count - 1)}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: '#f44336',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}
                    >
                        -
                    </button>
                    <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>
                        {count}
                    </span>
                    <button
                        onClick={() => setCount(count + 1)}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: '#4CAF50',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}
                    >
                        +
                    </button>
                </div>
            </div>

            <div style={{
                backgroundColor: '#fff',
                padding: '20px',
                borderRadius: '8px',
                borderLeft: '4px solid #FF9800'
            }}>
                <h2 style={{ color: '#FF9800', marginBottom: '15px' }}>Информация:</h2>
                <ul style={{ color: '#666', lineHeight: '1.8' }}>
                    <li><strong>Laravel:</strong> {window.Laravel?.version || '8.x'}</li>
                    <li><strong>React:</strong> {React.version}</li>
                    <li><strong>Node:</strong> {process.version}</li>
                    <li><strong>Environment:</strong> {import.meta.env.MODE || 'production'}</li>
                </ul>
            </div>
        </div>
    );
}

const container = document.getElementById('app');
const root = createRoot(container);
root.render(<App />);
