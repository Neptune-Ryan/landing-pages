export interface RouteHandler {
  render: () => string;
  mount?: (container: HTMLElement) => void;
  teardown?: () => void;
}

const routes = new Map<string, RouteHandler>();
let currentHandler: RouteHandler | null = null;
let appContainer: HTMLElement | null = null;

export function registerRoute(path: string, handler: RouteHandler) {
  routes.set(path, handler);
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

  const resolved = resolveRoute();
  if (!resolved) {
    appContainer.innerHTML = '<p>Page not found</p>';
    currentHandler = null;
    return;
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
