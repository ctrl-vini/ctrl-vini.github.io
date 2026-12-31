import { useSite } from "../lib/site";

// Link interno: mantém o <a> de verdade (abrir em nova aba, copiar endereço)
// e só intercepta o clique simples para fazer a transição.
const Link = ({ to, onClick, ...props }) => {
  const { navigate } = useSite();
  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={handleClick} {...props} />;
};

export default Link;
