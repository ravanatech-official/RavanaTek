
// Theme: follow system first, toggle in-session
(function(){
  var root=document.documentElement;
  if(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches){root.setAttribute('data-theme','light');}
  document.getElementById('themeBtn').addEventListener('click',function(){
    root.setAttribute('data-theme', root.getAttribute('data-theme')==='light' ? 'dark' : 'light');
  });
})();
// Mobile menu
(function(){
  var btn=document.getElementById('menuBtn'), nav=document.getElementById('mainNav');
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click',function(e){ if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');} });
})();
// Hero mockup tabs (auto-rotate until user picks)
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.show-tabs button'));
  var mocks=[].slice.call(document.querySelectorAll('.mock'));
  var urls=['yourbusiness.lk','yourbusiness.lk/offer','yourname.lk'];
  var urlEl=document.getElementById('mockUrl'), idx=0, timer=null;
  function show(i){
    idx=i;
    tabs.forEach(function(t,j){t.setAttribute('aria-selected', j===i?'true':'false');});
    mocks.forEach(function(m,j){m.classList.toggle('active', j===i);});
    urlEl.textContent=urls[i];
  }
  tabs.forEach(function(t,i){t.addEventListener('click',function(){clearInterval(timer);show(i);});});
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    timer=setInterval(function(){show((idx+1)%mocks.length);},4200);
  }
})();
// Marquee
(function(){
  var items=['BUSINESS WEBSITES','LANDING PAGES','PORTFOLIO WEBSITES','WEBSITE REDESIGN','CARE & UPDATES','BUILD','DEPLOY','SCALE'];
  var half=items.map(function(s){return s+'<i>◆</i>';}).join('');
  document.getElementById('marqueeTrack').innerHTML=half+half;
})();
// Quote builder
(function(){
  var amt=document.getElementById('totalAmt'), sub=document.getElementById('totalSub'), btn=document.getElementById('quoteBtn');
  function update(syncLead){
    var sel=document.querySelector('input[name="svc"]:checked');
    var care=document.getElementById('careToggle').checked;
    var price=parseInt(sel.getAttribute('data-price'),10);
    var name=sel.value;
    if(price>0){
      amt.textContent='$'+price;
      sub.textContent=name+' · one-time payment'+(care?' · plus $49/month care':'');
    }else{
      amt.textContent='Ask us';
      sub.textContent=name+' · price on request'+(care?' · plus $49/month care':'');
    }
    var msg='Hello Ravana Tech, I used your price estimator. I want: '+name+(price>0?' ($'+price+')':' (price on request)')+(care?' + Website Care & Updates ($49/month)':'')+'. Please tell me the next step.';
    btn.href='https://wa.me/94788470610?text='+encodeURIComponent(msg);
    var leadSel=document.getElementById('leadService');
    if(syncLead && leadSel){
      var wanted=name==='Portfolio Website' ? 'Portfolio Website (price on request)' : name+' ($'+price+')';
      for(var i=0;i<leadSel.options.length;i++){ if(leadSel.options[i].value===wanted){leadSel.selectedIndex=i;break;} }
    }
  }
  document.getElementById('pickList').addEventListener('change',function(){update(true);});
  update();
})();
// Enquiry form: saves the lead to Firestore (ravanatek-db / inquiries),
// the same lead system as ravanatek.web.app. WhatsApp/email/copy stay as fallbacks.
(function(){
  var form=document.getElementById('leadForm');
  var status=document.getElementById('leadStatus');
  var submitBtn=document.getElementById('leadSubmitBtn');
  var EMAIL_PATTERN=/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  function val(id){return document.getElementById(id).value.trim();}
  function leadText(){
    var lines=[
      'Hello Ravana Tech, I would like a free website blueprint.',
      '',
      'Name: '+val('leadName')
    ];
    if(val('leadEmail')) lines.push('Email: '+val('leadEmail'));
    if(val('leadPhone')) lines.push('WhatsApp / phone: '+val('leadPhone'));
    if(val('leadBusiness')) lines.push('Business: '+val('leadBusiness'));
    lines.push('Interested in: '+document.getElementById('leadService').value);
    if(val('leadMessage')) lines.push('', 'About my business: '+val('leadMessage'));
    return lines.join('\n');
  }
  function ready(){
    var name=document.getElementById('leadName');
    if(!name.value.trim()){
      status.textContent='Please add your name first, then send.';
      name.focus();
      return false;
    }
    return true;
  }
  // --- Firestore lead system (lazy-loaded Firebase compat SDK) ---
  var firebaseConfig={
    apiKey:"AIzaSyC7WWfls56qBV_9jmaAx6BtLh_BkL6GI1U",
    authDomain:"ravanatek.firebaseapp.com",
    projectId:"ravanatek",
    storageBucket:"ravanatek.firebasestorage.app",
    messagingSenderId:"939944415589",
    appId:"1:939944415589:web:fb51e72dacecb6fe36918c",
    measurementId:"G-9PK7NSWBJ9"
  };
  var dbPromise=null;
  function loadScript(src){
    return new Promise(function(resolve,reject){
      var s=document.createElement('script');
      s.src=src; s.onload=resolve; s.onerror=reject;
      document.head.appendChild(s);
    });
  }
  function getDb(){
    if(!dbPromise){
      dbPromise=loadScript('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js')
        .then(function(){return loadScript('https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore-compat.js');})
        .then(function(){
          var app=window.firebase.initializeApp(firebaseConfig);
          return app.firestore('ravanatek-db');
        })
        .catch(function(err){ dbPromise=null; throw err; });
    }
    return dbPromise;
  }
  function saveLeadToFirestore(){
    var service=document.getElementById('leadService').value;
    var messageLines=['Interested in: '+service];
    if(val('leadPhone')) messageLines.push('WhatsApp / phone: '+val('leadPhone'));
    if(val('leadMessage')) messageLines.push('', val('leadMessage'));
    return getDb().then(function(db){
      var payload={
        name:val('leadName').slice(0,200),
        email:val('leadEmail').slice(0,200),
        message:messageLines.join('\n').slice(0,5000),
        createdAt:window.firebase.firestore.FieldValue.serverTimestamp(),
        clientTimestamp:new Date().toISOString(),
        source:'website_blueprint_form',
        status:'new',
        system:service.slice(0,200),
        leadType:'architecture_blueprint'
      };
      if(val('leadBusiness')) payload.company=val('leadBusiness').slice(0,160);
      // A Firestore write can stay pending while the backend is unreachable.
      // Stop waiting after 10s instead of freezing the form; the write may
      // still land later, so we never auto-retry (that would duplicate).
      var timeout=new Promise(function(resolve){setTimeout(function(){resolve(null);},10000);});
      return Promise.race([db.collection('inquiries').add(payload),timeout]);
    });
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!ready()) return;
    var email=document.getElementById('leadEmail');
    if(!EMAIL_PATTERN.test(email.value.trim())){
      status.textContent='Please add a valid email so Shan can reply to you.';
      email.focus();
      return;
    }
    submitBtn.disabled=true;
    submitBtn.textContent='Sending…';
    status.textContent='Saving your enquiry…';
    saveLeadToFirestore().then(function(docRef){
      if(!docRef){
        status.textContent='That took longer than expected — your enquiry may still arrive. Please do not resend; message us on WhatsApp below if you need a quick reply.';
      }else{
        status.textContent='Thank you! Your enquiry is saved (reference: '+docRef.id+'). Shan replies personally, Mon–Sat 9 AM – 6 PM.';
        form.reset();
      }
    }).catch(function(){
      status.textContent='Saving did not work just now. Your details are still here — please send them via WhatsApp or email below.';
    }).then(function(){
      submitBtn.disabled=false;
      submitBtn.textContent='Send enquiry';
    });
  });
  document.getElementById('leadWhatsAppBtn').addEventListener('click',function(){
    if(!ready()) return;
    status.textContent='Opening WhatsApp with your details — press send there to deliver your enquiry.';
    window.open('https://wa.me/94788470610?text='+encodeURIComponent(leadText()),'_blank','noopener');
  });
  document.getElementById('leadEmailBtn').addEventListener('click',function(){
    if(!ready()) return;
    status.textContent='Opening your email app with your details — press send there to deliver your enquiry.';
    var a=document.createElement('a');
    a.href='mailto:info.ravanatech@gmail.com'
      +'?subject='+encodeURIComponent('Free website blueprint request — '+val('leadName'))
      +'&body='+encodeURIComponent(leadText());
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  });
  document.getElementById('leadCopyBtn').addEventListener('click',function(){
    if(!ready()) return;
    var text=leadText();
    function done(){status.textContent='Copied. Paste it into WhatsApp or email to send your enquiry.';}
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done,function(){fallback();});
    }else{ fallback(); }
    function fallback(){
      var ta=document.createElement('textarea');
      ta.value=text; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); done(); }
      catch(err){ status.textContent='Copy did not work here — use Send via WhatsApp instead.'; }
      document.body.removeChild(ta);
    }
  });
})();
// Reveal on scroll
(function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);} });
  },{threshold:.12});
  els.forEach(function(e){io.observe(e);});
})();
