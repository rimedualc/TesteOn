'use client';

import { useState, useEffect } from 'react';

interface ContadorData {
  contador: number;
  mensagem: string;
}

export default function Home() {
  const [contador, setContador] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  const buscarContador = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${apiUrl}/api/contador`);
      if (!response.ok) {
        throw new Error('Erro ao buscar contador');
      }
      const data: ContadorData = await response.json();
      setContador(data.contador);
    } catch (err) {
      setError('Não foi possível conectar ao backend. Verifique se o servidor está rodando.');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    buscarContador();
  }, []);

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '3rem',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        textAlign: 'center',
        maxWidth: '500px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '1rem',
          color: '#333',
          fontWeight: 'bold'
        }}>
          🎯 Contador de Visitas
        </h1>
        
        <div style={{
          fontSize: '5rem',
          fontWeight: 'bold',
          color: '#667eea',
          margin: '2rem 0',
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
        }}>
          {loading ? '...' : contador}
        </div>

        {error && (
          <div style={{
            background: '#fee',
            color: '#c33',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem',
            fontSize: '0.9rem'
          }}>
            ⚠️ {error}
          </div>
        )}

        <button
          onClick={buscarContador}
          disabled={loading}
          style={{
            background: loading ? '#ccc' : '#667eea',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            fontSize: '1.1rem',
            borderRadius: '10px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
          }}
          onMouseOver={(e) => {
            if (!loading) {
              e.currentTarget.style.background = '#5568d3';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseOut={(e) => {
            if (!loading) {
              e.currentTarget.style.background = '#667eea';
              e.currentTarget.style.transform = 'translateY(0)';
            }
          }}
        >
          {loading ? 'Carregando...' : '🔄 Atualizar Contador'}
        </button>

        <p style={{
          marginTop: '2rem',
          color: '#666',
          fontSize: '0.9rem'
        }}>
          Cada vez que você atualiza, o contador aumenta! 🚀
        </p>
      </div>
    </main>
  );
}

