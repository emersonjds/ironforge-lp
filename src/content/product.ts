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
    "Treino encerrado pela metade conta no histórico e na frequência",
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
  intro?: string;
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
    features: [
      "Montar treinos com periodização",
      "Biblioteca de vídeos de execução",
      "App do aluno, e treino parcial conta",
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
    features: [
      "Montar e atribuir treinos com periodização",
      "Biblioteca de vídeos de execução",
      "Gestão de alunos",
      "App do aluno, e treino parcial conta na constância",
      "Dieta montada por você",
    ],
    soon: ["dieta no app do aluno"],
    recommended: false,
  },
  {
    name: "Pro",
    monthly: "R$ 49,90",
    annual: "R$ 499",
    students: "Alunos ilimitados",
    intro: "Tudo do Essencial, mais:",
    features: [
      "Atribuir um treino para uma turma inteira de uma vez",
      "Suporte prioritário",
    ],
    soon: [
      "Anamnese, PAR-Q e avaliação física",
      "Radar de retenção com WhatsApp e check-in semanal",
      "Cobrança recorrente dos seus alunos",
      "Rascunho de ficha com IA, que o personal revisa",
    ],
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
  ["App do aluno, treino parcial conta", "yes", "yes", "yes", "yes"],
  ["Dieta montada por você", "yes", "yes", "yes", "yes"],
  ["Atribuir para uma turma inteira", "no", "no", "yes", "yes"],
  ["Anamnese e avaliação física", "no", "no", "soon", "soon"],
  ["Radar de retenção", "no", "no", "soon", "soon"],
  ["Cobrança dos alunos", "no", "no", "soon", "soon"],
  ["Suporte prioritário", "no", "no", "yes", "yes"],
  ["Licenças e painel da academia", "no", "no", "no", "soon"],
] as const;
