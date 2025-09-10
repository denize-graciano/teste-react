import React, { useState } from "react";
import cpf from "cpf";
import styles from "./Form.module.css";
import { useIMask } from "react-imask";

function Cadastro() {
  const [nome, setNome] = useState("");
  const [emailCpf, setEmailCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmaSenha, setConfirmaSenha] = useState("");

  const { ref, value } = useIMask({
    mask: "000.000.000-00",
  });
  const handleSubmit = (evento) => {
    evento.preventDefault();

    if (senha !== confirmaSenha) {
      alert("As senhas não são iguais! Verifique novamente.");
      return;
    }

    if (!cpf.isValid(value)) {
      alert("CPF inválido! Por favor, digite um CPF válido para se cadastrar.");
      return;
    }

    console.log("---Novo Cadastro---");
    console.log("Nome:", nome);
    console.log("Email ou CPF:", emailCpf);
    alert(`Cadastro de ${nome} realizado com sucesso!`);
  };

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.title}>Crie sua conta</h1>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="nome">Nome: </label>
          <input
            id="nome"
            type="text"
            className={styles.input}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="emailCpf">Email ou CPF:</label>
          <input ref={ref} id="emailCpf" type="text" className={styles.input} />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="cadastro-senha">Senha: </label>
          <input
            id="cadastro-senha"
            type="password"
            className={styles.input}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="confirma-senha">Confirmar Senha: </label>
          <input
            id="confirma-senha"
            type="password"
            className={styles.input}
            value={confirmaSenha}
            onChange={(e) => setConfirmaSenha(e.target.value)}
          />
        </div>
        <button type="submit" className={styles.submitButton}>
          Cadastrar
        </button>
      </form>
    </div>
  );
}

export default Cadastro;
