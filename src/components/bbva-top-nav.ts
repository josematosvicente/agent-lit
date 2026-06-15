import {LitElement, html, css, nothing} from 'lit';
import {customElement, property, state} from 'lit/decorators.js';
import {icons} from './icons.js';

export interface NavLink {
  label: string;
  active?: boolean;
}

/**
 * Header - TopNavBar
 * Barra de navegación superior fija (1280 × 64), fondo blanco con borde inferior.
 * Logo + enlaces de segmento a la izquierda; búsqueda, acciones y cierre de
 * sesión a la derecha.
 */
@customElement('bbva-top-nav')
export class BbvaTopNav extends LitElement {
  /** Texto del logotipo. */
  @property({type: String}) brand = 'BBVA';

  /** Enlaces de segmento (Personas / Empresas / Pymes). */
  @property({attribute: false}) links: NavLink[] = [
    {label: 'Personas', active: true},
    {label: 'Empresas'},
    {label: 'Pymes'},
  ];

  /** Placeholder del buscador. */
  @property({type: String}) searchPlaceholder = 'Buscar...';

  /** Estado reactivo interno: término de búsqueda introducido. */
  @state() private _query = '';

  static styles = css`
    :host {
      display: block;
      height: var(--bbva-topnav-height);
      background: var(--bbva-color-surface);
      border-bottom: 1px solid var(--bbva-color-divider);
      box-sizing: border-box;
    }

    .bar {
      height: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 48px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-sizing: border-box;
    }

    .left {
      display: flex;
      align-items: center;
      gap: var(--bbva-space-8);
    }

    .logo {
      font-family: var(--bbva-font-display);
      font-weight: 700;
      font-size: 32px;
      line-height: 40px;
      letter-spacing: -0.32px;
      color: var(--bbva-color-primary);
    }

    nav {
      display: flex;
      align-items: center;
      gap: var(--bbva-space-6);
    }

    .nav-link {
      font-family: var(--bbva-font-ui);
      font-weight: 500;
      font-size: 14px;
      line-height: 16px;
      letter-spacing: 0.14px;
      color: var(--bbva-color-text);
      text-decoration: none;
      padding-bottom: var(--bbva-space-1);
      border-bottom: 1px solid transparent;
      cursor: pointer;
    }
    .nav-link.active {
      color: var(--bbva-color-primary);
      border-bottom-color: var(--bbva-color-primary);
    }

    .right {
      display: flex;
      align-items: center;
      gap: var(--bbva-space-4);
    }

    .search {
      display: flex;
      align-items: center;
      gap: var(--bbva-space-2);
      background: var(--bbva-color-subtle-bg);
      border: 1px solid var(--bbva-color-divider);
      border-radius: var(--bbva-radius-sm);
      padding: 8px 16px;
      color: var(--bbva-color-text-muted);
    }
    .search input {
      border: none;
      outline: none;
      background: transparent;
      font-family: var(--bbva-font-display);
      font-size: 14px;
      color: var(--bbva-color-text);
      width: 96px;
    }
    .search input::placeholder {
      color: var(--bbva-color-text-muted);
    }

    .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: none;
      background: transparent;
      color: var(--bbva-color-text);
      cursor: pointer;
      padding: var(--bbva-space-2);
    }

    .divider {
      width: 1px;
      height: 32px;
      background: var(--bbva-color-divider);
    }

    .logout {
      font-family: var(--bbva-font-ui);
      font-weight: 500;
      font-size: 14px;
      letter-spacing: 0.14px;
      color: var(--bbva-color-primary);
      background: transparent;
      border: none;
      cursor: pointer;
      white-space: nowrap;
    }
  `;

  render() {
    return html`
      <div class="bar">
        <div class="left">
          <span class="logo">${this.brand}</span>
          <nav>
            ${this.links.map(
              (l) => html`
                <a
                  class="nav-link ${l.active ? 'active' : nothing}"
                  href="#"
                  @click=${(e: Event) => this._selectSegment(e, l)}
                  >${l.label}</a
                >
              `
            )}
          </nav>
        </div>

        <div class="right">
          <label class="search">
            ${icons.search(15)}
            <input
              type="search"
              .value=${this._query}
              placeholder=${this.searchPlaceholder}
              @input=${this._onSearchInput}
            />
          </label>
          <button class="icon-btn" aria-label="Mensajes">${icons.menu(16)}</button>
          <button class="icon-btn" aria-label="Notificaciones">
            ${icons.bell(20)}
          </button>
          <span class="divider"></span>
          <button class="logout" @click=${this._logout}>Cerrar Sesión</button>
        </div>
      </div>
    `;
  }

  private _onSearchInput(e: InputEvent) {
    this._query = (e.target as HTMLInputElement).value;
    this.dispatchEvent(
      new CustomEvent('bbva-search', {detail: {query: this._query}, bubbles: true, composed: true})
    );
  }

  private _selectSegment(e: Event, link: NavLink) {
    e.preventDefault();
    this.links = this.links.map((l) => ({...l, active: l === link}));
    this.dispatchEvent(
      new CustomEvent('bbva-segment-change', {detail: {label: link.label}, bubbles: true, composed: true})
    );
  }

  private _logout() {
    this.dispatchEvent(new CustomEvent('bbva-logout', {bubbles: true, composed: true}));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-top-nav': BbvaTopNav;
  }
}
