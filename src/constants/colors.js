// Centralized color definitions for the application

export const Colors = {
  // Primary Brand Colors
  primary: {
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    gradientHover: "linear-gradient(135deg, #7c8fec 0%, #8b5cb5 100%)",
    blue: "#667eea",
    purple: "#764ba2",
    blueLight: "#7c8fec",
    purpleLight: "#8b5cb5",
  },

  // Secondary Colors
  secondary: {
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    gradientHover: "linear-gradient(135deg, #5fb5ff 0%, #1af5ff 100%)",
    blue: "#4facfe",
    cyan: "#00f2fe",
    blueLight: "#5fb5ff",
    cyanLight: "#1af5ff",
    accent: "#007acc",
  },

  // Background Colors
  background: {
    main: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    white: "#ffffff",
    headerDark: "#282c34",
    overlay: "rgba(0, 0, 0, 0.5)",
    overlayLight: "rgba(0, 0, 0, 0.9)",
    overlayWhite: "rgba(255, 255, 255, 0.9)",
    overlayWhiteLight: "rgba(255, 255, 255, 0.2)",
    overlayWhiteMedium: "rgba(255, 255, 255, 0.6)",
    hoverLight: "#f8f9ff",
    disabled: "#cccccc",
  },

  // Text Colors
  text: {
    primary: "#333333",
    secondary: "#666666",
    tertiary: "#999999",
    white: "#ffffff",
    link: "#61dafb",
  },

  // Border Colors
  border: {
    light: "#f0f0f0",
    medium: "#e0e0e0",
    focus: "#4facfe",
    white: "rgba(255, 255, 255, 0.2)",
  },

  // Status Colors
  status: {
    error: {
      background: "#fee",
      text: "#c33",
      border: "#fcc",
    },
    loading: {
      spinner: "#3498db",
      background: "#f3f3f3",
    },
  },

  // Shadow Colors
  shadow: {
    light: "rgba(0, 0, 0, 0.08)",
    medium: "rgba(0, 0, 0, 0.1)",
    dark: "rgba(0, 0, 0, 0.15)",
    darker: "rgba(0, 0, 0, 0.2)",
    darkest: "rgba(0, 0, 0, 0.3)",
    primary: "rgba(102, 126, 234, 0.3)",
    primaryHover: "rgba(102, 126, 234, 0.4)",
    secondary: "rgba(79, 172, 254, 0.3)",
    secondaryHover: "rgba(79, 172, 254, 0.4)",
    focus: "rgba(79, 172, 254, 0.1)",
  },

  // Skeleton Loading Colors
  skeleton: {
    base: "#f0f0f0",
    gradient: "linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)",
    shimmer: "rgba(255, 255, 255, 0.6)",
  },
};

export default Colors;
