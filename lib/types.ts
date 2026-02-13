export interface ProfileData {
  avatar: string;
  name: string;
  role: string;
  about: string;
  skills: {
    frontend: string[];
    backend: string[];
    database: string[];
    tools: string[];
  };
  projects: Project[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
    website: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  demo: string;
}
