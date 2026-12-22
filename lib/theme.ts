export type Theme = "light" | "dark";

const KEY = "theme";
const listeners = new Set<() => void>();

// Seçim <html data-theme> üzerindedir; yoksa sistem ayarı geçerlidir. Renkler app/globals.css içinde ona bağlanır.
export function chosenTheme() {
  return (document.documentElement.dataset.theme as Theme | undefined) ?? null;
}

export function currentTheme(): Theme {
  return chosenTheme() ?? systemTheme();
}

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Sistemle aynı tema seçilirse kayıt silinir; site yeniden sistem ayarını izler.
export function chooseTheme(theme: Theme) {
  const follow = theme === systemTheme();
  if (follow) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    if (follow) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // Depolama kapalıysa seçim yalnızca sayfa yenilenene kadar geçerlidir.
  }
  listeners.forEach((listener) => listener());
}

export function subscribeTheme(listener: () => void) {
  const query = window.matchMedia("(prefers-color-scheme: dark)");
  listeners.add(listener);
  query.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", listener);
  };
}

// <head> içinde, sayfa çizilmeden çalışır: kayıtlı tema parlamadan uygulanır, tarayıcının çubuğu yer açmadan gizlenir.
export const themeScript = `(function(d){d.scrollbar="idle";try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")d.theme=t}catch(e){}})(document.documentElement.dataset)`;
