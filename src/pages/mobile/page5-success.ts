import type { RouteHandler } from '../../router';
import { clearState } from '../../state';
import { neptuneLogo, wave, bottomLogo } from '../../assets';

export const page5: RouteHandler = {
  mount() {
    clearState();
  },
  render() {
    return `
      <div class="page page-success">
        <!-- Grid lines decoration -->
        <div class="grid-lines">
          <div class="grid-line grid-line-v grid-line-v1"></div>
          <div class="grid-line grid-line-v grid-line-v2"></div>
          <div class="grid-line grid-line-v grid-line-v3"></div>
          <div class="grid-line grid-line-v grid-line-v4"></div>
          <div class="grid-line grid-line-v grid-line-v5"></div>
          <div class="grid-line grid-line-h grid-line-h1"></div>
          <div class="grid-line grid-line-h grid-line-h2"></div>
        </div>

        <!-- Background glows -->
        <div class="success-glow-1"></div>
        <div class="success-glow-2"></div>
        <div class="success-glow-3"></div>
        <div class="success-glow-4"></div>

        <!-- Atmospheric diffusion -->
        <div class="success-atmosphere">
          <div class="success-atm-1"></div>
          <div class="success-atm-2"></div>
        </div>

        <!-- Neptune logo top -->
        <div class="success-logo">
          <img src="${neptuneLogo}" alt="Neptune" />
        </div>

        <div class="success-main">
          <!-- Header -->
          <div class="success-header">
            <div class="success-title">
              <span class="success-title-white">YOU ARE ALL SET! </span>
              <span class="success-title-white success-title-large">REGISTRATION </span>
              <span class="success-title-gradient success-title-large">SUCCESSFUL</span>
            </div>
            <div class="success-badge">
              <span class="success-badge-dot"></span>
              <span class="success-badge-text">WE LOOK FORWARD TO<br>SEEING YOU!</span>
            </div>
          </div>

          <!-- VIP Card -->
          <div class="success-card">
            <div class="success-card-glow"></div>
            <div class="success-card-content">
              <div class="success-welcome">
                <p class="success-greeting">Dear Valued Guest,</p>
                <p class="success-body">Thank you for registering for Neptune's VIP gathering - we're delighted to have you join us!</p>
                <p class="success-body">Please feel free to let us know in advance if you would like to bring a guest. We would be happy to make the necessary arrangements if space allows, as this is an exclusive event with limited capacity.</p>
              </div>

              <div class="success-details">
                <div class="success-detail-row">
                  <div class="success-detail-item">
                    <span class="success-detail-label">HOST</span>
                    <span class="success-detail-value success-detail-host">NEPTUNE</span>
                  </div>
                </div>
                <div class="success-detail-row">
                  <div class="success-detail-item success-detail-full">
                    <span class="success-detail-label">LOCATION</span>
                    <span class="success-detail-value"><a href="https://www.google.com/maps/search/?api=1&query=7+Raffles+Boulevard+Singapore+039595" target="_blank" rel="noopener noreferrer" class="success-location-link">Pan Pacific Singapore<br>Level 1, Pacific 1</a></span>
                  </div>
                </div>
                <div class="success-detail-row">
                  <div class="success-detail-item success-detail-full">
                    <span class="success-detail-label">DATE</span>
                    <span class="success-detail-value">22 April, 2026<br>7-9pm</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        <!-- Waves -->
        <div class="success-waves">
          <img class="wave" src="${wave}" alt="" />
          <img class="wave wave-offset" src="${wave}" alt="" />
        </div>

        <!-- Bottom Icon -->
        <div class="bottom-icon success-bottom-icon">
          <img src="${bottomLogo}" alt="" />
        </div>

      </div>
    `;
  },
};
