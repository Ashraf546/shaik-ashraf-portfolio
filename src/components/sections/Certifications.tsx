import { CERTIFICATIONS } from "@/lib/data";

export function Certifications() {
  return (
    <section className="section certs" id="certifications">
      <div className="wrap certs-grid">
        <div>
          <p className="tag">04 — Certifications</p>
          <h2 className="h-display">
            Always <em>learning.</em>
          </h2>
          <p className="lede">{CERTIFICATIONS.length} courses from the résumé.</p>
        </div>
        <ol className="cert-list">
          {CERTIFICATIONS.map((item, index) => (
            <li className="cert" key={item.title} tabIndex={0}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <span>
                <strong>{item.title}</strong>
                <br />
                <small>
                  {item.issuer} · {item.detail}
                </small>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
