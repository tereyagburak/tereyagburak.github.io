const butter = document.getElementById('butter');
const slices = document.getElementById('slices');
const note = document.getElementById('note');
const block = butter.querySelector('.block');

const TOTAL = 6;
let cut = 0;

butter.addEventListener('click', () => {
  if (cut === TOTAL) {
    cut = 0;
    slices.replaceChildren();
    note.textContent = 'yeni paket açıldı.';
  } else {
    cut += 1;
    slices.appendChild(document.createElement('i'));
    note.textContent = cut === TOTAL ? 'bitti. bir daha tıkla, yenisini aç.' : `${cut} dilim.`;
  }
  block.style.setProperty('--left', 1 - cut / TOTAL);
  butter.setAttribute('aria-label', cut === TOTAL ? 'Yeni paket aç' : 'Tereyağından bir dilim kes');
});
