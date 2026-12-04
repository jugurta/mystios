export interface SkillGroup {
  id: string
  titleKey: string
  icon: string
  skills: Array<{
    name: string
    featured?: boolean
  }>
}

export const skillsData: SkillGroup[] = [
  {
    id: 'backend',
    titleKey: 'skills.backend.title',
    icon: 'i-lucide-server',
    skills: [
      { name: 'Java 17/21', featured: true },
      { name: 'Spring Boot 3', featured: true },
      { name: 'Spring WebFlux (Reactive)', featured: true },
      { name: 'Python', featured: false },
      { name: 'RESTful APIs', featured: true },
      { name: 'GraphQL', featured: false },
      { name: 'OpenAPI / Swagger', featured: true }
    ]
  },
  {
    id: 'architecture',
    titleKey: 'skills.architecture.title',
    icon: 'i-lucide-layers',
    skills: [
      { name: 'Clean Architecture', featured: true },
      { name: 'Hexagonal Architecture (Ports & Adapters)', featured: true },
      { name: 'Domain-Driven Design (DDD)', featured: true },
      { name: 'Microservices Patterns', featured: true },
      { name: 'API-First Design', featured: true },
      { name: 'TDD & BDD Quality', featured: true }
    ]
  },
  {
    id: 'cloud-devops',
    titleKey: 'skills.cloud.title',
    icon: 'i-lucide-cloud',
    skills: [
      { name: 'Google Cloud Platform (GCP)', featured: true },
      { name: 'HashiCorp Terraform (IaC)', featured: true },
      { name: 'Docker & Containerization', featured: true },
      { name: 'Kubernetes', featured: true },
      { name: 'Linux / Bash Scripting', featured: false },
      { name: 'CI/CD Pipelines (GitHub Actions / GitLab)', featured: true },
      { name: 'Git & Version Control', featured: false }
    ]
  },
  {
    id: 'data-storage',
    titleKey: 'skills.data.title',
    icon: 'i-lucide-database',
    skills: [
      { name: 'Apache Kafka / Kafka Connect', featured: true },
      { name: 'Redis (Caching & Streams)', featured: true },
      { name: 'PostgreSQL', featured: true },
      { name: 'MongoDB', featured: false },
      { name: 'Elasticsearch / Lucene', featured: false },
      { name: 'Spring Data JPA / R2DBC', featured: true }
    ]
  },
  {
    id: 'observability-tools',
    titleKey: 'skills.tools.title',
    icon: 'i-lucide-cpu',
    skills: [
      { name: 'Datadog Monitoring & Tracing', featured: true },
      { name: 'SonarQube Quality Gateway', featured: true },
      { name: 'IntelliJ IDEA Ultimate', featured: false },
      { name: 'Postman & Insomnia', featured: false },
      { name: 'Maven & Gradle', featured: false },
      { name: 'Scrum / Agile Methodologies', featured: true }
    ]
  },
  {
    id: 'frontend',
    titleKey: 'skills.frontend.title',
    icon: 'i-lucide-code-2',
    skills: [
      { name: 'React', featured: true },
      { name: 'TypeScript', featured: true },
      { name: 'Vue.js 3 / Nuxt', featured: true },
      { name: 'Tailwind CSS', featured: true },
      { name: 'HTML5 / Modern Web Standards', featured: false }
    ]
  }
]
