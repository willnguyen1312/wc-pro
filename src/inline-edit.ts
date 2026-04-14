import { LitElement, css, html } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'

@customElement('inline-edit')
export class InlineEdit extends LitElement {
  @property()
  value = ''

  @state()
  private _editing = false

  render() {
    if (this._editing) {
      return html`
        <div class="inline-edit">
          <input
            type="text"
            class="inline-edit-input"
            name="inline-edit"
            .value=${this.value}
            autofocus
            @keydown=${this._onKeydown}
          />
          <button class="inline-edit-btn inline-edit-btn--save" @click=${this._save}>
            Save
          </button>
          <button class="inline-edit-btn inline-edit-btn--cancel" @click=${this._cancel}>
            Cancel
          </button>
        </div>
      `
    }

    return html`
      <div class="inline-edit">
        <span class="inline-edit-value">${this.value}</span>
        <button class="inline-edit-btn inline-edit-btn--edit" @click=${this._edit}>
          Edit
        </button>
      </div>
    `
  }

  private _edit() {
    this._editing = true
  }

  private _save() {
    const input = this.shadowRoot!.querySelector('input')!
    this.value = input.value
    this._editing = false
    this.dispatchEvent(new CustomEvent('inline-edit-save', { detail: this.value, bubbles: true, composed: true }))
  }

  private _cancel() {
    this._editing = false
  }

  private _onKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') this._save()
    if (e.key === 'Escape') this._cancel()
  }

  static styles = css`
    .inline-edit {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: system-ui, sans-serif;
      font-size: 1rem;
    }

    .inline-edit-value {
      padding: 6px 8px;
      border-radius: 4px;
      min-width: 120px;
    }

    .inline-edit-input {
      font: inherit;
      padding: 6px 8px;
      border: 2px solid #3b82f6;
      border-radius: 4px;
      outline: none;
      min-width: 200px;
    }

    .inline-edit-input:focus {
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
    }

    .inline-edit-btn {
      font: inherit;
      padding: 6px 14px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.875rem;
    }

    .inline-edit-btn--edit {
      background: #3b82f6;
      color: white;
    }

    .inline-edit-btn--save {
      background: #22c55e;
      color: white;
    }

    .inline-edit-btn--cancel {
      background: #e5e7eb;
      color: #374151;
    }

    .inline-edit-btn:hover {
      opacity: 0.85;
    }
  `
}

declare global {
  interface HTMLElementTagNameMap {
    'inline-edit': InlineEdit
  }
}
