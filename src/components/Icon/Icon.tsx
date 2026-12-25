import './Icon.css';

type IconProps = {
  icon: string;
  className?: string;
};

export const Icon = function({ icon, className }: IconProps) {
  return <span className={`material-symbols-rounded ${className}`}>{icon}</span>
};
