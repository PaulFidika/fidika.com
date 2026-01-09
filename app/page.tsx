export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      background: '#0a0a0a',
      color: 'white',
      padding: '2rem',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        maxWidth: '600px',
        textAlign: 'center',
      }}>
        <p style={{
          fontSize: '0.875rem',
          textTransform: 'uppercase',
          letterSpacing: '0.3em',
          color: '#888',
          margin: 0,
        }}>
          Denver, Colorado
        </p>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
          fontWeight: 700,
          margin: 0,
          letterSpacing: '-0.02em',
          lineHeight: 1,
        }}>
          Paul Fidika
        </h1>

        <div style={{
          width: '60px',
          height: '2px',
          background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
          margin: '0.5rem 0',
        }} />

        <p style={{
          fontSize: '1.25rem',
          color: '#ccc',
          margin: 0,
          fontWeight: 300,
        }}>
          DJ &amp; Producer
        </p>

        <div style={{
          marginTop: '2rem',
          padding: '1.5rem 2.5rem',
          border: '1px solid #333',
          borderRadius: '4px',
          background: 'rgba(255,255,255,0.02)',
        }}>
          <p style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: '#666',
            margin: '0 0 0.5rem 0',
          }}>
            Club Bookings
          </p>
          <p style={{
            fontSize: '1.5rem',
            fontWeight: 600,
            margin: '0 0 0.25rem 0',
          }}>
            $150
          </p>
          <p style={{
            fontSize: '0.875rem',
            color: '#888',
            margin: 0,
          }}>
            per 60 min set
          </p>
        </div>

        <a
          href="mailto:paul@fidika.com"
          style={{
            marginTop: '1.5rem',
            padding: '1rem 2rem',
            background: 'white',
            color: '#0a0a0a',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '0.875rem',
            letterSpacing: '0.05em',
            transition: 'opacity 0.2s',
          }}
        >
          CONTACT FOR BOOKING
        </a>

        <p style={{
          marginTop: '0.5rem',
          fontSize: '0.875rem',
          color: '#666',
        }}>
          paul@fidika.com
        </p>
      </div>
    </main>
  )
}
