import { navigate, type RouteHandler } from '../../router';
import { setName, getState } from '../../state';
import { renderHeaderBar, mountHeaderBar } from '../../components/header-bar';
import { renderProgressBar } from '../../components/progress-bar';
import { renderGlassInput } from '../../components/glass-input';
import { startTypewriter } from '../../utils/typewriter';
import { attachRipple } from '../../utils/ripple';

export const page2: RouteHandler = {
  render() {
    return `
      <div class="page page-form page-name">
        <!-- Background decorations -->
        <div class="form-bg-gradient"></div>
        <div class="form-bg-flourish"></div>
        <div class="form-bg-corner-glow"></div>
        <div class="form-bg-top-glow"></div>

        ${renderHeaderBar('/')}
        ${renderProgressBar(1)}

        <div class="form-title-wrap">
          <div class="form-title"></div>
        </div>

        ${renderGlassInput({ id: 'input-name', placeholder: 'Type your answer...', value: getState().name })}

        <div class="circular-btn-wrap">
          <button class="circular-btn" id="next-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="#00e3fd" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  },

  mount() {
    mountHeaderBar();

    const titleEl = document.querySelector('.page-name .form-title');
    if (titleEl) {
      startTypewriter(titleEl, [
        { text: 'What is ', className: 'form-title-white' },
        { text: 'your', className: 'form-title-white' },
        { text: 'name?', className: 'form-title-gradient' },
      ]);
    }

    const input = document.getElementById('input-name') as HTMLInputElement;
    const nextBtn = document.getElementById('next-btn') as HTMLButtonElement | null;

    if (nextBtn) attachRipple(nextBtn);

    nextBtn?.addEventListener('click', () => {
      const val = input?.value.trim();
      if (val) {
        setName(val);
        navigate('/email');
      } else {
        setTimeout(() => input?.focus(), 0);
      }
    });

    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        nextBtn?.click();
      }
    });

    setTimeout(() => input?.focus(), 0);
  },
};
