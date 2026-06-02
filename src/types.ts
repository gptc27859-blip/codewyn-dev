export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  skills: string[];
  avatarColor: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  description: string;
  techStack: string[];
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: "Web & Apps" | "Management Systems" | "POS & Inventory";
  tagline: string;
  description: string;
  client: string;
  tech: string[];
  features: string[];
  mockData?: any; // To power an interactive preview/playground for this project!
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  messageType: string;
  message: string;
  timestamp: string;
}
