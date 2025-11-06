document.addEventListener('DOMContentLoaded', function () {
  // Find navbar collapse and toggler
  var collapseEl = document.querySelector('.navbar-collapse');
  var toggler = document.querySelector('.navbar-toggler');
  if (!collapseEl || !toggler) return;

  // Ensure collapse has correct role and attributes
  if (!collapseEl.id) collapseEl.id = 'navbarNavDropdown';

  // Use Bootstrap API when available, else fallback to manual class toggle
  function toggleCollapse() {
    try {
      var inst = bootstrap.Collapse.getOrCreateInstance(collapseEl);
      inst.toggle();
    } catch (e) {
      // fallback: toggle 'show' and aria-expanded
      var isShown = collapseEl.classList.toggle('show');
      toggler.setAttribute('aria-expanded', isShown ? 'true' : 'false');
    }
  }

  toggler.addEventListener('click', function (ev) {
    toggleCollapse();
  });

  // Close collapse when any nav link is clicked (mobile friendly)
  document.querySelectorAll('.navbar-collapse .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (collapseEl.classList.contains('show')) {
        try { bootstrap.Collapse.getOrCreateInstance(collapseEl).hide(); }
        catch (e) { collapseEl.classList.remove('show'); toggler.setAttribute('aria-expanded', 'false'); }
      }
    });
  });

  // Accessibility: close collapse on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && collapseEl.classList.contains('show')) {
      try { bootstrap.Collapse.getOrCreateInstance(collapseEl).hide(); }
      catch (err) { collapseEl.classList.remove('show'); toggler.setAttribute('aria-expanded', 'false'); }
    }
  });

  // --- Product & UI text updater ---------------------------------
  // Replace repetitive WhatsApp CTAs and inject custom descriptions + prices
  function updateProductTexts() {
    // mapping from card title -> {desc, price}
    var productMap = {
      'Dhank Marina Embroidered': { desc: 'Elegant Dhank Marina embroidered 3-piece with delicate cross-stitch and matching dupatta.', price: 'PKR 4,000' },
      'Shamoze Silk': { desc: 'Lightweight shamoze silk with vibrant digital print — breathable and stylish for everyday wear.', price: 'PKR 4,500' },
      'Blue Shamoze Silk': { desc: 'Rich blue shamoze silk set with refined prints — easy to dress up or down.', price: 'PKR 4,600' },
      'Brand Maria B': { desc: 'Premium embroidered ensemble with heavy Adda work and pearl accents — perfect for weddings.', price: 'PKR 12,800' },
      'Jimmy Cho Bow Heels': { desc: 'Statement bow heels with cushioned sole for comfort and evening sparkle.', price: 'PKR 7,500' },
      'Zara Stone Heels': { desc: 'Sparkling stone heels — versatile for parties and formal events.', price: 'PKR 5,200' },
      'Jogers': { desc: 'Casual joggers with durable stitching — comfortable for daily wear.', price: 'PKR 3,200' },
      'Rolex': { desc: 'Classic dress watch with polished bezel and steel bracelet — timeless style.', price: 'PKR 18,000' },
      'Raso': { desc: 'Ceramic ladies watch with scratch-resistant finish — available in multiple colors.', price: 'PKR 9,500' },
      // fallback: generic
      '__default': { desc: 'Premium quality product — stylish, comfortable and carefully selected.', price: 'Price on request' }
    };

    // update all product cards (.card .card-title + .card-text)
    document.querySelectorAll('.card.arr-card').forEach(function (card) {
      var titleEl = card.querySelector('.card-title');
      var textEl = card.querySelector('.card-text');
      if (!titleEl || !textEl) return;
      var title = titleEl.textContent.trim();
      var info = productMap[title] || productMap['__default'];
      textEl.innerHTML = info.desc + ' <span class="text-muted">' + (info.price ? ('Price: ' + info.price) : '') + '</span> — Submit the contact form to inquire or check our contact platforms in the footer.';
    });

    // also update any non-arr-card simple product cards (index page may have plain .card)
    document.querySelectorAll('main .card').forEach(function (card) {
      if (card.classList.contains('arr-card')) return;
      var titleEl = card.querySelector('.card-title');
      var textEl = card.querySelector('.card-text');
      if (!titleEl || !textEl) return;
      var title = titleEl.textContent.trim();
      var info = productMap[title] || productMap['__default'];
      textEl.innerHTML = info.desc + ' <span class="text-muted">' + (info.price ? ('Price: ' + info.price) : '') + '</span> — Submit the contact form to inquire or check our contact platforms in the footer.';
    });

    // update hero carousel captions with friendlier text when present
    document.querySelectorAll('.carousel-caption').forEach(function (cap, idx) {
      var h5 = cap.querySelector('h5');
      var p = cap.querySelector('p.responsive-text');
      if (!h5 || !p) return;
      var heading = h5.textContent.trim().toLowerCase();
      if (heading.includes('lawn')) {
        p.textContent = 'Breezy lawn prints — effortless summer style.';
      } else if (heading.includes('party')) {
        p.textContent = 'Show-stopping party wear curated for you.';
      } else if (heading.includes('shafoon') || heading.includes('shafoon') ) {
        p.textContent = 'Soft, flowing fabrics for elegant occasions.';
      } else {
        p.textContent = 'New arrivals — carefully selected for style and comfort.';
      }
    });

    // NOTE: footer contact lines are left intact so site owners can include clickable contact links (WhatsApp/phone/IG) in HTML.
  }

  // run text updater once DOM is ready
  try { updateProductTexts(); } catch (e) { console.error('Product text updater failed', e); }
});
