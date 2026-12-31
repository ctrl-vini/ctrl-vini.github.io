import { useEffect, useRef, useState } from "react";
import { EMAIL } from "../constants";
import { copyEmail } from "../lib/clipboard";
import { scrollToTop } from "../lib/motion";
import { useSite } from "../lib/site";
import { setHeroShape } from "../lib/voxelLoader";
import { pathOf, routes } from "../routes";

const PAGES = Object.values(routes).map((route) => route.name);
const HELP = `ls               lista as páginas
cd <página>      abre uma página
whoami           quem sou eu
pato             chama o pato
email            copia meu e-mail
clear            limpa a tela`;

const Terminal = ({ inputRef }) => {
  const { path, navigate, setMenuOpen } = useSite();
  const [output, setOutput] = useState("Digite help para ver os comandos.");
  const [value, setValue] = useState("");
  const history = useRef({ lines: [], at: 0 });
  const log = useRef(null);

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [output]);

  const print = (text) => setOutput((prev) => (prev ? `${prev}\n${text}` : text));

  const open = (target = "home") => {
    const name =
      target
        .replace(/^[~./]+|\/$/g, "")
        .split("/")
        .pop() || "home";
    const to = pathOf(name);
    if (!to) return `cd: ${target}: página não encontrada`;
    navigate(to);
    return null;
  };

  const commands = {
    help: () => HELP,
    ls: () => PAGES.filter((name) => name !== "home").join("  "),
    cd: open,
    whoami: () => "Vinicius Alves, desenvolvedor full-stack e mobile em São Paulo.",
    pato: () => {
      const isOnHome = path === "/";
      setHeroShape("pato", isOnHome);
      if (isOnHome) {
        scrollToTop();
        setTimeout(() => setMenuOpen(false), 400);
      } else {
        navigate("/");
      }
      return "quack";
    },
    email: async () =>
      (await copyEmail()) ? `${EMAIL} copiado` : `Não consegui copiar. O e-mail é ${EMAIL}`,
    clear: () => {
      setOutput("");
      return null;
    },
  };

  const run = async (e) => {
    e.preventDefault();
    const line = value.trim();
    if (!line) return;
    history.current.lines.push(line);
    history.current.at = history.current.lines.length;
    setValue("");
    print(`~ $ ${line}`);

    const [command, argument] = line.toLowerCase().split(/\s+/);
    let result;
    if (Object.hasOwn(commands, command)) result = await commands[command](argument);
    else if (PAGES.includes(command)) result = open(command);
    else result = `${command}: comando não encontrado. Digite help.`;
    if (result) print(result);
  };

  const handleKeyDown = (e) => {
    const past = history.current;
    if (e.key === "ArrowUp" && past.at > 0) {
      e.preventDefault();
      past.at -= 1;
      setValue(past.lines[past.at]);
    }
    if (e.key === "ArrowDown" && past.at < past.lines.length) {
      e.preventDefault();
      past.at += 1;
      setValue(past.lines[past.at] ?? "");
    }
    // Tab completa a palavra. Sem nada para completar, segue movendo o foco.
    if (e.key === "Tab" && !e.shiftKey && value.trim()) {
      const words = value.split(" ");
      const last = words.pop();
      const options = words.length ? PAGES : [...Object.keys(commands), ...PAGES];
      const match = last && options.find((option) => option.startsWith(last));
      if (match && match !== last) {
        e.preventDefault();
        setValue([...words, match].join(" "));
      }
    }
  };

  return (
    <div className="term">
      <div className="term-out" ref={log} role="log">
        {output}
      </div>
      <form onSubmit={run}>
        <label htmlFor="terminal">~ $</label>
        <input
          id="terminal"
          className="term-input"
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          placeholder="cd projetos"
        />
      </form>
    </div>
  );
};

export default Terminal;
