import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo/logoInvert.png";
import "./Login.css";

function Login() {
  const [nome, setNome] = useState("");
  const navigate = useNavigate();

  function handleLogin(event: React.FormEvent) {
    event.preventDefault();

    if (nome.trim() === "") {
      alert("Digite seu nome para entrar.");
      return;
    }

    localStorage.setItem("usuario", nome);
    navigate("/");
  }

  return (
    <main className="login-page">
      <section className="login-left">
        <img src={logo} alt="Logo MiyCash" />
        <h1>Bem-vindo de volta!</h1>
        <p>Faça login para continuar organizando suas finanças.</p>
      </section>

      <section className="login-right">
        <form className="login-card" onSubmit={handleLogin}>
          <h2>Entrar na sua conta</h2>

          <label>Nome</label>
          <input
            type="text"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
          />

          <label>E-mail</label>
          <input type="email" placeholder="seu@email.com" />

          <label>Senha</label>
          <input type="password" placeholder="Digite sua senha" />

          <button type="submit">Entrar</button>
        </form>
      </section>
    </main>
  );
}

export default Login;