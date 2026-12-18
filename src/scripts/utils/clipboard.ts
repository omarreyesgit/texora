// Copiar al portapapeles, con respuesta visual en el botón que lo dispara.

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Alternativa para contextos sin API de portapapeles (p. ej. http no local).
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

const copyTimers = new WeakMap<HTMLButtonElement, number>();

export async function copyWithFeedback(button: HTMLButtonElement, text: string) {
  const label = button.dataset.label ?? button.textContent?.trim() ?? '';
  button.dataset.label = label;
  const ok = await copyText(text);
  button.classList.toggle('is-copied', ok);
  button.textContent = ok ? 'Copiado' : 'No se pudo copiar';
  window.clearTimeout(copyTimers.get(button));
  copyTimers.set(
    button,
    window.setTimeout(() => {
      button.classList.remove('is-copied');
      button.textContent = label;
    }, 1600)
  );
}
