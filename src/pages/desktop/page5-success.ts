import './page5-desktop.css';
import type { RouteHandler } from '../../router';
import { clearState } from '../../state';
import { neptuneLogo, wave, bottomLogo } from '../../assets';

export const page5: RouteHandler = {
  mount() {
    clearState();
  },
  render() {
    return `
      <div class="page dt-page dt-page-success">
        <!-- Grid lines -->
        <div class="dt-grid-lines">
          <div class="dt-grid-line dt-grid-v dt-grid-v1"></div>
          <div class="dt-grid-line dt-grid-v dt-grid-v2"></div>
          <div class="dt-grid-line dt-grid-v dt-grid-v3"></div>
          <div class="dt-grid-line dt-grid-v dt-grid-v4"></div>
          <div class="dt-grid-line dt-grid-v dt-grid-v5"></div>
          <div class="dt-grid-line dt-grid-h dt-grid-h1"></div>
          <div class="dt-grid-line dt-grid-h dt-grid-h2"></div>
        </div>

        <!-- Background glows -->
        <div class="dt-success-glow dt-success-glow-1"></div>
        <div class="dt-success-glow dt-success-glow-2"></div>
        <div class="dt-success-glow dt-success-glow-3"></div>
        <div class="dt-success-glow dt-success-glow-4"></div>

        <!-- Atmosphere -->
        <div class="dt-success-atm">
          <div class="dt-success-atm-1"></div>
          <div class="dt-success-atm-2"></div>
        </div>

        <!-- Neptune Logo -->
        <div class="dt-neptune-logo">
          <img src="${neptuneLogo}" alt="Neptune" />
        </div>

        <!-- Main Content -->
        <div class="dt-success-container">
          <!-- Header -->
          <div class="dt-success-header">
            <div class="dt-success-title">
              <span class="dt-success-title-white">YOU ARE ALL SET! </span>
              <span class="dt-success-title-white dt-success-title-large">REGISTRATION </span>
              <span class="dt-success-title-gradient dt-success-title-large">SUCCESSFUL</span>
            </div>
            <div class="dt-success-badge">
              <span class="dt-success-badge-dot"></span>
              <span class="dt-success-badge-text">WE LOOK FORWARD TO<br>SEEING YOU!</span>
            </div>
          </div>

          <!-- VIP Card -->
          <div class="dt-success-card">
            <div class="dt-success-card-glow"></div>
            <div class="dt-success-card-content">
              <div class="dt-success-welcome">
                <p class="dt-success-greeting">Dear Valued Guest,</p>
                <p class="dt-success-body">Thank you for registering for Neptune's VIP gathering - we're delighted to have you join us!</p>
                <p class="dt-success-body">Please feel free to let us know in advance if you would like to bring a guest. We would be happy to make the necessary arrangements if space allows, as this is an exclusive event with limited capacity.</p>
              </div>

              <div class="dt-success-divider"></div>

              <div class="dt-success-details">
                <div class="dt-success-detail">
                  <span class="dt-success-detail-label">HOST</span>
                  <span class="dt-success-detail-value dt-success-detail-host">NEPTUNE</span>
                </div>
                <div class="dt-success-detail">
                  <span class="dt-success-detail-label">LOCATION</span>
                  <span class="dt-success-detail-value"><a href="https://www.google.com/maps/search/?api=1&query=7+Raffles+Boulevard+Singapore+039595" target="_blank" rel="noopener noreferrer" class="dt-success-location-link">Pan Pacific Singapore<br>Level 1, Pacific 1</a></span>
                </div>
                <div class="dt-success-detail">
                  <span class="dt-success-detail-label">DATE</span>
                  <span class="dt-success-detail-value">22 April, 2026<br>7-9pm</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Waves -->
        <div class="dt-success-waves">
          <img class="dt-wave" src="${wave}" alt="" />
          <img class="dt-wave dt-wave-offset" src="${wave}" alt="" />
        </div>

        <!-- Bottom Icon -->
        <div class="dt-bottom-icon dt-success-bottom-icon">
          <img src="${bottomLogo}" alt="" />
        </div>
      </div>
    `;
  },
};
