// Título que sobe linha por linha. A animação está em lib/usePageEffects.js.
const Heading = ({ as: Tag = "h2", lines }) => (
  <Tag>
    {lines.map((line) => (
      <span className="clip" key={line}>
        <span className="rise">{line}</span>
      </span>
    ))}
  </Tag>
);

export default Heading;
