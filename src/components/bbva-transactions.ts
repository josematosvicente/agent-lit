import {LitElement, html, css} from 'lit';
import {customElement, property} from 'lit/decorators.js';
import {icons} from './icons.js';
import {cardSurface} from './design-tokens.js';

export interface Transaction {
  id: string;
  title: string;
  datetime: string;
  amount: string;
  /** Tipo de movimiento: define color del importe e icono. */
  kind: 'debit' | 'credit';
  icon: keyof typeof icons;
}

/**
 * Panel "Últimos movimientos": cabecera con título + enlace "Ver todos" y una
 * lista de transacciones. Los créditos se muestran en verde de éxito.
 */
@customElement('bbva-transactions')
export class BbvaTransactions extends LitElement {
  /** Título del panel. */
  @property({type: String}) heading = 'Últimos movimientos';

  /** Lista de movimientos a renderizar. */
  @property({attribute: false}) transactions: Transaction[] = [];

  static styles = [
    cardSurface,
    css`
      :host {
        display: block;
      }
      .panel {
        overflow: hidden;
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 24px;
        border-bottom: 1px solid var(--bbva-color-divider);
      }
      h2 {
        margin: 0;
        font-family: var(--bbva-font-display);
        font-weight: 600;
        font-size: 20px;
        line-height: 28px;
        color: var(--bbva-color-primary);
      }
      .see-all {
        font-family: var(--bbva-font-ui);
        font-weight: 500;
        font-size: 14px;
        letter-spacing: 0.14px;
        color: var(--bbva-color-link);
        background: transparent;
        border: none;
        cursor: pointer;
      }
      .item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--bbva-space-4);
        padding: 24px;
      }
      .item + .item {
        border-top: 1px solid var(--bbva-color-divider);
      }
      .left {
        display: flex;
        align-items: center;
        gap: var(--bbva-space-4);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: var(--bbva-radius-lg);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--bbva-color-icon-circle);
        color: var(--bbva-color-primary);
      }
      .icon-circle.credit {
        background: var(--bbva-color-accent-light);
        color: var(--bbva-color-link);
      }
      .title {
        font-family: var(--bbva-font-ui);
        font-weight: 500;
        font-size: 14px;
        line-height: 16px;
        letter-spacing: 0.14px;
        color: var(--bbva-color-text-strong);
      }
      .datetime {
        font-family: var(--bbva-font-display);
        font-weight: 500;
        font-size: 12px;
        line-height: 16px;
        color: var(--bbva-color-text);
        margin-top: 2px;
      }
      .amount {
        font-family: var(--bbva-font-display);
        font-weight: 700;
        font-size: 16px;
        line-height: 24px;
        color: var(--bbva-color-text-strong);
        white-space: nowrap;
      }
      .amount.credit {
        color: var(--bbva-color-success);
      }
    `,
  ];

  render() {
    return html`
      <div class="panel bbva-card">
        <header>
          <h2>${this.heading}</h2>
          <button class="see-all" @click=${this._seeAll}>Ver todos</button>
        </header>
        <div class="list">
          ${this.transactions.map(
            (t) => html`
              <div class="item">
                <div class="left">
                  <span class="icon-circle ${t.kind}">${icons[t.icon](20)}</span>
                  <div>
                    <div class="title">${t.title}</div>
                    <div class="datetime">${t.datetime}</div>
                  </div>
                </div>
                <span class="amount ${t.kind}">${t.amount}</span>
              </div>
            `
          )}
        </div>
      </div>
    `;
  }

  private _seeAll() {
    this.dispatchEvent(new CustomEvent('bbva-see-all', {bubbles: true, composed: true}));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-transactions': BbvaTransactions;
  }
}
