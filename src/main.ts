import './style.css';
import './desktop.css';
import { registerRoute, initRouter } from './router';
import { pageRegister } from './pages/mobile/page-register';
import { page5 } from './pages/mobile/page5-success';
import { pageVerify } from './pages/mobile/page-verify';
import { pageWelcome } from './pages/mobile/page-welcome';

registerRoute('/', pageVerify);
registerRoute('/verify', pageVerify);
registerRoute('/register', pageRegister);
registerRoute('/success', page5);
registerRoute('/welcome', pageWelcome);
initRouter();
