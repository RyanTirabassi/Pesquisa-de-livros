import React, { useState } from "react";
import "./App.css";

function App() {
  const [isbn, setIsbn] = useState("");
  const [livro, setLivro] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Função para buscar livro pelo ISBN
  const buscarLivro = async () => {
    if (!isbn.trim()) {
      setError("Digite um ISBN válido");
      return;
    }

    setLoading(true);
    setError("");
    setLivro(null);

    try {
      const apiUrl = process.env.REACT_APP_API_URL;
      const response = await fetch(`${apiUrl}/${isbn}`);

      if (!response.ok) {
        throw new Error("Livro não encontrado");
      }

      const data = await response.json();
      setLivro(data);
    } catch (err) {
      setError("Livro não encontrado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App" style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h1>Pesquisa de Livro</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Digite o ISBN"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          style={{ padding: "8px", width: "70%", marginRight: "10px" }}
        />
        <button onClick={buscarLivro} disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {livro && (
        <div style={{ textAlign: "left" }}>
          <h2>{livro.title}</h2>
          <p>
            <strong>Autores:</strong>{" "}
            {livro.authors ? livro.authors.join(", ") : "Não informado"}
          </p>
          <p>
            <strong>Sinopse:</strong>{" "}
            {livro.synopsis || "Sem sinopse disponível"}
          </p>
          <p>
            <strong>Assuntos:</strong>{" "}
            {livro.subjects ? livro.subjects.join(", ") : "Não informado"}
          </p>
          <p>
            <strong>Editora:</strong> {livro.publisher || "Não informado"}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;

