// Capabilities: point at (or focus) a project and the tools it uses are underlined while the rest fade.
// Click keeps a project selected and shows a link to it; click again or press Esc to clear.
export function initCapabilities() {
  const section = document.getElementById("capabilities");
  const list = section?.querySelector<HTMLElement>("[data-cap-list]");
  const sum = section?.querySelector<HTMLElement>("[data-cap-sum]");
  if (!section || !list || !sum) return;

  const buttons = [...list.querySelectorAll<HTMLButtonElement>("[data-cap]")];
  const groups = [...section.querySelectorAll<HTMLElement>(".cap-g")];
  const tools = [...section.querySelectorAll<HTMLElement>(".cap-t")];
  let pinned: string | null = null;
  let lastPointer = "";

  const set = (id: string | null) => {
    section.classList.toggle("cap-on", !!id);
    let count = 0;
    tools.forEach((t) => {
      const on = !!id && (t.dataset.uses ?? "").split(" ").includes(id);
      t.classList.toggle("on", on);
      if (on) count++;
    });
    let areas = 0;
    groups.forEach((g) => {
      const hit = !!g.querySelector(".cap-t.on");
      g.classList.toggle("hit", hit);
      if (hit) areas++;
    });
    buttons.forEach((b) => {
      const on = b.dataset.cap === id;
      b.classList.toggle("on", on);
      b.classList.toggle("pinned", on && pinned === id);
      b.setAttribute("aria-pressed", String(pinned === b.dataset.cap));
    });

    sum.textContent = "";
    const b = buttons.find((x) => x.dataset.cap === id);
    if (!b) return;
    sum.append(`${count} tools across ${areas} areas`);
    if (pinned === id && b.dataset.href) {
      const a = document.createElement("a");
      a.href = b.dataset.href;
      a.textContent = `${b.dataset.cta ?? "Open"} →`;
      sum.append(" · ", a);
    }
  };

  buttons.forEach((b) => {
    const id = b.dataset.cap!;
    b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !pinned) set(id); });
    b.addEventListener("focus", () => { if (!pinned) set(id); });
    b.addEventListener("pointerdown", (e) => { lastPointer = e.pointerType; });
    b.addEventListener("click", () => {
      pinned = pinned === id ? null : id;
      // On touch, :hover sticks after a tap, so only keep the preview for a real mouse.
      const hovering = lastPointer === "mouse" && b.matches(":hover");
      set(pinned ?? (hovering ? id : null));
      if (!pinned && lastPointer !== "mouse") b.blur();
    });
  });
  list.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !pinned) set(null); });
  list.addEventListener("focusout", (e) => { if (!list.contains(e.relatedTarget as Node) && !pinned) set(null); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (pinned || section.classList.contains("cap-on"))) { pinned = null; set(null); }
  });
}
