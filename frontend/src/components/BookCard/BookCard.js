import React from "react";
import styled from "styled-components";

const Card = styled.div`
  align-items: flex-start;
  background-color: #fff;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
  border-radius: 10px;
  display: flex;
  margin: 1rem auto;
  max-width: 600px;
  padding: 20px;
  justify-content: space-between;
  width: 100%;
  gap: 20px;
`;

const ImgLivro = styled.img`
  width: 150px;
  border-radius: 6px;
  object-fit: cover;
`;

const Conteudo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Titulo = styled.h2`
  color: #002f52;
  font-size: 22px;
  margin: 0 0 8px 0;
`;

const Subtitulo = styled.h4`
  color: #005a87;
  font-weight: bold;
  margin: 8px 0;
`;

const Texto = styled.p`
  color: #444;
  max-width: 100%;
  margin: 4px 0;
`;

const BotaoRemover = styled.button`
  background-color: #eb9b00;
  color: #fff;
  padding: 10px 0;
  font-size: 16px;
  border: none;
  font-weight: 900;
  width: 150px;
  border-radius: 6px;
  margin-top: auto;
  cursor: pointer;

  &:hover {
    background-color: #c57a00;
  }
  `

  const BotaoEditar = styled.button`
  background-color: #eb9b00;
  color: #fff;
  padding: 10px 0;
  font-size: 16px;
  border: none;
  font-weight: 900;
  width: 150px;
  border-radius: 6px;
  margin-top: auto;
  cursor: pointer;

  &:hover {
    background-color: #c57a00;
  }
`;

export default function BookCard({ livro, onDelete, onEdit }) {
  return (
    <Card>
      <ImgLivro src={livro.capaUrl} alt={`Capa do livro ${livro.nome}`} />
      <Conteudo>
        <Titulo>{livro.nome}</Titulo>
        <Subtitulo>Formato</Subtitulo>
        <Texto>{livro.formato}</Texto>

        <Subtitulo>Período</Subtitulo>
        <Texto>
          {livro.dataInicio} até {livro.dataTermino}
        </Texto>

        <Subtitulo>Classificação</Subtitulo>
        <Texto>{livro.classificacao} ⭐</Texto>

        <Subtitulo>Sinopse</Subtitulo>
        <Texto>{livro.sinopse}</Texto>

        <Subtitulo>Opinião</Subtitulo>
        <Texto>{livro.opiniao}</Texto>

        <Subtitulo>Personagens Principais</Subtitulo>
        <Texto>{livro.personagens}</Texto>

        <Subtitulo>Frase Favorita</Subtitulo>
        <Texto>“{livro.fraseFavorita}”</Texto>

        <BotaoRemover onClick={() => onDelete(livro.id)}>Remover</BotaoRemover>
        <BotaoEditar onClick={() => onEdit(livro.id)}>Editar</BotaoEditar>
      </Conteudo>
    </Card>
  );
}