import { navigate, type RouteHandler } from '../../router';
import { clearState } from '../../state';
import { neptuneLogo, wave, bottomLogo } from '../../assets';

export const page5: RouteHandler = {
  mount() {
    const hasData = sessionStorage.getItem('registerFormData');
    if (!hasData) {
      navigate('/');
      return;
    }
    clearState();
  },
  render() {
    return `
      <div class="page page-result">
        <!-- Background glows -->
        <div class="result-glow-1"></div>
        <div class="result-glow-2"></div>
        <div class="result-glow-3"></div>

        <!-- Neptune logo -->
        <div class="result-logo">
          <img src="${neptuneLogo}" alt="Neptune" />
        </div>

        <!-- Main content -->
        <div class="result-content">
          <span class="result-badge">SPECIAL INVITATION</span>

          <h1 class="result-title">
            <span>THANK YOU FOR REGISTERING WITH </span>
            <span class="result-title-gradient">NEPTUNE.</span>
          </h1>

          <p class="result-subtitle">Your information are securely submitted and will be kept strictly confidential.</p>
        </div>

        <!-- Bottom decorations -->
        <div class="result-compass">
          <img src="${bottomLogo}" alt="" />
        </div>

        <div class="result-waves">
          <img class="wave" src="${wave}" alt="" />
          <img class="wave wave-offset" src="${wave}" alt="" />
        </div>
      </div>
    `;
  },
};
