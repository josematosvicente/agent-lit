import {LitElement, html, css} from 'lit';
import {customElement, property} from 'lit/decorators.js';

import './bbva-account-card.js';
import './bbva-transactions.js';
import './bbva-quick-actions.js';
import './bbva-promo-card.js';
import './bbva-success-alert.js';
import type {Transaction} from './bbva-transactions.js';

/**
 * Main Content Area
 * Contenedor principal: cabecera de página (título + subtítulo) y un grid de
 * dos columnas. Columna izquierda: tarjetas de cuenta (bento) + últimos
 * movimientos. Columna derecha: acceso rápido, promoción y alerta.
 */
@customElement('bbva-main-content')
export class BbvaMainContent extends LitElement {
  /** Título de la pantalla. */
  @property({type: String}) title = 'Resumen de Cuentas';

  /** Subtítulo descriptivo. */
  @property({type: String}) subtitle =
    'Administra tus activos y movimientos diarios.';

  /** Movimientos para el panel "Últimos movimientos". */
  @property({attribute: false}) transactions: Transaction[] = DEFAULT_TRANSACTIONS;

  static styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      padding: 32px 48px;
      max-width: 1024px;
      margin: 0 auto;
    }
    .page-header {
      display: flex;
      flex-direction: column;
      gap: var(--bbva-space-1);
      margin-bottom: var(--bbva-space-8);
    }
    h1 {
      margin: 0;
      font-family: var(--bbva-font-display);
      font-weight: 600;
      font-size: 32px;
      line-height: 40px;
      letter-spacing: -0.32px;
      color: var(--bbva-color-primary);
    }
    .subtitle {
      font-family: var(--bbva-font-display);
      font-weight: 400;
      font-size: 16px;
      line-height: 24px;
      color: var(--bbva-color-text);
    }
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr);
      gap: var(--bbva-space-6);
      align-items: start;
    }
    .col {
      display: flex;
      flex-direction: column;
      gap: var(--bbva-space-6);
      min-width: 0;
    }
    .accounts {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--bbva-space-6);
    }

    @media (max-width: 900px) {
      .grid {
        grid-template-columns: 1fr;
      }
      .accounts {
        grid-template-columns: 1fr;
      }
    }
  `;

  render() {
    return html`
      <header class="page-header">
        <h1>${this.title}</h1>
        <span class="subtitle">${this.subtitle}</span>
      </header>

      <div class="grid">
        <!-- Columna izquierda -->
        <section class="col">
          <div class="accounts">
            <bbva-account-card
              label="CAJA DE AHORROS EN PESOS"
              balance="ARS 1.245.890,45"
              cbu="0170099920000001234567"
              accent="rgba(0, 46, 90, 0.05)"
            ></bbva-account-card>
            <bbva-account-card
              label="CAJA DE AHORROS EN DÓLARES"
              balance="USD 4.520,00"
              cbu="0170099920000007654321"
              accent="rgba(207, 229, 255, 0.45)"
            ></bbva-account-card>
          </div>

          <bbva-transactions .transactions=${this.transactions}></bbva-transactions>
        </section>

        <!-- Columna derecha -->
        <aside class="col">
          <bbva-quick-actions></bbva-quick-actions>
          <bbva-promo-card></bbva-promo-card>
          <bbva-success-alert></bbva-success-alert>
        </aside>
      </div>
    `;
  }
}

const DEFAULT_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    title: 'Supermercados COTO',
    datetime: '15 Oct 2024 • 14:22',
    amount: '- $24.500,00',
    kind: 'debit',
    icon: 'cart',
  },
  {
    id: 't2',
    title: 'Transferencia de: Juan Perez',
    datetime: '14 Oct 2024 • 10:05',
    amount: '+$150.000,00',
    kind: 'credit',
    icon: 'arrowDownLeft',
  },
  {
    id: 't3',
    title: 'Restaurante El Gaucho',
    datetime: '12 Oct 2024 • 21:45',
    amount: '- $12.800,00',
    kind: 'debit',
    icon: 'dining',
  },
];

declare global {
  interface HTMLElementTagNameMap {
    'bbva-main-content': BbvaMainContent;
  }
}
