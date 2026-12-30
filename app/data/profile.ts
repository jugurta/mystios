export interface Profile {
  name: string
  title: string
  subtitle: string
  company: string
  location: string
  email: string
  avatar: string
  quote: string
  funFact: string
  yearsOfExperience: number
  socials: {
    github: string
    linkedin: string
    medium: string
  }
}

export const profileData: Profile = {
  name: 'Jugurtha AIT OUFELLA',
  title: 'Senior Software Engineer · Lead Developer & AI Augmented Engineer',
  subtitle: 'Software Craftsman specializing in Java, Spring Boot 3, Reactive Architecture & Cloud Infrastructure.',
  company: 'MYSTIOS',
  location: 'Lille, France',
  email: 'jugurtha.aitoufella@gmail.com',
  avatar: '/images/avatar.webp',
  quote: 'Strive to build things that make the users satisfied!',
  funFact: 'I code best after a boxing session 🥊',
  yearsOfExperience: new Date().getFullYear() - 2018,
  socials: {
    github: 'https://github.com/jugurta',
    linkedin: 'https://www.linkedin.com/in/jugurtha-aitoufella/',
    medium: 'https://medium.com/@jugurtha.aitoufella'
  }
}
