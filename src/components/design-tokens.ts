import {css} from 'lit';

/**
 * Tokens de diseño extraídos de Figma (BBVA – "Inicio - Mi Banco").
 *
 * Se exponen como CSS Custom Properties para poder ser reutilizadas por todos
 * los componentes vía `var(--bbva-*)`. Se inyectan en `:host` del componente
 * raíz (bbva-dashboard) y, como las Custom Properties heredan a través del
 * Shadow DOM, quedan disponibles en todos los componentes hijos.
 */
export const designTokens = css`
  :host {
    /* ---- Paleta de color ---- */
    --bbva-color-primary: #002e5a; /* Navy de marca */
    --bbva-color-primary-strong: #004a77;
    --bbva-color-link: #00639c;
    --bbva-color-accent-light: #cfe5ff;

    --bbva-color-surface: #ffffff;
    --bbva-color-page-bg: #f4f7f9;
    --bbva-color-subtle-bg: #f1f4f6;
    --bbva-color-footer-bg: #e0e3e5;

    --bbva-color-text-strong: #181c1e;
    --bbva-color-text: #424750;
    --bbva-color-text-muted: #6b7280;
    --bbva-color-text-on-primary: #ffffff;

    --bbva-color-success: #1e4620;
    --bbva-color-success-bg: #ebf7ed;

    --bbva-color-border: #e1e7ee;
    --bbva-color-divider: #c2c6d2;
    --bbva-color-icon-circle: #e5e9eb;

    /* ---- Tipografía ---- */
    --bbva-font-display: 'Hanken Grotesk', system-ui, sans-serif;
    --bbva-font-ui: 'Inter', system-ui, sans-serif;

    /* ---- Radios ---- */
    --bbva-radius-sm: 4px;
    --bbva-radius-md: 8px;
    --bbva-radius-lg: 12px;

    /* ---- Espaciado ---- */
    --bbva-space-1: 4px;
    --bbva-space-2: 8px;
    --bbva-space-3: 12px;
    --bbva-space-4: 16px;
    --bbva-space-6: 24px;
    --bbva-space-8: 32px;

    /* ---- Layout ---- */
    --bbva-sidebar-width: 256px;
    --bbva-topnav-height: 64px;
  }
`;

/**
 * Estilo base reutilizable de "tarjeta" (superficie blanca con borde y radio).
 * Aplicado mediante la clase `.bbva-card` en los componentes que lo necesiten.
 */
export const cardSurface = css`
  .bbva-card {
    background: var(--bbva-color-surface);
    border: 1px solid var(--bbva-color-border);
    border-radius: var(--bbva-radius-md);
    box-sizing: border-box;
  }
`;
