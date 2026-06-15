import {LitElement, html, css} from 'lit';
import {customElement, property, state} from 'lit/decorators.js';
import {icons} from './icons.js';
import {cardSurface} from './design-tokens.js';

/**
 * Tarjeta de cuenta (estilo bento). Reutilizable para ARS / USD.
 * Muestra etiqueta de la cuenta, saldo, CBU y un botón para copiarlo.
 * La esquina superior derecha lleva un overlay decorativo cuyo color es
 * configurable mediante `accent`.
 */
@customElement('bbva-account-card')
export class BbvaAccountCard extends LitElement {
  /** Etiqueta de la cuenta (ej. "CAJA DE AHORROS EN PESOS"). */
  @property({type: String}) label = '';

  /** Saldo formateado (ej. "ARS 1.245.890,45"). */
  @property({type: String}) balance = '';

  /** CBU asociado a la cuenta. */
  @property({type: String}) cbu = '';

  /** Color del overlay decorativo (rgba/hex con alfa). */
  @property({type: String}) accent = 'rgba(0, 46, 90, 0.05)';

  /** Estado reactivo interno: indica si el CBU se acaba de copiar. */
  @state() private _copied = false;

  static styles = [
    cardSurface,
    css`
      :host {
        display: block;
      }
      .card {
        position: relative;
        overflow: hidden;
        padding: 24px;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
        box-sizing: border-box;
      }
      .overlay {
        position: absolute;
        top: -32px;
        right: -32px;
        width: 128px;
        height: 128px;
        border-radius: var(--bbva-radius-lg);
        background: var(--accent);
        pointer-events: none;
      }
      .label {
        position: relative;
        font-family: var(--bbva-font-ui);
        font-weight: 500;
        font-size: 12px;
        line-height: 16px;
        letter-spacing: 0.6px;
        color: var(--bbva-color-text);
      }
      .balance {
        font-family: var(--bbva-font-display);
        font-weight: 600;
        font-size: 20px;
        line-height: 28px;
        color: var(--bbva-color-primary);
        margin-top: var(--bbva-space-1);
      }
      .cbu-row {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--bbva-space-2);
      }
      .cbu {
        font-family: var(--bbva-font-display);
        font-weight: 500;
        font-size: 12px;
        line-height: 16px;
        color: var(--bbva-color-text);
      }
      .copy {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 8px;
        border: none;
        border-radius: var(--bbva-radius-lg);
        background: transparent;
        color: var(--bbva-color-primary);
        cursor: pointer;
      }
      .copy:hover {
        background: rgba(0, 46, 90, 0.06);
      }
      .copied {
        color: var(--bbva-color-success);
      }
    `,
  ];

  render() {
    return html`
      <div class="card" style="--accent: ${this.accent}">
        <span class="overlay"></span>
        <div>
          <div class="label">${this.label}</div>
          <div class="balance">${this.balance}</div>
        </div>
        <div class="cbu-row">
          <span class="cbu">CBU: ${this.cbu}</span>
          <button
            class="copy ${this._copied ? 'copied' : ''}"
            @click=${this._copyCbu}
            aria-label="Copiar CBU"
            title=${this._copied ? 'Copiado' : 'Copiar CBU'}
          >
            ${this._copied ? icons.check(18) : icons.copy(18)}
          </button>
        </div>
      </div>
    `;
  }

  private async _copyCbu() {
    try {
      await navigator.clipboard?.writeText(this.cbu);
    } catch {
      /* clipboard no disponible: se ignora silenciosamente */
    }
    this._copied = true;
    this.dispatchEvent(
      new CustomEvent('bbva-copy-cbu', {detail: {cbu: this.cbu}, bubbles: true, composed: true})
    );
    setTimeout(() => (this._copied = false), 1800);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-account-card': BbvaAccountCard;
  }
}
