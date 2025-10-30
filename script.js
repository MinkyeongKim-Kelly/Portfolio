// 년도 표시
document.getElementById('year').textContent = new Date().getFullYear();

// 내비게이션 토글
const navToggleButton = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');

function closeNav() {
  siteNav.classList.remove('nav-open');
  navToggleButton.setAttribute('aria-expanded', 'false');
}

navToggleButton.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('nav-open');
  navToggleButton.setAttribute('aria-expanded', String(isOpen));
});

// 링크 클릭 시 메뉴 닫기 + 스무스 스크롤은 CSS로 처리
siteNav.addEventListener('click', (e) => {
  const target = e.target;
  if (target.tagName === 'A') {
    closeNav();
  }
});

// 스크롤 시 헤더 그림자 강화
const header = document.querySelector('.site-header');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > lastY && y > 10) {
    header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.35)';
  } else if (y <= 10) {
    header.style.boxShadow = 'none';
  }
  lastY = y;
});

// Contact 폼 유효성 검사 및 피드백
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

function setError(name, message) {
  const errorEl = document.querySelector(`.field-error[data-for="${name}"]`);
  if (errorEl) errorEl.textContent = message || '';
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = '';
  setError('name', '');
  setError('email', '');
  setError('message', '');

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  let hasError = false;
  if (!name) { setError('name', '이름을 입력해 주세요.'); hasError = true; }
  if (!email) { setError('email', '이메일을 입력해 주세요.'); hasError = true; }
  else if (!validateEmail(email)) { setError('email', '올바른 이메일 형식이 아닙니다.'); hasError = true; }
  if (!message) { setError('message', '메시지를 입력해 주세요.'); hasError = true; }

  if (hasError) return;

  // 데모용: 실제 전송 대신 성공 메시지 표시
  submitBtn.disabled = true;
  submitBtn.textContent = '전송 중...';
  await new Promise(r => setTimeout(r, 900));
  statusEl.textContent = '메시지를 성공적으로 보냈습니다! 빠르게 답장드릴게요.';
  submitBtn.textContent = '보내기 완료';

  // 폼 초기화
  form.reset();
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = '메시지 보내기';
  }, 1800);
});


