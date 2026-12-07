import Image from "next/image";

const icons: Partial<Record<string, string>> = {
  "React.js": "react",
  "Redux": "redux",
  "TypeScript": "typescript",
  "JavaScript": "javascript",
  "Bootstrap": "bootstrap",
  "Material UI": "materialui",
  "Java": "java",
  "Spring Boot": "spring",
  "Spring MVC": "spring",
  "Hibernate": "hibernate",
  "MySQL": "mysql",
  "PostgreSQL": "postgresql",
  "MongoDB": "mongodb",
  "JUnit": "junit",
  "Jest": "jest",
  "Git": "git",
  "GitHub": "github",
  "Jenkins": "jenkins",
  "Docker": "docker",
  "RabbitMQ": "rabbitmq",
  "Helm": "helm",
  "New Relic": "newrelic",
  "Kafka": "apachekafka",
  "Kubernetes": "kubernetes",
  "Postman": "postman",
  "IntelliJ IDEA": "intellij",
  "VS Code": "vscode",
  "AWS": "amazonwebservices",
  "Splunk": "splunk",
  "Dynatrace": "dynatrace",
  "Azure": "azure"
};

export function TechMark({ name, symbol }: { name: string; symbol: string }) {
  const icon = icons[name];
  return icon ? (
    <Image src={`/skill-icons/${icon}.svg`} width={88} height={88} alt="" unoptimized />
  ) : (
    <span className="skill-symbol" aria-hidden="true">{symbol}</span>
  );
}
