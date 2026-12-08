import "./Reveal.scss";

export const RevealTitle = ({ className, lines, delay = 0 }) => {
  return (
    <div className={className}>
      {lines.map((line, index) => (
        <div className="reveal-line" key={line}>
          <span
            className="reveal-line-inner"
            style={{ animationDelay: `${delay + index * 0.12}s` }}
          >
            {line}
          </span>
        </div>
      ))}
    </div>
  );
};

export const FadeUp = ({ as = "div", className = "", delay = 0, children }) => {
  const Tag = as;

  return (
    <Tag
      className={`fade-up ${className}`.trim()}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
};
