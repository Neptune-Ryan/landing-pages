export function attachRipple(btn: HTMLButtonElement): void {
  btn.addEventListener('pointerdown', (e) => {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = btn.offsetWidth;
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.offsetX - size / 2) + 'px';
    ripple.style.top  = (e.offsetY - size / 2) + 'px';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}
