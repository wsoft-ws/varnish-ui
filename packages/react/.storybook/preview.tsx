import type { Preview, Decorator } from "@storybook/react";
// Includes the design tokens (@varnish-ui/theme/tokens.css): light on `:root`,
// dark under `[data-theme="dark"]`, exactly as consuming apps get them.
import "../src/styles/index.css";

const withTheme: Decorator = (Story, context) => {
  document.documentElement.setAttribute("data-theme", context.globals.theme ?? "light");
  return Story();
};

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Light or dark theme",
      toolbar: {
        icon: "mirror",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
