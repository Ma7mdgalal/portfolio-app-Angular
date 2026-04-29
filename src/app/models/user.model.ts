export interface Contact {
  phone?: string;
  email?: string;
  github?: string;
  linkedin?: string;
  location?: string;
}

export interface Project {
  name: string;
  description: string;
}

export interface Experience {
  title: string;
  company: string;
  description: string;
}

export interface Education {
  degree: string;
  university: string;
  expectedGraduation?: string;
  grade?: string;
  years?: string;
}

export interface Certification {
  name: string;
  provider: string;
  date: string;
}

export interface Skills {
  [category: string]: string[];
}

export interface User {
  id: number;
  name: string;
  title: string;
  image: string;
  contact: Contact;
  about: string;
  skills: Skills;
  projects: Project[];
  experience?: Experience[];
  education: Education;
  certifications?: Certification[];
  languages?: string[];
  cvUrl: string;
}
