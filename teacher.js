// ========= ПЕДАГОГ БЕТІН ЖҮКТЕУ =========
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get('id'), 10);

if (isNaN(id) || id < 0 || id >= teachers.length) {
  window.location.href = 'index.html#teachers';
} else {
  const t = teachers[id];

  // Беттің тақырыбы
  document.title = t.name + ' — КГУ №5 гимназия';

  // Аватар
  document.getElementById('tpAvatar').innerHTML = t.photo
    ? `<img src="${t.photo}" alt="${t.name}" />`
    : t.emoji;

  // Негізгі ақпарат
  document.getElementById('tpBadge').textContent = t.badge;
  document.getElementById('tpName').textContent = t.name;
  document.getElementById('tpSubject').textContent = t.subject;
  document.getElementById('tpExp').textContent = t.exp;

  // Өмірбаян
  document.getElementById('tpBio').textContent = t.bio;

  // Марапаттар
  document.getElementById('tpAwards').innerHTML = t.awards
    .map(a => `<div class="award-item">${a}</div>`)
    .join('');
}

// ========= БУРГЕР МӘЗІР =========
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
