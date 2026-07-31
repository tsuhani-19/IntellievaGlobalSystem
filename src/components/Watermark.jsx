import { useBrandLogo } from "./Brand";

export default function Watermark() {
  const logo = useBrandLogo();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 grid place-items-center overflow-hidden"
    >
      <img
        src={logo}
        alt=""
        className="h-[62vw] w-[62vw] max-h-[720px] max-w-[720px] select-none object-contain opacity-[0.05] dark:opacity-[0.08]"
      />
    </div>
  );
}
