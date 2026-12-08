import { FadeUp, ProjectCard, RevealTitle } from "@/components";
import "./Home.scss";
import { projects } from "@/data/projects";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const strengths = [
  {
    title: "재사용을 먼저 설계합니다",
    description: "수백 개의 페이지와 바뀌는 요구사항에도 재작업이 없도록.",
  },
  {
    title: "의도를 먼저 구현합니다",
    description: "기획과 디자인의 의도를 해치지 않는 방향으로 조율합니다.",
  },
  {
    title: "개발자가 개발에 집중하게 합니다",
    description: "넘겨받은 코드를 그대로 쓸 수 있게 만듭니다.",
  },
];

export const Home = () => {
  return (
    <div className="page-container home-page">
      <div className="content-wrapper">
        <section className="section">
          <div className="main-title-wrap">
            <RevealTitle
              className="main-title"
              lines={["Design in,", "Precision out."]}
            />
            <FadeUp className="main-description" delay={0.4}>
              기획과 디자인이 의도한 화면을
              <br />
              정확히 구현 하는 퍼블리셔 조승원 입니다.
            </FadeUp>
          </div>
        </section>
        <section className="section project-section">
          <div className="title-wrap">
            <div className="title">주요 프로젝트</div>
            <Link to="/project" className="all-project-btn">
              View All Project <ChevronRight width={20} height={20} />
            </Link>
          </div>
          <div className="project-wrap">
            <ul className="project-list">
              {projects.slice(0, 6).map((project) => (
                <ProjectCard key={project.id} data={project} />
              ))}
            </ul>
          </div>
        </section>
        <section className="section intro-section">
          <div className="title-wrap">
            <div className="title">일하는 방식</div>
            <Link to="/about" className="all-project-btn">
              About Me <ChevronRight width={20} height={20} />
            </Link>
          </div>
          <ol className="strength-list">
            {strengths.map((strength, index) => (
              <li className="strength-item" key={strength.title}>
                <span className="strength-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="strength-title">{strength.title}</h3>
                <p className="strength-description">{strength.description}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="section contact-section">
          <p className="contact-title">
            의도한 화면을 정확히 구현할
            <br />
            퍼블리셔가 필요하신가요?
          </p>
          <Link to="/contact" className="contact-btn">
            Contact <ArrowUpRight width={18} height={18} />
          </Link>
        </section>
      </div>
    </div>
  );
};
