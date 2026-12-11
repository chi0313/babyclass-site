(function(){
  var all=['zh-Hant','zh-Hans','en'],d=document.documentElement;
  function match(s){s=(s||'').toLowerCase();
    if(/^zh/.test(s))return /hans|cn|sg/.test(s)?'zh-Hans':'zh-Hant';
    return s.slice(0,2)==='en'?'en':null}
  function pick(){var q=match(new URLSearchParams(location.search).get('lang'));if(q)return q;
    var l=navigator.languages||[navigator.language];
    for(var i=0;i<l.length;i++){var m=match(l[i]);if(m)return m}return 'en'}
  function set(l){d.lang=l;
    document.title=d.getAttribute('data-title-'+l.toLowerCase())||document.title;
    document.querySelectorAll('.langs button').forEach(function(b){b.setAttribute('aria-pressed',b.value===l)});
    document.querySelectorAll('a[data-page]').forEach(function(a){a.href=a.getAttribute('data-page')+'?lang='+l})}
  set(pick());
  document.addEventListener('DOMContentLoaded',function(){set(d.lang);
    document.querySelectorAll('.langs button').forEach(function(b){b.onclick=function(){
      set(b.value);history.replaceState(null,'','?lang='+b.value)}})});
})();
