import {LitElement, html, css} from 'lit';
import {customElement, property} from 'lit/decorators.js';
import {icons} from './icons.js';

/**
 * Alerta de éxito con acento lateral izquierdo. Fondo verde claro, icono de
 * check y dos líneas de texto (título + detalle).
 */
@customElement('bbva-success-alert')
export class BbvaSuccessAlert extends LitElement {
  /** Texto principal (admite \n). */
  @property({type: String}) title =
    'Tu préstamo pre-aprobado ya está\ndisponible.';

  /** Texto de detalle (admite \n). */
  @property({type: String}) detail = 'Hasta $5.000.000 con tasa\npreferencial.';

  static styles = css`
    :host {
      display: block;
    }
    .alert {
      display: flex;
      align-items: flex-start;
      gap: var(--bbva-space-3);
      padding: 16px;
      background: var(--bbva-color-success-bg);
      border-radius: 0 var(--bbva-radius-sm) var(--bbva-radius-sm) 0;
      border-left: 4px solid var(--bbva-color-success);
      color: var(--bbva-color-success);
      box-sizing: border-box;
    }
    .icon {
      flex-shrink: 0;
      line-height: 0;
    }
    .title {
      font-family: var(--bbva-font-display);
      font-weight: 500;
      font-size: 14px;
      line-height: 20px;
      white-space: pre-line;
    }
    .detail {
      font-family: var(--bbva-font-display);
      font-weight: 400;
      font-size: 14px;
      line-height: 20px;
      white-space: pre-line;
    }
  `;

  render() {
    return html`
      <div class="alert" role="status">
        <span class="icon">${icons.check(20)}</span>
        <div>
          <div class="title">${this.title}</div>
          <div class="detail">${this.detail}</div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'bbva-success-alert': BbvaSuccessAlert;
  }
}
