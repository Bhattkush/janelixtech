try {
  const saved = localStorage.getItem("janelix-theme");
  if (saved === "light" || saved === "dark")
    document.documentElement.dataset.theme = saved;
} catch {}
