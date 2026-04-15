import { navigate } from '../router';

export function renderHeaderBar(backRoute: string) {
  return `
    <div class="header-bar">
      <div class="header-bar-inner">
        <button class="header-back" data-back-route="${backRoute}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="#a7c8ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>VIEW PAGE</span>
        </button>
        <button class="header-close" data-close>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1L13 13M13 1L1 13" stroke="#a7c8ff" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  `;
}

export function mountHeaderBar() {
  const backBtn = document.querySelector('.header-back') as HTMLElement;
  const closeBtn = document.querySelector('.header-close') as HTMLElement;

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      const route = backBtn.dataset.backRoute || '/';
      navigate(route);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      navigate('/');
    });
  }
}
