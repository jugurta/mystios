export interface CertificationItem {
  id: string
  title: string
  issuer: string
  issueDate?: string
  badgeImage: string
  verificationUrl: string
  category: 'cloud' | 'devops' | 'architecture' | 'data'
}

export const certificationsData: CertificationItem[] = [
  {
    id: 'gcp-ace',
    title: 'Associate Cloud Engineer',
    issuer: 'Google Cloud',
    issueDate: '03-2024',
    badgeImage: '/images/certifications/gcp.webp',
    verificationUrl: 'https://www.credly.com/badges/2a721c6e-80b5-4257-8e02-544337d91565',
    category: 'cloud'
  },
  {
    id: 'terraform-associate',
    title: 'HashiCorp Certified: Terraform Associate (003)',
    issuer: 'HashiCorp',
    issueDate: '04-2024',
    badgeImage: '/images/certifications/terraform.webp',
    verificationUrl: 'https://www.credly.com/badges/c3054936-47ac-4522-baea-308d4dbd84fb',
    category: 'devops'
  },
  {
    id: 'scrum-developer',
    title: 'Professional Scrum Developer I (PSD I)',
    issuer: 'Scrum.org',
    issueDate: '07-2024',
    badgeImage: '/images/certifications/scrum.webp',
    verificationUrl: 'https://www.credly.com/badges/c6bccddc-90a3-4598-a617-9bb7366e6aeb',
    category: 'architecture'
  },
  {
    id: 'apollo-graphql',
    title: 'Graph Developer - Professional',
    issuer: 'Apollo GraphQL',
    issueDate: '07-2024',
    badgeImage: '/images/certifications/apollo.svg',
    verificationUrl: 'https://www.apollographql.com/tutorials/certifications/35babec8-e911-46c2-8a48-58551b40120a',
    category: 'architecture'
  },
  {
    id: 'gravitee-professional',
    title: 'Gravitee Event-native API Management Professional',
    issuer: 'Gravitee',
    badgeImage: '/images/certifications/gravitee.webp',
    verificationUrl: 'https://www.credential.net/202d9beb-fa2d-4b6f-8419-2a0c8631ee0c',
    category: 'architecture'
  },
  {
    id: 'neo4j-certified',
    title: 'Neo4j Certified Professional',
    issuer: 'Neo4j',
    issueDate: '06-2024',
    badgeImage: '/images/certifications/neo4j.svg',
    verificationUrl: 'https://graphacademy.neo4j.com/c/ca7da638-5001-4a8c-be2a-b0289f328da4/',
    category: 'data'
  },
  {
    id: 'redis-certified',
    title: 'Redis Certified Developer',
    issuer: 'Redis University',
    badgeImage: '/images/certifications/redis.webp',
    verificationUrl: 'https://www.credential.net/ac33abb0-52a2-4eb1-9ffd-02d975c2fc93',
    category: 'data'
  },
  {
    id: 'liquibase-practitioner',
    title: 'Liquibase Certified Practitioner',
    issuer: 'Liquibase',
    badgeImage: '/images/certifications/liquibase.webp',
    verificationUrl: 'https://www.credential.net/4b7f2d98-8a82-46f7-a370-6b7a754e474b',
    category: 'devops'
  },
  {
    id: 'datadog-fundamentals',
    title: 'Datadog Fundamentals',
    issuer: 'Datadog',
    badgeImage: '/images/certifications/datadog.webp',
    verificationUrl: 'https://www.credly.com/badges/40df479a-3530-4671-af2c-746d52c8918c',
    category: 'devops'
  }
]
