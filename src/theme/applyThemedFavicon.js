// Builds the browser-tab icon from the theme colours in index.css, so there is no
// separate favicon file to update when the theme changes.
function readThemeColour(tokenName) {
  return getComputedStyle(document.documentElement).getPropertyValue(tokenName).trim();
}

export function applyThemedFavicon() {
  const primaryColour = readThemeColour("--color-primary");
  const onPrimaryColour = readThemeColour("--color-on-primary");
  const accentColour = readThemeColour("--color-turn");
  const faviconSvg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
    `<rect width="32" height="32" rx="8" fill="${primaryColour}"/>` +
    `<path d="M9 20c0-4 3-7 7-7s7 3 7 7" fill="none" stroke="${onPrimaryColour}" stroke-width="2.5" stroke-linecap="round"/>` +
    `<circle cx="16" cy="9" r="3" fill="${accentColour}"/></svg>`;

  let faviconLink = document.querySelector("link[rel='icon']");
  if (!faviconLink) {
    faviconLink = document.createElement("link");
    faviconLink.rel = "icon";
    document.head.appendChild(faviconLink);
  }
  faviconLink.type = "image/svg+xml";
  faviconLink.href = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;
}
