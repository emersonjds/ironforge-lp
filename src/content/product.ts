export const SITE_URL = "https://web-production-fe757aee.up.railway.app";

export const PRODUCT = {
  name: "IronForge",
  summary:
    "Sistema de treino para personal trainer: painel web para montar, atribuir e acompanhar treinos de muitos alunos, e app (iOS e Android) para o aluno treinar com vídeo de execução.",
  shipped: [
    "Builder de treino com periodização por blocos (mesociclo)",
    "Atribuição da mesma ficha para vários alunos de uma vez",
    "Biblioteca de vídeos de execução",
    "Gestão de alunos",
    "Dieta montada e atribuída pelo personal no painel",
    "Histórico e mapa de frequência de cada aluno",
  ],
  comingSoon: [
    "Registro de série em um toque com progressão de carga",
    "Timer na tela de bloqueio e widget",
    "Troca de máquina ocupada, registro de RPE e dor",
    "Integração com Apple Saúde e Health Connect",
    "Dieta no app do aluno",
    "Carteira do personal: cobrança recorrente e bloqueio por inadimplência",
    "Anamnese, PAR-Q e avaliação física",
    "Radar de retenção com mensagem para WhatsApp e check-in semanal",
    "Rascunho de ficha com IA, que o personal revisa",
  ],
};

type Plan = {
  name: string;
  monthly: string;
  annual: string;
  students: string;
  audience: string;
  cta: string;
  features: string[];
  soon: string[];
  recommended: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Grátis",
    monthly: "R$ 0",
    annual: "R$ 0",
    students: "Até 2 alunos",
    audience: "Para começar com até 2 alunos.",
    cta: "Começar grátis",
    features: [
      "Até 2 alunos",
      "Montar treinos com periodização",
      "Biblioteca de vídeos de execução",
      "App do aluno no iOS e Android",
      "Dieta montada por você",
    ],
    soon: [],
    recommended: false,
  },
  {
    name: "Essencial",
    monthly: "R$ 39,90",
    annual: "R$ 399",
    students: "Alunos ilimitados",
    audience: "Para quem treina muita gente e quer sair da planilha.",
    cta: "Quero o Essencial",
    features: [
      "Alunos ilimitados",
      "Atribuir treinos para vários alunos",
      "Periodização por blocos",
      "Biblioteca de vídeos de execução",
      "Gestão de alunos e frequência",
    ],
    soon: ["dieta no app do aluno"],
    recommended: false,
  },
  {
    name: "Pro",
    monthly: "R$ 49,90",
    annual: "R$ 499",
    students: "Alunos ilimitados",
    audience: "Para quem tem turmas e atende em escala.",
    cta: "Quero o Pro",
    features: [
      "Tudo do Essencial",
      "Atribuir um treino à turma inteira de uma vez",
      "Suporte prioritário",
    ],
    soon: ["anamnese", "radar de retenção", "cobrança recorrente"],
    recommended: true,
  },
];

export const NETWORK_PLAN = {
  name: "Rede",
  monthly: "R$ 39,90",
  annual: "R$ 399",
  minimum: "mínimo de 3 personais",
  soon: [
    "A conta da academia distribui licenças Pro para os seus personais",
    "Cada personal mantém os próprios alunos e dados. A academia vê uso e constância, nunca os dados de saúde dos alunos",
    "Painel da academia e modelos de treino compartilhados entre os personais",
  ],
};

export const PLAN_COLUMNS = ["Grátis", "Essencial", "Pro", "Rede"] as const;

export const PLAN_COMPARISON = [
  ["Alunos", "até 2", "ilimitados", "ilimitados", "ilimitados por personal"],
  ["Treinos com periodização e vídeos", "yes", "yes", "yes", "yes"],
  ["App do aluno e frequência por aluno", "yes", "yes", "yes", "yes"],
  ["Dieta montada por você", "yes", "yes", "yes", "yes"],
  ["Atribuir para uma turma inteira", "no", "no", "yes", "yes"],
  ["Anamnese e avaliação física", "no", "no", "soon", "soon"],
  ["Radar de retenção", "no", "no", "soon", "soon"],
  ["Cobrança dos alunos", "no", "no", "soon", "soon"],
  ["Suporte prioritário", "no", "no", "yes", "yes"],
  ["Licenças e painel da academia", "no", "no", "no", "soon"],
] as const;
