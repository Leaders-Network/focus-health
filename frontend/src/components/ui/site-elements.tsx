import Image from "next/image";

export const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Sparkle = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M10 1.5 12 7l5.5 2-5.5 2-2 5.5L8 11l-5.5-2L8 7l2-5.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
  </svg>
);

export function Logo({ footer = false, asChild = false }: { footer?: boolean; asChild?: boolean }) {
  const content = (
    <Image className="logo-image" src="/brand/logo-horizontal-light.png" alt="" width={832} height={270} priority={!footer} />
  );

  if (asChild) {
    return <span className={`logo${footer ? " logo-footer" : ""}`}>{content}</span>;
  }

  return (
    <a className={`logo${footer ? " logo-footer" : ""}`} href="#home" aria-label="Focus Health Technology home">
      {content}
    </a>
  );
}


