import { navigate, type RouteHandler } from '../../router';
import { setEmail, getState } from '../../state';
import { renderHeaderBar, mountHeaderBar } from '../../components/header-bar';
import { renderProgressBar } from '../../components/progress-bar';
import { renderGlassInput } from '../../components/glass-input';
import { startTypewriter } from '../../utils/typewriter';
import { attachRipple } from '../../utils/ripple';

export const page3: RouteHandler = {
  render() {
    return `
      <div class="page page-form page-email">
        <!-- Background decorations -->
        <div class="form-bg-gradient"></div>
        <div class="form-bg-flourish"></div>
        <div class="form-bg-corner-glow"></div>
        <div class="form-bg-top-glow"></div>

        ${renderHeaderBar('/name')}
        ${renderProgressBar(2)}

        <div class="form-title-wrap">
          <div class="form-title"></div>
        </div>

        ${renderGlassInput({ id: 'input-email', placeholder: 'name@company.com', type: 'email', value: getState().email })}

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

    const titleEl = document.querySelector('.page-email .form-title');
    if (titleEl) {
      startTypewriter(titleEl, [
        { text: 'What is ', className: 'form-title-white' },
        { text: 'your', className: 'form-title-white' },
        { text: 'company email?', className: 'form-title-gradient' },
      ]);
    }

    const input = document.getElementById('input-email') as HTMLInputElement;
    const nextBtn = document.getElementById('next-btn') as HTMLButtonElement | null;

    if (nextBtn) attachRipple(nextBtn);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setInputError(msg: string | null) {
      const wrap = input?.closest('.glass-input-wrap');
      const section = input?.closest('.glass-input-section');
      let hint = section?.querySelector('.input-error-hint') as HTMLElement | null;
      if (msg) {
        wrap?.classList.add('glass-input-wrap--error');
        if (!hint) {
          hint = document.createElement('p');
          hint.className = 'input-error-hint';
          section?.appendChild(hint);
        }
        hint.textContent = msg;
      } else {
        wrap?.classList.remove('glass-input-wrap--error');
        hint?.remove();
      }
    }

    input?.addEventListener('input', () => setInputError(null));

    nextBtn?.addEventListener('click', () => {
      const val = input?.value.trim();
      if (!val) {
        setInputError(null);
        setTimeout(() => input?.focus(), 0);
        return;
      }
      if (!emailRegex.test(val)) {
        setInputError('Please enter a valid email address.');
        setTimeout(() => input?.focus(), 0);
        return;
      }
      setInputError(null);
      setEmail(val);
      navigate('/confirm');
    });

    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        nextBtn?.click();
      }
    });

    setTimeout(() => input?.focus(), 0);
  },
};
