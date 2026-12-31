import { experiences } from "../constants";

const Graph = ({ index, branch }) => {
  const isLast = index === experiences.length - 1;
  const main = index === 0 ? "M14 8V100" : isLast ? "M14 0V8" : "M14 0V100";
  return (
    <div className="graph" aria-hidden="true">
      <svg className="draw" viewBox="0 0 90 100" preserveAspectRatio="none">
        {branch && <path stroke="#58a6ff" d="M14 -14C14 -2 60 -6 60 8V70C60 90 14 84 14 100" />}
        <path stroke="#3fb950" d={main} />
      </svg>
      <i
        className={branch ? "b" : undefined}
        style={{ left: `${((branch ? 60 : 14) / 90) * 100}%` }}
      />
    </div>
  );
};

// Experiências como um "git log --graph". `limit` corta os itens de cada uma.
const GitLog = ({ limit }) =>
  experiences.map((job, i) => (
    <article className="commit" key={job.title}>
      <Graph index={i} branch={job.branch} />
      <div>
        <span className="hash">({job.ref})</span>
        <h3>{job.title}</h3>
        <p>
          <a href={job.jobUrl} target="_blank" rel="noopener noreferrer">
            {job.job}
          </a>{" "}
          {job.via}
        </p>
        <p className="mono date">{job.date}</p>
      </div>
      <ul>
        {job.contents.slice(0, limit).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  ));

export default GitLog;
