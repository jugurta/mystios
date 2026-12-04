export interface ArticleItem {
  id: string
  title: string
  descriptionKey: string
  url: string
  platform: 'Medium'
  date: string
  tags: string[]
}

export const articlesData: ArticleItem[] = [
  {
    id: 'openapi-polymorphism',
    title: 'Using Polymorphism with OpenApiGenerator with Spring Boot 3',
    descriptionKey: 'articles.polymorphism.desc',
    url: 'https://medium.com/@jugurtha.aitoufella/using-polymorphism-with-openapigenerator-with-spring-boot-3-c700424179f5',
    platform: 'Medium',
    date: '2023',
    tags: ['Spring Boot 3', 'OpenAPI', 'Polymorphism', 'Java']
  },
  {
    id: 'openapi-custom-validation',
    title: 'Custom validation with OpenApiGenerator and Spring Boot 3',
    descriptionKey: 'articles.validation.desc',
    url: 'https://medium.com/@jugurtha.aitoufella/custom-validation-with-openapigenerator-and-spring-boot-3-34a656e815c8',
    platform: 'Medium',
    date: '2023',
    tags: ['Spring Boot 3', 'OpenAPI', 'Validation', 'Contract-First']
  },
  {
    id: 'terraform-prep-en',
    title: 'How I Prepared for the HashiCorp Certified: Terraform Associate (003) Certification',
    descriptionKey: 'articles.terraform.desc',
    url: 'https://medium.com/@jugurtha.aitoufella/how-i-prepared-for-the-hashicorp-certified-terraform-associate-003-certification-4b762f187d53',
    platform: 'Medium',
    date: '2023',
    tags: ['Terraform', 'DevOps', 'Cloud', 'Certification']
  },
  {
    id: 'gcp-prep-en',
    title: 'How I prepared for GCP Associate Engineer Certification',
    descriptionKey: 'articles.gcp.desc',
    url: 'https://medium.com/@jugurtha.aitoufella/how-i-prepared-for-gcp-associate-engineer-certification-fcfda7b40a27',
    platform: 'Medium',
    date: '2022',
    tags: ['GCP', 'Cloud Architecture', 'Google Cloud', 'DevOps']
  }
]
