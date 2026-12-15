import type { Metadata } from "next";
import {
  LegalDocument,
  type LegalSection,
  ToDefine,
} from "@/sections/legal-document";

export const metadata: Metadata = {
  title: "Política de Privacidade | IronForge",
  description:
    "Como o IronForge trata os dados do personal e dos alunos, com base na LGPD: dados coletados, finalidades, direitos do titular e contato do encarregado.",
  alternates: { canonical: "/privacidade/" },
  robots: { index: false, follow: false },
};

const SECTIONS: LegalSection[] = [
  {
    id: "quem-somos",
    title: "Quem somos",
    content: (
      <>
        <p>
          O IronForge é um sistema para personal trainer: um painel web onde o
          personal monta, periodiza e acompanha o treino dos alunos, e um app
          onde o aluno vê e registra o treino. Esta política explica como
          tratamos dados pessoais, conforme a Lei Geral de Proteção de Dados
          (LGPD, Lei 13.709/2018).
        </p>
        <p>
          Para os dados da conta do personal e da lista de acesso antecipado, o
          IronForge é o controlador. Para os dados dos alunos que o personal
          cadastra, o personal decide o que registrar e o IronForge trata esses
          dados para prestar o serviço a ele.
        </p>
        <p>
          <strong>Razão social e CNPJ:</strong> <ToDefine />
        </p>
        <p>
          <strong>Endereço:</strong> <ToDefine />
        </p>
      </>
    ),
  },
  {
    id: "dados",
    title: "Quais dados tratamos",
    content: (
      <ul>
        <li>
          <strong>Lista de acesso antecipado:</strong> nome, e-mail, WhatsApp
          (opcional) e quantos alunos você tem.
        </li>
        <li>
          <strong>Conta do personal:</strong> nome, e-mail, senha (guardada de
          forma que nem nós conseguimos ler) e dados profissionais que você
          informar.
        </li>
        <li>
          <strong>Dados do aluno cadastrados pelo personal:</strong> nome,
          contato e as fichas de treino atribuídas.
        </li>
        <li>
          <strong>Registros de treino:</strong> séries, cargas, repetições e
          treinos concluídos ou encerrados antes do fim.
        </li>
        <li>
          <strong>Medidas corporais e dados de saúde:</strong> quando
          registrados, são dados pessoais sensíveis (LGPD, art. 5º, II) e
          recebem o tratamento do art. 11.
        </li>
        <li>
          <strong>Registros técnicos:</strong> endereço IP, data e hora de
          acesso e informações do navegador ou do aparelho, usados para operar e
          proteger o serviço.
        </li>
      </ul>
    ),
  },
  {
    id: "finalidades",
    title: "Finalidades e bases legais",
    content: (
      <ul>
        <li>
          <strong>Avisar sobre o acesso antecipado:</strong> consentimento (art.
          7º, I), que você pode revogar a qualquer momento.
        </li>
        <li>
          <strong>Criar e manter a conta e prestar o serviço:</strong> execução
          de contrato (art. 7º, V).
        </li>
        <li>
          <strong>Registrar treinos, medidas e dados de saúde do aluno:</strong>{" "}
          consentimento específico e destacado do aluno, ou do responsável
          legal, colhido pelo personal (art. 11, I).
        </li>
        <li>
          <strong>Guardar registros de acesso:</strong> cumprimento de obrigação
          legal (art. 7º, II, e Marco Civil da Internet, art. 15).
        </li>
        <li>
          <strong>Proteger o serviço e prevenir fraude:</strong> legítimo
          interesse (art. 7º, IX).
        </li>
      </ul>
    ),
  },
  {
    id: "compartilhamento",
    title: "Compartilhamento",
    content: (
      <>
        <p>
          Cada personal vê apenas os próprios alunos. Os dados de um aluno não
          aparecem para outro personal.
        </p>
        <p>
          Compartilhamos dados só com fornecedores que operam o serviço em nosso
          nome, como hospedagem e infraestrutura, envio de e-mail e, quando
          existir, processamento de pagamento. Eles tratam os dados apenas para
          essa finalidade. Não vendemos dados pessoais.
        </p>
      </>
    ),
  },
  {
    id: "transferencia-internacional",
    title: "Transferência internacional",
    content: (
      <p>
        Os servidores de hospedagem podem ficar fora do Brasil. Nesse caso, a
        transferência segue o art. 33 da LGPD, com fornecedores que oferecem
        garantias contratuais de proteção de dados.
      </p>
    ),
  },
  {
    id: "retencao",
    title: "Por quanto tempo guardamos",
    content: (
      <ul>
        <li>
          Lista de acesso antecipado: até o lançamento ou até você pedir para
          sair.
        </li>
        <li>
          Conta, alunos e treinos: enquanto a conta estiver ativa. Depois do
          encerramento, eliminamos ou anonimizamos, salvo o que a lei obrigar a
          guardar.
        </li>
        <li>
          Registros de acesso: 6 meses (Marco Civil da Internet, art. 15).
        </li>
      </ul>
    ),
  },
  {
    id: "direitos",
    title: "Seus direitos",
    content: (
      <>
        <p>Pelo art. 18 da LGPD, você pode pedir a qualquer momento:</p>
        <ul>
          <li>confirmação de que tratamos seus dados;</li>
          <li>acesso aos dados;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>
            anonimização, bloqueio ou eliminação de dados desnecessários,
            excessivos ou tratados em desacordo com a lei;
          </li>
          <li>portabilidade dos dados a outro fornecedor;</li>
          <li>eliminação dos dados tratados com o seu consentimento;</li>
          <li>informação sobre com quem compartilhamos seus dados;</li>
          <li>
            informação sobre a possibilidade de não consentir e o que isso
            implica;
          </li>
          <li>revogação do consentimento.</li>
        </ul>
        <p>
          Para exercer um direito, escreva para o e-mail de contato abaixo.
          Respondemos em até 15 dias. Se o aluno pedir algo sobre dados que o
          personal cadastrou, avisamos o personal e ajudamos a atender. Você
          também pode reclamar à Autoridade Nacional de Proteção de Dados
          (ANPD), em gov.br/anpd.
        </p>
      </>
    ),
  },
  {
    id: "criancas",
    title: "Crianças e adolescentes",
    content: (
      <p>
        O site e o painel são para profissionais adultos. O aluno menor de 18
        anos só usa o app com o consentimento de um dos pais ou do responsável
        legal, colhido pelo personal antes do cadastro, conforme o art. 14 da
        LGPD.
      </p>
    ),
  },
  {
    id: "seguranca",
    title: "Segurança",
    content: (
      <p>
        Usamos medidas técnicas e administrativas para proteger os dados: acesso
        por login com senha, separação dos dados de cada personal e acesso
        interno restrito a quem precisa. Nenhum sistema é livre de falhas; se
        houver um incidente de segurança com risco relevante, avisamos os
        afetados e a ANPD, como manda o art. 48 da LGPD.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <p>
        Este site não usa cookies. O painel do personal usa apenas cookies
        essenciais de sessão, necessários para manter você conectado; sem eles,
        o login não funciona. Não usamos cookies de publicidade.
      </p>
    ),
  },
  {
    id: "alteracoes",
    title: "Alterações desta política",
    content: (
      <p>
        Podemos atualizar esta política. A data no topo mostra a versão em
        vigor. Mudanças relevantes são avisadas por e-mail ou no painel antes de
        valer.
      </p>
    ),
  },
  {
    id: "contato",
    title: "Contato e encarregado",
    content: (
      <>
        <p>
          <strong>Encarregado (DPO):</strong> <ToDefine />
        </p>
        <p>
          <strong>E-mail de contato:</strong> <ToDefine />
        </p>
      </>
    ),
  },
];

const Privacy = () => (
  <LegalDocument title="Política de Privacidade" sections={SECTIONS} />
);

export default Privacy;
