// mobile menu
const b = document.querySelector('.burger');
if (b) b.onclick = () => document.querySelector('.links').classList.toggle('open');

// typing effect (home page)
const t = document.getElementById('typed');
if (t) {
  const w = ['Python Developer', 'Web Developer', 'Flask & SQL Builder', 'Computer Science Student'];
  let i = 0, j = 0, del = false;
  (function type() {
    const s = w[i];
    t.textContent = s.slice(0, j);
    if (!del && j < s.length) j++;
    else if (!del) { del = true; return setTimeout(type, 1200); }
    else if (del && j > 0) j--;
    else { del = false; i = (i + 1) % w.length; }
    setTimeout(type, del ? 40 : 90);
  })();
}

// scroll reveal + skill bars
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('show');
    const f = e.target.querySelector('.bar i');
    if (f) f.style.width = f.dataset.w + '%';
  }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// project filter
document.querySelectorAll('.filters button').forEach(btn => btn.onclick = () => {
  document.querySelectorAll('.filters button').forEach(x => x.classList.remove('on'));
  btn.classList.add('on');
  const f = btn.dataset.f;
  document.querySelectorAll('[data-cat]').forEach(c =>
    c.style.display = (f === 'all' || c.dataset.cat === f) ? 'block' : 'none');
});

// contact form
const form = document.getElementById('cform');
if (form) form.onsubmit = e => {
  e.preventDefault();
  const n = form.name.value.trim(), m = form.email.value.trim(), x = form.message.value.trim();
  const o = document.getElementById('msg');
  if (!n || !/^\S+@\S+\.\S+$/.test(m) || !x) {
    o.style.color = '#f87171';
    o.textContent = 'Please fill all fields with a valid email.';
    return;
  }
  location.href = 'mailto:fatimasalahuddin3@gmail.com?subject=' + encodeURIComponent('Message from ' + n) +
                  '&body=' + encodeURIComponent(x + '\n\nFrom: ' + m);
  o.style.color = '#ffffff';
  o.textContent = 'Thank you, ' + n + '! Your email app is opening.';
};

// stat counters (about page)
document.querySelectorAll('.stat b').forEach(el => {
  const n = +el.dataset.n; let c = 0;
  const id = setInterval(() => { c++; el.textContent = c; if (c >= n) clearInterval(id); }, 180);
});