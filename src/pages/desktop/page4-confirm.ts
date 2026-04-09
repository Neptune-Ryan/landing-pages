import './page4-desktop.css';
import { navigate, type RouteHandler } from '../../router';
import { getState } from '../../state';
import { neptuneLogo, wave, bottomLogo } from '../../assets';

function showToast(message: string) {
  const toast = document.createElement('div');
  toast.className = 'dt-toast-error';
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('dt-toast-error--visible'));
  setTimeout(() => {
    toast.classList.remove('dt-toast-error--visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 3000);
}

export const page4: RouteHandler = {
  render() {
    const { name, email } = getState();
    return `
      <div class="page dt-page dt-page-confirm">
        <!-- Background -->
        <div class="dt-form-bg">
          <div class="dt-glow dt-glow-purple"></div>
          <div class="dt-glow dt-glow-cyan"></div>
        </div>

        <!-- Neptune Logo -->
        <div class="dt-neptune-logo">
          <img src="${neptuneLogo}" alt="Neptune" />
        </div>

        <!-- Content -->
        <div class="dt-confirm-container">
          <!-- Header -->
          <div class="dt-confirm-header">
            <span class="dt-confirm-phase">SUBMISSION PHASE</span>
            <div class="dt-confirm-title">
              <span class="dt-confirm-title-white">MANDATORY</span>
              <br>
              <span class="dt-confirm-title-gradient">INFORMATION</span>
            </div>
          </div>

          <!-- Identity Card -->
          <div class="dt-identity-card">
            <div class="dt-identity-header">
              <svg class="dt-identity-icon" width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.25 11.6667C4.65694 11.6667 4.04931 11.5597 3.42708 11.3458C2.80486 11.1319 2.24097 10.8403 1.73542 10.4708C1.22986 10.1014 0.814236 9.66875 0.488542 9.17292C0.162847 8.67708 0 8.14722 0 7.58333V5.83333L2.33333 7.58333L1.42917 8.4875C1.71111 8.98333 2.15833 9.41111 2.77083 9.77083C3.38333 10.1306 4.01528 10.359 4.66667 10.4563V5.25H2.91667V4.08333H4.66667V3.39792C4.32639 3.27153 4.04688 3.06007 3.82812 2.76354C3.60938 2.46701 3.5 2.12917 3.5 1.75C3.5 1.26389 3.67014 0.850694 4.01042 0.510417C4.35069 0.170139 4.76389 0 5.25 0C5.73611 0 6.14931 0.170139 6.48958 0.510417C6.82986 0.850694 7 1.26389 7 1.75C7 2.12917 6.89062 2.46701 6.67188 2.76354C6.45312 3.06007 6.17361 3.27153 5.83333 3.39792V4.08333H7.58333V5.25H5.83333V10.4563C6.48472 10.359 7.11667 10.1306 7.72917 9.77083C8.34167 9.41111 8.78889 8.98333 9.07083 8.4875L8.16667 7.58333L10.5 5.83333V7.58333C10.5 8.14722 10.3372 8.67708 10.0115 9.17292C9.68576 9.66875 9.27014 10.1014 8.76458 10.4708C8.25903 10.8403 7.69514 11.1319 7.07292 11.3458C6.45069 11.5597 5.84306 11.6667 5.25 11.6667ZM5.25 2.33333C5.41528 2.33333 5.55382 2.27743 5.66563 2.16563C5.77743 2.05382 5.83333 1.91528 5.83333 1.75C5.83333 1.58472 5.77743 1.44618 5.66563 1.33438C5.55382 1.22257 5.41528 1.16667 5.25 1.16667C5.08472 1.16667 4.94618 1.22257 4.83437 1.33438C4.72257 1.44618 4.66667 1.58472 4.66667 1.75C4.66667 1.91528 4.72257 2.05382 4.83437 2.16563C4.94618 2.27743 5.08472 2.33333 5.25 2.33333Z" fill="#00DAF3"/>
              </svg>
              <span>IDENTITY DETAILS</span>
            </div>

            <div class="dt-identity-fields">
              <div class="dt-identity-field">
                <span class="dt-identity-label">NAME</span>
                <span class="dt-identity-value">${name || '\u2014'}</span>
              </div>
              <div class="dt-identity-field">
                <span class="dt-identity-label">COMPANY EMAIL</span>
                <span class="dt-identity-value dt-identity-value--email">${email || '\u2014'}</span>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="dt-confirm-actions">
            <button class="dt-form-btn" id="dt-register-btn">CLICK TO REGISTER</button>
            <button class="dt-ghost-btn" id="dt-edit-btn">EDIT INFORMATION</button>
          </div>
        </div>

        <p class="confirm-privacy">By registering, you agree to the collection of your personal information by Neptune Robotics, which will be kept strictly confidential.</p>

        <!-- Waves -->
        <div class="dt-confirm-waves">
          <img class="dt-wave" src="${wave}" alt="" />
          <img class="dt-wave dt-wave-offset" src="${wave}" alt="" />
        </div>

        <!-- Bottom Icon -->
        <div class="dt-bottom-icon">
          <img src="${bottomLogo}" alt="" />
        </div>
      </div>
    `;
  },

  mount() {
    const registerBtn = document.getElementById('dt-register-btn') as HTMLButtonElement | null;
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

    document.getElementById('dt-edit-btn')?.addEventListener('click', () => {
      navigate('/name');
    });
  },
};
