import { useSite } from "../lib/site";
import Link from "./Link";

const links = [
  ["/projetos/", "Projetos"],
  ["/sobre/", "Sobre"],
  ["/contato/", "Contato"],
];

const TopBar = () => {
  const { path } = useSite();
  return (
    <header className="top">
      <Link className="brand" to="/" data-mag="0.25">
        <i>~/</i>vinicius-alves
      </Link>
      <nav aria-label="Principal">
        {links.map(([to, name]) => (
          <Link
            key={to}
            to={to}
            data-mag="0.35"
            className={to === path ? "on" : undefined}
            aria-current={to === path ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default TopBar;
