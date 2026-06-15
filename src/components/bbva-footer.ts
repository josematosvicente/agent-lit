import {LitElement, html, css} from 'lit';
import {customElement, property} from 'lit/decorators.js';

/**
 * Footer del dashboard: marca y copyright a la izquierda, enlaces legales a la
 * derecha. Fondo gris con borde superior.
 */
@customElement('bbva-footer')
export class BbvaFooter extends LitElement {
  /** Texto de marca. */
  @property({type: String}) brand = 'BBVA';

  /** Línea de copyright. */
  @property({type: String}) copyright =
    '© 2024 Banco BBVA. Todos los derechos reservados.';

  /** Enlaces legales. */
  @property({attribute: false}) links: string[] = [
    'Seguridad',
    'Defensa al Consumidor',
    'Contacto',
    'Privacidad',
  ];

  static styles = css`
    :host {
      display: block;
      background: var(--bbva-color-footer-bg);
      border-top: 1px solid var(--bbva-color-divider);
    }
    .inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--bbva-space-6);
      padding: 32px 48px;
      flex-wrap: wrap;
    }
    .brand {
      font-family: var(--bbva-font-display);
      font-weight: 700;
      font-size: 16px;
      line-height: 24px;
      color: var(--bbva-color-primary);
    }
    .copyright {
      font-family: var(--bbva-font-display);
      font-weight: 500;
      font-size: 12px;
      line-height: 16px;
      color: var(--bbva-color-text);
      margin-top: var(--bbva-space-1);
    }
    .links {
      display: flex;
      align-items: center;
      gap: var(--bbva-space-6);
      flex-wrap: wrap;
    }
    .links a {
      font-family: var(--bbva-font-ui);
      font-weight: 500;
      font-size: 12px;
      line-height: 16px;
      color: var(--bbva-color-text);
      text-decoration: none;
      cursor: pointer;
    }
    .links a:hover {
      color: var(--bbva-color-primary);
    }
  `;

  render() {
    return html`
      <div class="inner">
        <div>
          <div class="brand">${this.brand}</div>
          <div class="copyright">${this.copyright}</div>
        </div>
        <nav class="links">
          ${this.links.map((l) => html`<a href="#">${l}</a>`)}
        </nav>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-footer': BbvaFooter;
  }
}
