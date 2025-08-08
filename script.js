
// Init helpers
document.addEventListener('DOMContentLoaded', function(){
  // AOS init
  if(window.AOS) AOS.init({duration:800, once:true});

  // Swiper init for gallery
  if(window.Swiper){
    var swiper = new Swiper('.gallery-swiper', {
      loop: true,
      autoplay: { delay: 3000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });
  }

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile nav if open
      if(window.innerWidth < 700) toggleNav(false);
    });
  });

  // Burger toggle
  var burger = document.getElementById('burger');
  burger.addEventListener('click', function(){ toggleNav(); });

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function(){
      document.querySelectorAll('.lang-btn').forEach(b=>b.classList.remove('active'));
      this.classList.add('active');
      setLanguage(this.getAttribute('data-lang'));
    });
  });

  // To top button
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 300) toTop.style.display = 'block'; else toTop.style.display = 'none';
  });
  toTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

  // Booking form submission (using Formspree - replace FORM_ACTION in index.html)
  var form = document.getElementById('bookingForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var status = document.getElementById('formStatus');
      status.textContent = 'Sending...';
      var data = new FormData(form);
      var action = form.getAttribute('action');
      // If user didn't replace action, we fall back to mailto popup
      if(action.includes('REPLACE_WITH_YOUR_FORM_ID')){
        status.textContent = 'Please configure Formspree form ID in index.html (README explains how).';
        return;
      }
      fetch(action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
        .then(response => {
          if(response.ok){
            status.textContent = 'Reservation sent — we will confirm by email.';
            form.reset();
          } else {
            response.json().then(data=>{
              status.textContent = data.error || 'Error sending form.';
            }).catch(()=> status.textContent = 'Error sending form.');
          }
        }).catch(()=> status.textContent = 'Network error. Try later.');
    });
  }

});

// Toggle mobile nav
function toggleNav(force){
  var nav = document.querySelector('.main-nav');
  if(typeof force === 'boolean'){
    nav.style.display = force ? 'block' : 'none';
    return;
  }
  nav.style.display = (nav.style.display === 'block') ? 'none' : 'block';
}

// Language switching — uses data-tr, data-ru, data-en attributes
function setLanguage(lang){
  document.querySelectorAll('[data-tr]').forEach(el=>{
    var key = 'data-'+lang;
    if(el.hasAttribute(key)) el.textContent = el.getAttribute(key);
  });
}

// Optional: set initial language based on localStorage or default 'en'
(function(){ var lang = localStorage.getItem('site-lang') || 'en'; var btn = document.querySelector('.lang-btn[data-lang="'+lang+'"]'); if(btn) btn.click(); })();
