import { setViewportForPage } from './utils/device';
import { getState } from './state';

// Pages that require certain fields to be filled
const guards: Record<string, () => boolean> = {
  '/email': () => !!getState().name,
  '/confirm': () => !!getState().name && !!getState().email,
  '/success': () => !!getState().name && !!getState().email,
};

export interface RouteHandler {
  render: () => string;
  mount?: (container: HTMLElement) => void;
  teardown?: () => void;
}

const routes = new Map<string, RouteHandler>();
let currentHandler: RouteHandler | null = null;
let appContainer: HTMLElement | null = null;
let desktopRoutes: Set<string> | null = null;

export function registerRoute(path: string, handler: RouteHandler) {
  routes.set(path, handler);
}

export function setDesktopRoutes(paths: Set<string>) {
  desktopRoutes = paths;
}

export function navigate(path: string) {
  window.location.hash = path;
}

function resolveRoute(): { path: string; handler: RouteHandler } | undefined {
  const hash = window.location.hash.slice(1) || '/';
  const handler = routes.get(hash);
  return handler ? { path: hash, handler } : undefined;
}

function render() {
  if (!appContainer) return;

  if (currentHandler?.teardown) {
    currentHandler.teardown();
  }
  currentHandler = null;

  const resolved = resolveRoute();
  if (!resolved) {
    appContainer.innerHTML = '<p>Page not found</p>';
    currentHandler = null;
    return;
  }

  // Guard: redirect to page1 if conditions not met
  const guard = guards[resolved.path];
  if (guard && !guard()) {
    navigate('/');
    return;
  }

  if (desktopRoutes) {
    setViewportForPage(desktopRoutes.has(resolved.path));
  }

  appContainer.innerHTML = resolved.handler.render();
  window.scrollTo(0, 0);

  if (resolved.handler.mount) {
    resolved.handler.mount(appContainer);
  }

  currentHandler = resolved.handler;
}

export function initRouter() {
  appContainer = document.getElementById('app');
  window.addEventListener('hashchange', render);
  render();
}
