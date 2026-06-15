import {LitElement, html, css, TemplateResult} from 'lit';
import {customElement, property, state} from 'lit/decorators.js';
import {icons} from './icons.js';

export interface NavItem {
  id: string;
  label: string;
  icon: keyof typeof icons;
}

/**
 * Aside - SideNavBar
 * Barra lateral izquierda fija (256 px). Bloque de usuario arriba, navegación
 * principal en el centro y acciones secundarias + CTA "Mi Agenda" abajo.
 */
@customElement('bbva-side-nav')
export class BbvaSideNav extends LitElement {
  /** Nombre saludado en el bloque de usuario. */
  @property({type: String}) userName = 'Cliente';

  /** Texto de última conexión. */
  @property({type: String}) lastConnection = 'Hoy 10:45';

  /** URL del avatar del usuario. */
  @property({type: String}) avatarUrl = '';

  /** Ítems de navegación principal. */
  @property({attribute: false}) items: NavItem[] = [
    {id: 'cuentas', label: 'Cuentas', icon: 'account'},
    {id: 'transferencias', label: 'Transferencias', icon: 'transfer'},
    {id: 'pagos', label: 'Pagos', icon: 'payments'},
    {id: 'inversiones', label: 'Inversiones', icon: 'investments'},
    {id: 'seguros', label: 'Seguros', icon: 'insurance'},
  ];

  /** Estado reactivo interno: ítem de navegación activo. */
  @state() private _active = 'cuentas';

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: var(--bbva-sidebar-width);
      min-height: 100%;
      background: var(--bbva-color-subtle-bg);
      box-sizing: border-box;
    }

    .user {
      display: flex;
      align-items: center;
      gap: var(--bbva-space-3);
      padding: 16px 24px 48px;
    }
    .avatar {
      width: 40px;
      height: 40px;
      border-radius: var(--bbva-radius-lg);
      background: var(--bbva-color-accent-light);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--bbva-color-primary);
      font-family: var(--bbva-font-ui);
      font-weight: 700;
      overflow: hidden;
      flex-shrink: 0;
    }
    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .greeting {
      font-family: var(--bbva-font-ui);
      font-weight: 700;
      font-size: 14px;
      letter-spacing: 0.14px;
      color: var(--bbva-color-primary);
    }
    .last-conn {
      font-family: var(--bbva-font-display);
      font-weight: 500;
      font-size: 12px;
      line-height: 16px;
      color: var(--bbva-color-text);
    }

    nav {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: var(--bbva-space-3);
      padding: 12px 16px;
      font-family: var(--bbva-font-ui);
      font-weight: 500;
      font-size: 14px;
      letter-spacing: 0.14px;
      color: var(--bbva-color-text);
      background: transparent;
      border: none;
      border-left: 3px solid transparent;
      cursor: pointer;
      text-align: left;
      width: 100%;
      box-sizing: border-box;
    }
    .nav-item:hover {
      background: rgba(0, 46, 90, 0.04);
    }
    .nav-item.active {
      background: var(--bbva-color-accent-light);
      border-left-color: var(--bbva-color-primary);
      color: var(--bbva-color-primary-strong);
      font-weight: 600;
    }
    .nav-item svg {
      flex-shrink: 0;
    }

    .bottom {
      padding: 16px;
      border-top: 1px solid var(--bbva-color-divider);
      display: flex;
      flex-direction: column;
      gap: var(--bbva-space-2);
    }
    .cta {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px 0;
      background: var(--bbva-color-primary);
      color: var(--bbva-color-text-on-primary);
      border: none;
      border-radius: var(--bbva-radius-sm);
      font-family: var(--bbva-font-ui);
      font-weight: 500;
      font-size: 14px;
      letter-spacing: 0.14px;
      cursor: pointer;
      margin-bottom: var(--bbva-space-2);
    }
  `;

  render() {
    return html`
      <div class="user">
        <div class="avatar">
          ${this.avatarUrl
            ? html`<img src=${this.avatarUrl} alt="Usuario autenticado" />`
            : this._initials}
        </div>
        <div>
          <div class="greeting">Hola, ${this.userName}</div>
          <div class="last-conn">Última conexión: ${this.lastConnection}</div>
        </div>
      </div>

      <nav>
        ${this.items.map((item) => this._renderItem(item))}
      </nav>

      <div class="bottom">
        <button class="cta" @click=${() => this._select('mi-agenda')}>Mi Agenda</button>
        ${this._renderItem({id: 'ajustes', label: 'Ajustes', icon: 'settings'})}
        ${this._renderItem({id: 'sucursales', label: 'Sucursales', icon: 'branches'})}
      </div>
    `;
  }

  private _renderItem(item: NavItem): TemplateResult {
    const active = this._active === item.id;
    return html`
      <button
        class="nav-item ${active ? 'active' : ''}"
        @click=${() => this._select(item.id)}
        aria-current=${active ? 'page' : 'false'}
      >
        ${icons[item.icon](20)}
        <span>${item.label}</span>
      </button>
    `;
  }

  private get _initials() {
    return this.userName.trim().charAt(0).toUpperCase() || 'C';
  }

  private _select(id: string) {
    this._active = id;
    this.dispatchEvent(
      new CustomEvent('bbva-navigate', {detail: {id}, bubbles: true, composed: true})
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-side-nav': BbvaSideNav;
  }
}
