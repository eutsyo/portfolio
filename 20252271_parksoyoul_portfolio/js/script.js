const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

hamburgerBtn.addEventListener('click', () => {
  menu.classList.toggle('active');
});

const buttons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

//탭
buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    buttons.forEach((b) => b.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));

    btn.classList.add('active');

    const target = document.querySelector('#' + btn.dataset.tab);
    target.classList.add('active');
  });
});

AOS.init({ duration: 800, once: true });