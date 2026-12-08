import { ArrowUpRight } from "lucide-react";
import "./ProjectCard.scss";

export const ProjectCard = ({ data, variant = "overlay" }) => {
  if (variant === "detail") {
    return (
      <li className="project-item is-detail">
        <div className="project-thumbnail">
          <img src={data.thumbnail} alt={data.title} />
        </div>
        <div className="project-body">
          <span className="project-period">{data.period}</span>
          <h2 className="project-title">{data.title}</h2>
          <p className="project-description">{data.description}</p>
          {data.stack && (
            <ul className="project-stack-list">
              {data.stack.map((stack) => (
                <li className="stack" key={stack}>
                  {stack}
                </li>
              ))}
            </ul>
          )}
          <div className="project-footer">
            <div className="project-info">
              <div className="project-info-item">
                <span className="project-info-item-label">
                  퍼블리싱 참여 인원
                </span>
                <span className="project-info-item-value">{data.teamSize}</span>
              </div>
              <div className="project-info-item">
                <span className="project-info-item-label">기여도</span>
                <span className="project-info-item-value">
                  {data.contribution}
                </span>
              </div>
            </div>
            {data.link && (
              <a
                className="project-link"
                href={data.link}
                target="_blank"
                rel="noreferrer"
              >
                사이트 보기
                <ArrowUpRight width={16} height={16} />
              </a>
            )}
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className="project-item">
      <div className="project-title">{data.title}</div>
      <img src={data.thumbnail} alt={data.title} />
    </li>
  );
};
