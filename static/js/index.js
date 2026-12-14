// Scroll navigation adapted from the Fast SAM 3D Body project page.
const sidebar = document.querySelector('#toc-sidebar');
const progress = document.querySelector('#toc-progress-bar');
const topLink = document.querySelector('.scaffold-top');
const links = [...sidebar.querySelectorAll('[data-section]')];
const targets = links.map((link) => document.getElementById(link.dataset.section));

function updateNavigation() {
  const pageTop = window.scrollY;
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  topLink.classList.toggle('visible', pageTop > 300);
  sidebar.classList.toggle('visible', pageTop > 400);
  progress.style.width = scrollableHeight > 0 ? Math.min(pageTop / scrollableHeight * 100, 100) + '%' : '0%';

  const current = targets.findLast((target) => target.getBoundingClientRect().top <= window.innerHeight * .45);
  for (const link of links) {
    const active = link.dataset.section === current?.id;
    link.classList.toggle('active', active);
    if (active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

// Inline the template's particle configuration so file:// previews need no fetch.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof window.particlesJS === 'function') {
  window.particlesJS('particles-js', {"particles":{"number":{"value":35,"density":{"enable":true,"value_area":1200}},"color":{"value":["#6b7280","#9ca3af","#d1d5db"]},"shape":{"type":"circle","stroke":{"width":0,"color":"#000"},"polygon":{"nb_sides":5}},"opacity":{"value":0.25,"random":true,"anim":{"enable":false,"speed":1,"opacity_min":0.1,"sync":false}},"size":{"value":6,"random":true,"anim":{"enable":false,"speed":20,"size_min":0.1,"sync":false}},"line_linked":{"enable":true,"distance":220,"color":"#9ca3af","opacity":0.12,"width":1.2},"move":{"enable":true,"speed":1.2,"direction":"none","random":true,"straight":false,"out_mode":"out","bounce":true,"attract":{"enable":true,"rotateX":600,"rotateY":1200}}},"interactivity":{"detect_on":"canvas","events":{"onhover":{"enable":false,"mode":"repulse"},"onclick":{"enable":true,"mode":"push"},"resize":true},"modes":{"grab":{"distance":400,"line_linked":{"opacity":0.6}},"bubble":{"distance":400,"size":40,"duration":2,"opacity":0.6,"speed":2},"repulse":{"distance":200,"duration":0.4},"push":{"particles_nb":3},"remove":{"particles_nb":2}}},"retina_detect":true});
}
