import Command from "../components/Command";
import GitLog from "../components/GitLog";
import Heading from "../components/Heading";
import { tools } from "../constants";

const About = () => (
  <>
    <section className="head wrap">
      <Command>cat sobre.md</Command>
      <Heading as="h1" lines={["Oi, me chamo", "Vinicius Alves"]} />
    </section>
    <section className="bio wrap">
      <p className="cmd">Aberto a trabalho em São Paulo ou remoto, em qualquer lugar do mundo.</p>
      <div>
        <p>
          Me especializei em uma variedade de linguagens, frameworks e ferramentas que me permitem
          criar aplicações robustas, seguras e escaláveis.
        </p>
        <div className="tags">
          {tools.flat().map(({ name }) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>
    </section>
    <section className="log wrap">
      <Command>git log --graph --stat</Command>
      <Heading lines={["Experiência"]} />
      <GitLog />
    </section>
  </>
);

export default About;
