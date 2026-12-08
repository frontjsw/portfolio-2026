import { FadeUp, ProjectCard, RevealTitle } from "@/components";
import "./Project.scss";
import { projects } from "@/data/projects";

const Project = () => {
  return (
    <div className="page-container project-page">
      <div className="content-wrapper">
        <section className="project-header">
          <FadeUp as="span" className="project-eyebrow">
            PROJECT
          </FadeUp>
          <RevealTitle
            className="project-heading"
            lines={["Built with", "Precision."]}
            delay={0.1}
          />
          <FadeUp as="p" className="project-description" delay={0.45}>
            금융·엔터프라이즈 시스템부터 자체 서비스, 외주 작업까지.
            <br />
            공통 레이아웃과 컴포넌트 설계를 중심으로 참여한 프로젝트입니다.
          </FadeUp>
        </section>
        <section className="project-section">
          <div className="title-wrap">
            <div className="title">전체 프로젝트</div>
            <div className="count">
              {String(projects.length).padStart(2, "0")} Projects
            </div>
          </div>
          <ul className="project-list">
            {projects.map((project) => (
              <ProjectCard key={project.id} data={project} variant="detail" />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Project;
