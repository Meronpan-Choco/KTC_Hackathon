import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        fontFamily: 'sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        padding: '20px',
        textAlign: 'center',
      }}
    >
      <span
        style={{
          backgroundColor: '#1e293b',
          color: '#38bdf8',
          padding: '4px 12px',
          borderRadius: '9999px',
          fontSize: '14px',
          fontWeight: 'bold',
          marginBottom: '16px',
        }}
      >
        KTC Hackathon
      </span>

      <h1 style={{ fontSize: '2.5rem', margin: '0 0 12px 0' }}>Deployment Successful 🚀</h1>

      <p style={{ color: '#94a3b8', marginBottom: '32px' }}>Vite + React + TypeScript 環境の初期デプロイ確認ページ</p>

      <div
        style={{
          backgroundColor: '#1e293b',
          padding: '24px 32px',
          borderRadius: '12px',
          border: '1px solid #334155',
        }}
      >
        <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#cbd5e1' }}>動作確認用カウンター</p>
        <button
          onClick={() => setCount((c) => c + 1)}
          style={{
            backgroundColor: '#38bdf8',
            color: '#0f172a',
            border: 'none',
            padding: '10px 24px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Click: {count}
        </button>
      </div>
    </div>
  );
}

export default App;
