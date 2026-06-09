const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.site-nav .nav-link');

function scrollToSection(event) {
  if (!event.target.hash) return;
  event.preventDefault();
  const target = document.querySelector(event.target.hash);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

navLinks.forEach(link => {
  link.addEventListener('click', scrollToSection);
});

function updateActiveLink() {
  let index = sections.length;
  while (--index && window.scrollY + 120 < sections[index].offsetTop) {}
  navLinks.forEach(link => link.classList.remove('active'));
  const active = document.querySelector(`.site-nav a[href="#${sections[index].id}"]`);
  if (active) active.classList.add('active');
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  {
    threshold: 0.15,
  }
);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));


function handleContact(event) {
  event.preventDefault();
  const name = encodeURIComponent(document.getElementById('clientName').value.trim());
  const email = encodeURIComponent(document.getElementById('clientEmail').value.trim());
  const phone = encodeURIComponent(document.getElementById('clientPhone').value.trim());
  const service = encodeURIComponent(document.getElementById('clientService').value);
  const message = encodeURIComponent(document.getElementById('clientMessage').value.trim());
  const subject = encodeURIComponent(`New project inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0AService: ${service}%0D%0AMessage: ${message}`);
  window.location.href = `mailto:tps.zaina@gmail.com?subject=${subject}&body=${body}`;
}

// Open chat automatically when page loads on mobile for better discoverability
window.addEventListener('DOMContentLoaded', () => {
  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(el => el.classList.add('visible'));
});
