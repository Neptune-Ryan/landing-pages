import { navigate, type RouteHandler } from '../../router';
import { wave, bottomLogo } from '../../assets';

function showToast(message: string) {
  const toast = document.createElement('div');
  toast.className = 'toast-error';
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast-error--visible'));
  setTimeout(() => {
    toast.classList.remove('toast-error--visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 3000);
}
import { getState } from '../../state';
import { renderHeaderBar, mountHeaderBar } from '../../components/header-bar';

export const page4: RouteHandler = {
  render() {
    const { name, email } = getState();
    return `
      <div class="page page-confirm">
        ${renderHeaderBar('/email')}

        <div class="confirm-main">
          <div class="confirm-header">
            <span class="confirm-phase">SUBMISSION PHASE</span>
            <div class="confirm-title">
              <span class="confirm-title-white">MANDATORY</span>
              <span class="confirm-title-gradient">INFORMATION</span>
            </div>
          </div>

          <div class="identity-card">
            <svg class="identity-card-shape" xmlns="http://www.w3.org/2000/svg" width="418" height="340" viewBox="0 0 418 340" fill="none">
              <g filter="url(#filter0_d_6026_756)">
                <path d="M38 25C38 18.3726 43.3726 13 50 13H368C374.627 13 380 18.3726 380 25V231.504C380 235.222 378.276 238.731 375.333 241.003L331.94 274.499C329.839 276.12 327.261 277 324.607 277H50C43.3726 277 38 271.627 38 265V25Z" fill="url(#paint0_linear_6026_756)" fill-opacity="0.5" shape-rendering="crispEdges"/>
                <path d="M50 13.5H368C374.351 13.5 379.5 18.6487 379.5 25V231.504C379.5 235.067 377.848 238.43 375.027 240.607L331.635 274.104C329.622 275.657 327.15 276.5 324.607 276.5H50C43.6487 276.5 38.5 271.351 38.5 265V25C38.5 18.6487 43.6487 13.5 50 13.5Z" stroke="white" stroke-opacity="0.1" shape-rendering="crispEdges"/>
              </g>
              <defs>
                <filter id="filter0_d_6026_756" x="0" y="0" width="418" height="340" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                  <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                  <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                  <feMorphology radius="12" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6026_756"/>
                  <feOffset dy="25"/>
                  <feGaussianBlur stdDeviation="25"/>
                  <feComposite in2="hardAlpha" operator="out"/>
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                  <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6026_756"/>
                  <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_6026_756" result="shape"/>
                </filter>
                <linearGradient id="paint0_linear_6026_756" x1="-57.3554" y1="82.3717" x2="179.371" y2="407.766" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#150E4B"/>
                  <stop offset="0.5" stop-color="#0A0140"/>
                  <stop offset="1"/>
                </linearGradient>
              </defs>
            </svg>
            <div class="identity-card-glow"></div>
            <div class="identity-header">
              <svg class="identity-icon" width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.25 11.6667C4.65694 11.6667 4.04931 11.5597 3.42708 11.3458C2.80486 11.1319 2.24097 10.8403 1.73542 10.4708C1.22986 10.1014 0.814236 9.66875 0.488542 9.17292C0.162847 8.67708 0 8.14722 0 7.58333V5.83333L2.33333 7.58333L1.42917 8.4875C1.71111 8.98333 2.15833 9.41111 2.77083 9.77083C3.38333 10.1306 4.01528 10.359 4.66667 10.4563V5.25H2.91667V4.08333H4.66667V3.39792C4.32639 3.27153 4.04688 3.06007 3.82812 2.76354C3.60938 2.46701 3.5 2.12917 3.5 1.75C3.5 1.26389 3.67014 0.850694 4.01042 0.510417C4.35069 0.170139 4.76389 0 5.25 0C5.73611 0 6.14931 0.170139 6.48958 0.510417C6.82986 0.850694 7 1.26389 7 1.75C7 2.12917 6.89062 2.46701 6.67188 2.76354C6.45312 3.06007 6.17361 3.27153 5.83333 3.39792V4.08333H7.58333V5.25H5.83333V10.4563C6.48472 10.359 7.11667 10.1306 7.72917 9.77083C8.34167 9.41111 8.78889 8.98333 9.07083 8.4875L8.16667 7.58333L10.5 5.83333V7.58333C10.5 8.14722 10.3372 8.67708 10.0115 9.17292C9.68576 9.66875 9.27014 10.1014 8.76458 10.4708C8.25903 10.8403 7.69514 11.1319 7.07292 11.3458C6.45069 11.5597 5.84306 11.6667 5.25 11.6667ZM5.25 2.33333C5.41528 2.33333 5.55382 2.27743 5.66563 2.16563C5.77743 2.05382 5.83333 1.91528 5.83333 1.75C5.83333 1.58472 5.77743 1.44618 5.66563 1.33438C5.55382 1.22257 5.41528 1.16667 5.25 1.16667C5.08472 1.16667 4.94618 1.22257 4.83437 1.33438C4.72257 1.44618 4.66667 1.58472 4.66667 1.75C4.66667 1.91528 4.72257 2.05382 4.83437 2.16563C4.94618 2.27743 5.08472 2.33333 5.25 2.33333Z" fill="#00DAF3"/>
              </svg>
              <span>IDENTITY DETAILS</span>
            </div>

            <div class="identity-fields">
              <div class="identity-field">
                <span class="identity-label">NAME</span>
                <span class="identity-value identity-value-name">${name || '—'}</span>
              </div>
              <div class="identity-field">
                <span class="identity-label">COMPANY EMAIL</span>
                <span class="identity-value identity-value-email">${email || '—'}</span>
              </div>
            </div>
          </div>

          <div class="confirm-actions">
            <button class="btn-primary" id="register-btn">CLICK TO REGISTER</button>
            <button class="btn-ghost" id="edit-btn">EDIT INFORMATION</button>
          </div>
        </div>


        <p class="confirm-privacy">By registering, you agree to the collection of your personal information by Neptune Robotics, which will be kept strictly confidential.</p>

        <div class="waves">
          <img class="wave" src="${wave}" alt="" />
          <img class="wave wave-offset" src="${wave}" alt="" />
        </div>

        <div class="bottom-icon">
          <img src="${bottomLogo}" alt="" />
        </div>
      </div>
    `;
  },

  mount() {
    mountHeaderBar();

    const registerBtn = document.getElementById('register-btn') as HTMLButtonElement | null;
    registerBtn?.addEventListener('click', async () => {
      if (registerBtn.disabled) return;
      registerBtn.disabled = true;
      const originalText = registerBtn.textContent;
      registerBtn.textContent = 'SUBMITTING...';
      const { token, apiUrl, name, email } = getState();
      if (!apiUrl) {
        showToast('Network error. Please try again.');
        registerBtn.disabled = false;
        registerBtn.textContent = originalText;
        return;
      }
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, action: 'accept', firstName: name, email }),
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (data.code !== 0) {
          showToast(data.message || 'Network error. Please try again.');
          registerBtn.disabled = false;
          return;
        }
      } catch {
        showToast('Network error. Please try again.');
        registerBtn.disabled = false;
        registerBtn.textContent = originalText;
        return;
      }
      navigate('/success');
    });

    document.getElementById('edit-btn')?.addEventListener('click', () => {
      navigate('/name');
    });
  },
};
