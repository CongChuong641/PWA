import { openDB, addCard, getAllCards, deleteCard } from './db.js';

const form = document.getElementById('fcForm');
const grid = document.getElementById('grid');
const installBtn = document.getElementById('installBtn');
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); deferredPrompt = e; installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  installBtn.hidden = true;
  if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; }
});

function render(cards) {
  grid.innerHTML = cards.map(c => `
    <div class="flip" data-id="${c.id}">
      <div class="flip-inner">
        <div class="face front">${escapeHTML(c.front)}</div>
        <div class="face back">${escapeHTML(c.back)}</div>
      </div>
      <div class="actions"><button class="del" data-del="${c.id}">Xóa</button></div>
    </div>
  `).join('');
}

function escapeHTML(s){return s.replace(/[&<>"']/g,m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;' }[m]));}

async function refresh() {
  const cards = await getAllCards();
  render(cards);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const front = document.getElementById('front').value.trim();
  const back  = document.getElementById('back').value.trim();
  if (!front || !back) return;
  await addCard(front, back);
  form.reset();
  refresh();
});

grid.addEventListener('click', async (e) => {
  const flip = e.target.closest('.flip');
  if (!flip) return;
  if (e.target.dataset.del) {
    await deleteCard(Number(e.target.dataset.del));
    refresh();
  } else {
    flip.classList.toggle('flipped');
  }
});

openDB().then(refresh);
