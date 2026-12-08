export type Experience = {
  role: string;
  company: string;
  location: string;
  dates: string;
  summary: string[];
  tags: string[];
};

export type Project = {
  title: string;
  category:
    | "Shipping"
    | "Fintech"
    | "Platform"
    | "Open Source"
    | "Enterprise SaaS"
    | "Enterprise Solutions";
  description: string;
  role: string;
  stack: string[];
  challenges: string[];
  outcome: string;
  github?: string;
  live?: string;
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
  grade: string;
};
