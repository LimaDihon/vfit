export type LeadStatus = "Novo" | "Contatado" | "Convertido";

export type Lead = {
  id: string;
  name: string;
  whatsapp: string;
  email: string;
  interest: "Online" | "Presencial" | "Híbrido";
  status: LeadStatus;
  goal: string;
};

export type Student = {
  id: string;
  name: string;
  plan: "Online" | "Presencial" | "Híbrido";
  status: "Ativa" | "Pausada";
  stage: string;
};

export const mockLeads: Lead[] = [
  {
    id: "lead-ana-paula",
    name: "Ana Paula",
    whatsapp: "(88) 99999-0001",
    email: "ana@example.com",
    interest: "Online",
    status: "Novo",
    goal: "Voltar a treinar com constância e emagrecer com apoio.",
  },
  {
    id: "lead-mariana-costa",
    name: "Mariana Costa",
    whatsapp: "(88) 99999-0002",
    email: "mariana@example.com",
    interest: "Presencial",
    status: "Contatado",
    goal: "Preciso de correção próxima e ajuda para manter a disciplina.",
  },
  {
    id: "lead-juliana-alves",
    name: "Juliana Alves",
    whatsapp: "(88) 99999-0003",
    email: "juliana@example.com",
    interest: "Híbrido",
    status: "Convertido",
    goal: "Quero atendimento mais completo, com suporte e rotina organizada.",
  },
];

export const mockStudents: Student[] = [
  {
    id: "student-juliana-alves",
    name: "Juliana Alves",
    plan: "Híbrido",
    status: "Ativa",
    stage: "Semana 4 de evolução",
  },
  {
    id: "student-fernanda-moura",
    name: "Fernanda Moura",
    plan: "Online",
    status: "Ativa",
    stage: "Check-in pendente",
  },
  {
    id: "student-camila-duarte",
    name: "Camila Duarte",
    plan: "Presencial",
    status: "Pausada",
    stage: "Retorno em negociação",
  },
];
