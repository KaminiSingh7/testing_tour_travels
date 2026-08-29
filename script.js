const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.package-card');

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');
    const selected = filter.dataset.filter;

    cards.forEach((card) => {
      const matches = selected === 'all' || card.dataset.category.split(' ').includes(selected);
      card.classList.toggle('hidden', !matches);
    });
  });
});

document.querySelectorAll('.inquiry-trigger').forEach((button) => {
  button.addEventListener('click', () => {
    const destination = button.dataset.trip;
    const select = document.querySelector('[name="destination"]');
    const place = destination.includes('High Roads') ? 'Ladakh'
      : destination.includes('Salt') ? 'Goa'
      : destination.includes('Desert') ? 'Rajasthan'
      : destination.includes('Temples') ? 'Nepal' : 'Maldives';
    select.value = place;
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.querySelector('[name="name"]').focus(), 650);
  });
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = `New trip enquiry: ${data.get('destination')}`;
  const body = [
    'Hello Nomadora,',
    '',
    `My name: ${data.get('name')}`,
    `My email: ${data.get('email')}`,
    `Destination: ${data.get('destination')}`,
    `Number of travellers: ${data.get('travellers')}`,
    `Ideal month: ${data.get('month') || 'Flexible'}`,
    '',
    'About my ideal trip:',
    data.get('message') || 'I would love to know more about this journey.',
  ].join('\n');

  window.location.href = `mailto:hello@nomadora.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
