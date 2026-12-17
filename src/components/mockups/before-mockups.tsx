import { Mockup } from "./mockup";

const BUBBLES = [
  "Bom dia! Qual é o treino de hoje?",
  "Prof, perdi a ficha, manda de novo?",
  "Hoje é A ou B?",
  "Fiz só metade, conta?",
];

const CHATS = [
  ["Ana", "Prof, manda a ficha?", "09:12"],
  ["Bruno", "Hoje é A ou B?", "08:40"],
  ["Carla", "Fiz só metade, conta?", "ontem"],
  ["Lucas", "visto por último há 3 semanas", ""],
];

const Avatar = ({ name }: { name: string }) => (
  <span className="grid size-[2.4em] shrink-0 place-items-center rounded-full bg-[#D1D5DB] font-bold">
    {name[0]}
  </span>
);

export const ChatMockup = ({ list = false }: { list?: boolean }) => (
  <Mockup
    kind="app"
    label={
      list
        ? "Ilustração de conversas no WhatsApp: o aluno Lucas visto por último há 3 semanas"
        : "Ilustração de um grupo de WhatsApp com alunos pedindo a ficha"
    }
  >
    <div className="flex h-full flex-col bg-white px-[1.2em] pt-[3.4em] text-[#111827]">
      <div className="flex items-center justify-between border-[#D1D5DB] border-b pb-[0.8em]">
        <span className="font-bold text-[1.3em]">WhatsApp · Alunos</span>
        <span className="rounded-full bg-[#F3F4F6] px-[0.7em] py-[0.2em] font-bold">
          37 não lidas
        </span>
      </div>
      {list ? (
        <ul className="grid">
          {CHATS.map(([name, text, time]) => (
            <li
              key={name}
              className={`flex items-center gap-[0.8em] border-[#E5E7EB] border-b py-[0.8em] ${time ? "" : "text-[#6B7280]"}`}
            >
              <Avatar name={name} />
              <span className="grid min-w-0 flex-1">
                <span className="font-bold">{name}</span>
                <span className="truncate">{text}</span>
              </span>
              <span>{time}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid gap-[0.8em] py-[1em]">
          {BUBBLES.map((bubble) => (
            <p
              key={bubble}
              className="max-w-[85%] rounded-[1em] rounded-tl-[0.2em] bg-[#F3F4F6] px-[0.9em] py-[0.6em]"
            >
              {bubble}
            </p>
          ))}
        </div>
      )}
      <p className="mt-auto mb-[2.6em] rounded-full bg-[#F3F4F6] px-[1em] py-[0.6em]">
        Mensagem
      </p>
    </div>
  </Mockup>
);

const TABS = ["Ana", "Bruno", "Carla", "+37"];

export const SheetMockup = () => (
  <Mockup kind="panel" label="Ilustração de uma planilha com uma aba por aluno">
    <div className="grid bg-white text-[#111827]">
      <div className="flex gap-[0.6em] border-[#D1D5DB] border-b bg-[#F3F4F6] px-[1em] py-[0.7em]">
        <span className="size-[0.8em] rounded-full bg-[#D1D5DB]" />
        <span className="size-[0.8em] rounded-full bg-[#D1D5DB]" />
        <span className="size-[0.8em] rounded-full bg-[#D1D5DB]" />
        <span className="ml-[1em] font-bold">ficha_ana.xlsx</span>
      </div>
      {["Supino reto", "Agachamento", "Remada curvada", "Leg press"].map(
        (exercise, index) => (
          <div
            key={exercise}
            className="grid grid-cols-[2fr_1fr_1fr_1fr] border-[#E5E7EB] border-b px-[1em] py-[0.6em]"
          >
            <span>{exercise}</span>
            <span>4x{8 + index * 2}</span>
            <span>{40 + index * 10} kg</span>
            <span>60 s</span>
          </div>
        ),
      )}
      <div className="flex gap-[0.4em] bg-[#F3F4F6] px-[1em] py-[0.6em]">
        {TABS.map((tab, index) => (
          <span
            key={tab}
            className={`rounded-t-[0.4em] border border-[#D1D5DB] px-[0.8em] py-[0.3em] ${index === 0 ? "bg-white font-bold" : ""}`}
          >
            {tab}
          </span>
        ))}
      </div>
    </div>
  </Mockup>
);

export const FileMockup = () => (
  <Mockup kind="app" label="Ilustração de um PDF de ficha perdido na conversa">
    <div className="flex h-full flex-col gap-[1em] bg-white px-[1.2em] pt-[3.4em] text-[#111827]">
      <div className="flex items-center gap-[0.8em] rounded-[1em] bg-[#F3F4F6] p-[0.9em]">
        <span className="grid h-[3em] w-[2.4em] place-items-center rounded-[0.3em] bg-[#D1D5DB] font-bold">
          PDF
        </span>
        <span className="grid min-w-0">
          <span className="truncate font-bold">ficha_semana_v3_final.pdf</span>
          <span>2 páginas · 180 KB</span>
        </span>
      </div>
      <p className="max-w-[85%] self-end rounded-[1em] rounded-tr-[0.2em] bg-[#F3F4F6] px-[0.9em] py-[0.6em]">
        Fiz só metade hoje, conta?
      </p>
    </div>
  </Mockup>
);
