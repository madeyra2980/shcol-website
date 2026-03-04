// ========= ПЕДАГОГ КАРТОЧКАЛАРЫН РЕНДЕРЛЕУ =========
function renderTeachers() {
  const grid = document.getElementById('teachersGrid');
  grid.innerHTML = teachers.map((t, i) => `
    <a class="teacher-card" href="teacher.html?id=${i}">
      <div class="teacher-photo">
        ${t.photo
          ? `<img src="${t.photo}" alt="${t.name}" />`
          : `<span>${t.emoji}</span>`
        }
        <span class="teacher-badge">${t.badge}</span>
      </div>
      <div class="teacher-info">
        <div class="teacher-name">${t.name}</div>
        <div class="teacher-subject">${t.subject}</div>
        <div class="teacher-exp">${t.exp}</div>
      </div>
      <div class="teacher-btn">Толығырақ &nbsp;→</div>
    </a>
  `).join('');
}

// ========= ТАБТАР =========
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// ========= БУРГЕР МӘЗІР =========
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// ========= ІСКЕ ҚОСУ =========
renderTeachers();
