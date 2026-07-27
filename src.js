import './style.css';

const viewer = document.querySelector('#panorama');
const scene = document.querySelector('#scene');
const hint = document.querySelector('#dragHint');
const fileInput = document.querySelector('#fileInput');
let dragging = false;
let startX = 0;
let position = 50;
let zoom = 100;

document.querySelectorAll('[data-upload]').forEach((button) => button.addEventListener('click', () => fileInput.click()));
fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    scene.style.backgroundImage = `url('${reader.result}')`;
    document.querySelector('#viewerTitle').textContent = file.name.toUpperCase();
    document.querySelector('#viewer').scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast();
  };
  reader.readAsDataURL(file);
});

const begin = (x) => { dragging = true; startX = x; viewer.classList.add('dragging'); hint.classList.add('hidden'); };
const move = (x) => {
  if (!dragging) return;
  position = (position - (x - startX) / 8 + 100) % 100;
  startX = x;
  scene.style.backgroundPosition = `${position}% center`;
};
const end = () => { dragging = false; viewer.classList.remove('dragging'); };
viewer.addEventListener('mousedown', (event) => begin(event.clientX));
window.addEventListener('mousemove', (event) => move(event.clientX));
window.addEventListener('mouseup', end);
viewer.addEventListener('touchstart', (event) => begin(event.touches[0].clientX), { passive: true });
viewer.addEventListener('touchmove', (event) => move(event.touches[0].clientX), { passive: true });
viewer.addEventListener('touchend', end);

const setZoom = (delta) => { zoom = Math.min(150, Math.max(80, zoom + delta)); scene.style.backgroundSize = `${zoom * 2}% auto`; };
document.querySelector('#plus').addEventListener('click', (event) => { event.stopPropagation(); setZoom(10); });
document.querySelector('#minus').addEventListener('click', (event) => { event.stopPropagation(); setZoom(-10); });
document.querySelector('#full').addEventListener('click', (event) => { event.stopPropagation(); viewer.requestFullscreen?.(); });

function showToast() {
  const toast = document.querySelector('#toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
