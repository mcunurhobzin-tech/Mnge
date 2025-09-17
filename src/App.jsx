import './index.css';

function App() {
  return (
    <div className="container">
      <header>
        <img src="/logo.png" alt="Logo" className="logo" />
        <h1>Noctourism Scroll Pack</h1>
        <p>
          Download or preview the Noctourism Scroll Pack PDF below.<br/>
          This resource is provided for your reference and enjoyment.
        </p>
      </header>
      <main>
        <a
          href="/Noctourism_Scroll_Pack.pdf"
          className="download-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          📄 Download PDF
        </a>
        <div className="pdf-preview">
          <iframe
            src="/Noctourism_Scroll_Pack.pdf"
            title="Noctourism Scroll Pack Preview"
            width="100%"
            height="600"
            style={{ border: "1px solid #ccc", borderRadius: "8px" }}
          ></iframe>
        </div>
      </main>
      <footer>
        <small>
          &copy; {new Date().getFullYear()} Mnge | Powered by VALR, Tyme Bank, and MetaMask integrations
        </small>
      </footer>
    </div>
  );
}

export default App;