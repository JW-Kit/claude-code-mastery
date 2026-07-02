// 다크모드 토글 기능
function initDarkMode() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  const html = document.documentElement;

  // 저장된 다크모드 설정 복원
  const isDarkMode = localStorage.getItem('darkMode') === 'true' ||
    (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);

  if (isDarkMode) {
    html.classList.add('dark');
  }

  // 다크모드 토글 버튼 클릭 이벤트
  darkModeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem('darkMode', isDark);
  });
}

// 모바일 메뉴 토글 기능
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('#mobileMenu a');

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // 메뉴 링크 클릭 시 메뉴 닫기
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// 스무드 스크롤 및 활성 섹션 하이라이트
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');
  const sections = document.querySelectorAll('section');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        updateActiveNav();
      }
    });
  });

  // 스크롤 시 활성 섹션 업데이트
  window.addEventListener('scroll', updateActiveNav);

  function updateActiveNav() {
    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (scrollY >= sectionTop - 100) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }
}

// 스크롤 애니메이션
function initScrollAnimation() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // 애니메이션할 요소들 감시
  document.querySelectorAll('h2, .group, .prose').forEach(element => {
    element.classList.add('scroll-animate');
    observer.observe(element);
  });
}

// 초기화
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initMobileMenu();
  initSmoothScroll();
  initScrollAnimation();
});

// 페이지 언로드 시 스크롤 위치 저장 (선택사항)
window.addEventListener('beforeunload', () => {
  sessionStorage.setItem('scrollPos', window.scrollY);
});

// 페이지 로드 시 스크롤 위치 복원 (선택사항)
window.addEventListener('load', () => {
  const scrollPos = sessionStorage.getItem('scrollPos');
  if (scrollPos) {
    window.scrollTo(0, parseInt(scrollPos));
  }
});
