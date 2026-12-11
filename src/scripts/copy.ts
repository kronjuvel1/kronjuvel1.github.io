export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function initCopy(): void {
  const btn = document.querySelector<HTMLButtonElement>("[data-copy-email]");
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  const email = document.getElementById("email");
  if (!btn || !status || !email) return;
  const label = btn.querySelector<HTMLElement>("[data-copy-label]") ?? btn;
  const idle = label.textContent;

  let timer: number | undefined;
  // The button itself says "Copied!" for 2 seconds; the status line says it for screen readers.
  const flash = (text: string, ok: boolean) => {
    label.textContent = text;
    btn.dataset.state = ok ? "copied" : "failed";
    status.textContent = ok ? "Email address copied" : text;
    clearTimeout(timer);
    timer = window.setTimeout(() => { label.textContent = idle; delete btn.dataset.state; status.textContent = ""; }, 2000);
  };

  btn.addEventListener("click", async () => {
    if (await copyText(email.textContent!.trim())) return flash("Copied!", true);
    // No clipboard access (old browser, insecure page): select the address so Ctrl+C works.
    const r = document.createRange();
    r.selectNodeContents(email);
    const s = window.getSelection()!;
    s.removeAllRanges();
    s.addRange(r);
    flash("Press Ctrl+C", false);
  });
}
