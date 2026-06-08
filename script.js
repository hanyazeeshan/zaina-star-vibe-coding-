const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.site-nav .nav-link');
const chatToggle = document.getElementById('chatToggle');
const chatWindow = document.getElementById('chatWindow');
const chatClose = document.getElementById('chatClose');
const chatBody = document.getElementById('chatBody');
const chatReplies = document.getElementById('chatReplies');
const chatInput = document.getElementById('chatInput');
const chatInputForm = document.getElementById('chatInputForm');
let chatState = {
  stage: 'idle',
  name: '',
  phone: '',
  service: ''
};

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

function addChatMessage(content, type = 'bot') {
  const message = document.createElement('div');
  message.className = `chat-msg ${type}`;
  message.innerHTML = content;
  chatBody.appendChild(message);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function setChatReplies(options) {
  chatReplies.innerHTML = '';
  options.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chat-reply';
    button.textContent = item.label;
    button.addEventListener('click', () => item.action());
    chatReplies.appendChild(button);
  });
}

function openChat() {
  chatWindow.classList.remove('hidden');
  chatToggle.setAttribute('aria-expanded', 'true');
  if (!chatBody.children.length) {
    startChat();
  }
}

function closeChat() {
  chatWindow.classList.add('hidden');
  chatToggle.setAttribute('aria-expanded', 'false');
}

function startChat() {
  addChatMessage('👋 Assalam o Alaikum! I\'m StarBot, your ZainaStar Media assistant. How can I help you today?');
  setChatReplies([
    { label: 'View Services', action: viewServices },
    { label: 'Help me choose a service', action: helpChooseService },
    { label: 'View Portfolio', action: viewPortfolio },
    { label: 'Get a Quote', action: getQuote },
    { label: 'Book Free Consultation', action: bookConsultation },
    { label: 'Contact Us', action: contactDetails },
    { label: 'Our Pricing', action: showPricing }
  ]);
}

function viewServices() {
  addChatMessage('Here are our services section. Scroll down to explore the full list.');
  document.querySelector('#services').scrollIntoView({ behavior: 'smooth' });
}

function viewPortfolio() {
  addChatMessage('You can see our featured projects on Behance. Opening the portfolio section.');
  document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth' });
}

function getQuote() {
  addChatMessage('Great! I can help you with a quote. Which service are you most interested in?');
  setChatReplies([
    { label: 'AI Chatbot Development', action: () => recommendService('AI Chatbot Development') },
    { label: 'Website Building', action: () => recommendService('Website Building (Vibe Coding)') },
    { label: 'SEO & Google Ranking', action: () => recommendService('SEO & Google Ranking') },
    { label: 'Marketing Automation', action: () => recommendService('Marketing Automation') },
    { label: 'Graphic Design', action: () => recommendService('Graphic Designing (Social Media & Branding)') },
  ]);
}

function contactDetails() {
  addChatMessage('Here\'s how to reach us! 📬<br><strong>WhatsApp</strong>: +92 342 5532257<br><strong>Email</strong>: tps.zaina@gmail.com<br><strong>Portfolio</strong>: behance.net/hanyazeeshan<br><strong>Location</strong>: Rawalpindi, Pakistan');
  setChatReplies([
    { label: 'Chat on WhatsApp', action: () => window.open('https://wa.me/923425532257', '_blank') },
    { label: 'Send Email', action: () => window.location.href = 'mailto:tps.zaina@gmail.com' }
  ]);
}

function showPricing() {
  addChatMessage('Here are our monthly packages:');
  addChatMessage('<strong>⭐ Starter</strong> — Rs. 15,000/month — SEO + Social Media<br><strong>⭐⭐ Growth</strong> — Rs. 35,000/month — SEO + Ads + Website<br><strong>⭐⭐⭐ Premium</strong> — Rs. 65,000/month — All 10 Services');
  addChatMessage('Want a custom package? WhatsApp: +92 342 5532257 👆');
  setChatReplies([
    { label: 'Contact Us', action: contactDetails },
    { label: 'Book Free Consultation', action: bookConsultation }
  ]);
}

function recommendService(service) {
  addChatMessage(`We recommend ${service}. Want a quote? WhatsApp us: +92 342 5532257 📲`);
  setChatReplies([
    { label: 'WhatsApp Now', action: () => window.open('https://wa.me/923425532257', '_blank') },
    { label: 'Book Free Consultation', action: bookConsultation }
  ]);
}

function helpChooseService() {
  addChatMessage('What is your main goal?');
  setChatReplies([
    { label: 'Get more customers', action: () => chooseGoal('Get more customers') },
    { label: 'Build my website', action: () => chooseGoal('Build my website') },
    { label: 'Automate my business', action: () => chooseGoal('Automate my business') },
    { label: 'Grow on social media', action: () => chooseGoal('Grow on social media') }
  ]);
}

