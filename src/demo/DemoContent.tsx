// A stand-in prototype so the demo isn't a blank white box. It uses 100%
// dimensions (not 100vw) — same constraint a real prototype would respect.

export function DemoContent() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(160deg, #f4f4f5 0%, #d4d4d8 100%)',
        color: '#18181b',
        fontFamily: 'inherit',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
      }}
    >
      <div style={{ padding: '60px 24px 24px' }}>
        <p style={{ margin: 0, fontSize: 12, opacity: 0.6 }}>Demo prototype</p>
        <h1 style={{ margin: '4px 0 0', fontSize: 28, fontWeight: 600 }}>
          Hello, client.
        </h1>
        <p style={{ margin: '12px 0 0', fontSize: 14, lineHeight: 1.5 }}>
          Replace this with your real prototype. It renders inside a fixed-size
          container that matches the selected device.
        </p>
      </div>
      <div style={{ padding: '0 24px', display: 'grid', gap: 12 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            style={{
              padding: 16,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(0,0,0,0.06)',
              fontSize: 14,
            }}
          >
            Card {i + 1}
          </div>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <div
        style={{
          padding: 24,
          textAlign: 'center',
          fontSize: 12,
          opacity: 0.5,
        }}
      >
        Resize the window below 789px to see the responsive mode.
      </div>
    </div>
  )
}
