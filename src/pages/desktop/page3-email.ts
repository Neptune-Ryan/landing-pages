import './page2-desktop.css';
import './page3-desktop.css';
import { navigate, type RouteHandler } from '../../router';
import { setEmail, getState } from '../../state';
import { startTypewriter } from '../../utils/typewriter';
import { neptuneLogo } from '../../assets';

export const page3: RouteHandler = {
  render() {
    return `
      <div class="page dt-page dt-page-email">
        <!-- Background -->
        <div class="dt-form-bg">
          <div class="dt-glow dt-glow-purple"></div>
          <div class="dt-glow dt-glow-cyan"></div>
        </div>

        <!-- Neptune Logo -->
        <div class="dt-neptune-logo">
          <img src="${neptuneLogo}" alt="Neptune" />
        </div>

        <!-- Form Card -->
        <div class="dt-form-container">
          <div class="dt-form-card dt-form-card--purple">
            <!-- Back -->
            <a class="dt-back-btn" id="back-btn" href="javascript:void(0)">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M13 4L7 10L13 16" stroke="#abaab1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Back</span>
            </a>

            <!-- Progress -->
            <div class="dt-progress">
              <div class="dt-progress-track">
                <div class="dt-progress-fill" style="width: 100%"></div>
              </div>
              <span class="dt-progress-label">02 / 02</span>
            </div>

            <!-- Title -->
            <div class="dt-form-title"></div>

            <!-- Input -->
            <div class="dt-input-section">
              <div class="dt-input-wrap" id="dt-email-wrap">
                <input
                  type="email"
                  id="dt-input-email"
                  class="dt-input"
                  placeholder="name@company.com"
                  value="${getState().email}"
                  autocomplete="off"
                />
              </div>
              <p class="dt-input-error" id="dt-email-error" style="display:none"></p>
            </div>

            <!-- Button -->
            <div class="dt-circular-btn-wrap">
              <button class="dt-circular-btn" id="dt-next-btn">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="#00e3fd" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  mount() {
    const titleEl = document.querySelector('.dt-page-email .dt-form-title');
    if (titleEl) {
      startTypewriter(titleEl, [
        { text: 'What is your ', className: 'dt-title-white' },
        { text: 'company email?', className: 'dt-title-gradient' },
      ]);
    }

    const input = document.getElementById('dt-input-email') as HTMLInputElement;
    const wrap = document.getElementById('dt-email-wrap');
    const errorEl = document.getElementById('dt-email-error');
    const nextBtn = document.getElementById('dt-next-btn');
    const backBtn = document.getElementById('back-btn');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(msg: string | null) {
      if (msg) {
        wrap?.classList.add('dt-input-wrap--error');
        if (errorEl) {
          errorEl.textContent = msg;
          errorEl.style.display = 'block';
        }
      } else {
        wrap?.classList.remove('dt-input-wrap--error');
        if (errorEl) errorEl.style.display = 'none';
      }
    }

    input?.addEventListener('input', () => setError(null));

    backBtn?.addEventListener('click', () => navigate('/name'));

    nextBtn?.addEventListener('click', () => {
      const val = input?.value.trim();
      if (!val) {
        setError(null);
        input?.focus();
        return;
      }
      if (!emailRegex.test(val)) {
        setError('Please enter a valid email address.');
        input?.focus();
        return;
      }
      setError(null);
      setEmail(val);
      navigate('/confirm');
    });

    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') nextBtn?.click();
    });

    setTimeout(() => input?.focus(), 0);
  },
};
