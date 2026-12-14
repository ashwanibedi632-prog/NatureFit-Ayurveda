const mobileToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', open);
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }
});

// Scroll reveal
const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// BMI Calculator
const bmiForm = document.getElementById('bmiForm');
if (bmiForm) {
  bmiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const heightCm = parseFloat(document.getElementById('bmiHeight').value);
    if (!weight || !heightCm) return;
    const h = heightCm / 100;
    const bmi = (weight / (h * h)).toFixed(1);
    let category = '', advice = '';
    if (bmi < 18.5) {
      category = document.documentElement.lang === 'hi' ? 'कम वजन (Underweight)' : 'Underweight';
      advice = document.documentElement.lang === 'hi'
        ? 'स्वस्थ वजन बढ़ाने के लिए पौष्टिक आहार लें।'
        : 'Consider nourishing foods for healthy weight gain.';
    } else if (bmi < 24.9) {
      category = document.documentElement.lang === 'hi' ? 'स्वस्थ वजन (Normal)' : 'Normal';
      advice = document.documentElement.lang === 'hi'
        ? 'संतुलित आहार और नियमित व्यायाम बनाए रखें।'
        : 'Maintain balanced diet and regular exercise.';
    } else if (bmi < 29.9) {
      category = document.documentElement.lang === 'hi' ? 'अधिक वजन (Overweight)' : 'Overweight';
      advice = document.documentElement.lang === 'hi'
        ? 'हल्का, मसालेदार आहार और रोजाना चलना मदद कर सकता है।'
        : 'Light spiced diet and daily walking may support healthy weight loss.';
    } else {
      category = document.documentElement.lang === 'hi' ? 'मोटापा (Obese)' : 'Obese';
      advice = document.documentElement.lang === 'hi'
        ? 'योग्य आयुर्वेदिक वैद्य से परामर्श लें।'
        : 'Consult a qualified Ayurvedic Vaidya.';
    }
    document.getElementById('bmiValue').textContent = bmi;
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('bmiAdvice').textContent = advice;
    document.getElementById('bmiResultBox').classList.remove('hidden');
    document.getElementById('bmiResultBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// Prakriti Quiz
const quizForm = document.getElementById('quizForm');
if (quizForm) {
  let answers = { a: 0, b: 0, c: 0 };
  quizForm.addEventListener('change', (e) => {
    if (e.target.name && e.target.value) answers[e.target.value] = (answers[e.target.value] || 0) + 1;
  });
  quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    answers = { a: 0, b: 0, c: 0 };
    quizForm.querySelectorAll('input:checked').forEach(input => {
      answers[input.value] = (answers[input.value] || 0) + 1;
    });
    let result = 'a';
    if (answers.c > answers.a && answers.c > answers.b) result = 'c';
    else if (answers.b > answers.a) result = 'b';
    const box = document.getElementById('quizResultBox');
    const title = document.getElementById('quizResultTitle');
    const suggest = document.getElementById('quizResultSuggest');
    const lang = document.documentElement.lang;
    if (result === 'a') {
      title.textContent = lang === 'hi' ? translations.hi.tools.quizResultVata : translations.en.tools.quizResultVata;
      suggest.textContent = lang === 'hi' ? translations.hi.tools.quizSuggestVata : translations.en.tools.quizSuggestVata;
    } else if (result === 'b') {
      title.textContent = lang === 'hi' ? translations.hi.tools.quizResultPitta : translations.en.tools.quizResultPitta;
      suggest.textContent = lang === 'hi' ? translations.hi.tools.quizSuggestPitta : translations.en.tools.quizSuggestPitta;
    } else {
      title.textContent = lang === 'hi' ? translations.hi.tools.quizResultKapha : translations.en.tools.quizResultKapha;
      suggest.textContent = lang === 'hi' ? translations.hi.tools.quizSuggestKapha : translations.en.tools.quizSuggestKapha;
    }
    box.classList.remove('hidden');
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// Contact form (Formspree placeholder)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = document.documentElement.lang === 'hi' ? 'भेजा जा रहा है...' : 'Sending...';
    setTimeout(() => {
      btn.textContent = original;
      const msg = document.getElementById('contactMsg');
      if (msg) {
        msg.textContent = document.documentElement.lang === 'hi'
          ? translations.hi.contact.formSuccess
          : translations.en.contact.formSuccess;
        msg.classList.remove('hidden');
      }
      contactForm.reset();
    }, 1200);
  });
}

// Back to top
const btt = document.getElementById('backToTop');
if (btt) {
  window.addEventListener('scroll', () => {
    btt.classList.toggle('show', window.scrollY > 400);
  });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Lazy load images
if ('loading' in HTMLImageElement.prototype) {
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.src = img.dataset.src || img.src;
  });
} else {
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}
