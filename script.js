// 1. Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// 2. Фильтр портфолио
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// 3. Модальное окно портфолио
const modal = document.getElementById('portfolioModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalPreview = document.getElementById('modalPreview');
const modalDesc = document.getElementById('modalDesc');
const modalBookBtn = document.getElementById('modalBookBtn');
const serviceSelect = document.getElementById('serviceSelect');

let currentModalService = 'Группа раннего развития';

portfolioItems.forEach(item => {
  item.addEventListener('click', () => {
    modalTag.textContent = item.dataset.tag || 'Проект';
    modalTitle.textContent = item.dataset.title || '';
    modalPreview.textContent = item.querySelector('.portfolio-thumb')?.textContent || 'Фото';
    modalDesc.textContent = item.dataset.desc || '';
    currentModalService = item.dataset.service || 'Группа раннего развития';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

modalBookBtn.addEventListener('click', () => {
  serviceSelect.value = currentModalService;
  closeModal();
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// 4. Аккордеон FAQ
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    item.classList.toggle('open');
  });
});

// 5. Автовыбор услуги с карточек услуг
document.querySelectorAll('.select-service').forEach(btn => {
  btn.addEventListener('click', () => {
    serviceSelect.value = btn.dataset.service;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
});

// 6. Копирование телефона
const copyPhoneBtn = document.getElementById('copyPhoneBtn');
const phoneText = document.getElementById('phoneText');

if (copyPhoneBtn && phoneText) {
  copyPhoneBtn.addEventListener('click', async () => {
    const number = phoneText.textContent.trim();
    try {
      await navigator.clipboard.writeText(number);
      copyPhoneBtn.textContent = 'Скопировано!';
      setTimeout(() => {
        copyPhoneBtn.textContent = 'Копировать';
      }, 2000);
    } catch {
      copyPhoneBtn.textContent = number;
    }
  });
}

// 7. Отправка заявки в WhatsApp заказчика
const leadForm = document.getElementById('leadForm');
const WHATSAPP_NUMBER = '77084442475'; // Замени на реальный номер заказчика без +

leadForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('parentName').value.trim();
  const age = document.getElementById('childAge').value.trim();
  const service = serviceSelect.value;
  const phone = document.getElementById('phone').value.trim();

  const message =
    `Здравствуйте! Новая заявка с сайта:%0A` +
    `• Имя: ${encodeURIComponent(name)}%0A` +
    `• Возраст ребёнка: ${encodeURIComponent(age)}%0A` +
    `• Услуга: ${encodeURIComponent(service)}%0A` +
    `• Телефон: ${encodeURIComponent(phone)}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
});
