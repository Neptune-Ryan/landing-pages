import './style.css';
import { registerRoute, initRouter, setDesktopRoutes } from './router';

import { buttonBg } from './assets';
document.documentElement.style.setProperty('--img-button-bg', `url(${buttonBg})`);
import { isDesktop } from './utils/device';
import { page1 as page1Mobile } from './pages/mobile/page1-invitation';
import { page2 } from './pages/mobile/page2-name';
import { page3 } from './pages/mobile/page3-email';
import { page4 } from './pages/mobile/page4-confirm';
import { page5 } from './pages/mobile/page5-success';

if (isDesktop()) {
  Promise.all([
    import('./pages/desktop/page1-invitation'),
    import('./pages/desktop/page2-name'),
    import('./pages/desktop/page3-email'),
    import('./pages/desktop/page4-confirm'),
    import('./pages/desktop/page5-success'),
  ]).then(([p1, p2, p3, p4, p5]) => {
    registerRoute('/', p1.page1);
    registerRoute('/name', p2.page2);
    registerRoute('/email', p3.page3);
    registerRoute('/confirm', p4.page4);
    registerRoute('/success', p5.page5);
    setDesktopRoutes(new Set(['/', '/name', '/email', '/confirm', '/success']));
    document.body.classList.add('is-desktop');
    initRouter();
  });
} else {
  registerRoute('/', page1Mobile);
  registerRoute('/name', page2);
  registerRoute('/email', page3);
  registerRoute('/confirm', page4);
  registerRoute('/success', page5);
  initRouter();
}
