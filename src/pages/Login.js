import React, { useState } from "react";
import styles from "./Form.module.css";
import cpf from "cpf";
import { useIMask } from "react-imask";

function Login() {
  const { ref, value } = useIMask({
    mask: "000.000.000-00",
  });
  const [senha, setSenha] = useState("");

  const handleSubmit = (evento) => {
    evento.preventDefault();

    if (!cpf.isValid(value)) {
      alert("CPF inválido! Por favor, verifique o número digitado.");
      return;
    }

    console.log("Login do usuário:", value);
    console.log("Senha:", senha);

    alert(`Login bem-sucedido`);
  };

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.title}>Bem-vindo de volta!</h1>
      <p className={styles.subtitle}>Faça login para continuar</p>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="cpf">Usuário (CPF): </label>
          <input
            ref={ref}
            id="cpf"
            type="text"
            className={styles.input}
            placeholder="___.___.___-__"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="senha">Senha: </label>
          <input
            id="senha"
            type="password"
            className={styles.input}
            placeholder="Digite sua senha"
          />
        </div>
        <button type="submit" className={styles.submitButton}>
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;
