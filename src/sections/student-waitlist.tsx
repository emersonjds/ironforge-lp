import { BrandWhatsapp } from "@/components/icons/tabler";
import { SectionWrapper } from "@/components/section-wrapper";
import {
  SHARE_HREF,
  STUDENT_BODY,
  STUDENT_SHARE,
  STUDENT_SUBMIT,
  STUDENT_SUCCESS,
  STUDENT_TITLE,
} from "@/content/cta";
import {
  BUTTON_CLASS,
  Consent,
  EmailField,
  ENDPOINT,
  FormStatus,
  Honeypot,
  NameField,
  WhatsappField,
} from "./lead-form";

export const StudentWaitlist = () => (
  <SectionWrapper id="lista-aluno" theme="dark" aria-labelledby="aluno-titulo">
    <div className="mx-auto max-w-[720px] rounded-[2px] border-2 border-primary p-5 sm:p-8">
      <h2
        id="aluno-titulo"
        className="text-balance font-display text-h3 uppercase tracking-[0.01em]"
      >
        {STUDENT_TITLE}
      </h2>
      <p className="mt-4 text-pretty text-lead text-subtle">{STUDENT_BODY}</p>
      <div className="mt-8 rounded-[2px] bg-primary p-5 text-left">
        <form
          data-lead-form
          data-audience="athlete"
          data-endpoint={ENDPOINT}
          className="grid gap-5"
        >
          <NameField />
          <EmailField />
          <WhatsappField />
          <Honeypot />
          <Consent topic="o app" />
          <button type="submit" disabled className={BUTTON_CLASS}>
            {STUDENT_SUBMIT}
          </button>
          <p className="text-center text-on-primary text-sm">
            Seus dados ficam só com o IronForge.
          </p>
          <FormStatus />
        </form>
        <p
          data-lead-success
          hidden
          tabIndex={-1}
          className="text-center font-display text-h3 text-on-primary uppercase"
        >
          {STUDENT_SUCCESS}
        </p>
      </div>
    </div>
    <p className="mt-6 text-center">
      <a
        href={SHARE_HREF}
        className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-2 decoration-primary underline-offset-8"
      >
        <BrandWhatsapp />
        {STUDENT_SHARE}
      </a>
    </p>
  </SectionWrapper>
);
