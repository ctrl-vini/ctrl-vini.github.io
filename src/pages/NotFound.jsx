import Command from "../components/Command";
import Heading from "../components/Heading";
import Link from "../components/Link";

const NotFound = () => (
  <section className="head wrap">
    <Command>cd {location.pathname}</Command>
    <Heading as="h1" lines={["Página não", "encontrada"]} />
    <Link className="pill back" to="/" data-mag="0.3">
      <span>Voltar ao início</span>
    </Link>
  </section>
);

export default NotFound;
