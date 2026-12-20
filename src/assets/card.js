/* Mekan kartı şablonu. Hem build (Node) hem tarayıcı tarafında kullanılır. */
(function (g) {
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var tl = function (n) { return Number(n).toLocaleString('tr-TR') + ' ₺'; };
  var icon = function (id, cls) { return '<svg class="' + (cls || 'i') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; };

  // link: (path) => href, catName: slug => ad
  function venueCard(v, link, catName) {
    var cats = v.categories.map(catName).join(' · ');
    var fee = v.deliveryFee ? tl(v.deliveryFee) + ' teslimat' : 'Ücretsiz teslimat';
    return '<a class="vcard" href="' + esc(link(v.city + '/' + v.district + '/' + v.slug + '/')) + '" style="--vc:' + esc(v.color) + '">' +
      '<div class="cover">' + icon(v.icon, 'art') +
      '<div class="badges">' + (v.featured ? '<span class="badge pink">Öne çıkan</span>' : '') + (v.chain ? '<span class="badge">Zincir</span>' : '') +
      '<span class="badge">' + icon('i-bike') + 'Kendi kuryesi</span></div></div>' +
      '<div class="vbody"><div class="vtitle"><h3>' + esc(v.name) + '</h3>' +
      '<span class="rate">' + icon('i-star') + esc(String(v.rating).replace('.', ',')) + ' <span class="muted">(' + esc(v.reviews) + ')</span></span></div>' +
      '<div class="tags">' + esc(cats) + ' · ' + esc(v.districtName) + ', ' + esc(v.cityName) + '</div>' +
      '<div class="meta"><span>' + icon('i-clock') + esc(v.eta[0]) + '-' + esc(v.eta[1]) + ' dk</span>' +
      '<span>' + icon('i-bag') + 'Min. ' + tl(v.minOrder) + '</span><span>' + icon('i-bike') + fee + '</span></div></div></a>';
  }

  g.RGCard = { esc: esc, tl: tl, icon: icon, venueCard: venueCard };
})(typeof window !== 'undefined' ? window : globalThis);
