export function renderGlassInput(opts: { id: string; placeholder: string; type?: string; value?: string }) {
  return `
    <div class="glass-input-section">
      <div class="glass-input-glow"></div>
      <div class="glass-input-wrap">
        <input
          id="${opts.id}"
          class="glass-input"
          type="${opts.type || 'text'}"
          placeholder="${opts.placeholder}"
          value="${opts.value || ''}"
          autocomplete="off"
        />
      </div>
    </div>
  `;
}
