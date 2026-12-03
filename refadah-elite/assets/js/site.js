/* Refadah Elite — site interactions (no dependencies) */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var AR = doc.lang === 'ar';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Header: scrolled state, mobile menu, dropdowns */
  var header = $('.site-header');
  var onScroll = function () { header && header.classList.toggle('scrolled', window.scrollY > 30); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = $('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = !header.classList.contains('open');
    header.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', open);
  });

  var subs = $$('.has-sub');
  var closeAll = function (except) {
    subs.forEach(function (li) { if (li !== except) { li.removeAttribute('data-open'); $('.nl', li).setAttribute('aria-expanded', 'false'); } });
  };
  var desktop = window.matchMedia('(min-width: 1101px)');
  subs.forEach(function (li) {
    var btn = $('.nl', li), t;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !li.hasAttribute('data-open');
      closeAll(li);
      li.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', open);
    });
    li.addEventListener('mouseenter', function () { if (!desktop.matches) return; clearTimeout(t); closeAll(li); li.setAttribute('data-open', ''); btn.setAttribute('aria-expanded', 'true'); });
    li.addEventListener('mouseleave', function () { if (!desktop.matches) return; t = setTimeout(function () { li.removeAttribute('data-open'); btn.setAttribute('aria-expanded', 'false'); }, 160); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-sub')) closeAll(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeAll();
    if (header && header.classList.contains('open')) { burger.click(); burger.focus(); }
  });

  /* Reveal on scroll */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add('in'); });

  /* Accessible tabs (methodology + forms) */
  function tabs(list, onChange) {
    var btns = $$('[role="tab"]', list);
    function select(btn, focus) {
      btns.forEach(function (b) {
        var on = b === btn;
        b.setAttribute('aria-selected', on);
        b.tabIndex = on ? 0 : -1;
        var p = document.getElementById(b.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) btn.focus();
      if (onChange) onChange(btn);
    }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { select(b); });
      b.addEventListener('keydown', function (e) {
        var vertical = list.classList.contains('method-rail') && window.innerWidth > 860;
        var next = vertical ? 'ArrowDown' : (AR ? 'ArrowLeft' : 'ArrowRight');
        var prev = vertical ? 'ArrowUp' : (AR ? 'ArrowRight' : 'ArrowLeft');
        var j = null;
        if (e.key === next) j = (i + 1) % btns.length;
        else if (e.key === prev) j = (i - 1 + btns.length) % btns.length;
        else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = btns.length - 1;
        if (j !== null) { e.preventDefault(); select(btns[j], true); }
      });
    });
    return { select: select, btns: btns };
  }
  $$('.method-rail').forEach(function (l) { tabs(l); });

  var formTabs = null, ftList = $('.ftabs');
  if (ftList) formTabs = tabs(ftList);
  function openForm(key, scroll) {
    var box = $('.forms-box'); if (!box) return false;
    if (formTabs) {
      var b = formTabs.btns.filter(function (x) { return x.dataset.key === key; })[0];
      if (!b) return false;
      formTabs.select(b);
    } else if (!$('[data-form="' + key + '"]', box)) return false;
    if (scroll) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  var hash = location.hash.replace('#', '');
  if (hash && openForm(hash)) setTimeout(function () { $('.forms-box').scrollIntoView({ block: 'start' }); }, 60);
  window.addEventListener('hashchange', function () { openForm(location.hash.replace('#', ''), true); });
  $$('[data-open-form]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); openForm(a.dataset.openForm, true); history.replaceState(null, '', '#' + a.dataset.openForm); });
  });

  /* Prefill city from ?city= (set by the map's "request a program here") */
  var params = new URLSearchParams(location.search);
  var citySel = document.getElementById('immersion-city');
  if (citySel && params.get('city')) { citySel.value = params.get('city'); }

  /* City map */
  var dataEl = document.getElementById('city-data');
  if (dataEl) {
    var D = JSON.parse(dataEl.textContent);
    var panel = $('#city-panel'), body = panel && $('.cp-body', panel), cta = panel && $('.cp-cta', panel);
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var lastTrigger = null;
    function show(id, trigger) {
      var c = D.cities[id]; if (!c) return;
      lastTrigger = trigger || null;
      $$('[data-city]').forEach(function (m) { m.classList.toggle('active', m.dataset.city === id); });
      var f = D.fields, rows = ['language', 'type', 'audience', 'environment', 'activities', 'stay', 'access', 'season'];
      body.innerHTML = '<span class="cp-status"><span class="dot st-' + c.status + '"></span>' + esc(f.status) + ': ' + esc(c.statusLabel) + '</span>' +
        '<h3>' + esc(c.name) + '</h3><p class="cp-country">' + esc(f.country) + ': ' + esc(c.country) + '</p><dl>' +
        rows.map(function (k) { return '<div><dt>' + esc(f[k]) + '</dt><dd>' + esc(c[k]) + '</dd></div>'; }).join('') + '</dl>';
      cta.href = D.contact + '?city=' + encodeURIComponent(id) + '#immersion';
      panel.hidden = false;
      if (window.innerWidth <= 760 && trigger && trigger.classList.contains('marker')) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      else if (trigger && trigger.classList.contains('city-card')) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    function hide() {
      panel.hidden = true;
      $$('[data-city]').forEach(function (m) { m.classList.remove('active'); });
      if (lastTrigger) lastTrigger.focus();
    }
    $$('[data-city]').forEach(function (m) { m.addEventListener('click', function () { show(m.dataset.city, m); }); });
    if (panel) $('.cp-close', panel).addEventListener('click', hide);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel && !panel.hidden) hide(); });
    $$('.chip-btn[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.filter;
        $$('.chip-btn[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        $$('.city-card').forEach(function (c) { c.hidden = !(f === 'all' || c.dataset.status === f); });
        $$('.marker').forEach(function (m) { m.classList.toggle('dim', !(f === 'all' || m.classList.contains('st-' + f))); });
      });
    });
  }

  /* Forms → real submission */
  var box = $('.forms-box');
  if (box) {
    var endpoint = box.dataset.endpoint || '/api/submit';
    var L = {
      ar: { req: 'هذا الحقل مطلوب', email: 'أدخل بريدًا إلكترونيًا صحيحًا', num: 'أدخل رقمًا صحيحًا', sending: 'جارٍ الإرسال…', ok: 'شكرًا لك، وصل طلبك وسيتواصل معك فريقنا قريبًا. رقم الطلب: ', invalid: 'يرجى استكمال الحقول المطلوبة وتصحيح المميز منها.', fail: 'تعذر إرسال الطلب الآن. حاول مرة أخرى بعد قليل، أو تواصل معنا عبر البريد.' },
      en: { req: 'This field is required', email: 'Enter a valid email address', num: 'Enter a valid number', sending: 'Sending…', ok: 'Thank you — your request has been received and our team will be in touch shortly. Reference: ', invalid: 'Please complete the required fields and correct the highlighted ones.', fail: 'We could not send your request just now. Please try again shortly or email us.' },
    }[AR ? 'ar' : 'en'];

    function setErr(input, msg) {
      var fld = input.closest('.fld'); if (!fld) return;
      var m = $('.msg', fld);
      if (msg) {
        fld.setAttribute('data-invalid', '');
        input.setAttribute('aria-invalid', 'true');
        if (!m) { m = document.createElement('span'); m.className = 'msg'; m.id = input.id + '-msg'; fld.appendChild(m); input.setAttribute('aria-describedby', m.id); }
        m.textContent = msg;
      } else {
        fld.removeAttribute('data-invalid'); input.removeAttribute('aria-invalid');
        if (m) m.remove();
      }
    }
    function check(input) {
      var v = input.value.trim();
      if (input.required && !v) return setErr(input, L.req), false;
      if (v && input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setErr(input, L.email), false;
      if (v && input.type === 'number' && (!/^\d+$/.test(v) || (input.min && +v < +input.min) || (input.max && +v > +input.max))) return setErr(input, L.num), false;
      setErr(input, null); return true;
    }
    $$('.rform', box).forEach(function (form) {
      var fields = $$('input:not([type=checkbox]):not([name=website]), select, textarea', form);
      fields.forEach(function (i) { i.addEventListener('blur', function () { if (i.value) check(i); }); i.addEventListener('input', function () { if (i.closest('[data-invalid]')) check(i); }); });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var status = $('.fstatus', form), btn = $('button[type=submit]', form);
        var bad = fields.filter(function (i) { return !check(i); });
        if (bad.length) { status.className = 'fstatus bad'; status.textContent = L.invalid; bad[0].focus(); return; }
        var data = {};
        fields.forEach(function (i) { data[i.name] = i.value.trim(); });
        $$('input[type=checkbox]', form).forEach(function (c) { (data[c.name] = data[c.name] || []); if (c.checked) data[c.name].push(c.value); });
        var payload = { form: form.dataset.form, lang: AR ? 'ar' : 'en', page: location.pathname, website: form.website ? form.website.value : '', fields: data };
        if (endpoint === 'preview') { status.className = 'fstatus ok'; status.textContent = AR ? 'نسخة معاينة: النموذج سليم، وسيُرسل الطلب فعليًا بعد نشر الموقع على خادمه.' : 'Preview copy: the form is valid; requests are delivered once the site runs on its server.'; return; }
        btn.disabled = true; status.className = 'fstatus'; status.textContent = L.sending;
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw j; return j; }); })
          .then(function (j) {
            status.className = 'fstatus ok'; status.textContent = L.ok + (j.id || '');
            form.reset(); fields.forEach(function (i) { setErr(i, null); });
          })
          .catch(function (j) {
            if (j && j.errors) Object.keys(j.errors).forEach(function (n) { var i = form.elements[n]; if (i && i.nodeType) setErr(i, AR ? j.errors[n].ar : j.errors[n].en); });
            status.className = 'fstatus bad'; status.textContent = (j && j.errors) ? L.invalid : L.fail;
          })
          .then(function () { btn.disabled = false; });
      });
    });
  }

  var y = $('[data-year]'); if (y) y.textContent = new Date().getFullYear();
})();
