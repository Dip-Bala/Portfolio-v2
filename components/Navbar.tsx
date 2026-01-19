"use client";

import { NavItem } from "@/types/NavItemTypes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SmileIcon from "@/app/assets/smile.svg";
import SmileFocusIcon from "@/app/assets/smiley-focus.svg";
import LaptopIcon from "@/app/assets/laptop.svg";
import LaptopFocusIcon from "@/app/assets/laptop-focus.svg";
import PlaneIcon from "@/app/assets/plane.svg";
import PlaneFocusIcon from "@/app/assets/plane-focus.svg";
import SwitchOffIcon from "@/app/assets/switch-off.svg";
import SwitchOnIcon from "@/app/assets/switch-on.svg";
import Switch from "@/app/assets/switch.svg";
import Theme from "@/app/theme";

export const navItems: NavItem[] = [
  {
    type: "link",
    label: "About",
    href: "/about",
    icon: SmileIcon,
    focusIcon: SmileFocusIcon,
    animation: "-rotate-10",
  },
  {
    type: "link",
    label: "Projects",
    href: "/projects",
    icon: LaptopIcon,
    focusIcon: LaptopFocusIcon,
    animation: "rotate-5",
  },
  {
    type: "link",
    label: "Contact",
    href: "/contact",
    icon: PlaneIcon,
    focusIcon: PlaneFocusIcon,
    animation: "-rotate-5",
  },
  {
    type: "action",
    label: "Theme",
    icon: Switch,
    focusIcon: SwitchOnIcon,
    animation: "rotate-5",
  },
];


export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="w-full px-6 md:px-40 py-4 flex flex-col md:flex-row items-center justify-between">
      {/* Logo */}
      <Link
        href="/"
        className="text-2xl font-roboto font-medium uppercase cursor-pointer text-[var(--accent-highlight)]"
      >
        db
      </Link>

      {/* Divider */}
      <div className="h-0.5 w-full border-t border-[var(--accent-lime-soft)]/20 absolute top-16 md:top-22 right-0" />

      {/* Nav Items */}
      <div className="flex gap-6 md:gap-10 mt-4 md:mt-0 flex-wrap justify-center relative md:top-10">
        {navItems.map((item, index) => {
          /* ================= ACTION ITEM ================= */
          if (item.type === "action") {
            const Icon = item.icon;

            return (
                <Theme key={item.label} />
            );
          }

          /* ================= LINK ITEM ================= */
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          const Icon =
            isActive && item.focusIcon ? item.focusIcon : item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex flex-col items-center gap-2
                cursor-pointer transform transition
                hover:scale-110
                ${item.animation ?? ""}
                ${
                  isActive
                    ? "text-[var(--accent-primary)] scale-110"
                    : "text-[var(--text-secondary)] hover:text-[var(--accent-highlight)]"
                }
              `}
            >
              <Icon className="w-12 h-12 transition-colors" />
              <p className="text-md font-semibold lowercase">
                {item.label}
              </p>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
