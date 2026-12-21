/* Edit profile.json on GitHub: the page and the downloaded resume both follow it. */
(function(){
  var REPO='taha-git-10/tahaimran-portfolio';
  function json(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
  var profile=json('https://raw.githubusercontent.com/'+REPO+'/main/profile.json').catch(function(){return json('profile.json');});
  function el(t,x,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e;}

  profile.then(function(p){
    var tl=document.querySelector('#experience .tl'),sk=document.querySelector('#skills .skills');
    var jobs=document.createDocumentFragment(),groups=document.createDocumentFragment();
    p.experience.forEach(function(j){
      var li=el('li');li.appendChild(el('h3',j.title+', '+j.company));
      li.appendChild(el('p',j.start+' to '+j.end,'when'));
      li.appendChild(el('p',j.summary||j.bullets.join(' ')));
      if(j.letter){var w=el('p'),b=el('button','View internship letter','btn sm');b.type='button';
        b.setAttribute('data-src',j.letter);b.setAttribute('data-cap','Letter from '+j.company);w.appendChild(b);li.appendChild(w);}
      jobs.appendChild(li);
    });
    Object.keys(p.skills).forEach(function(k){
      var d=el('div'),u=el('ul','','chips');d.appendChild(el('h3',k));
      p.skills[k].forEach(function(s){u.appendChild(el('li',s));});
      d.appendChild(u);groups.appendChild(d);
    });
    tl.textContent='';tl.appendChild(jobs);sk.textContent='';sk.appendChild(groups);
  }).catch(function(){/* keep the text already in the page */});

  function lib(){
    if(window.jspdf)return Promise.resolve();
    return new Promise(function(ok,no){var s=document.createElement('script');
      s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s);});
  }
  function certs(){
    return json('https://api.github.com/repos/'+REPO+'/contents/new-certs').then(function(f){
      return f.filter(function(x){return /\.(jpe?g|png|webp)$/i.test(x.name);}).map(function(x){return x.name;}).sort().reverse()
        .map(function(n){var a=n.replace(/\.[^.]+$/,'').split(' - ');var m=/^(\d{4})-(\d{2})$/.exec(a[0]);if(m){a.shift();a.push('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m[2]-1]+' '+m[1]);}return a.join(' | ');});
    }).catch(function(){return [];});
  }
  function repos(){
    var skip=['nexus-gaming','karachi-loop','vehicle-rental-system','supermarket-management-system','sunrise-pickle-paradise','tahaimran-portfolio','taha-git-10'];
    return json('https://api.github.com/users/taha-git-10/repos?per_page=100&sort=pushed').then(function(l){
      return l.filter(function(r){return !r.fork&&!r.archived&&!r.private&&r.description&&skip.indexOf(r.name.toLowerCase())<0&&(r.topics||[]).indexOf('hide-from-portfolio')<0;})
        .map(function(r){return {name:r.name+(r.language?' | '+r.language:''),bullets:[r.description,'GitHub: github.com/taha-git-10/'+r.name]};});
    }).catch(function(){return [];});
  }
  function build(p,newCerts,newRepos){
    var doc=new window.jspdf.jsPDF({unit:'pt',format:'a4'}),y=50,W=495;
    function text(t,size,style,indent,center){
      doc.setFont('helvetica',style||'normal');doc.setFontSize(size||10);
      doc.splitTextToSize(t,W-(indent||0)).forEach(function(line){
        if(y>800){doc.addPage();y=50;}
        if(center)doc.text(line,297,y,{align:'center'});else doc.text(line,50+(indent||0),y);
        y+=(size||10)*1.35;
      });
    }
    function head(t){y+=8;if(y>760){doc.addPage();y=50;}text(t,11,'bold');doc.line(50,y-10,545,y-10);y+=3;}
    function bullet(t){text('- '+t,10,'normal',10);}
    text(p.name,18,'bold',0,true);text(p.contact,10,'normal',0,true);
    head('PROFESSIONAL SUMMARY');text(p.summary);
    head('EDUCATION');p.education.forEach(function(e){text(e);});
    head('PROJECTS');newRepos.concat(p.projects).forEach(function(x){text(x.name,10,'bold');x.bullets.forEach(bullet);});
    head('EXPERIENCE');p.experience.forEach(function(j){text(j.title+', '+j.company+' | '+j.start+' - '+j.end,10,'bold');j.bullets.forEach(bullet);});
    head('CERTIFICATES');newCerts.concat(p.certificates).forEach(bullet);
    head('SKILLS');Object.keys(p.skills).forEach(function(k){text(k+': '+p.skills[k].join(', '));});
    head('LINKS');p.links.forEach(function(l){text(l);});
    doc.save('Taha_Imran_Resume.pdf');
  }
  var a=document.getElementById('resume');
  a.addEventListener('click',function(e){
    e.preventDefault();
    Promise.all([profile,certs(),repos(),lib()]).then(function(r){build(r[0],r[1],r[2]);})
      .catch(function(){location.href=a.getAttribute('href');});
  });
})();
