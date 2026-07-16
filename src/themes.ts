import { extendTheme, ThemeConfig, type StyleFunctionProps } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

/* The arcade palette mirrors the CSS variables in index.css so Chakra
   components and raw CSS stay in lock-step. */
const theme = extendTheme({
  config,
  fonts: {
    heading: `'Chakra Petch', ui-sans-serif, system-ui, sans-serif`,
    body: `'Sora', ui-sans-serif, system-ui, sans-serif`,
  },
  semanticTokens: {
    colors: {
      "arcade.bg": { default: "#07080c" },
      "arcade.surface": { default: "#11141d" },
      "arcade.surface2": { default: "#161a26" },
      "arcade.border": { default: "#232838" },
      "arcade.borderStrong": { default: "#313a52" },
      "arcade.text": { default: "#f4f6fb" },
      "arcade.dim": { default: "#aab2c5" },
      "arcade.faint": { default: "#6b7589" },
    },
  },
  colors: {
    // brand acid-lime ramp used by colorScheme="brand"
    brand: {
      50: "#f5fde0",
      100: "#e8fbb8",
      200: "#dcf98f",
      300: "#cff666",
      400: "#c6f24e",
      500: "#aedc34",
      600: "#97c61f",
      700: "#74980f",
      800: "#506b08",
      900: "#2c3d03",
    },
    gray: {
      50: "#f4f6fb",
      100: "#dfe3ec",
      200: "#aab2c5",
      300: "#6b7589",
      400: "#4a5468",
      500: "#313a52",
      600: "#232838",
      700: "#161a26",
      800: "#11141d",
      900: "#07080c",
    },
  },
  styles: {
    global: {
      "html, body": {
        bg: "transparent",
        color: "arcade.text",
      },
    },
  },
  components: {
    Heading: {
      baseStyle: { letterSpacing: "-0.01em" },
    },
    Button: {
      baseStyle: {
        fontWeight: 600,
        borderRadius: "10px",
        transitionProperty: "all",
        transitionDuration: "0.18s",
        _focusVisible: {
          boxShadow: "0 0 0 2px #07080c, 0 0 0 4px #c6f24e",
        },
      },
      variants: {
        solid: (props: StyleFunctionProps) =>
          props.colorScheme === "brand"
            ? {
                bg: "brand.400",
                color: "#06150a",
                _hover: { bg: "brand.300", _disabled: { bg: "brand.400" } },
                _active: { bg: "brand.500" },
              }
            : {},
        link: {
          color: "arcade.dim",
          _hover: { color: "arcade.text", textDecoration: "none" },
        },
        arcade: {
          bg: "arcade.surface2",
          color: "arcade.text",
          border: "1px solid",
          borderColor: "arcade.border",
          _hover: {
            bg: "arcade.surface",
            borderColor: "arcade.borderStrong",
          },
          _active: { bg: "arcade.surface" },
        },
      },
    },
    Menu: {
      baseStyle: {
        list: {
          bg: "arcade.surface",
          borderColor: "arcade.border",
          boxShadow: "0 18px 50px -18px rgba(0,0,0,0.85)",
          borderRadius: "12px",
          py: 2,
          overflow: "hidden",
        },
        item: {
          bg: "transparent",
          fontSize: "sm",
          _hover: { bg: "arcade.surface2", color: "brand.300" },
          _focus: { bg: "arcade.surface2" },
        },
      },
    },
    Input: {
      variants: {
        filled: {
          field: {
            bg: "arcade.surface",
            borderRadius: "999px",
            border: "1px solid",
            borderColor: "arcade.border",
            _hover: { bg: "arcade.surface2" },
            _focusVisible: {
              bg: "arcade.surface2",
              borderColor: "brand.400",
              boxShadow: "0 0 0 1px #c6f24e",
            },
          },
        },
      },
    },
    Skeleton: {
      baseStyle: {
        borderRadius: "8px",
      },
    },
  },
});

export default theme;
