(function(){
  var E={"i":200000,"s":"FAJf3c1O20oqB5TBa2IJ8A==","e":[{"v":"p8NKsta9TYun13jI","d":"uqmK9wo0zHnLMW1QIofDTSUPEwqGRF5yrg61irMF9RtlZb63gw=="},{"v":"T8ttMJm6o0AD5D1E","d":"wL3RTH+ZLBTtPClYY1jKOG4GlAOr6Hkjl6MXH2vOCFSUo4Fz0g=="},{"v":"WhRVKGvbZtm9pRlZ","d":"kBBmKRPs/iCYnn/VpzR4O/bt+hYSi4TBK0EaHMhAsjwvWThliw=="},{"v":"RZLQN/cvO3KRC+HM","d":"e3MDEXMxpaE9QObi19AEdzXSfgcpEiJ77GWAurg+5+vDlRjW9w=="},{"v":"+poquwfkZEUL0kf4","d":"/eEAzfv3nnO32TQoNCqt8uxUE6sfwPfGCO6sl5tWXHv9kbFYVA=="},{"v":"M4J0l7LDvVmHz4Iq","d":"OmbB3S3t3RGSeQ/qlVJcoFp6Qu6q8L6aqAzsRVZVtFhFEjkahw=="}]}, t=document.getElementById('gx'), m=document.getElementById('gx-m'), b=document.getElementById('gx-b'), i=document.getElementById('gx-i'), s=document.getElementById('gx-s'), busy=false;
  if(!t||!m||!window.crypto||!crypto.subtle) return;
  function u(x){return Uint8Array.from(atob(x),function(c){return c.charCodeAt(0)})}
  function open(){m.classList.add('on');s.className='';s.textContent='';i.value='';document.body.style.overflow='hidden';i.focus()}
  function close(){m.classList.remove('on');document.body.style.overflow=''}
  t.addEventListener('click',function(){var g=window.getSelection&&String(window.getSelection());if(g)return;open()});
  t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
  m.addEventListener('click',function(e){if(e.target===m)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('on'))close()});
  function bad(){s.className='bad';s.textContent='ACCESS DENIED';b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');i.value='';i.focus()}
  function tryEach(k,n){
    if(n>=E.e.length) return Promise.reject();
    return crypto.subtle.decrypt({name:'AES-GCM',iv:u(E.e[n].v)},k,u(E.e[n].d)).catch(function(){return tryEach(k,n+1)});
  }
  i.addEventListener('keydown',function(e){
    if(e.key!=='Enter'||busy)return; e.preventDefault();
    var code=i.value.toLowerCase().replace(/[^a-z0-9]/g,''); if(!code)return; busy=true; s.className='';s.textContent='...';
    crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey'])
    .then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',salt:u(E.s),iterations:E.i,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt'])})
    .then(function(k){return tryEach(k,0)})
    .then(function(p){var to=new TextDecoder().decode(p);s.className='ok';s.textContent='ACCESS GRANTED';setTimeout(function(){location.href=new URL(to,location.origin+'/').href},450)},
          function(){bad()})
    .then(function(){busy=false});
  });
})();
