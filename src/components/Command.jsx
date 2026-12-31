const Command = ({ children }) => (
  <p className="cmd">
    <b>~ $</b> {children}
  </p>
);

export default Command;
