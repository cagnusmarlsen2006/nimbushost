import { useEffect, useState } from "react"

function getInitialTheme() {
  if (typeof document === "undefined") return "light"
  return document.documentElement.getAttribute("data-theme") || "light"
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
    try {
      localStorage.setItem("theme", theme)
    } catch {
      /* localStorage unavailable (e.g. private browsing) */
    }
  }, [theme])

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"))
  }

  return { theme, toggleTheme }
}
