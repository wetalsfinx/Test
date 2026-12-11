// =====================================================
//  СПИСОК МАГАЗИНОВ 585GOLD — меняйте только здесь
//  Один магазин — одна строка, в кавычках, с запятой в конце.
//  Один магазин в городе — только город; два в городе — город и улица.
//
//  7.12: две группы одновременно.
//  Декабрь (7–31.12) — новые магазины.
//  Ноябрь — доучивается до 11.12 (аттестация), после 11.12 сам исчезает из списка.
//  Страница go_dec.html показывает только декабрь, go_nov.html — только ноябрь,
//  тренажёры — обе группы (декабрь сверху).
// =====================================================
window.STORES_DEC = [
  'Тюмень, Лагунова',
  'Тюмень, Ленина',
  'СПб, Балканская, 5',
  'Пермь',
  'Мурманск',
  'Казань',
  'Уфа',
  'Петрозаводск',
  'Самара',
];
window.STORES_NOV = [
  'Копейск',
  'Боровичи',
  'Казань, Зорге, 95',
  'СПб, Заневский, 67',
  'Москва',
  'СПб, Энгельса, 138',
];
window.NOV_END = '2026-12-14'; // 11.12: ноябрь продлён до 14.12

// ---- ниже ничего менять не нужно ----
(function () {
  var t = new Date(), d = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  var all = d <= window.NOV_END ? window.STORES_DEC.concat(window.STORES_NOV) : window.STORES_DEC.slice();
  window.STORES_585 = window.GO_GROUP === 'dec' ? window.STORES_DEC : window.GO_GROUP === 'nov' ? window.STORES_NOV : all;
})();
window.fillStores585 = function () {
  document.querySelectorAll('select#userCity').forEach(function (sel) {
    if (sel.dataset.stores585) return;
    var first = sel.options[0], cur = sel.value;
    sel.innerHTML = '';
    if (first && !first.value) sel.appendChild(first);
    window.STORES_585.forEach(function (s) { var o = document.createElement('option'); o.value = o.textContent = s; sel.appendChild(o); });
    if (cur && window.STORES_585.indexOf(cur) >= 0) sel.value = cur;
    sel.dataset.stores585 = '1';
  });
};
window.fillStores585();
document.addEventListener('DOMContentLoaded', window.fillStores585);
