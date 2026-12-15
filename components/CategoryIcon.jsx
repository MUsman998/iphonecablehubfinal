import { BatteryCharging, Cable, Magnet, Plug, Smartphone, Zap } from "lucide-react";

const icons = {
  cable: Cable,
  plug: Plug,
  magnet: Magnet,
  battery: BatteryCharging,
  zap: Zap,
};

export default function CategoryIcon({ name, className = "h-6 w-6" }) {
  const Icon = icons[name] || Smartphone;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.6} />;
}
