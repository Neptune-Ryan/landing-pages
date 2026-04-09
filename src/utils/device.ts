const DESKTOP_BREAKPOINT = 1024;

export function isDesktop(): boolean {
  return window.innerWidth >= DESKTOP_BREAKPOINT;
}

export function setViewportForPage(isDesktopPage: boolean): void {
  const meta = document.getElementById('viewport-meta');
  if (!meta) return;
  meta.setAttribute(
    'content',
    isDesktopPage
      ? 'width=device-width, initial-scale=1.0'
      : 'width=390, user-scalable=no',
  );
}

let wasDesktop = isDesktop();
let resizeTimer: ReturnType<typeof setTimeout>;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (isDesktop() !== wasDesktop) {
      location.reload();
    }
  }, 200);
});
