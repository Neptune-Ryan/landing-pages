import './style.css';
import './desktop.css';
import { registerRoute, initRouter } from './router';
import { pageRegister } from './pages/mobile/page-register';
import { page5 } from './pages/mobile/page5-success';

registerRoute('/', pageRegister);
registerRoute('/success', page5);
initRouter();
