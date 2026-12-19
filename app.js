// Renders the name, stamp, contact buttons and links from data-store.js.
// Everything from the data goes in through textContent / attributes, never as HTML,
// and only http(s), mailto and tel links are accepted.
(() => {
  "use strict";

  const data = window.BIOLINK && typeof window.BIOLINK === "object" ? window.BIOLINK : {};
  const icons = window.BIOLINK_ICONS;
  const CHIP = { orange: "#f26316", black: "#1e1e1e" };
  const ALLOWED = new Set(["http:", "https:", "mailto:", "tel:"]);
  const SOCIAL_TILT = [2, -2, 1, -2];
  const notes = [];

  const text = (v, fallback = "") => (typeof v === "string" && v.trim() ? v.trim() : fallback);
  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);

  function safeUrl(raw, label) {
    const s = typeof raw === "string" ? raw.trim() : "";
    if (!s) {
      notes.push(`ยังไม่ได้ใส่ลิงก์: ${label}`);
      return null;
    }
    try {
      const u = new URL(s, location.href);
      if (ALLOWED.has(u.protocol)) return u;
    } catch {
      /* falls through */
    }
    notes.push(`ลิงก์ใช้ไม่ได้ (รับแค่ https, http, mailto, tel): ${label}`);
    return null;
  }

  // a real <a> when there is a url, otherwise a dimmed <span> that cannot be clicked
  function target(url, label) {
    if (!url) {
      const span = document.createElement("span");
      span.className = "is-empty";
      span.setAttribute("aria-disabled", "true");
      span.title = `${label} (ยังไม่มีลิงก์)`;
      return span;
    }
    const a = document.createElement("a");
    a.href = url.href;
    if (url.protocol === "http:" || url.protocol === "https:") {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  const chipColor = (item, i) => {
    const c = typeof item.color === "string" ? item.color.trim().toLowerCase() : "";
    return Object.hasOwn(CHIP, c) ? c : i % 2 ? "black" : "orange";
  };

  function iconBox(key, color, cls) {
    const box = document.createElement("span");
    box.className = cls;
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = icons.get(key, CHIP[color]); // trusted markup from icons.js; key is only a lookup
    return box;
  }

  // name, stamp, footer, tab title
  const name = text(data.name, "Warayut");
  document.getElementById("name").textContent = name;
  document.getElementById("stamp").textContent = text(data.stamp, "");
  document.getElementById("footer").textContent = text(data.footer, "");
  document.title = text(data.title, name);

  // round contact buttons under the name
  const nav = document.getElementById("socials");
  list(data.socials).forEach((s, i) => {
    const label = text(s.label, "ลิงก์");
    const color = chipColor(s, i);
    const node = target(safeUrl(s.url, label), label);
    node.classList.add("social", "in-pop", "soft-shadow", "relative", "grid", "size-44", "place-items-center", "text-cream", `chip-${color}`);
    node.style.setProperty("--d", `${0.6 + i * 0.07}s`);
    node.style.rotate = `${SOCIAL_TILT[i % SOCIAL_TILT.length]}deg`;
    node.setAttribute("aria-label", label);
    if (!node.title) node.title = label;
    node.append(iconBox(s.icon, color, "block size-22"));
    nav.append(node);
  });

  // rows on the link sheet
  const ul = document.getElementById("links");
  list(data.links).forEach((l, i) => {
    const title = text(l.title, "ลิงก์");
    const color = chipColor(l, i);
    const li = document.createElement("li");
    li.className = "row in-rise relative";
    li.style.setProperty("--d", `${0.85 + i * 0.08}s`);

    const row = target(safeUrl(l.url, title), title);
    row.classList.add("row-link", "flex", "min-h-76", "items-center", "gap-15", "pl-15", "pr-22", "py-10");

    const chip = document.createElement("span");
    chip.className = `row-chip dot grid size-42 shrink-0 place-items-center rounded-full text-cream ${color === "orange" ? "bg-orange" : "bg-coal"}`;
    chip.append(iconBox(l.icon, color, "block size-22"));

    const words = document.createElement("span");
    words.className = "min-w-0 flex-1";
    const t = document.createElement("span");
    t.className = "block text-label leading-[1.3] font-semibold";
    t.textContent = title;
    words.append(t);
    const desc = text(l.desc, "");
    if (desc) {
      const d = document.createElement("span");
      d.className = "mt-4 block text-desc leading-[1.35] text-ink/70";
      d.textContent = desc;
      words.append(d);
    }

    row.append(chip, words, iconBox("arrow", color, "row-arrow block size-17 shrink-0"));
    li.append(row);
    ul.append(li);
  });

  if (notes.length) console.info("[biolink] เช็ก data-store.js:\n- " + notes.join("\n- "));
})();
