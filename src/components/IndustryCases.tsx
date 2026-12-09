import { useC } from "../i18n/LocaleContext";
import type { Industry } from "../i18n/types";
import "./IndustryCases.css";

/**
 * Delivered work for one industry, told without naming the client:
 * the situation, what was built, and the one line it changed.
 */
export default function IndustryCases({ industry }: { industry: Industry }) {
  const { industryPage } = useC();
  const cases = industry.cases ?? [];

  return (
    <section className="section ip-cases">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{industryPage.casesEyebrow}</span>
          <h2>{industryPage.casesH2.replace("{name}", industry.name)}</h2>
        </div>

        <ol className="ip-cases__list">
          {cases.map((c, i) => (
            <li className="ip-case reveal" key={c.title}>
              <span className="ip-case__n">{String(i + 1).padStart(2, "0")}</span>
              <div className="ip-case__head">
                <h3 className="ip-case__title">{c.title}</h3>
                <p className="ip-case__context">{c.context}</p>
              </div>
              <div className="ip-case__body">
                <span className="ip-case__label">{industryPage.casesBuilt}</span>
                <ul className="ip-case__built">
                  {c.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="ip-case__outcome">{c.outcome}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="ip-cases__note">{industryPage.casesNote}</p>
      </div>
    </section>
  );
}
