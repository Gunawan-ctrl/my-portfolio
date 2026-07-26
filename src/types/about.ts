import { type LucideIcon } from "lucide-react";

export interface About {
  icon: LucideIcon;
  title: string;
  value: string;
  hightlight?: boolean;
  success?: boolean;
  href?: string;
}
