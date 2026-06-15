import {LitElement, html, css} from 'lit';
import {customElement, property} from 'lit/decorators.js';
import {icons} from './icons.js';
import {cardSurface} from './design-tokens.js';

export interface QuickAction {
  id: string;
  label: string;
  icon: keyof typeof icons;
}

/**
 * Tarjeta "Acceso rápido": título + rejilla 2×2 de botones (icono + etiqueta).
 */
@customElement('bbva-quick-actions')
export class BbvaQuickActions extends LitElement {
  /** Título de la tarjeta. */
  @property({type: String}) heading = 'Acceso rápido';

  /** Acciones rápidas a mostrar. */
  @property({attribute: false}) actions: QuickAction[] = [
    {id: 'transferir', label: 'Transferir', icon: 'transfer'},
    {id: 'pago-qr', label: 'Pago QR', icon: 'qr'},
    {id: 'pagar-tarjeta', label: 'Pagar Tarjeta', icon: 'card'},
    {id: 'servicios', label: 'Servicios', icon: 'services'},
  ];

  static styles = [
    cardSurface,
    css`
      :host {
        display: block;
      }
      .card {
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 24px;
      }
      h3 {
        margin: 0;
        font-family: var(--bbva-font-display);
        font-weight: 600;
        font-size: 20px;
        line-height: 28px;
        color: var(--bbva-color-primary);
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--bbva-space-3);
      }
      .action {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--bbva-space-2);
        padding: 16px 8px;
        background: var(--bbva-color-subtle-bg);
        border: 1px solid var(--bbva-color-divider);
        border-radius: var(--bbva-radius-sm);
        cursor: pointer;
        color: var(--bbva-color-primary);
      }
      .action:hover {
        background: var(--bbva-color-accent-light);
      }
      .action span {
        font-family: var(--bbva-font-ui);
        font-weight: 500;
        font-size: 12px;
        line-height: 16px;
        color: var(--bbva-color-text);
      }
    `,
  ];

  render() {
    return html`
      <div class="card bbva-card">
        <h3>${this.heading}</h3>
        <div class="grid">
          ${this.actions.map(
            (a) => html`
              <button class="action" @click=${() => this._run(a.id)}>
                ${icons[a.icon](24)}
                <span>${a.label}</span>
              </button>
            `
          )}
        </div>
      </div>
    `;
  }

  private _run(id: string) {
    this.dispatchEvent(
      new CustomEvent('bbva-quick-action', {detail: {id}, bubbles: true, composed: true})
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-quick-actions': BbvaQuickActions;
  }
}
