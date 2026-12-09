/* Aura Health — shared scripts */
(function(){
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  if (toggle && nav){
    toggle.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function(e){
      if (e.target.tagName === 'A'){ nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }
    });
  }
})();

/* Adsterra — mount each zone inside an isolated iframe so multiple zones never conflict */
(function(){
  function adFrame(key, w, h){
    var frame = document.createElement('iframe');
    frame.width = w; frame.height = h;
    frame.title = 'Advertisement';
    frame.setAttribute('scrolling', 'no');
    frame.setAttribute('loading', 'lazy');
    frame.setAttribute('frameborder', '0');
    frame.style.cssText = 'border:0;display:block;margin:0 auto;max-width:100%';
    frame.srcdoc =
      '<!doctype html><html><head><meta charset="utf-8">' +
      '<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>' +
      '<scr' + 'ipt>atOptions=' + JSON.stringify({key:key,format:'iframe',height:h,width:w,params:{}}) + ';</scr' + 'ipt>' +
      '<scr' + 'ipt data-cfasync="false" src="https://bicea.org/22/' + key + '"></scr' + 'ipt>' +
      '</body></html>';
    return frame;
  }
  function mount(){
    document.querySelectorAll('.ad-mount').forEach(function(box){
      if (box.dataset.done) return;
      box.dataset.done = '1';
      box.appendChild(adFrame(box.dataset.key, +box.dataset.w, +box.dataset.h));
    });
    fit();
  }
  function fit(){
    document.querySelectorAll('.ad-mount').forEach(function(box){
      var f = box.querySelector('iframe'); if (!f) return;
      var w = +box.dataset.w || f.width;
      var avail = box.clientWidth || w;
      if (!box.clientWidth) { f.style.transform = 'none'; box.style.height = ''; return; }
      var s = Math.min(1, avail / w);
      f.style.transformOrigin = 'top center';
      f.style.transform = s < 1 ? 'scale(' + s + ')' : 'none';
      box.style.height = (f.height * s) + 'px';
    });
  }
  window.addEventListener('load', mount);
  if (document.readyState === 'complete') mount();
  else document.addEventListener('DOMContentLoaded', mount);
  window.addEventListener('resize', function(){ requestAnimationFrame(fit); });
})();
