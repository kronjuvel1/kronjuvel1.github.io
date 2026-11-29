// A plain mailto: link does nothing on computers with no mail app set up, which is most
// browser-only setups. So every "email" action offers Gmail and Outlook on the web as well.

export type Draft = { to: string; subject?: string; body?: string };

const q = (params: Record<string, string | undefined>) =>
  Object.entries(params)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${encodeURIComponent(v!)}`)
    .join("&");

export function composeLinks({ to, subject, body }: Draft) {
  return {
    gmail: `https://mail.google.com/mail/?${q({ view: "cm", fs: "1", to, su: subject, body })}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?${q({ to, subject, body })}`,
    mailto: `mailto:${to}${subject || body ? "?" + q({ subject, body }) : ""}`,
  };
}

/** Opens a compose window in the chosen app. */
export function openDraft(app: "gmail" | "outlook" | "mailto", draft: Draft): void {
  const url = composeLinks(draft)[app];
  if (app === "mailto") window.location.href = url;
  else window.open(url, "_blank", "noopener");
}
