import { Platform } from "react-native";

declare global {
  namespace ReactNative {
    interface PlatformExtensions {
      defaultIsDarkMode: boolean;
    }
  }
}

/**
 * Tema visual do app Locigo — "Evolução da Moda".
 * Reproduz a identidade visual do projeto original (cores acentuantes rosa/roxo/azul, fundos escuros, texto claro).
 */
export const colors = {
  primary: "#E94560", // rosa / acento principal (AModa Pink80)
  primaryDark: "#D63A5A",
  secondary: "#533483", // roxo (PurpleGrey80)
  tertiary: "#0F3460", // azul escuro (Pink80)
  background: "#121223", // DarkBackground
  surface: "#1A1A2E", // DarkSurface
  surfaceLight: "#242440",
  card: "#1E2A4A",
  border: "#3A3A5A",
  text: "#FFFFFF",
  textSecondary: "#BBBBBB",
  textTertiary: "#888888",
  textDisabled: "#666666",
  error: "#E94560",
  errorLight: "#FF6B6B",
  success: "#1A5632", // acento verde para militares
  warning: "#FFB347",
  // categorias
  category: {
    roupas: "#E94560",
    armaduras: "#533483",
    civis: "#0F3460",
    militares: "#1A5632",
  },
  // placeholders / degradas
  gradientStart: "#1A1A2E",
  gradientEnd: "#0F3460",
};

export const FONTS = {
  display: Platform.select({ ios: "Avenir Next", android: "Roboto" }) || "sans-serif",
  heading: Platform.select({ ios: "Arial Rounded MT Bold", android: "Roboto" }) || "sans-serif",
  body: "sans-serif",
  caption: "sans-serif",
};

export const FONT_SIZE = {
  display: 42,
  heading: 28,
  title: 22,
  subtitle: 18,
  body: 15,
  bodySm: 13,
  caption: 11,
  badge: 10,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};
