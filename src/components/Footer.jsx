import { useEffect, useState } from "react";
import { EMAIL, mySocials } from "../constants";
import { copyEmail } from "../lib/clipboard";
import Heading from "./Heading";
import Link from "./Link";

const timeInSaoPaulo = () =>
  new Date().toLocaleTimeString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
  });

const Clock = () => {
  const [time, setTime] = useState(timeInSaoPaulo);
  useEffect(() => {
    const timer = setInterval(() => setTime(timeInSaoPaulo()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <time>{time}</time>;
};

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <button
      className="pill"
      data-mag="0.3"
      aria-label={`Copiar o e-mail ${EMAIL}`}
      onClick={async () => setCopied(await copyEmail())}
    >
      <span aria-live="polite">{copied ? "E-mail copiado" : EMAIL}</span>
    </button>
  );
};

const Footer = () => (
  <footer>
    <div className="bend" />
    <div className="foot wrap">
      <Heading lines={["Vamos trabalhar", "juntos?"]} />
      <div className="pull">
        <Link className="round" to="/contato/" data-mag="0.5">
          <span>Fale comigo</span>
        </Link>
      </div>
      <div className="links">
        <CopyEmail />
      </div>
      <div className="meta">
        <span>
          São Paulo, <Clock />
        </span>
        <nav aria-label="Redes">
          {mySocials.map(({ name, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ))}
        </nav>
        <span>© 2026 Vinicius Alves</span>
      </div>
    </div>
  </footer>
);

export default Footer;
