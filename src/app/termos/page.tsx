import type { Metadata } from "next";
import {
  LegalDocument,
  type LegalSection,
  ToDefine,
} from "@/sections/legal-document";

export const metadata: Metadata = {
  title: "Termos de Uso | IronForge",
  description:
    "As regras de uso do IronForge pelo personal trainer e pelo aluno: conta, responsabilidade profissional, planos, teste grátis, cancelamento e foro.",
  alternates: { canonical: "/termos/" },
  robots: { index: false, follow: false },
};

const SECTIONS: LegalSection[] = [
  {
    id: "aceitacao",
    title: "Aceitação",
    content: (
      <>
        <p>
          Ao entrar na lista de acesso antecipado, criar uma conta ou usar o
          IronForge, você concorda com estes termos e com a Política de
          Privacidade. Se não concordar, não use o serviço.
        </p>
        <p>
          <strong>Fornecedor:</strong> razão social e CNPJ <ToDefine />,
          endereço <ToDefine />.
        </p>
        <p>
          <strong>Atendimento:</strong> <ToDefine />
        </p>
      </>
    ),
  },
  {
    id: "servico",
    title: "O serviço",
    content: (
      <p>
        O IronForge tem duas partes: o painel web, em que o personal trainer
        monta fichas, periodiza, atribui treinos e acompanha os alunos; e o app
        do aluno, em que ele vê o treino do dia, assiste aos vídeos de execução
        e registra o que fez. Antes do lançamento, a lista de acesso antecipado
        só reserva a sua vaga.
      </p>
    ),
  },
  {
    id: "conta",
    title: "Conta e responsabilidade",
    content: (
      <p>
        Você informa dados verdadeiros, guarda a sua senha e responde pelo que é
        feito na sua conta. O personal responde pelos alunos que cadastra e por
        ter a autorização deles, ou dos responsáveis, para registrar os dados de
        treino e de saúde.
      </p>
    ),
  },
  {
    id: "responsabilidade-profissional",
    title: "Responsabilidade profissional do personal",
    content: (
      <>
        <p>
          O IronForge é uma ferramenta. Quem prescreve o treino é o personal,
          profissional de Educação Física com registro ativo no CREF. O sistema
          não prescreve, não avalia e não substitui o profissional.
        </p>
        <p>
          Dieta só pode ser montada por profissional habilitado para isso. O
          personal responde pelo conteúdo que entrega ao aluno.
        </p>
      </>
    ),
  },
  {
    id: "uso-aceitavel",
    title: "Uso aceitável",
    content: (
      <ul>
        <li>Não use o serviço para atividade ilegal ou para enganar alunos.</li>
        <li>Não tente acessar dados de outro personal ou de outros alunos.</li>
        <li>Não sobrecarregue, copie ou faça engenharia reversa do sistema.</li>
        <li>Não publique conteúdo que viole direitos de terceiros.</li>
      </ul>
    ),
  },
  {
    id: "planos",
    title: "Planos, teste, pagamento e cancelamento",
    content: (
      <>
        <p>
          Quem paga é o personal; o aluno usa o app sem pagar. Os planos variam
          pelos recursos liberados em cada um; o plano Grátis tem limite de
          alunos ativos (aluno com plano atribuído). Ao trocar para um plano
          menor, nenhum dado é apagado: os recursos do plano anterior ficam
          disponíveis só para consulta. Os preços em vigor ficam na página de
          planos e qualquer reajuste é avisado com antecedência.
        </p>
        <p>
          <strong>Teste:</strong> 30 dias grátis, sem cartão. No fim do teste, a
          cobrança só começa se você escolher um plano.
        </p>
        <p>
          <strong>Preço fundador:</strong> os primeiros personais da lista de
          acesso antecipado mantêm o preço enquanto a assinatura ficar ativa.
          Limite de vagas: <ToDefine />
        </p>
        <p>
          <strong>Pagamento:</strong> assinatura mensal ou anual, renovada
          automaticamente até você cancelar. Meio de pagamento: <ToDefine />
        </p>
        <p>
          <strong>Cancelamento:</strong> a qualquer momento, sem multa. O plano
          segue ativo até o fim do período pago.
        </p>
        <p>
          <strong>Arrependimento e garantia:</strong> você pode desistir em até
          7 dias da contratação, com reembolso integral (CDC, art. 49). Além
          disso, damos garantia de 30 dias na primeira cobrança: pediu,
          devolvemos o valor.
        </p>
      </>
    ),
  },
  {
    id: "propriedade-intelectual",
    title: "Propriedade intelectual",
    content: (
      <p>
        O software, a marca e os vídeos da biblioteca pertencem ao IronForge ou
        a quem os licenciou. As fichas, planos e textos que o personal cria
        continuam dele; ele nos autoriza a guardá-los e exibi-los só para
        prestar o serviço.
      </p>
    ),
  },
  {
    id: "disponibilidade",
    title: "Disponibilidade e limitação de responsabilidade",
    content: (
      <p>
        Trabalhamos para manter o serviço no ar, mas pode haver pausas para
        manutenção ou falhas fora do nosso controle. Respondemos pelos danos que
        causarmos, nos termos do Código de Defesa do Consumidor; não respondemos
        pelo conteúdo e pela prescrição feitos pelo personal. Nenhuma cláusula
        destes termos afasta direitos garantidos ao consumidor por lei.
      </p>
    ),
  },
  {
    id: "suspensao",
    title: "Suspensão e encerramento",
    content: (
      <p>
        Podemos suspender ou encerrar a conta que violar estes termos, com aviso
        prévio sempre que possível. Você pode encerrar a sua conta quando
        quiser. Depois do encerramento, os dados seguem o que diz a Política de
        Privacidade.
      </p>
    ),
  },
  {
    id: "alteracoes",
    title: "Alterações destes termos",
    content: (
      <p>
        Podemos atualizar estes termos. Mudanças relevantes são avisadas por
        e-mail ou no painel com antecedência, e a data no topo mostra a versão
        em vigor.
      </p>
    ),
  },
  {
    id: "foro",
    title: "Lei aplicável e foro",
    content: (
      <p>
        Estes termos seguem a lei brasileira. Se você for consumidor, o foro é o
        do seu domicílio (CDC, art. 101, I).
      </p>
    ),
  },
];

const Terms = () => <LegalDocument title="Termos de Uso" sections={SECTIONS} />;

export default Terms;
