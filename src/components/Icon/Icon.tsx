import externalLinkIcon from "./icons/external-link.svg?no-inline";
import clockIcon from "./icons/clock.svg?no-inline";
import infoIcon from "./icons/info.svg?no-inline";
import moonIcon from "./icons/moon.svg?no-inline";
import sunIcon from "./icons/sun.svg?no-inline";

type IconProps = {
  icon: string;
  className?: string;
};

const icons: Record<string, { src: string; viewBox: string }> = {
  clock: { src: clockIcon, viewBox: "0 0 24 24" },
  "external-link": { src: externalLinkIcon, viewBox: "0 0 16 16" },
  info: { src: infoIcon, viewBox: "0 0 24 24" },
  moon: { src: moonIcon, viewBox: "0 0 24 24" },
  sun: { src: sunIcon, viewBox: "0 0 24 24" },
};

export const Icon = function({ icon, className }: IconProps) {
  const selectedIcon = icons[icon] ?? icons.info;

  return (
    <svg className={className} aria-hidden="true" viewBox={selectedIcon.viewBox}>
      <use href={`${selectedIcon.src}#icon`} />
    </svg>
  );
};
