import { navigate, type RouteHandler } from '../../router';
import { getState } from '../../state';
import { iconCalendar, iconPin, buttonBg, wave, bottomLogo } from '../../assets';

const cardBg = './images/card-bg.png';

interface VerifyEventData {
  name: string;
}

function parseVerifyData(): VerifyEventData | null {
  try {
    const raw = getState().verifyData;
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data) return null;
    const firstName = data.firstName || data.name || '';
    const name = data.lastName ? `${firstName} ${data.lastName}` : firstName;
    if (typeof name !== 'string' || !name.trim()) return null;
    return { ...data, name } as VerifyEventData;
  } catch {
    return null;
  }
}

export const pageWelcome: RouteHandler = {
  render() {
    const data = parseVerifyData();
    const name = data?.name || '';

    return `
      <div class="page page-welcome">
        <div class="welcome-holo-sweep"></div>
        <div class="welcome-glow-1"></div>
        <div class="welcome-glow-2"></div>

        <div class="welcome-greeting">
          <h1 class="welcome-hi">HI~ ${name}</h1>
          <p class="welcome-subtitle">Welcome to Neptune's special event!</p>
        </div>

        <div class="welcome-event-card">
          <img class="welcome-event-image" src="${cardBg}" alt="Event" />
          <h2 class="welcome-event-heading">SPECIAL EVENT!</h2>
          <div class="welcome-event-body">
            <div class="welcome-event-divider"></div>
            <p class="welcome-event-desc">Neptune Team is delighted to invite you to our exclusive private event!</p>
            <div class="welcome-meta-item">
              <img class="welcome-meta-icon" src="${iconCalendar}" alt="" />
              <span>23 April 2026, 4:00-8:00 pm,</span>
            </div>
            <a class="welcome-meta-item welcome-meta-link" href="https://maps.google.com/?q=The+Queen's+Pub,+9+Raffles+Blvd,+%2301-20,+Singapore" target="_blank" rel="noopener noreferrer">
              <img class="welcome-meta-icon" src="${iconPin}" alt="" />
              <span>The Queen's Pub, 9 Raffles Blvd, #01-20</span>
            </a>
          </div>
        </div>

        <div class="welcome-footer">
          <div class="welcome-waves">
            <img class="wave" src="${wave}" alt="" />
            <img class="wave wave-offset" src="${wave}" alt="" />
            <div class="welcome-compass">
              <img src="${bottomLogo}" alt="" />
            </div>
          </div>
          <div class="welcome-logo-circle">
            <img src="${buttonBg}" alt="" />
          </div>
          <p class="welcome-authorized">AUTHORIZED ACCESS ONLY</p>
        </div>
      </div>
    `;
  },

  mount() {
    const data = parseVerifyData();
    if (!data) {
      navigate('/verify');
    }
  },
};
