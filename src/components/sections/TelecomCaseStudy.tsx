import { TELECOM_PROJECT } from "@/lib/data";

const stack = ["Java 21", "Spring Boot", "REST APIs", "RabbitMQ", "MongoDB", "Kong", "New Relic", "Kubernetes", "Helm", "GitLab CI/CD"];

const contributions = [
  {
    title: "Telecom API integration",
    detail: "Built Java 21 and Spring Boot connector services that mapped external API requests and responses, normalized subscriber identifiers, and validated subscriber workflows.",
  },
  {
    title: "Distributed tracing",
    detail: "Instrumented downstream HTTP calls and RabbitMQ consumers with New Relic so engineers could follow individual operations and investigate failures across services.",
  },
  {
    title: "Asynchronous transactions",
    detail: "Worked on RabbitMQ consumers and callbacks for subscriber operations, with MongoDB lookups to track transaction state.",
  },
  {
    title: "Gateway and delivery",
    detail: "Configured Kong routes, validated changes through GitLab CI/CD and mock telecom gateways, and supported Kubernetes and Helm rollouts.",
  },
];

export function TelecomCaseStudy() {
  return (
    <article className="telecom-case" aria-labelledby="telecom-title">
      <div className="telecom-intro">
        <div>
          <p className="kicker">Featured project / 2026</p>
          <h3 id="telecom-title">{TELECOM_PROJECT}</h3>
          <p className="telecom-role">Backend Software Engineer · Circles Life Technology</p>
          <p>
            Reusable CXOS services and market-specific connectors linked a cloud-native
            telecom platform to a mobile network operator. The integration supported
            subscriber provisioning, SIM exchanges, and customer information lookups
            across systems with different API contracts and business rules.
          </p>
          <ul className="techs telecom-stack" aria-label="Technology stack">
            {stack.map((technology) => <li key={technology}><span>{technology}</span></li>)}
          </ul>
        </div>
        <figure className="telecom-flow">
          <figcaption>System architecture · simplified</figcaption>
          <ol>
            <li>CXOS core services</li>
            <li>Spring Boot connector services</li>
            <li>Mobile network operator APIs</li>
          </ol>
          <p>Kong routes customer API requests. RabbitMQ handles asynchronous work. MongoDB stores transaction records. New Relic traces HTTP and messaging operations.</p>
        </figure>
      </div>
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
