// Icon table. Each entry returns an SVG string; `ink` is the chip colour,
// used where a glyph needs a cut-out (LINE letters). Add new icons here.
window.BIOLINK_ICONS = (() => {
  const stroke = (body) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const fill = (body) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${body}</svg>`;

  const icons = {
    facebook: () =>
      fill('<path d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.6V21h3z"/>'),
    instagram: () =>
      stroke('<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none"/>'),
    line: (ink) =>
      `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.4c-5.1 0-9.2 3.3-9.2 7.3 0 3.6 3.3 6.6 7.7 7.2.3.1.7.2.8.5.1.3.1.6 0 .9l-.1.8c0 .2-.2.9.8.5 1-.4 5.5-3.3 7.5-5.6 1.4-1.5 2.4-2.9 2.4-4.3 0-4-4.1-7.3-9.2-7.3z"/><g fill="none" stroke="${ink}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 8.7V13.1H8.3"/><path d="M9.7 8.7V13.1"/><path d="M11.1 13.1V8.7L13.9 13.1V8.7"/><path d="M17.5 8.7H15.3V13.1H17.5M15.3 10.9H17.2"/></g></svg>`,
    tiktok: () =>
      fill('<path d="M16.6 2.5h-3.2v12.7a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .9.1V9.3a6 6 0 1 0 5 5.9V8.7a7.4 7.4 0 0 0 3.9 1.2V6.7a4 4 0 0 1-3.9-4.2z"/>'),
    youtube: () =>
      fill('<path fill-rule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/>'),
    x: () =>
      fill('<path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/>'),
    github: () =>
      stroke('<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'),
    linkedin: () =>
      fill('<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/>'),
    discord: () =>
      fill('<path fill-rule="evenodd" d="M19.3 5.3A17 17 0 0 0 15 4l-.5 1.1a15.6 15.6 0 0 0-5 0L9 4a17 17 0 0 0-4.3 1.3C2 9.3 1.3 13.2 1.6 17a17 17 0 0 0 5.3 2.7l1.1-1.8a11 11 0 0 1-1.8-.9l.4-.3a12.2 12.2 0 0 0 10.6 0l.4.3c-.6.4-1.2.7-1.8.9l1.1 1.8a17 17 0 0 0 5.3-2.7c.4-4.4-.7-8.3-2.9-11.7zM8.7 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/>'),
    email: () => stroke('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>'),
    phone: () =>
      stroke('<path d="M5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 7.7 7.7l1.3-2 4 1.5v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>'),
    globe: () =>
      stroke('<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19"/>'),
    grid: () =>
      stroke('<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>'),
    bag: () =>
      stroke('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M3 12.5h18"/>'),
    code: () => stroke('<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>'),
    pen: () =>
      stroke('<path d="M15.7 21.3a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4l5.6-5.6a1 1 0 0 1 1.4 0l1.6 1.6a1 1 0 0 1 0 1.4z"/><path d="m18 13-1.4-6.9a1 1 0 0 0-.7-.8L3.2 2a1 1 0 0 0-1.2 1.2l3.3 12.7a1 1 0 0 0 .8.7L13 18"/><path d="m2.3 2.3 7.3 7.3"/><circle cx="11" cy="11" r="2"/>'),
    chat: () =>
      stroke('<path d="M20.5 11.6c0 4.4-3.8 7.9-8.5 7.9-1.2 0-2.4-.2-3.4-.7L3.5 20.5l1.4-4.1C4 15 3.5 13.4 3.5 11.6 3.5 7.2 7.3 3.7 12 3.7s8.5 3.5 8.5 7.9z"/>'),
    link: () =>
      stroke('<path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.7 1.7"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.7-1.7"/>'),
    arrow: () => stroke('<path d="M7 17 17 7"/><path d="M8.5 7H17v8.5"/>'),
  };

  // other names people tend to type
  const alias = {
    fb: "facebook", ig: "instagram", twitter: "x", mail: "email", tel: "phone",
    web: "globe", website: "globe", portfolio: "grid", work: "bag", jobs: "bag", yt: "youtube",
  };

  return {
    get(key, ink) {
      const k = typeof key === "string" ? key.trim().toLowerCase() : "";
      const name = Object.hasOwn(icons, k) ? k : Object.hasOwn(alias, k) ? alias[k] : "link";
      return icons[name](ink);
    },
  };
})();
