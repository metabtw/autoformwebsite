const phoneNumber = '905537722064';
const whatsApp = text => 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(text);
const paths = {
  phone: '<path d="m5 3 3-1 3 5-2 2c1 3 3 5 6 6l2-2 5 3-1 3c-.5 2-2 3-4 2C9 19 4 14 2 6c-.3-1.5 1-3 3-3Z"/>',
  whatsapp: '<path d="M3 21l1.3-4.4A9.3 9.3 0 1 1 8 20l-5 1Z"/><path d="M8 7c-2 2 3 9 7 9 1 0 2-2 2-2l-3-1-1 1c-2-1-3-2-4-4l1-1-1-2Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>', down:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
  left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  shield:'<path d="m12 2 8 3v6c0 6-8 11-8 11S4 17 4 11V5Z"/><path d="m8 11 3 3 5-6"/>',
  wrench:'<path d="M14 5a6 6 0 0 0-7 7l-5 5a2.8 2.8 0 0 0 4 4l6-6a6 6 0 0 0 8-8l-4 4-4-4 4-4Z"/>',
  zap:'<path d="m13 2-9 12h7l-1 8 10-13h-7Z"/>',
  diagnosis:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M5 11h3l2-4 3 7 2-4h4M8 21h8"/>',
  brakes:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="m15 3-1 4 3 3 4-1M5 13l2 1m3 5v-2"/>',
  oil:'<path d="M12 2S4 11 4 15a8 8 0 1 0 16 0c0-4-8-13-8-13Z"/><path d="M8 15c0 2 1 3 3 4"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
  external:'<path d="M6 18 18 6M8 6h10v10"/>',chat:'<path d="M21 11a8 8 0 0 1-8 8H9l-6 3 1-6a8 8 0 0 1-1-5 8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/><path d="M7 11h.1m4.5 0h.1m4.5 0h.1"/>',
  send:'<path d="m21 3-6 18-4-8-8-4 18-6ZM11 13l10-10"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
document.querySelectorAll('[data-icon]').forEach(node => node.outerHTML = icon(node.dataset.icon));

const services = [
  ['Periyodik Bakım','maintenance','wrench','Aracınızın kilometresine uygun filtre, sıvı ve genel bakım kontrolleri.'],
  ['Motor Arıza Tespiti','diagnostics','diagnosis','Motor uyarılarını ve performans sorunlarını cihazla inceliyoruz.'],
  ['Fren ve Süspansiyon','brakes','brakes','Fren, amortisör ve ön takım parçalarının kontrolü ve bakımı.'],
  ['Yağ Değişimi','oil','oil','Motorunuza uygun yağ ve yağ filtresiyle düzenli değişim.'],
  ['Araç Yazılımı · Stage 1','stage1','chip','Standart donanıma uygun motor yazılımı ve kalibrasyon seçenekleri.'],
  ['Araç Yazılımı · Stage 2','stage2','zap','Donanım değişikliklerine göre motor yazılımının uyarlanması.']
];
const appointment = document.querySelector('#appointment');
const cards = document.querySelector('#cards');
for (const [name, photo, glyph, description] of services) {
  appointment.elements.service.add(new Option(name, name));
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = '<img class="card-img" loading="lazy" alt="" src="assets/' + photo + '.webp"><div class="card-body"><h3>' + icon(glyph) + name + '</h3><p>' + description + '</p><a class="pick" href="#randevu">Randevu al ' + icon('arrow') + '</a></div>';
  const link = card.querySelector('.pick');
  link.setAttribute('aria-label', name + ' için randevu al');
  link.addEventListener('click', () => { appointment.elements.service.value = name; appointment.elements.name.focus({preventScroll:true}); });
  cards.append(card);
}
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
function updateCarousel() {
  prev.disabled = cards.scrollLeft < 2;
  next.disabled = cards.scrollWidth - cards.clientWidth - cards.scrollLeft < 3;
}
function moveCard(direction) {
  const step = cards.children[1].offsetLeft - cards.children[0].offsetLeft;
  cards.scrollBy({left: step * direction, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
prev.addEventListener('click', () => moveCard(-1));
next.addEventListener('click', () => moveCard(1));
cards.addEventListener('scroll', updateCarousel, {passive:true});
new ResizeObserver(updateCarousel).observe(cards);
updateCarousel();

function localDate() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}
appointment.elements.date.min = localDate();
appointment.addEventListener('input', event => event.target.setCustomValidity(''));
appointment.addEventListener('submit', event => {
  event.preventDefault();
  const fields = appointment.elements;
  fields.date.min = localDate();
  for (const key of ['name','model']) {
    fields[key].setCustomValidity(fields[key].value.trim() ? '' : 'Lütfen bu alanı doldurun.');
  }
  const digits = fields.phone.value.replace(/[\s().-]/g,'');
  fields.phone.setCustomValidity(/^\+?\d{10,15}$/.test(digits) ? '' : 'Lütfen alan koduyla birlikte geçerli bir telefon numarası girin.');
  if (!appointment.reportValidity()) return;
  const date = fields.date.value.split('-').reverse().join('.');
  const message = ['Merhaba AutoForm, servis randevusu talep ediyorum.', 'Ad Soyad: ' + fields.name.value.trim(), 'Telefon: ' + fields.phone.value.trim(), 'Araç Modeli: ' + fields.model.value.trim(), 'Hizmet: ' + fields.service.value, 'Tercih Edilen Tarih: ' + date].join('\n');
  window.location.assign(whatsApp(message));
});

const nav = document.querySelector('#nav');
const menu = document.querySelector('.menu');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  menu.innerHTML = icon(open ? 'close' : 'menu');
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => toggleMenu(false));
document.addEventListener('click', event => {
  if (!event.composedPath().includes(menu) && !event.composedPath().includes(nav) && nav.classList.contains('open')) toggleMenu(false);
});
function updateNav() {
  const active = location.hash || '#anasayfa';
  nav.querySelectorAll('a').forEach(link => {
    if (link.hash === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', updateNav);
updateNav();

const issues = [
  ['Motor arıza ışığı yandı','Motor arıza ışığı farklı nedenlerle yanabilir. Işık yanıp sönüyorsa veya araç sarsılıyorsa güvenli bir yerde durun. Arıza kodunun okunması için servisle görüşün.'],
  ['Araç marş almıyor','Akü, marş motoru veya elektrik bağlantıları kontrol gerektirebilir. Kontağı çevirdiğinizde duyduğunuz sesi ve gösterge ışıklarının durumunu bize yazın.'],
  ['Fren yaparken ses geliyor','Balata ve disklerin kontrol edilmesi gerekir. Frenleme zayıfladıysa güvenli bir yerde durup yol yardımı isteyin.'],
  ['Motor hararet yapıyor','Güvenli bir yerde durup motoru kapatın. Motor sıcakken soğutma suyu kapağını açmayın. Yola devam etmeden servisle görüşün.'],
  ['Araç çekişten düştü','Hava, yakıt veya turbo sisteminde bir sorun olabilir. Çekişin hangi koşullarda düştüğünü ve varsa uyarı ışıklarını servis ekibine iletin.']
];
const launcher = document.querySelector('#chat-open');
const chat = document.querySelector('#chat');
const closeChat = document.querySelector('#chat-close');
function showChat(open) {
  chat.hidden = !open;
  launcher.setAttribute('aria-expanded',String(open));
  (open ? closeChat : launcher).focus();
}
launcher.addEventListener('click', () => showChat(true));
closeChat.addEventListener('click', () => showChat(false));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!chat.hidden) showChat(false);
  if (nav.classList.contains('open')) { toggleMenu(false); menu.focus(); }
});
const issueList = document.querySelector('#issues');
const reply = document.querySelector('#reply');
for (const [title, answer] of issues) {
  const button = document.createElement('button');
  button.textContent = title;
  button.setAttribute('aria-pressed','false');
  button.addEventListener('click', () => {
    for (const item of issueList.children) item.setAttribute('aria-pressed',String(item === button));
    const paragraph = document.createElement('p');
    paragraph.textContent = answer;
    const link = document.createElement('a');
    link.className = 'btn green';
    link.href = whatsApp('Merhaba, “' + title + '” sorunuyla ilgili detaylı bilgi almak istiyorum.');
    link.textContent = 'Detaylar için işletmeye mesaj gönder';
    reply.replaceChildren(paragraph, link);
    reply.scrollIntoView({block:'nearest'});
  });
  issueList.append(button);
}
const custom = document.querySelector('#custom');
custom.addEventListener('input', () => custom.setCustomValidity(''));
document.querySelector('#message').addEventListener('submit', event => {
  event.preventDefault();
  const text = custom.value.trim();
  custom.setCustomValidity(text ? '' : 'Lütfen mesajınızı yazın.');
  if (custom.reportValidity()) window.location.assign(whatsApp(text));
});
