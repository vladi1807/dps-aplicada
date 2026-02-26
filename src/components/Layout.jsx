function Layout({ children }) {
  return (
    <div>
      <header style={{ background: "#222", color: "white", padding: "10px" }}>
        Mi Aplicación
      </header>

      <main style={{ padding: "20px" }}>
        {children}
      </main>

      <footer style={{ background: "#eee", padding: "10px" }}>
        © 2026
      </footer>
    </div>
  );
}

export default Layout;