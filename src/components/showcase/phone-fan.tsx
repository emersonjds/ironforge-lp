import type { ReactNode } from "react";
import {
  AppHomeMockup,
  ProgressMockup,
  WorkoutMockup,
} from "../mockups/app-mockups";
import { Phone } from "./phone";

type Screen = { label: string; screen: ReactNode };

const SIDE =
  "absolute bottom-0 left-1/2 z-[2] w-[216px] origin-bottom lg:w-[300px]";

export const PhoneFan = ({
  left = { label: "Gráfico de progresso de carga", screen: <ProgressMockup /> },
  centre = {
    label: "Treino de hoje no app do aluno",
    screen: <AppHomeMockup />,
  },
  right = { label: "Treino em execução com vídeo", screen: <WorkoutMockup /> },
}: {
  left?: Screen;
  centre?: Screen;
  right?: Screen;
}) => (
  <div className="relative mx-auto flex w-full justify-center lg:w-[640px]">
    <div data-fan="centre" className="relative z-[3]">
      <Phone label={centre.label} className="w-[216px] lg:w-[300px]">
        {centre.screen}
      </Phone>
    </div>
    <div
      data-fan="left"
      className={`${SIDE} [transform:translateX(-50%)_translateX(-56%)_rotate(-9deg)_scale(.86)]`}
    >
      <Phone label={left.label} className="w-full">
        {left.screen}
      </Phone>
    </div>
    <div
      data-fan="right"
      className={`${SIDE} [transform:translateX(-50%)_translateX(56%)_rotate(9deg)_scale(.86)]`}
    >
      <Phone label={right.label} className="w-full">
        {right.screen}
      </Phone>
    </div>
  </div>
);
