import {
  BookOpen,
  Box,
  Code,
  Layers,
  Palette,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "ylui";

interface MenuFeature {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const productLinks: MenuFeature[] = [
  {
    title: "Components",
    description: "32 accessible, typed and themeable building blocks.",
    href: "#components",
    icon: Box,
  },
  {
    title: "Theming",
    description: "Light, dark and system themes without flashing.",
    href: "#theming",
    icon: Palette,
  },
  {
    title: "Design tokens",
    description: "Semantic CSS variables for color, radius and type.",
    href: "#tokens",
    icon: Sparkles,
  },
  {
    title: "Customization",
    description: "Compose, override and extend every component.",
    href: "#customization",
    icon: SlidersHorizontal,
  },
];

const resourceLinks: MenuFeature[] = [
  {
    title: "Documentation",
    description: "Guides and API references.",
    href: "#docs",
    icon: BookOpen,
  },
  {
    title: "Hooks",
    description: "Theme, toast and clipboard utilities.",
    href: "#hooks",
    icon: Code,
  },
  {
    title: "Changelog",
    description: "What is new in every release.",
    href: "#changelog",
    icon: Layers,
  },
];

export function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Product" className="w-full">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[380px] gap-0.5 p-0">
              {productLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title}>
                    <NavigationMenuLink
                      href={item.href}
                      className="h-auto w-full items-start gap-3 rounded-[6px] p-2.5"
                    >
                      <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-border bg-surface text-[var(--yl-primary)]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="grid gap-0.5">
                        <span className="text-[13px] font-medium text-foreground">
                          {item.title}
                        </span>
                        <span className="text-[12px] leading-5 whitespace-normal text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                    </NavigationMenuLink>
                  </li>
                );
              })}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[230px] gap-0.5 p-0">
              {resourceLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title}>
                    <NavigationMenuLink
                      href={item.href}
                      className="h-auto w-full items-start gap-2.5 rounded-[6px] p-2.5"
                    >
                      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span className="grid gap-0.5">
                        <span className="text-[13px] font-medium text-foreground">
                          {item.title}
                        </span>
                        <span className="text-[12px] leading-5 whitespace-normal text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                    </NavigationMenuLink>
                  </li>
                );
              })}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#changelog">Changelog</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
