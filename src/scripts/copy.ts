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

  let timer: number | undefined;
  const say = (msg: string) => {
    status.textContent = msg;
    clearTimeout(timer);
    timer = window.setTimeout(() => (status.textContent = ""), 2500);
  };

  btn.addEventListener("click", async () => {
    if (await copyText(email.textContent!.trim())) return say("Email copied");
    const r = document.createRange();
    r.selectNodeContents(email);
    const s = window.getSelection()!;
    s.removeAllRanges();
    s.addRange(r);
    say("Selected. Press Ctrl+C to copy.");
  });
}
