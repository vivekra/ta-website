import { LogoFull } from "./LogoArt";

export function Logo({ className = "h-7 w-auto" }: { className?: string }) {
  return <LogoFull className={className} />;
}
