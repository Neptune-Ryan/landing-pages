import { navigate, type RouteHandler } from '../../router';
import { setApiUrl, getSubmitUrl } from '../../state';
import { neptuneLogo } from '../../assets';

const REGISTER_STORAGE_KEY = 'registerFormData';

function saveFormData(fields: string[], selectedTypes: Set<string>) {
  const data: Record<string, string> = {};
  for (const id of fields) {
    const input = document.getElementById(`field-${id}`) as HTMLInputElement | null;
    if (input) data[id] = input.value;
  }
  data._companyTypes = JSON.stringify([...selectedTypes]);
  try { sessionStorage.setItem(REGISTER_STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function loadFormData(): Record<string, string> | null {
  try {
    const raw = sessionStorage.getItem(REGISTER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

const COMPANY_TYPES = [
  'Shipowner',
  'Charterer',
  'Ship Management Company',
  'Agent',
  'Other',
];

function showToast(message: string) {
  const toast = document.createElement('div');
  toast.className = 'toast-error';
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast-error--visible'));
  setTimeout(() => {
    toast.classList.remove('toast-error--visible');
    toast.addEventListener('transitionend', () => toast.remove(), {
      once: true,
    });
  }, 3000);
}

function renderField(
  id: string,
  label: string,
  required: boolean,
  type = 'text',
  placeholder = '',
) {
  const req = required ? '<span class="form-required">*</span>' : '';
  return `
    <div class="form-field">
      <label class="form-label" for="field-${id}">${label}${req}</label>
      <input class="form-input" id="field-${id}" type="${type}" placeholder="${placeholder}" autocomplete="off" />
      <span class="form-error" id="error-${id}"></span>
    </div>
  `;
}

export const pageRegister: RouteHandler = {
  render() {
    return `
      <div class="page page-register">
        <div class="register-glow"></div>

        <div class="register-logo">
          <img src="${neptuneLogo}" alt="Neptune" />
        </div>

        <div class="register-hero">
          <h1 class="register-hero-title">MANDATORY<br>INFORMATION</h1>
        </div>

        <div class="register-form" id="register-form">
          ${renderField('firstName', 'First Name', true, 'text', 'Enter your first name')}
          ${renderField('lastName', 'Last Name', true, 'text', 'Enter your last name')}
          ${renderField('email', 'Company Email', true, 'email', 'name@company.com')}
          ${renderField('position', 'Designation', true, 'text', 'e.g. Chief Operations Officer')}
          ${renderField('company', 'Company', false, 'text', 'e.g. Maritime Logistics Global')}
          ${renderField('phone', 'Phone (Optional)', false, 'tel', '+1 (555) 000-0000')}

          <div class="form-field">
            <span class="form-label">Company Type (Multiple Choice)</span>
            <div class="ct-grid" id="ct-grid">
              ${COMPANY_TYPES.map(
                (t) => `
                <label class="ct-option" data-value="${t}">
                  <span class="ct-check"></span>
                  <span class="ct-text">${t}</span>
                </label>
              `,
              ).join('')}
            </div>
          </div>
        </div>

        <div class="register-actions">
          <button class="register-btn" id="register-btn">CLICK TO REGISTER</button>
          <p class="register-disclaimer">By registering, you agree to the collection of your personal information by Neptune Robotics, which will be kept strictly confidential.</p>
        </div>
      </div>
    `;
  },

  mount() {
    const params = new URLSearchParams(window.location.search);
    const apiParam = params.get('api');
    if (apiParam) setApiUrl(decodeURIComponent(apiParam));

    const selectedTypes = new Set<string>();
    const allFields = ['firstName', 'lastName', 'email', 'position', 'company', 'phone'];

    // Restore saved form data
    const saved = loadFormData();
    if (saved) {
      for (const id of allFields) {
        const input = document.getElementById(`field-${id}`) as HTMLInputElement | null;
        if (input && saved[id]) input.value = saved[id];
      }
      try {
        const types: string[] = JSON.parse(saved._companyTypes || '[]');
        for (const t of types) {
          selectedTypes.add(t);
          const option = document.querySelector(`.ct-option[data-value="${t}"]`) as HTMLElement | null;
          option?.classList.add('ct-option--selected');
        }
      } catch {}
    }

    // Company type toggle
    document.getElementById('ct-grid')?.addEventListener('click', (e) => {
      const option = (e.target as HTMLElement).closest(
        '.ct-option',
      ) as HTMLElement | null;
      if (!option) return;
      const value = option.dataset.value!;
      if (selectedTypes.has(value)) {
        selectedTypes.delete(value);
        option.classList.remove('ct-option--selected');
      } else {
        selectedTypes.add(value);
        option.classList.add('ct-option--selected');
      }
      saveFormData(allFields, selectedTypes);
    });

    // Clear error on input & save to sessionStorage
    document.querySelectorAll('#register-form .form-input').forEach((el) => {
      el.addEventListener('input', () => {
        const wrap = el.closest('.form-field')!;
        wrap.classList.remove('form-field--error');
        const err = wrap.querySelector('.form-error');
        if (err) err.textContent = '';
        saveFormData(allFields, selectedTypes);
      });
    });

    // Submit
    const btn = document.getElementById('register-btn') as HTMLButtonElement;
    btn.addEventListener('click', async () => {
      if (btn.disabled) return;

      // Validate required fields
      const requiredFields = ['firstName', 'lastName', 'email', 'position'];
      let valid = true;
      let firstErr: HTMLElement | null = null;

      for (const id of requiredFields) {
        const input = document.getElementById(
          `field-${id}`,
        ) as HTMLInputElement;
        const error = document.getElementById(`error-${id}`)!;
        const wrap = input.closest('.form-field')!;

        if (!input.value.trim()) {
          wrap.classList.add('form-field--error');
          error.textContent = 'This field is required';
          valid = false;
          if (!firstErr) firstErr = input;
        }
      }

      // Email format validation
      const emailInput = document.getElementById(
        'field-email',
      ) as HTMLInputElement;
      const emailError = document.getElementById('error-email')!;
      const emailWrap = emailInput.closest('.form-field')!;
      if (
        emailInput.value.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())
      ) {
        emailWrap.classList.add('form-field--error');
        emailError.textContent = 'Please enter a valid email address';
        valid = false;
        if (!firstErr) firstErr = emailInput;
      }

      if (!valid) {
        firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      btn.disabled = true;
      btn.textContent = 'SUBMITTING...';

      const val = (id: string) =>
        (
          document.getElementById(`field-${id}`) as HTMLInputElement
        ).value.trim();

      const body: Record<string, unknown> = {
        firstName: val('firstName'),
        lastName: val('lastName'),
        email: val('email'),
        position: val('position'),
      };
      if (val('phone')) body.phone = val('phone');
      if (val('company')) body.company = val('company');
      if (selectedTypes.size) body.companyTypes = [...selectedTypes];

      try {
        const res = await fetch(getSubmitUrl(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (data.code !== 0) {
          showToast(data.message || 'Registration failed. Please try again.');
          btn.disabled = false;
          btn.textContent = 'CLICK TO REGISTER';
          return;
        }
        navigate('/success');
      } catch {
        showToast('Network error. Please try again.');
        btn.disabled = false;
        btn.textContent = 'CLICK TO REGISTER';
      }
    });
  },
};
