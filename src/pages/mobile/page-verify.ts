import { navigate, type RouteHandler } from '../../router';
import { setVerifyData } from '../../state';
import { bottomLogo, wave } from '../../assets';

function showToast(message: string, type: 'error' | 'success' = 'error') {
  const toast = document.createElement('div');
  toast.className = type === 'success' ? 'toast-success' : 'toast-error';
  toast.textContent = message;
  document.body.appendChild(toast);
  const visibleClass = type === 'success' ? 'toast-success--visible' : 'toast-error--visible';
  requestAnimationFrame(() => toast.classList.add(visibleClass));
  setTimeout(() => {
    toast.classList.remove(visibleClass);
    toast.addEventListener('transitionend', () => toast.remove(), {
      once: true,
    });
  }, 3000);
}

let countdownTimer: ReturnType<typeof setInterval> | null = null;

export const pageVerify: RouteHandler = {
  render() {
    const codeBoxes = Array.from({ length: 6 })
      .map(
        (_, i) =>
          `<input class="verify-code-box" id="code-box-${i}" type="text" inputmode="numeric" maxlength="1" autocomplete="off" />`,
      )
      .join('');

    return `
      <div class="page page-verify">
        <div class="verify-glow-1"></div>
        <div class="verify-glow-2"></div>

        <div class="verify-header">
          <div class="verify-label-row">
            <span class="verify-divider"></span>
            <span class="verify-label">VERIFICATION</span>
            <span class="verify-divider"></span>
          </div>
          <h1 class="verify-title">Identity Verification</h1>
          <p class="verify-subtitle">Please verify your email to access the event.</p>
        </div>

        <div class="verify-card">
          <div class="verify-card-glow"></div>
          <div class="verify-card-content">
            <label class="verify-card-label">YOUR REGISTERED EMAIL</label>
            <div class="verify-email-row">
              <input class="verify-email-input" id="verify-email" type="email" placeholder="Email" autocomplete="off" />
              <button class="verify-send-btn" id="send-code-btn">Send Code</button>
            </div>
            <div class="verify-email-divider"></div>
            <div class="verify-code-row">
              ${codeBoxes}
            </div>
          </div>
        </div>

        <div class="verify-actions">
          <div class="verify-waves">
            <img class="wave" src="${wave}" alt="" />
            <img class="wave wave-offset" src="${wave}" alt="" />
            <div class="verify-compass">
              <img src="${bottomLogo}" alt="" />
            </div>
          </div>
          <button class="verify-ok-btn" id="verify-ok-btn">
            <span class="verify-ok-inner">OK</span>
          </button>
          <p class="verify-skip" style="display:none;">SKIP FOR NOW</p>
          <button id="temp-goto-welcome" style="display:none;">Go to Welcome (Test)</button>
        </div>

        <div class="verify-footer">
          <img class="verify-footer-logo" src="./images/ship.png" alt="Neptune" />
        </div>
      </div>
    `;
  },

  mount() {
    const params = new URLSearchParams(window.location.search);
    const apiParam = params.get('api');
    const base = apiParam ? decodeURIComponent(apiParam) : '';
    const checkEmailUrl = base + '/api/cloud/v1/invite/check-email';
    const sendCodeUrl = base + '/api/cloud/v1/invite/send-code';
    const checkCodeUrl = base + '/api/cloud/v1/invite/check-code';

    const emailInput = document.getElementById('verify-email') as HTMLInputElement;
    emailInput.focus();
    const sendBtn = document.getElementById('send-code-btn') as HTMLButtonElement;
    const okBtn = document.getElementById('verify-ok-btn') as HTMLButtonElement;
    const codeBoxes = Array.from({ length: 6 }).map(
      (_, i) => document.getElementById(`code-box-${i}`) as HTMLInputElement,
    );

    // Disable code boxes until send succeeds
    codeBoxes.forEach((box) => (box.disabled = true));

    // Send Code
    sendBtn.addEventListener('click', async () => {
      if (sendBtn.disabled) return;

      const email = emailInput.value.trim();
      if (!email) {
        showToast('Please enter your email address.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.');
        return;
      }

      sendBtn.disabled = true;
      sendBtn.textContent = 'Sending...';

      try {
        // Step 1: check-email
        const checkRes = await fetch(checkEmailUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        if (!checkRes.ok) throw new Error();
        const checkData = await checkRes.json();
        if (checkData.code !== 0) {
          showToast(checkData.message || 'Email verification failed.');
          sendBtn.disabled = false;
          sendBtn.textContent = 'Send Code';
          return;
        }

        // Step 2: send-code (auto-triggered after check-email succeeds)
        const sendRes = await fetch(sendCodeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        if (!sendRes.ok) throw new Error();
        const sendData = await sendRes.json();
        if (sendData.code !== 0) {
          showToast(sendData.message || 'Failed to send code.');
          sendBtn.disabled = false;
          sendBtn.textContent = 'Send Code';
          return;
        }

        sendBtn.disabled = false;
        sendBtn.textContent = 'Send Code';
        showToast('Verification code sent successfully!', 'success');

        codeBoxes.forEach((box) => (box.disabled = false));
        codeBoxes[0]?.focus();
      } catch {
        showToast('Network error. Please try again.');
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send Code';
      }
    });

    // Code input auto-advance
    codeBoxes.forEach((box, i) => {
      box.addEventListener('input', () => {
        const val = box.value;
        if (/^\d$/.test(val)) {
          if (i < 5) codeBoxes[i + 1].focus();
        } else {
          box.value = '';
        }
      });

      box.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !box.value && i > 0) {
          codeBoxes[i - 1].focus();
        }
      });

      box.addEventListener('paste', (e) => {
        e.preventDefault();
        const text = e.clipboardData?.getData('text') || '';
        const digits = text.replace(/\D/g, '').slice(0, 6);
        for (let j = 0; j < digits.length && i + j < 6; j++) {
          codeBoxes[i + j].value = digits[j];
        }
        const focusIdx = Math.min(i + digits.length, 5);
        codeBoxes[focusIdx].focus();
      });
    });

    // OK button
    okBtn.addEventListener('click', async () => {
      if (okBtn.disabled) return;

      const email = emailInput.value.trim();
      if (!email) {
        showToast('Please enter your email address.');
        return;
      }

      const code = codeBoxes.map((b) => b.value).join('');
      if (!/^\d{6}$/.test(code)) {
        showToast('Please enter the 6-digit code.');
        return;
      }

      okBtn.disabled = true;

      try {
        console.log('[check-code] requesting:', checkCodeUrl, { email, code });
        const res = await fetch(checkCodeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, code }),
        });
        console.log('[check-code] response status:', res.status);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        console.log('[check-code] response data:', data);
        if (data.code !== 0) {
          showToast(data.message || 'Verification failed.');
          okBtn.disabled = false;
          return;
        }

        console.log('[check-code] data.data:', JSON.stringify(data.data));
        setVerifyData(JSON.stringify(data.data));
        navigate('/welcome');
      } catch (err) {
        console.error('[check-code] error:', err);
        showToast('Network error. Please try again.');
        okBtn.disabled = false;
      }
    });

    // Skip for now — close the page
    document.querySelector('.verify-skip')?.addEventListener('click', () => {
      window.close();
    });

    document.getElementById('temp-goto-welcome')?.addEventListener('click', () => {
      setVerifyData(JSON.stringify({
        name: 'AA',
        eventTitle: 'SPECIAL EVENT!',
        eventDescription: 'Neptune Team is delighted to invite you to our exclusive private event!',
        eventDate: '23 April 2026, 4:00-8:00 pm,',
        eventLocation: "The Queen's Pub, 9 Raffles Blvd, #01-20",
        eventImage: '',
      }));
      navigate('/welcome');
    });
  },

  teardown() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  },
};
