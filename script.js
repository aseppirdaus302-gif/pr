const card   = document.querySelector('.card');
const detail = document.getElementById('detail');
const btn    = document.getElementById('toggle');
const header = document.getElementById('header');

function setOpen(open){
  const currentlyOpen = card.dataset.open === 'true';
  if (open === currentlyOpen) return;

  if (open){
    detail.style.height = detail.scrollHeight + 'px';
    card.dataset.open = 'true';
    btn.setAttribute('aria-expanded','true');
    const onEnd = () => {
      detail.style.height = 'auto';
      detail.removeEventListener('transitionend', onEnd);
    };
    detail.addEventListener('transitionend', onEnd);
  } else {
    detail.style.height = detail.scrollHeight + 'px';
    void detail.offsetHeight;
    detail.style.height = '0px';
    const onEnd = () => {
      card.dataset.open = 'false';
      btn.setAttribute('aria-expanded','false');
      detail.removeEventListener('transitionend', onEnd);
    };
    detail.addEventListener('transitionend', onEnd);
  }
}

btn.addEventListener('click', (e) => {
  e.stopPropagation();
  setOpen(card.dataset.open !== 'true');
});

header.addEventListener('click', () => {
  setOpen(card.dataset.open !== 'true');
});