import logo from "./digiexcellentialogo.png";

export default function LogoIcon({ className }: { className?: string }) {
  return (
    <img
      src={logo.src}
      alt="Digiexcellentia logo"
      width={logo.width}
      height={logo.height}
      className={`object-contain ${className ?? ""}`}
    />
  );
}