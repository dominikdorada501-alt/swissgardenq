import Head from 'next/head';
import { useState } from 'react';
import sampleAds from '../data/sampleAds.json';

export default function Home() {
  const [ads, setAds] = useState(sampleAds);

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: '40px', backgroundColor: '#f9fdf9', minHeight: '100vh' }}>
      <Head>
        <title>SwissGarden 🌿</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ color: '#1f8f3e', margin: 0, fontSize: '2.5rem' }}>SwissGarden 🌿</h1>
        <p style={{ marginTop: '8px', marginBottom: 0, color: '#3b3b3b', fontSize: '1.2rem' }}>
          Panel do zarządzania ogłoszeniami ogrodniczymi – wersja demo
        </p>
      </header>

      <main>
        <section>
          <h2 style={{ color: '#2f9e4a', fontSize: '1.8rem', marginBottom: '16px' }}>Ogłoszenia</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {ads.map(ad => (
              <li key={ad.id} style={{ marginBottom: '20px', padding: '16px', borderRadius: '10px', background: 'white', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
                <strong style={{ fontSize: '1.1rem', color: '#1f8f3e' }}>{ad.title}</strong>
                <div style={{ fontSize: '0.9rem', color: '#555', marginTop: '4px' }}>{ad.location} — {ad.type}</div>
                <div style={{ fontSize: '1rem', marginTop: '6px', color: '#333' }}>{ad.description}</div>
              </li>
            ))}
          </ul>

          <button
            onClick={() => alert('Dodawanie ogłoszeń dostępne w pełnej wersji')}
            style={{
              marginTop: '20px',
              padding: '12px 20px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              background: '#2f9e4a',
              color: 'white',
              fontWeight: 600,
              fontSize: '1rem',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => (e.target.style.background = '#267f3d')}
            onMouseOut={e => (e.target.style.background = '#2f9e4a')}
          >
            ➕ Dodaj nowe ogłoszenie
          </button>
        </section>
      </main>
    </div>
  );
}
