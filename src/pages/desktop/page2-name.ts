import './page2-desktop.css';
import { navigate, type RouteHandler } from '../../router';
import { setName, getState } from '../../state';
import { startTypewriter } from '../../utils/typewriter';
import { neptuneLogo } from '../../assets';

export const page2: RouteHandler = {
  render() {
    return `
      <div class="page dt-page dt-page-name">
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
          <div class="dt-form-card dt-form-card--cyan">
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
                <div class="dt-progress-fill" style="width: 50%"></div>
              </div>
              <span class="dt-progress-label">01 / 02</span>
            </div>

            <!-- Title -->
            <div class="dt-form-title"></div>

            <!-- Input -->
            <div class="dt-input-section">
              <div class="dt-input-wrap">
                <input
                  type="text"
                  id="dt-input-name"
                  class="dt-input"
                  placeholder="Type your answer..."
                  value="${getState().name}"
                  autocomplete="off"
                />
              </div>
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
    const titleEl = document.querySelector('.dt-page-name .dt-form-title');
    if (titleEl) {
      startTypewriter(titleEl, [
        { text: 'What is your ', className: 'dt-title-white' },
        { text: 'name?', className: 'dt-title-gradient' },
      ]);
    }

    const input = document.getElementById('dt-input-name') as HTMLInputElement;
    const nextBtn = document.getElementById('dt-next-btn');
    const backBtn = document.getElementById('back-btn');

    backBtn?.addEventListener('click', () => navigate('/'));

    nextBtn?.addEventListener('click', () => {
      const val = input?.value.trim();
      if (val) {
        setName(val);
        navigate('/email');
      } else {
        input?.focus();
      }
    });

    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') nextBtn?.click();
    });

    setTimeout(() => input?.focus(), 0);
  },
};
