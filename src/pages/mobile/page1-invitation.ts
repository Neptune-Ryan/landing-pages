import { navigate, type RouteHandler } from '../../router';
import { setToken, setApiUrl } from '../../state';
import { neptuneLogo, iconCalendar, iconLocation, iconPin, wave, bottomLogo } from '../../assets';

export const page1: RouteHandler = {
  render() {
    return `
      <div class="page page-1">
        <!-- Hero + Info Section -->
        <div class="hero">
          <div class="hero-content">
            <div class="neptune-logo">
              <img src="${neptuneLogo}" alt="Neptune" />
            </div>

            <h1 class="hero-title">VIP INVITATION</h1>

            <div class="invite-card">
              <p class="invite-greeting">Dear Valued Guest,</p>
              <p class="invite-text">Neptune team is delighted to invite you to our exclusive private event!</p>
              <a class="invite-btn" id="attend-btn" href="javascript:void(0)">Attend as a VIP</a>
            </div>

            <div class="info-wrap">
              <div class="glow glow-1"></div>
              <div class="glow glow-2"></div>
              <div class="glow glow-3"></div>
              <div class="info-card">
                <svg class="info-card-shape" xmlns="http://www.w3.org/2000/svg" width="392" height="242" viewBox="0 0 392 242" fill="none">
                  <g filter="url(#filter0_dd_6006_570)">
                    <path d="M25 21C25 12.1634 32.1634 5 41 5H351C359.837 5 367 12.1634 367 21V148.273C367 152.691 363.418 156.273 359 156.273H323C318.582 156.273 315 159.854 315 164.273V189C315 193.418 311.418 197 307 197H41C32.1635 197 25 189.837 25 181V21Z" fill="url(#paint0_linear_6006_570)" fill-opacity="0.3" shape-rendering="crispEdges"/>
                  </g>
                  <defs>
                    <filter id="filter0_dd_6006_570" x="0" y="0" width="392" height="242" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                      <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                      <feOffset dy="8"/>
                      <feGaussianBlur stdDeviation="5"/>
                      <feComposite in2="hardAlpha" operator="out"/>
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                      <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6006_570"/>
                      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                      <feOffset dy="20"/>
                      <feGaussianBlur stdDeviation="12.5"/>
                      <feComposite in2="hardAlpha" operator="out"/>
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                      <feBlend mode="normal" in2="effect1_dropShadow_6006_570" result="effect2_dropShadow_6006_570"/>
                      <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6006_570" result="shape"/>
                    </filter>
                    <linearGradient id="paint0_linear_6006_570" x1="359.801" y1="163.858" x2="22.5461" y2="26.7755" gradientUnits="userSpaceOnUse">
                      <stop stop-color="white"/>
                      <stop offset="1" stop-color="#162743"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div class="info-row">
                  <div class="info-icon">
                    <img src="${iconCalendar}" alt="" />
                  </div>
                  <div class="info-content">
                    <span class="info-label">Date</span>
                    <span class="info-value">22 April, 2026</span>
                  </div>
                </div>
                <a class="info-row info-row-link" href="https://www.google.com/maps/search/?api=1&query=7+Raffles+Boulevard+Singapore+039595" target="_blank" rel="noopener noreferrer">
                  <div class="info-icon">
                    <img src="${iconLocation}" alt="" />
                  </div>
                  <div class="info-content">
                    <span class="info-label">Address</span>
                    <span class="info-value">7 Raffles Boulevard<br>Singapore 039595</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Venue Card -->
        <a class="venue-card" href="https://www.google.com/maps/search/?api=1&query=7+Raffles+Boulevard+Singapore+039595" target="_blank" rel="noopener noreferrer">
          <img class="venue-bg" src="./images/venue.webp" alt="Pan Pacific Singapore" />
          <div class="venue-gradient"></div>
          <div class="venue-content">
            <div class="venue-pin">
              <img src="${iconPin}" alt="" />
            </div>
            <span class="venue-label">The Venue</span>
            <h2 class="venue-name">Pan Pacific<br>Singapore</h2>
            <span class="venue-detail">Pacific 1, Level 1</span>
          </div>
        </a>


        <!-- Waves -->
        <div class="waves">
          <img class="wave" src="${wave}" alt="" />
          <img class="wave wave-offset" src="${wave}" alt="" />
        </div>

        <!-- Bottom Icon -->
        <div class="bottom-icon">
          <img src="${bottomLogo}" alt="" />
        </div>

      </div>
    `;
  },

  mount() {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    const api = params.get('api');
    if (token) setToken(token);
    if (api) setApiUrl(decodeURIComponent(api));

    const btn = document.getElementById('attend-btn');
    btn?.addEventListener('click', () => navigate('/name'));
  },
};
