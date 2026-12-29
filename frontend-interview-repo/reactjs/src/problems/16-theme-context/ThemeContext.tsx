import { createContext, PropsWithChildren, useContext, useState } from "react";

type Theme = "light" | "dark";
const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void } | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>("light");
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme: () => setTheme((value) => value === "light" ? "dark" : "light") }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeToggle() {
  return (
    <ThemeProvider>
      <ThemeContent />
    </ThemeProvider>
  );
}

function ThemeContent() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("ThemeContent must be inside ThemeProvider");

  return (
    <section
      className="panel"
      style={{
        color: context.theme === "dark" ? "#f8fafc" : "#172033",
        background: context.theme === "dark" ? "#172033" : "#ffffff",
      }}
    >
      <button onClick={context.toggleTheme}>Toggle {context.theme} theme</button>
      <p>Theme context avoids prop drilling through deeply nested components.</p>
    </section>
  );
}
