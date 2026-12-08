import { FadeUp, RevealTitle } from "@/components";
import "./About.scss";

const stats = [
  { value: "3년 7개월", label: "에이전시 퍼블리셔 경력 (2022.08 ~)" },
  { value: "5개 프로젝트", label: "엔터프라이즈 구축 · 자체 서비스 참여" },
  { value: "3개 분야", label: "금융 · 자산운용 · HR" },
];

const principles = [
  {
    title: "재사용을 먼저 설계합니다",
    description:
      "수백 개의 페이지와 계속 바뀌는 요구사항에 대응하기 위해 재사용 컴포넌트의 분리를 깊이 고민했습니다. 개발 리더와 지속적으로 소통하며 수정이 사이드 이펙트나 재작업으로 이어지지 않도록 합니다.",
  },
  {
    title: "의도를 먼저 구현합니다",
    description:
      "일정 준수를 우선하면서, 기획자와 디자이너의 요청은 먼저 구현해 봅니다. 기술적으로 어려운 경우에는 소통으로 의도를 파악해 그 의도를 해치지 않는 방향으로 조율합니다.",
  },
  {
    title: "개발자가 개발에 집중하게 합니다",
    description:
      "제가 만든 코드를 통해 개발자가 본연의 개발에 집중할 수 있어야 한다고 생각합니다. 대형 React 프로젝트를 경험하며 리액트에 대한 이해도도 크게 높였습니다.",
  },
];

const skills = [
  { group: "Markup · Style", items: ["HTML", "SCSS", "Styled-Components"] },
  {
    group: "Script · Framework",
    items: ["JavaScript", "TypeScript", "React", "React Native"],
  },
  { group: "UI Library · Tool", items: ["Ant Design", "MUI", "Storybook"] },
  { group: "Design Tool", items: ["Figma"] },
];

const About = () => {
  return (
    <div className="page-container about-page">
      <div className="content-wrapper">
        <section className="about-header">
          <FadeUp as="span" className="about-eyebrow">
            ABOUT
          </FadeUp>
          <RevealTitle
            className="about-heading"
            lines={["Between Design", "and Development."]}
            delay={0.1}
          />
          <FadeUp as="p" className="about-description" delay={0.45}>
            구상과 구현, 두 가지가 표현하고자 하는 방식을
            <br />
            문제없이 이어주는 퍼블리셔 조승원입니다.
          </FadeUp>
        </section>

        <ul className="stat-list">
          {stats.map((stat) => (
            <li className="stat-item" key={stat.label}>
              <strong className="stat-value">{stat.value}</strong>
              <span className="stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>

        <section className="about-section">
          <h2 className="section-title">소개</h2>
          <div className="section-content">
            <p className="lead">
              우리은행 금융소비자 보호 통합 관리 시스템, 금고업무통합관리
              시스템 리뉴얼, 롯데이노베이트 HR SaaS 구축까지.
            </p>
            <p className="text">
              짧은 유지보수가 아닌 신규 구축 프로젝트를 이어오며, 요구사항이
              수시로 바뀌는 환경에서도 일관된 품질의 화면을 만들어내는 법을
              익혔습니다.
            </p>
          </div>
        </section>

        <section className="about-section">
          <h2 className="section-title">일하는 방식</h2>
          <ol className="section-content principle-list">
            {principles.map((principle, index) => (
              <li className="principle-item" key={principle.title}>
                <span className="principle-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="principle-body">
                  <h3 className="principle-title">{principle.title}</h3>
                  <p className="principle-description">
                    {principle.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-section">
          <h2 className="section-title">기술 스택</h2>
          <dl className="section-content skill-list">
            {skills.map((skill) => (
              <div className="skill-item" key={skill.group}>
                <dt className="skill-group">{skill.group}</dt>
                <dd className="skill-tags">
                  {skill.items.map((item) => (
                    <span className="skill-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="about-closing">
          <p className="closing-text">
            구상과 구현을 문제없이 이어주어,
            <br />
            서로의 장점을 온전히 펼칠 수 있게 만드는
            <br />
            퍼블리셔가 되고 싶습니다.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
