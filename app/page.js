export default function Page() {
  return (
    <div style={{
      padding: '40px',
      textAlign: 'center',
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
        Welcome to Salaty
      </h1>
      <p style={{ fontSize: '20px', color: '#666' }}>
        Your prayer times and Qibla direction companion
      </p>
    </div>
  );
}
