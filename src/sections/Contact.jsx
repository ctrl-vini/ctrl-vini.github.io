import { useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "../components/Alert";
import { Particles } from "../components/Particle";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Validação na hora: só mostra erro depois que o campo já foi visitado.
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });
    if (Object.values(nextErrors).some(Boolean)) return;

    // Envia dados normalizados mesmo que a pessoa tenha digitado com
    // espaços extras ou o e-mail em maiúsculas.
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      message: formData.message.trim(),
    };

    // Interface otimista: assume sucesso na hora, sem esperar o servidor.
    // Se o envio falhar, desfazemos e avisamos a pessoa.
    const previousFormData = formData;
    setFormData({ name: "", email: "", message: "" });
    setErrors({});
    setTouched({});
    showAlertMessage("success", "Sua mensagem foi enviada!");

    try {
      await emailjs.send(
        "service_qlg7wlw",
        "template_8a4sxzu",
        {
          from_name: payload.name,
          to_name: "Vinicius",
          from_email: payload.email,
          to_email: "viniciusa.dev@gmail.com",
          message: payload.message,
        },
        "u-OYbTvydLjOBRPCZ"
      );
    } catch (error) {
      setFormData(previousFormData);
      showAlertMessage(
        "danger",
        "Não foi possível enviar. Restauramos sua mensagem, tente de novo."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative flex items-center c-space section-spacing"
    >
      <Particles
        className="absolute inset-0 -z-50"
        quantity={100}
        ease={80}
        color={"#ffffff"}
        refresh
      />
      {showAlert && <Alert type={alertType} text={alertMessage} />}
      <div className="flex flex-col items-center justify-center max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-primary">
        <div className="flex flex-col items-start w-full gap-5 mb-10">
          <h2 className="text-heading">Fale Comigo</h2>
          <p className="font-normal text-neutral-400">
            Se você está procurando criar um novo sistema, melhorar sua
            plataforma existente ou dar vida a um projeto único, estou aqui para
            ajudar!
          </p>
        </div>
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-5">
            <label htmlFor="name" className="field-label">
              Nome Completo
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className={`field-input field-input-focus ${
                touched.name && errors.name ? "ring-1 ring-red-500/60" : ""
              }`}
              placeholder="Seu Nome"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.name && errors.name)}
              required
            />
            {touched.name && errors.name && (
              <p className="mt-1 text-xs text-red-400">{errors.name}</p>
            )}
          </div>
          <div className="mb-5">
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`field-input field-input-focus ${
                touched.email && errors.email ? "ring-1 ring-red-500/60" : ""
              }`}
              placeholder="seuemail@exemplo.com"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.email && errors.email)}
              required
            />
            {touched.email && errors.email && (
              <p className="mt-1 text-xs text-red-400">{errors.email}</p>
            )}
          </div>
          <div className="mb-5">
            <label htmlFor="message" className="field-label">
              Mensagem
            </label>
            <textarea
              id="message"
              name="message"
              type="text"
              rows="4"
              className={`field-input field-input-focus ${
                touched.message && errors.message ? "ring-1 ring-red-500/60" : ""
              }`}
              placeholder="Me diga como posso ajudar você..."
              autoComplete="message"
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.message && errors.message)}
              required
            />
            {touched.message && errors.message && (
              <p className="mt-1 text-xs text-red-400">{errors.message}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full px-1 py-3 text-lg text-center rounded-md cursor-pointer whitespace-nowrap hover-animation btn-primary"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
