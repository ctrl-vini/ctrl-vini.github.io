import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import Command from "../components/Command";
import Heading from "../components/Heading";
import { EMAIL } from "../constants";
import { useSite } from "../lib/site";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: "", email: "", message: "" };

// Lei de Postel: aceitamos o que a pessoa digitar (espaços, maiúsculas etc.)
// e só normalizamos na validação/envio, sem bloquear a digitação.
const validateField = (field, rawValue) => {
  const value = rawValue.trim();
  if (field === "name") {
    return value.length < 2 ? "Digite seu nome completo." : "";
  }
  if (field === "email") {
    if (!value) return "Digite seu e-mail.";
    if (!value.includes("@")) return "Falta o @ no e-mail.";
    const domain = value.split("@")[1];
    if (!domain || !domain.includes(".")) {
      return 'Falta algo depois do @, como ".com".';
    }
    return EMAIL_REGEX.test(value) ? "" : "Digite um e-mail válido.";
  }
  if (field === "message") {
    return value.length < 10 ? "Conte um pouco mais (mín. 10 caracteres)." : "";
  }
  return "";
};

const FIELDS = [
  {
    name: "name",
    label: "Qual é o seu nome?",
    placeholder: "Seu nome",
    type: "text",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Qual é o seu e-mail?",
    placeholder: "voce@exemplo.com",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "message",
    label: "Como posso ajudar?",
    placeholder: "Me conte sobre o projeto",
    as: "textarea",
    rows: 3,
  },
];

// Fica fora do componente para o texto sobreviver à troca de página, inclusive
// quando o envio falha depois que a pessoa já saiu daqui.
let draft = EMPTY;

const Contact = () => {
  const { notify } = useSite();
  const form = useRef(null);
  const [formData, setFormData] = useState(draft);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const save = (data) => {
    draft = data;
    setFormData(data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    save({ ...formData, [name]: value });
    // Validação na hora: só mostra erro depois que o campo já foi visitado.
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    // Passar por um campo vazio não é erro, só tentar enviar sem ele.
    if (!value) return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = Object.fromEntries(
      Object.entries(formData).map(([name, value]) => [name, validateField(name, value)]),
    );
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });
    const firstInvalid = FIELDS.find(({ name }) => nextErrors[name]);
    if (firstInvalid) {
      form.current.elements[firstInvalid.name].focus();
      return;
    }

    // Interface otimista: assume sucesso na hora, sem esperar o servidor.
    // Se o envio falhar, desfazemos e avisamos a pessoa.
    const sent = formData;
    save(EMPTY);
    setErrors({});
    setTouched({});
    notify({ type: "success", text: "Sua mensagem foi enviada!" });

    try {
      await emailjs.send(
        "service_qlg7wlw",
        "template_8a4sxzu",
        {
          from_name: sent.name.trim(),
          to_name: "Vinicius",
          from_email: sent.email.trim().toLowerCase(),
          to_email: EMAIL,
          message: sent.message.trim(),
        },
        "u-OYbTvydLjOBRPCZ",
      );
    } catch {
      save(sent);
      notify({
        type: "error",
        text: "Não foi possível enviar. Restauramos sua mensagem, tente de novo.",
      });
    }
  };

  return (
    <>
      <section className="head wrap">
        <Command>./contato.sh</Command>
        <Heading as="h1" lines={["Vamos começar", "um projeto"]} />
      </section>
      <form className="ask wrap" ref={form} onSubmit={handleSubmit} noValidate>
        {FIELDS.map(({ name, label, as: Input = "input", ...props }) => {
          const error = touched[name] && errors[name];
          return (
            <div className="field" key={name}>
              <label htmlFor={name}>{label}</label>
              <Input
                {...props}
                id={name}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${name}-error` : undefined}
                required
              />
              {error && (
                <p className="error" id={`${name}-error`}>
                  {error}
                </p>
              )}
            </div>
          );
        })}
        <div className="send">
          <p>Se preferir, escreva para {EMAIL}</p>
          <button className="round" data-mag="0.5">
            <span>Enviar</span>
          </button>
        </div>
      </form>
    </>
  );
};

export default Contact;