function chooseGoal(goal) {
  let recommendation = '';
  if (goal.includes('customers')) {
    recommendation = 'We recommend SEO + Facebook Ads + Google Ads.';
  } else if (goal.includes('website')) {
    recommendation = 'We recommend Website Building + UI/UX Design.';
  } else if (goal.includes('Automate')) {
    recommendation = 'We recommend Chatbot + Automation + Email Marketing.';
  } else if (goal.includes('social')) {
    recommendation = 'We recommend Video Editing + Graphic Designing + Facebook Ads.';
  }
  addChatMessage(`${recommendation} Want a quote? WhatsApp us: +92 342 5532257 📲`);
  setChatReplies([
    { label: 'WhatsApp Now', action: () => window.open('https://wa.me/923425532257', '_blank') },
    { label: 'Book Free Consultation', action: bookConsultation }
  ]);
}

function bookConsultation() {
  chatState.stage = 'consult-name';
  addChatMessage('What\'s your name?');
  setChatReplies([]);
}

function submitChatInput(event) {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  addChatMessage(text, 'user');
  chatInput.value = '';
  handleChatResponse(text);
}

function handleChatResponse(text) {
  const normalized = text.toLowerCase();
  if (chatState.stage === 'consult-name') {
    chatState.name = text;
    chatState.stage = 'consult-phone';
    addChatMessage('Your WhatsApp number?');
    return;
  }

  if (chatState.stage === 'consult-phone') {
    chatState.phone = text;
    chatState.stage = 'consult-service';
    addChatMessage('Which service interests you?');
    setChatReplies([
      { label: 'AI Chatbot Development', action: () => selectConsultService('AI Chatbot Development') },
      { label: 'Website Building', action: () => selectConsultService('Website Building (Vibe Coding)') },
      { label: 'SEO & Google Ranking', action: () => selectConsultService('SEO & Google Ranking') },
      { label: 'Marketing Automation', action: () => selectConsultService('Marketing Automation') },
      { label: 'UI/UX Design', action: () => selectConsultService('UI/UX Design') },
      { label: 'Weekly Email Marketing', action: () => selectConsultService('Weekly Email Marketing') },
      { label: 'Video Editing & Production', action: () => selectConsultService('Video Editing & Production') },
      { label: 'Facebook Ads Management', action: () => selectConsultService('Facebook Ads Management') },
      { label: 'Google Ads (PPC Campaigns)', action: () => selectConsultService('Google Ads (PPC Campaigns)') },
      { label: 'Graphic Designing (Social Media & Branding)', action: () => selectConsultService('Graphic Designing (Social Media & Branding)') }
    ]);
    return;
  }

  if (chatState.stage === 'consult-service') {
    selectConsultService(text);
    return;
  }

  if (chatState.stage === 'consult-time') {
    chatState.callTime = text;
    addChatMessage(`✅ Thank you ${chatState.name}! We\'ll WhatsApp you within 2 hours. Your brand journey starts now! ⭐`);
    chatState.stage = 'idle';
    setChatReplies([
      { label: 'Contact Us', action: contactDetails },
      { label: 'View Services', action: viewServices }
    ]);
    return;
  }

  if (normalized.includes('pricing')) {
    showPricing();
    return;
  }

  if (normalized.includes('services')) {
    viewServices();
    return;
  }

  if (normalized.includes('portfolio')) {
    viewPortfolio();
    return;
  }

  if (normalized.includes('quote') || normalized.includes('consult')) {
    bookConsultation();
    return;
  }

  contactDetails();
}

function selectConsultService(service) {
  chatState.service = service;
  chatState.stage = 'consult-time';
  addChatMessage(`Preferred call time? Morning | Afternoon | Evening`);
  setChatReplies([
    { label: 'Morning', action: () => submitConsultTime('Morning') },
    { label: 'Afternoon', action: () => submitConsultTime('Afternoon') },
    { label: 'Evening', action: () => submitConsultTime('Evening') }
  ]);
}

function submitConsultTime(time) {
  chatState.callTime = time;
  chatState.stage = 'idle';
  addChatMessage(`✅ Thank you ${chatState.name}! We\'ll WhatsApp you within 2 hours. Your brand journey starts now! ⭐`);
  setChatReplies([
    { label: 'Contact Us', action: contactDetails },
    { label: 'View Services', action: viewServices }
  ]);
}

chatToggle.addEventListener('click', () => {
  if (chatWindow.classList.contains('hidden')) {
    openChat();
  } else {
    closeChat();
  }
});

chatClose.addEventListener('click', closeChat);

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
