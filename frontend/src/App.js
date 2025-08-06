import React, { useState, useEffect } from "react";
import BookForm from "./components/BookForm/BookForm.js";
import BookCard from "./components/BookCard/BookCard.js";

const BASE_URL = "/api/books"; // Usa proxy configurado no package.json

export default function App() {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [livroEditando, setLivroEditando] = useState(null); // ⬅️ novo

  useEffect(() => {
    fetch(BASE_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao carregar livros");
        return res.json();
      })
      .then((data) => {
        setLivros(data);
        setCarregando(false);
      })
      .catch((err) => {
        setErro(err.message);
        setCarregando(false);
      });
  }, []);

  function adicionarLivro(novoLivro) {
    fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoLivro),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao salvar livro");
        return res.json();
      })
      .then((livroCriado) => {
        setLivros((prev) => [livroCriado, ...prev]);
      })
      .catch((err) => alert(err.message));
  }

  // ⬇️ NOVA função de atualização
  function atualizarLivro(livroAtualizado) {
    fetch(`${BASE_URL}/${livroAtualizado.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(livroAtualizado),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao atualizar livro");
        return res.json();
      })
      .then((dadosAtualizados) => {
        setLivros((prev) =>
          prev.map((livro) =>
            livro.id === dadosAtualizados.id ? dadosAtualizados : livro
          )
        );
        setLivroEditando(null); // sair do modo edição
      })
      .catch((err) => alert(err.message));
  }

  function removerLivro(id) {
    fetch(`${BASE_URL}/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao deletar livro");
        setLivros((prev) => prev.filter((livro) => livro.id !== id));
      })
      .catch((err) => alert(err.message));
  }

  if (carregando) return <p>Carregando livros...</p>;
  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <>
      <BookForm
        onSubmit={livroEditando ? atualizarLivro : adicionarLivro}
        livroEditando={livroEditando}
        cancelarEdicao={() => setLivroEditando(null)}
      />
      {livros.length === 0 && (
        <p style={{ textAlign: "center" }}>Nenhum livro cadastrado ainda.</p>
      )}
      {livros.map((livro) => (
        <BookCard
          key={livro.id}
          livro={livro}
          onDelete={removerLivro}
          onEdit={() => setLivroEditando(livro)}
        />
      ))}
    </>
  );
}
