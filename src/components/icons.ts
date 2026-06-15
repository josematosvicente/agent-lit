import {svg, SVGTemplateResult} from 'lit';

/**
 * Biblioteca de iconos (SVG inline) usada por los componentes BBVA.
 *
 * Los nodos VECTOR del diseño de Figma se sustituyen por iconos SVG de trazo
 * que heredan el color mediante `currentColor`, de modo que cada componente
 * controla el color final con la propiedad CSS `color`.
 */

const wrap = (paths: SVGTemplateResult, size = 20) => svg`
  <svg
    viewBox="0 0 24 24"
    width=${size}
    height=${size}
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    ${paths}
  </svg>
`;

export const icons = {
  copy: (size = 18) =>
    wrap(
      svg`<rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />`,
      size
    ),
  search: (size = 16) =>
    wrap(svg`<circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />`, size),
  bell: (size = 20) =>
    wrap(
      svg`<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" />`,
      size
    ),
  menu: (size = 20) =>
    wrap(svg`<path d="M4 6h16M4 12h16M4 18h16" />`, size),
  account: (size = 20) =>
    wrap(
      svg`<rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" />`,
      size
    ),
  transfer: (size = 20) =>
    wrap(
      svg`<path d="M3 8h13l-3-3M21 16H8l3 3" />`,
      size
    ),
  payments: (size = 20) =>
    wrap(
      svg`<rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h4" />`,
      size
    ),
  investments: (size = 20) =>
    wrap(svg`<path d="M3 17l6-6 4 4 7-7" /><path d="M14 7h6v6" />`, size),
  insurance: (size = 20) =>
    wrap(
      svg`<path d="M12 3l8 3v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" />`,
      size
    ),
  qr: (size = 24) =>
    wrap(
      svg`<rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3M21 14v7h-7" />`,
      size
    ),
  card: (size = 24) =>
    wrap(
      svg`<rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" />`,
      size
    ),
  services: (size = 24) =>
    wrap(
      svg`<path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /><circle cx="12" cy="12" r="4" />`,
      size
    ),
  settings: (size = 20) =>
    wrap(
      svg`<circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 4.6 15H4.5a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 11 4.6V4.5a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 19.4 11h.1a2 2 0 1 1 0 4z" />`,
      size
    ),
  branches: (size = 20) =>
    wrap(
      svg`<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" />`,
      size
    ),
  check: (size = 20) =>
    wrap(
      svg`<circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" />`,
      size
    ),
  cart: (size = 20) =>
    wrap(
      svg`<circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L21 7H6" />`,
      size
    ),
  dining: (size = 20) =>
    wrap(
      svg`<path d="M7 2v8a3 3 0 0 0 6 0V2M10 2v20M19 2c-1.5 1-2.5 3-2.5 6 0 2 1 3 2.5 3v11" />`,
      size
    ),
  arrowDownLeft: (size = 16) =>
    wrap(svg`<path d="M17 7 7 17M17 17H7V7" />`, size),
};
