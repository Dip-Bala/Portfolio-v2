import { ComponentType, SVGProps } from "react";

interface BaseNavItem {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  focusIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  animation?: string;
}

interface LinkNavItem extends BaseNavItem {
  type: "link";
  href: string;
}

interface ActionNavItem extends BaseNavItem {
  type: "action";
  onClick?: () => void;
}

export type NavItem = LinkNavItem | ActionNavItem;
