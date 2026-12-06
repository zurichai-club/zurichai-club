import { readFileSync } from "node:fs";
import { clubName } from "../../src/brand";

function readLogo(fileName: string): string {
  const file = new URL(`../../public/brand/${fileName}`, import.meta.url);
  return `data:image/svg+xml;base64,${readFileSync(file, "base64")}`;
}

const logos = {
  light: readLogo("city-bar.svg"),
  dark: readLogo("city-bar-dark.svg")
};

export function isClubBrandTitle(title: string): boolean {
  return /^z[uü]rich\s+(?:applied\s+)?ai\s+(?:club|meetup)$/iu.test(title.trim());
}

export function renderClubLogo(surface: keyof typeof logos = "light"): string {
  return `<img class="brand-logo" src="${logos[surface]}" width="346" height="178" alt="${clubName}" />`;
}
