export function renderProgressBar(step: 1 | 2) {
  const fillClass = step === 1 ? 'progress-fill-half' : 'progress-fill-full';
  return `
    <div class="progress-bar-wrap">
      <div class="progress-track">
        <div class="progress-fill ${fillClass}"></div>
      </div>
      <div class="step-indicator">
        <span class="step-current">0${step}</span>
        <span class="step-total">/ 02</span>
      </div>
    </div>
  `;
}
