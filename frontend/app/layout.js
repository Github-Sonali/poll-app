export const metadata = { title: "Live Poll App " };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          maxWidth: 800,
          margin: "0 auto",
          padding: 16,
        }}
      >
        <h1 style={{ marginBottom: 8 }}>🗳️ Live Poll App</h1>
        <p style={{ marginTop: 0, color: "#555" }}>
          Create polls, share links, and see results in real-time.
        </p>
        <hr style={{ margin: "16px 0" }} />
        {children}
      </body>
    </html>
  );
}
