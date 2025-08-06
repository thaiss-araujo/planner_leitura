import React, { useState } from "react";
import styled from "styled-components";

const Form = styled.form`
  max-width: 600px;
  margin: 2rem auto;
  padding: 20px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  color: #002f52;
  font-weight: 700;
  margin-bottom: 6px;
`;

const Input = styled.input`
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 16px;

  &:focus {
    outline-color: #eb9b00;
  }
`;

const TextArea = styled.textarea`
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 16px;
  resize: vertical;

  &:focus {
    outline-color: #eb9b00;
  }
`;

const Select = styled.select`
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 16px;

  &:focus {
    outline-color: #eb9b00;
  }
`;

const BotaoSalvar = styled.button`
  background-color: #eb9b00;
  color: #fff;
  padding: 15px 0;
  font-size: 18px;
  font-weight: 900;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 10px;

  &:hover {
    background-color: #c57a00;
  }
`;

export default function BookForm({ onSubmit }) {
  const [form, setForm] = useState({
    nome: "",
    capaUrl: "",
    dataInicio: "",
    dataTermino: "",
    sinopse: "",
    formato: "",
    personagens: "",
    opiniao: "",
    classificacao: "3",
    fraseFavorita: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
    setForm({
      nome: "",
      capaUrl: "",
      dataInicio: "",
      dataTermino: "",
      sinopse: "",
      formato: "",
      personagens: "",
      opiniao: "",
      classificacao: "3",
      fraseFavorita: "",
    });
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Field>
        <Label htmlFor="nome">Nome do Livro</Label>
        <Input
          id="nome"
          name="nome"
          type="text"
          value={form.nome}
          onChange={handleChange}
          required
        />
      </Field>

      <Field>
        <Label htmlFor="capaUrl">URL da Capa</Label>
        <Input
          id="capaUrl"
          name="capaUrl"
          type="url"
          value={form.capaUrl}
          onChange={handleChange}
          required
        />
      </Field>

      <Field>
        <Label htmlFor="dataInicio">Data de Início</Label>
        <Input
          id="dataInicio"
          name="dataInicio"
          type="date"
          value={form.dataInicio}
          onChange={handleChange}
          required
        />
      </Field>

      <Field>
        <Label htmlFor="dataTermino">Data de Término</Label>
        <Input
          id="dataTermino"
          name="dataTermino"
          type="date"
          value={form.dataTermino}
          onChange={handleChange}
          required
        />
      </Field>

      <Field>
        <Label htmlFor="sinopse">Sinopse</Label>
        <TextArea
          id="sinopse"
          name="sinopse"
          value={form.sinopse}
          onChange={handleChange}
          rows={3}
          required
        />
      </Field>

      <Field>
        <Label htmlFor="formato">Formato</Label>
        <Input
          id="formato"
          name="formato"
          type="text"
          value={form.formato}
          onChange={handleChange}
          required
        />
      </Field>

      <Field>
        <Label htmlFor="personagens">Personagens Principais</Label>
        <Input
          id="personagens"
          name="personagens"
          type="text"
          value={form.personagens}
          onChange={handleChange}
          required
        />
      </Field>

      <Field>
        <Label htmlFor="opiniao">Opinião</Label>
        <TextArea
          id="opiniao"
          name="opiniao"
          value={form.opiniao}
          onChange={handleChange}
          rows={3}
          required
        />
      </Field>

      <Field>
        <Label htmlFor="fraseFavorita">Frase Favorita</Label>
        <TextArea
          id="fraseFavorita"
          name="fraseFavorita"
          value={form.fraseFavorita}
          onChange={handleChange}
          rows={2}
        />
      </Field>

      <Field>
        <Label htmlFor="classificacao">Classificação</Label>
        <Select
          id="classificacao"
          name="classificacao"
          value={form.classificacao}
          onChange={handleChange}
          required
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n} estrela{n > 1 ? "s" : ""}
            </option>
          ))}
        </Select>
      </Field>

      <BotaoSalvar type="submit">Salvar Livro</BotaoSalvar>
    </Form>
  );
}