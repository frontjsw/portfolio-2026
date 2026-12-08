import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { FadeUp, RevealTitle } from "@/components";
import "./Contact.scss";

const EMAIL = "frontjsw@gmail.com";
const GITHUB = "https://github.com/frontjsw";

const Contact = () => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // 클립보드 권한이 없으면 메일 앱으로 대체
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="page-container contact-page">
      <div className="content-wrapper">
        <section className="contact-header">
          <FadeUp as="span" className="contact-eyebrow">
            CONTACT
          </FadeUp>
          <RevealTitle
            className="contact-heading"
            lines={["Let's build it", "precisely."]}
            delay={0.1}
          />
          <FadeUp as="p" className="contact-description" delay={0.45}>
            의도한 화면을 정확히 구현할 퍼블리셔가 필요하다면
            <br />
            편하게 연락 주세요.
          </FadeUp>
        </section>

        <ul className="contact-list">
          <li className="contact-item">
            <span className="contact-label">Email</span>
            <a className="contact-value" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <button
              type="button"
              className={`contact-action ${isCopied ? "is-copied" : ""}`}
              onClick={handleCopy}
            >
              {isCopied ? (
                <>
                  <Check width={16} height={16} />
                  복사됨
                </>
              ) : (
                <>
                  <Copy width={16} height={16} />
                  복사
                </>
              )}
            </button>
          </li>
          <li className="contact-item">
            <span className="contact-label">GitHub</span>
            <a
              className="contact-value"
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
            >
              github.com/frontjsw
            </a>
            <a
              className="contact-action"
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
            >
              <ArrowUpRight width={16} height={16} />
              방문
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Contact;
