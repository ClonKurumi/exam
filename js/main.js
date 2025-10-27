
// main.js - валидация форм и интерактивность
document.addEventListener('DOMContentLoaded', function(){

  // --- Active nav link highlighting based on body class ---
  (function setActiveNav(){
    const body = document.body;
    const page = body.className || '';
    const map = {
      'page-home': 'index.html',
      'page-about': 'about.html',
      'page-admissions': 'admissions.html',
      'page-student-life': 'student-life.html',
      'page-registration': 'registration.html',
      'page-contact': 'contact.html'
    };
    const links = document.querySelectorAll('.navbar-nav .nav-link');
    links.forEach(l=>{
      if (l.getAttribute('href') === map[page]) {
        l.classList.add('active');
      } else {
        l.classList.remove('active');
      }
    });
  })();

  // --- Программа: фильтр карточек на странице about.html ---
  const filter = document.getElementById('filterPrograms');
  if (filter) {
    filter.addEventListener('change', function(){
      const val = this.value;
      const cards = document.querySelectorAll('.program-card');
      cards.forEach(c => {
        if (val === 'all' || c.dataset.type === val) {
          c.style.display = '';
        } else {
          c.style.display = 'none';
        }
      });
    });
  }

  // --- Contact form basic validation + anti-spam ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = contactForm.name;
      const email = contactForm.email;
      const subject = contactForm.subject;
      const message = contactForm.message;
      const antispam = contactForm.antispam;
      let ok = true;

      [name,email,subject,message,antispam].forEach(f=>{
        if (!f.value.trim()) { f.classList.add('is-invalid'); ok=false } else { f.classList.remove('is-invalid') }
      });

      if (antispam && antispam.value.trim() !== '5') { antispam.classList.add('is-invalid'); ok=false }

      const alertBox = document.getElementById('contactAlert');
      if (!ok) {
        alertBox.className = 'alert alert-danger';
        alertBox.textContent = 'Пожалуйста, исправьте ошибки в форме.';
        alertBox.classList.remove('d-none');
        return;
      }

      // имитация успешной отправки
      contactForm.reset();
      alertBox.className = 'alert alert-success';
      alertBox.textContent = 'Спасибо! Ваше сообщение отправлено.';
      alertBox.classList.remove('d-none');
    });
  }

  // --- Registration form validation ---
  const regForm = document.getElementById('regForm');
  if (regForm) {
    regForm.addEventListener('submit', function(e){
      e.preventDefault();
      let ok = true;
      const required = ['fullName','email','phone','program','intake','password','confirmPassword'];
      required.forEach(id => {
        const el = document.getElementById(id);
        if (!el || !el.value.trim()) { el && el.classList.add('is-invalid'); ok = false } else { el && el.classList.remove('is-invalid') }
      });

      // radio check
      const modeRadios = document.querySelectorAll('input[name="mode"]');
      let modeChecked = false;
      modeRadios.forEach(r=>{ if (r.checked) modeChecked = true });
      if (!modeChecked) { document.getElementById('modeError').style.display = 'block'; ok = false } else { document.getElementById('modeError').style.display = 'none' }

      // password match and length
      const pwd = document.getElementById('password');
      const conf = document.getElementById('confirmPassword');
      if (pwd && conf) {
        if (pwd.value.length < 8) { pwd.classList.add('is-invalid'); ok = false } else { pwd.classList.remove('is-invalid') }
        if (pwd.value !== conf.value) { conf.classList.add('is-invalid'); document.getElementById('confirmError').style.display='block'; ok = false } else { conf.classList.remove('is-invalid'); document.getElementById('confirmError').style.display='none' }
      }

      // agreement checkbox
      const agree = document.getElementById('agree');
      if (!agree.checked) { agree.classList.add('is-invalid'); ok = false } else { agree.classList.remove('is-invalid') }

      const alertBox = document.getElementById('regAlert');
      if (!ok) {
        alertBox.className = 'alert alert-danger';
        alertBox.textContent = 'Пожалуйста, исправьте ошибки в форме.';
        alertBox.classList.remove('d-none');
        return;
      }

      // success: имитация сохранения, показываем подтверждение
      regForm.querySelectorAll('input,select,button').forEach(i=>i.disabled=true);
      alertBox.className = 'alert alert-success';
      alertBox.textContent = 'Регистрация принята. Проверьте почту для подтверждения.';
      alertBox.classList.remove('d-none');
    });
  }

  // --- Простой FAQ: поведение раскрытия (демо) ---
  const faqs = document.querySelectorAll('.faq-question');
  faqs.forEach(q=>{
    q.addEventListener('click', function(){
      const next = this.nextElementSibling;
      if (!next) return;
      const shown = next.style.display === 'block';
      next.style.display = shown ? 'none' : 'block';
      this.setAttribute('aria-expanded', String(!shown));
    });
  });

});
