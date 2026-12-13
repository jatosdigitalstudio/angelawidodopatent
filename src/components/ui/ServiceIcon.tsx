import {
  BadgeCheck,
  CircuitBoard,
  Copyright,
  Cpu,
  Eye,
  FileCheck2,
  Gavel,
  Globe,
  Lock,
  RefreshCw,
  Scale,
  Search,
  Shapes,
  ShieldAlert,
  Sprout,
} from "lucide-react";
import type { ServiceIconKey } from "@/lib/data/services";

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = "h-5 w-5" }: ServiceIconProps) {
  const props = { className, "aria-hidden": true as const };
  switch (icon) {
    case "cpu":
      return <Cpu {...props} />;
    case "badgeCheck":
      return <BadgeCheck {...props} />;
    case "shapes":
      return <Shapes {...props} />;
    case "copyright":
      return <Copyright {...props} />;
    case "lock":
      return <Lock {...props} />;
    case "circuitBoard":
      return <CircuitBoard {...props} />;
    case "sprout":
      return <Sprout {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "search":
      return <Search {...props} />;
    case "eye":
      return <Eye {...props} />;
    case "refreshCw":
      return <RefreshCw {...props} />;
    case "scale":
      return <Scale {...props} />;
    case "shieldAlert":
      return <ShieldAlert {...props} />;
    case "fileCheck":
      return <FileCheck2 {...props} />;
    case "gavel":
      return <Gavel {...props} />;
  }
}
