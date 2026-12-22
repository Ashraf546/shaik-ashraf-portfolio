import { TELECOM_PROJECT } from "@/lib/data";
import { ProjectPreview } from "./ProjectPreview";

const stack = ["Java 21", "Spring Boot", "REST APIs", "RabbitMQ", "MongoDB", "Redis", "OpenTelemetry", "New Relic", "GitLab CI/CD"];

const contributions = [
  {
    title: "Telecom API integration",
    detail: "Built Java 21 and Spring Boot connectors for subscriber provisioning, SIM changes, line count validation, service termination, and customer information requests.",
  },
  {
    title: "Distributed tracing",
    detail: "Instrumented downstream HTTP calls and RabbitMQ consumers with New Relic so engineers could follow individual operations and investigate failures across services.",
  },
  {
    title: "Asynchronous transactions",
    detail: "Enhanced asynchronous provisioning with RabbitMQ and used MongoDB to track transaction state and audit events.",
  },
  {
    title: "Shared libraries and testing",
    detail: "Separated reusable kernel libraries from VNPT-specific connector logic. Added coding-agent guidance and used ChatGPT, Codex, and Cursor for code review, debugging, and test coverage.",
  },
];

export function TelecomCaseStudy() {
  return (
    <article className="telecom-case" aria-labelledby="telecom-title">
      <div className="telecom-intro">
        <div>
          <p className="kicker">Featured project / 2026</p>
          <h3 id="telecom-title">{TELECOM_PROJECT}</h3>
          <p className="telecom-role">Full Stack Developer (Engineer) · Circles.Life</p>
          <p>
            Reusable CXOS services and market-specific connectors linked a cloud-native
            telecom platform to VNPT’s mobile network in Vietnam. The integration supported
            subscriber provisioning, SIM exchanges, and customer information lookups
            across systems with different API contracts and business rules.
          </p>
          <ul className="techs telecom-stack" aria-label="Technology stack">
            {stack.map((technology) => <li key={technology}><span>{technology}</span></li>)}
          </ul>
        </div>
        <ProjectPreview kind="telecom" />
      </div>
      <figure className="telecom-flow">
        <figcaption>System architecture · simplified</figcaption>
        <ol>
          <li>CXOS core services</li>
          <li>Spring Boot connector services</li>
          <li>Mobile network operator APIs</li>
        </ol>
        <p>RabbitMQ handles asynchronous provisioning. MongoDB stores transaction state and audit events. New Relic traces HTTP and messaging operations.</p>
      </figure>
      <h4>What I built</h4>
      <dl className="telecom-contributions">
        {contributions.map(({ title, detail }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
