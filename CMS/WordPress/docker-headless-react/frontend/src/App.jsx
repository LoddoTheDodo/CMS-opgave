import { useEffect, useState } from 'react';

// Henter API-URL fra miljøvariabel sat i docker-compose
const WP_API_URL = import.meta.env.VITE_WP_API || 'http://localhost:8080/wp-json/wp/v2';

export default function App() {
  const [indlaeg, setIndlaeg] = useState([]);
  const [indlaeser, setIndlaeser] = useState(true);
  const [fejl, setFejl] = useState(null);

  useEffect(() => {
    fetch(`${WP_API_URL}/posts?_fields=id,title,excerpt,date&per_page=5`)
      .then((res) => {
        if (!res.ok) throw new Error('Kunne ikke hente indlæg fra WordPress');
        return res.json();
      })
      .then((data) => {
        setIndlaeg(data);
        setIndlaeser(false);
      })
      .catch((err) => {
        setFejl(err.message);
        setIndlaeser(false);
      });
  }, []);

  if (indlaeser) return <p style={styles.info}>Indlæser indlæg...</p>;
  if (fejl)      return <p style={styles.fejl}>Fejl: {fejl}</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.titel}>WordPress Indlæg (via Docker)</h1>
      {indlaeg.length === 0 && <p>Ingen indlæg fundet.</p>}
      {indlaeg.map((post) => (
        <article key={post.id} style={styles.kort}>
          <h2
            style={styles.kortTitel}
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
          <p style={styles.dato}>
            {new Date(post.date).toLocaleDateString('da-DK')}
          </p>
          <div
            style={styles.uddrag}
            dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
          />
        </article>
      ))}
    </div>
  );
}

const styles = {
  container: { maxWidth: '700px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'Arial, sans-serif' },
  titel:     { fontSize: '1.6rem', marginBottom: '1.5rem', borderBottom: '2px solid #222', paddingBottom: '0.5rem' },
  kort:      { marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #eee' },
  kortTitel: { fontSize: '1.2rem', marginBottom: '0.3rem' },
  dato:      { fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' },
  uddrag:    { fontSize: '0.95rem', color: '#444' },
  info:      { textAlign: 'center', marginTop: '3rem', color: '#555' },
  fejl:      { textAlign: 'center', marginTop: '3rem', color: 'red' },
};