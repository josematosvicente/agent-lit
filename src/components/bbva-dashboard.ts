import {LitElement, html, css} from 'lit';
import {customElement} from 'lit/decorators.js';

import './bbva-top-nav.js';
import './bbva-side-nav.js';
import './bbva-main-content.js';
import './bbva-footer.js';
import {designTokens} from './design-tokens.js';

/**
 * bbva-dashboard
 * Componente raíz / shell de la pantalla "Inicio - Mi Banco BBVA".
 *
 * Define el layout global:
 *   ┌──────────────────────────────────────┐
 *   │  TopNavBar (full-width, fija)          │
 *   ├────────────┬───────────────────────────┤
 *   │ SideNavBar │ Main Content              │
 *   │  (256px)   │ + Footer                  │
 *   └────────────┴───────────────────────────┘
 *
 * Inyecta las CSS Custom Properties (designTokens) en `:host`, que heredan a
 * todos los componentes hijos a través del Shadow DOM.
 */
@customElement('bbva-dashboard')
export class BbvaDashboard extends LitElement {
  static styles = [
    designTokens,
    css`
      :host {
        display: block;
        min-height: 100vh;
        background: var(--bbva-color-page-bg);
        color: var(--bbva-color-text);
      }

      .shell {
        display: grid;
        grid-template-columns: var(--bbva-sidebar-width) 1fr;
        grid-template-rows: var(--bbva-topnav-height) 1fr;
        grid-template-areas:
          'topnav topnav'
          'sidebar main';
        min-height: 100vh;
      }

      bbva-top-nav {
        grid-area: topnav;
        position: sticky;
        top: 0;
        z-index: 10;
      }

      bbva-side-nav {
        grid-area: sidebar;
      }

      .main {
        grid-area: main;
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      bbva-main-content {
        flex: 1;
      }

      @media (max-width: 900px) {
        .shell {
          grid-template-columns: 1fr;
          grid-template-areas:
            'topnav'
            'main';
        }
        bbva-side-nav {
          display: none;
        }
      }
    `,
  ];

  render() {
    return html`
      <div class="shell">
        <bbva-top-nav></bbva-top-nav>
        <bbva-side-nav userName="Cliente" lastConnection="Hoy 10:45"></bbva-side-nav>
        <div class="main">
          <bbva-main-content></bbva-main-content>
          <bbva-footer></bbva-footer>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-dashboard': BbvaDashboard;
  }
}
