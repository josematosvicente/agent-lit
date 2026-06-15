import {LitElement, html, css} from 'lit';
import {customElement, property} from 'lit/decorators.js';
import {cardSurface} from './design-tokens.js';

/**
 * Tarjeta de promoción con imagen de fondo y overlay degradado navy.
 * Contenido alineado abajo: título, descripción y enlace "Saber más".
 */
@customElement('bbva-promo-card')
export class BbvaPromoCard extends LitElement {
  /** Título de la promoción. */
  @property({type: String}) heading = 'Nueva Tarjeta Black';

  /** Texto descriptivo (admite saltos de línea con \n). */
  @property({type: String}) description =
    'Pedila ahora y obtené beneficios exclusivos\nen viajes.';

  /** Texto del enlace de llamada a la acción. */
  @property({type: String}) ctaLabel = 'Saber más →';

  /** URL de la imagen de fondo. */
  @property({type: String}) image = '';

  static styles = [
    cardSurface,
    css`
      :host {
        display: block;
      }
      .card {
        position: relative;
        overflow: hidden;
        min-height: 194px;
        display: flex;
        align-items: flex-end;
        background-size: cover;
        background-position: center;
        background-color: var(--bbva-color-primary);
      }
      .gradient {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          180deg,
          rgba(0, 46, 90, 0) 0%,
          rgba(0, 46, 90, 0.9) 100%
        );
      }
      .content {
        position: relative;
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: var(--bbva-space-2);
      }
      .title {
        font-family: var(--bbva-font-display);
        font-weight: 600;
        font-size: 20px;
        line-height: 28px;
        color: var(--bbva-color-text-on-primary);
      }
      .desc {
        font-family: var(--bbva-font-display);
        font-weight: 500;
        font-size: 12px;
        line-height: 16px;
        color: rgba(255, 255, 255, 0.8);
        white-space: pre-line;
      }
      .cta {
        margin-top: var(--bbva-space-1);
        align-self: flex-start;
        font-family: var(--bbva-font-ui);
        font-weight: 700;
        font-size: 14px;
        letter-spacing: 0.14px;
        color: var(--bbva-color-accent-light);
        background: transparent;
        border: none;
        cursor: pointer;
        padding: 0;
      }
    `,
  ];

  render() {
    const bg = this.image ? `background-image:url(${this.image})` : '';
    return html`
      <div class="card bbva-card" style=${bg}>
        <div class="gradient"></div>
        <div class="content">
          <div class="title">${this.heading}</div>
          <div class="desc">${this.description}</div>
          <button class="cta" @click=${this._learnMore}>${this.ctaLabel}</button>
        </div>
      </div>
    `;
  }

  private _learnMore() {
    this.dispatchEvent(new CustomEvent('bbva-promo-cta', {bubbles: true, composed: true}));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-promo-card': BbvaPromoCard;
  }
}
