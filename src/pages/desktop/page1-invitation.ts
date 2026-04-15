import './page1-desktop.css';
import { navigate, type RouteHandler } from '../../router';
import { setToken, setApiUrl } from '../../state';
import { neptuneLogo, dtCalendar, dtClock, dtNav, iconPin, wave, bottomLogo } from '../../assets';

export const page1: RouteHandler = {
  render() {
    return `
      <div class="page page-1-desktop">
        <!-- Hero Background -->
        <div class="dt-hero">
          <div class="dt-glow dt-glow-purple"></div>
          <div class="dt-glow dt-glow-cyan"></div>
          <div class="dt-hero-gradient"></div>
        </div>

        <!-- Neptune Logo -->
        <div class="dt-neptune-logo">
          <img src="${neptuneLogo}" alt="Neptune" />
        </div>

        <!-- Title -->
        <h1 class="dt-hero-title">VIP<br>INVITATION</h1>

        <!-- Main Content -->
        <div class="dt-content">
          <!-- Invitation Card -->
          <div class="dt-invite-card">
            <p class="dt-invite-greeting">Dear Valued Guest,</p>
            <p class="dt-invite-text">Neptune Team Is Delighted To Invite You To Our Exclusive Private Event!</p>
            <div class="dt-invite-btn-wrap">
              <a class="dt-invite-btn" id="attend-btn" href="javascript:void(0)">Attend as a VIP</a>
            </div>
          </div>

          <!-- Info Cards Row -->
          <div class="dt-info-row">
            <!-- Date Card -->
            <div class="dt-date-card">
              <div class="dt-date-main">
                <div class="dt-date-left">
                  <span class="dt-card-label">Date</span>
                  <span class="dt-date-value">22 APRIL</span>
                  <span class="dt-date-sub">Wednesday&nbsp;&nbsp;&nbsp;7-9pm</span>
                </div>
                <div class="dt-date-icon">
                  <img src="${dtCalendar}" alt="" />
                </div>
              </div>
              <div class="dt-time-badge">
                <img class="dt-time-icon" src="${dtClock}" alt="" />
                <span>7-9PM</span>
              </div>
            </div>

            <!-- Address Card -->
            <div class="dt-address-card">
              <span class="dt-card-label">Address</span>
              <div class="dt-address-value">
                <p>7 Raffles Boulevard</p>
                <p>Singapore 039595</p>
              </div>
              <a class="dt-route-btn" href="https://www.google.com/maps/search/?api=1&query=7+Raffles+Boulevard+Singapore+039595" target="_blank" rel="noopener noreferrer">
                <img class="dt-nav-icon" src="${dtNav}" alt="" />
                <span>CLICK TO VIEW THE ROUTE</span>
              </a>
            </div>
          </div>

          <!-- Venue Card -->
          <a class="dt-venue-card" href="https://www.google.com/maps/search/?api=1&query=7+Raffles+Boulevard+Singapore+039595" target="_blank" rel="noopener noreferrer">
          <img class="dt-venue-bg" src="./images/venue.webp" alt="Pan Pacific Singapore" />
          <div class="dt-venue-gradient"></div>
          <div class="dt-venue-content">
            <div class="dt-venue-pin">
              <img src="${iconPin}" alt="" />
            </div>
            <span class="dt-venue-label">The Venue</span>
            <h2 class="dt-venue-name">Pan Pacific<br>Singapore</h2>
            <span class="dt-venue-detail">Pacific 1, Level 1</span>
          </div>
          </a>
        </div>

        <!-- Waves -->
        <div class="dt-waves">
          <img class="dt-wave" src="${wave}" alt="" />
          <img class="dt-wave dt-wave-offset" src="${wave}" alt="" />
        </div>

        <!-- Bottom Glow + Icon -->
        <div class="dt-bottom-glow"></div>
        <div class="dt-bottom-icon">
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
