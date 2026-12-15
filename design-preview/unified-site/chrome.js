/* delightandsavor.com (the front door) · unified header, mobile tab bar, footer. PREVIEW ONLY.
   <body data-page="home|approach|curriculum|about|samples|shop"> marks the active destination.
   Home, About and Shop point at the real pages of this site; My Library points at Margin's preview. */
(function () {
  var page = document.body.getAttribute('data-page');
  var SITE_ROOT = '../../';                                                        // this repo's real pages
  var MARGIN = '../../../margin-unified-preview/design-preview/unified-site/';     // Margin's preview
  function ic(id, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="ds-icons.svg#i-' + id + '"/></svg>'; }
  var NAV = [
    { key: 'home',       href: SITE_ROOT + 'index.html',             label: 'Home' },
    { key: 'approach',   href: 'approach.html',   icon: 'approach',   label: 'Our Approach' },
    { key: 'curriculum', href: 'curriculum.html', icon: 'curriculum', label: 'Curriculum' },
    { key: 'about',      href: SITE_ROOT + 'index.html#kim-heading', label: 'About' },
    { key: 'samples',    href: 'free-samples.html', icon: 'download', label: 'Free Samples' },
    { key: 'shop',       href: SITE_ROOT + 'Shop.html', icon: 'shop',  label: 'Shop', cta: true }
  ];
  function link(n) {
    return '<a href="' + n.href + '"' + (n.key === page ? ' aria-current="page"' : '') + (n.cta ? ' class="cta"' : '') + '>' + (n.icon ? ic(n.icon) : '') + '<span>' + n.label + '</span></a>';
  }
  var head =
    '<div class="preview-flag no-print">Preview only · nothing here is live · <a href="' + MARGIN + 'index.html">all previews</a></div>' +
    '<header class="site-head"><div class="in">' +
      '<a class="brand" href="' + SITE_ROOT + 'index.html"><img src="art/ds-mark.png" alt=""><span><b>Delight &amp; Savor</b><span>Beauty. Meaning. Connection.</span></span></a>' +
      '<nav class="primary-nav" aria-label="Main">' + NAV.map(link).join('') + '</nav>' +
      '<a class="account" href="' + MARGIN + 'my-library.html">' + ic('home') + '<span class="who">My Library</span></a>' +
    '</div></header>';
  // Phones get the four doors a parent uses most; Home is the brand mark, About is in the footer.
  var tabs = '<nav class="tabbar" aria-label="Main">' + NAV.filter(function (n) { return ['approach', 'curriculum', 'samples', 'shop'].indexOf(n.key) !== -1; }).map(function (n) {
    return '<a href="' + n.href + '"' + (n.key === page ? ' aria-current="page"' : '') + '>' + ic(n.icon) + '<span>' + n.label + '</span></a>';
  }).join('') + '</nav>';
  var foot =
    '<footer class="site-foot"><div class="in">' +
      '<div><div class="motto">Stories shape us. Attention transforms us.</div><div style="margin-top:6px">Delight &amp; Savor · Kim Prieto</div></div>' +
      '<ul><li><a href="' + SITE_ROOT + 'index.html#kim-heading">About Kim</a></li><li><a href="' + SITE_ROOT + 'faq.html">FAQ</a></li><li><a href="' + SITE_ROOT + 'journal.html">Journal</a></li><li><a href="' + SITE_ROOT + 'podcast.html">Podcast</a></li><li><a href="' + MARGIN + 'my-library.html">My Library (In the Margin)</a></li></ul>' +
    '</div></footer>';
  document.body.insertAdjacentHTML('afterbegin', head);
  document.body.insertAdjacentHTML('beforeend', foot + tabs);
})();
