// Dropdown menus: <div data-menu><button data-menu-button>…</button><div class="menu" data-menu-list hidden>…</div></div>
// A disclosure, not an ARIA menu: the list holds ordinary links and buttons.
// Click or Enter opens, Esc (on the button or in the list) or a click outside closes, arrow keys move between items.
let menuId = 0;

export function initMenus(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>("[data-menu]").forEach((menu) => {
    if (menu.dataset.menuReady) return;
    menu.dataset.menuReady = "true";
    const button = menu.querySelector<HTMLButtonElement>("[data-menu-button]")!;
    const list = menu.querySelector<HTMLElement>("[data-menu-list]")!;
    const items = () => Array.from(list.querySelectorAll<HTMLElement>("a, button, input"));

    if (!list.id) list.id = `menu-list-${++menuId}`;
    button.setAttribute("aria-controls", list.id);
    button.setAttribute("aria-expanded", "false");

    const open = (focusFirst = false) => {
      list.hidden = false;
      button.setAttribute("aria-expanded", "true");
      if (focusFirst) (list.querySelector<HTMLElement>("input:checked") ?? items()[0])?.focus();
    };
    const close = (refocus = false) => {
      if (list.hidden) return;
      list.hidden = true;
      button.setAttribute("aria-expanded", "false");
      if (refocus) button.focus();
    };

    button.addEventListener("click", () => (list.hidden ? open() : close()));
    button.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); open(true); }
      else if (e.key === "Escape" && !list.hidden) { e.preventDefault(); close(); }
    });
    list.addEventListener("keydown", (e) => {
      const all = items();
      const i = all.indexOf(document.activeElement as HTMLElement);
      if (e.key === "Escape") { e.preventDefault(); close(true); }
      else if (e.key === "ArrowDown" && !(e.target as HTMLElement).matches("input[type=radio]")) { e.preventDefault(); all[(i + 1) % all.length]?.focus(); }
      else if (e.key === "ArrowUp" && !(e.target as HTMLElement).matches("input[type=radio]")) { e.preventDefault(); all[(i - 1 + all.length) % all.length]?.focus(); }
    });
    menu.addEventListener("focusout", (e) => {
      const next = (e as FocusEvent).relatedTarget as Node | null;
      if (next && !menu.contains(next)) close();
    });
    list.addEventListener("click", (e) => {
      if ((e.target as HTMLElement).closest("a, button[data-close]")) close();
    });
    document.addEventListener("pointerdown", (e) => { if (!menu.contains(e.target as Node)) close(); });
    menu.addEventListener("menu:close", () => close());
  });
}
