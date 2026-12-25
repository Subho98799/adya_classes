import Image from 'next/image';

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className = 'brand__logo', priority = false }: LogoProps) {
  return (
    <Image
      src="/adya-logo.png"
      alt="Adya Classes"
      width={680}
      height={198}
      sizes="(max-width: 700px) 140px, 260px"
      priority={priority}
      className={className}
    />
  );
}
