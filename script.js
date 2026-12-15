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

// 3. Автовыбор услуги при клике на карточку
const serviceSelect = document.getElementById('serviceSelect');
document.querySelectorAll('.select-service').forEach(btn => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.service;
    serviceSelect.value = selected;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
});

// 4. Отправка заявки в WhatsApp заказчика
const leadForm = document.getElementById('leadForm');
const WHATSAPP_NUMBER = '77000000000'; // Замени на реальный номер заказчика без +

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



