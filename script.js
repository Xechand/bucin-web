// Background hearts floating
const bg = document.getElementById('bgHearts');
function spawnHeart() {
  const el = document.createElement('div');
  el.className = 'h';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.bottom = '-10vh';
  el.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6), rgba(255,77,109,1))';
  el.style.borderRadius = '50%';
  el.style.animationDuration = 6 + Math.random() * 8 + 's';
  bg.appendChild(el);
  setTimeout(() => el.remove(), 15000);
}
setInterval(spawnHeart, 700);

// Page control
const pages = document.querySelectorAll('.page');
function showPage(n) {
  pages.forEach(p => p.classList.remove('active'));
  pages[n - 1].classList.add('active');
}

// Music
const music = document.getElementById('bgm');

// Love burst effect
function showLoveBurst() {
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('div');
    heart.classList.add('love-burst');
    heart.textContent = '💖';
    heart.style.left = 50 + Math.random() * 200 - 100 + 'px';
    heart.style.top = 50 + Math.random() * 100 - 50 + 'px';
    document.querySelector('.envelope-card').appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }
}

// Page 1: Klik amplop
document.getElementById('envelope').onclick = () => {
  music.play();
  showLoveBurst();
  setTimeout(() => showPage(2), 1200);
};

// Page 2 logic
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const leadText = document.querySelector('#page2 .lead');

let noClick = 0;
const noMessages = ["Yakin? 😢", "hmm...", "Masih di pencet aja kamu", "Pencet YES dong pls"];

noBtn.onclick = () => {
  leadText.textContent = noMessages[Math.min(noClick, noMessages.length - 1)];
  noClick++;
  if (noClick >= 5) {
    noBtn.disabled = true;
    leadText.textContent = "Udah deh, klik YES aja 😍";
  }
};

yesBtn.onclick = () => showPage(3);

// Page 3
document.getElementById('openLetterBtn').onclick = () => {
  document.getElementById('modal').classList.add('active');
};



// Modal close
document.getElementById('closeModal').onclick = () => {
  document.getElementById('modal').classList.remove('active');
  showPage(4);
};

// Final buttons
document.getElementById('waFinal').onclick = () => {
  const phone = "6288213087360";
  const msg = encodeURIComponent("Hai 💖 gantengg makasiihh udah bikin surat yang super duper manis ini, aku jadi sayang bgt sama kamu😘");
  window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
};

document.getElementById('restartBtn').onclick = () => showPage(1);
