export const DemoQr = () => (
  <div className="hidden items-center gap-4 rounded-[20px] border border-[#E3E5EA] bg-white p-4 text-fg lg:flex">
    {/* biome-ignore lint/performance/noImgElement: static export, the QR is a committed SVG */}
    <img src="/qr/demo.svg" alt="" width={120} height={120} />
    <p className="flex flex-col gap-1">
      <span className="font-bold text-sm">Aponte a câmera</span>
      <span className="text-[13px]">Abra o app do aluno no seu celular</span>
    </p>
  </div>
);
