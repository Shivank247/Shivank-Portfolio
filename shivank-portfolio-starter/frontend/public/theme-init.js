try { const t = localStorage.getItem('portfolio-theme'); document.documentElement.dataset.theme = t === 'light' || t === 'dark' ? t : 'dark'; } catch {}
