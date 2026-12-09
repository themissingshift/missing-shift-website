/* Shared by every page: header, footer, menu, the cut headline effect, the Shift Score maths and the newsletter forms. */
(function(){
  var M = window.MS || {};
  var LIVE = location.protocol !== 'file:' && location.hostname.indexOf('themissingshift') >= 0;
  if (LIVE && M.reviews) M.reviews = M.reviews.filter(function(r){ return !r.draft; });
  window.msTag = function(r){ return r.sample ? '<span class="sample-tag">Sample</span>' : (r.draft ? '<span class="sample-tag">Draft</span>' : ''); };
  var esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  var mark = function(px){ return '<span class="ss" style="--s:'+px+'px" aria-hidden="true"><span class="t">S</span><span class="b">S</span></span>'; };
  var PAGES = [
    ['Films','index.html#films','films'],
    ['Reviews','reviews.html','reviews'],
    ['Shift Score','shift-score.html','score'],
    ['Magazine','magazine.html','magazine'],
    ['The Gearbox','newsletter.html','gearbox']
  ];
  var page = document.body.getAttribute('data-page') || '';

  window.msEsc = esc;
  window.msMark = mark;
  window.msPlay = '<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0L10 6L0 12Z" fill="currentColor"/></svg>';
  window.msSlug = function(k){ return String(k||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); };
  window.msPort = function(r){ return r && r.portrait ? ' port" style="--bg:url(\''+esc(r.img)+'\')' : ''; };
  window.msStories = function(id, max){
    var sec = document.getElementById(id), S = (M.stories||[]).slice(0, max||6);
    if (!sec || !S.length) return;
    sec.hidden = false;
    sec.querySelector('.stl').innerHTML = S.map(function(s){
      return '<a class="stc" href="story.html#'+esc(s.slug)+'"><div class="thumb"><img src="'+esc(s.img)+'" alt="" loading="lazy"></div>'+
        '<div class="tx"><p class="k">'+esc(s.kicker||'')+'</p><h3 class="x">'+esc(s.title)+'</h3><p class="sf">'+esc(s.dek||'')+'</p><span class="textlink">Read the story</span></div></a>';
    }).join('');
  };
  window.msLc = function(s){ s = String(s||''); return /^[A-Z][A-Z]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); };
  window.msClass = function(r){ var k = r && r.segment; return (M.classes||[]).filter(function(c){ return c.k===k; })[0] || (k ? {k:k, p:k+'s', d:''} : null); };
  window.msTotal = function(r){ var t = 0; (M.scoring||[]).forEach(function(c){ t += +((r.scores||{})[c.k]) || 0; }); return t; };
  window.msBand = function(score){ var b = (M.bands||[]); for (var i=0;i<b.length;i++){ if (score >= b[i].min) return b[i]; } return {name:'',d:''}; };
  window.msApplyShift = function(root){
    (root||document).querySelectorAll('.shift:not([data-cut])').forEach(function(el){
      var t = esc(el.textContent); el.setAttribute('data-cut','1');
      el.innerHTML = '<span class="t">'+t+'</span><span class="b" aria-hidden="true">'+t+'</span>';
    });
  };

  var hd = document.getElementById('hd');
  if (hd) {
    hd.innerHTML = '<div class="wrap">'+
      '<a class="brand" href="index.html" aria-label="Missing Shift home">'+mark(40)+'<span class="x wm">Missing<br>Shift</span></a>'+
      '<nav class="nav" id="nav" aria-label="Main">'+PAGES.map(function(p){ return '<a href="'+p[1]+'"'+(p[2]===page?' aria-current="page"':'')+'>'+p[0]+'</a>'; }).join('')+'</nav>'+
      '<a class="cta sub" href="newsletter.html">Subscribe</a>'+
      '<button class="menu" type="button" aria-expanded="false" aria-controls="nav"><span></span><span></span><span class="vh">Menu</span></button>'+
    '</div>';
    var btn = hd.querySelector('.menu');
    btn.addEventListener('click', function(){ var o = hd.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  }

  var ft = document.getElementById('ft');
  if (ft) {
    ft.innerHTML = '<div class="wrap"><div class="grid">'+
      '<div><a class="brand" href="index.html">'+mark(40)+'<span class="x wm">Missing<br>Shift</span></a>'+
      '<p class="about">Films, reviews and a printed magazine about the cars worth driving and the roads worth driving them on.</p></div>'+
      '<div><h4>Watch and read</h4><ul>'+PAGES.map(function(p){ return '<li><a href="'+p[1]+'">'+p[0]+'</a></li>'; }).join('')+'</ul></div>'+
      '<div><h4>Follow</h4><ul><li><a href="'+M.youtube+'">YouTube @themissingshift</a></li><li><a href="'+M.instagram+'">Instagram @missingshift</a></li><li><a href="'+M.tiktok+'">TikTok @missingshift</a></li></ul></div>'+
      '<div><h4>Contact</h4><ul><li><a href="mailto:'+M.email+'">'+M.email+'</a></li><li><a href="mailto:'+M.email+'?subject=Advertising">Advertise with us</a></li><li><a href="mailto:'+M.email+'?subject=A%20car%20for%20Missing%20Shift">Send us a car</a></li></ul></div>'+
      '</div><div class="legal"><span>© '+new Date().getFullYear()+' Missing Shift. Published by Luciani Global Limited.</span><span>themissingshift.com</span></div></div>';
  }

  document.querySelectorAll('form.signup').forEach(function(form){
    var box = form.closest('.nl');
    form.addEventListener('submit', function(e){
      e.preventDefault(); box.classList.remove('fail');
      var b = form.querySelector('button'); b.disabled = true;
      fetch('/api/newsletter', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(new FormData(form)).toString()})
        .then(function(r){ if (!r.ok) throw new Error(r.status); box.classList.add('done'); })
        .catch(function(){ box.classList.add('fail'); })
        .then(function(){ b.disabled = false; });
    });
  });

  if (location.protocol === 'file:') {
    var n = document.createElement('div'); n.className = 'pv';
    n.textContent = 'Preview on your Mac. Drafts and samples never go online until you approve.';
    document.body.appendChild(n);
  }
})();
