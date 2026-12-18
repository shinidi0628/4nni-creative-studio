const page=location.pathname.split('/').pop().split('.')[0]||'index', zh=lang==='zh', mail='shinidi628@gmail.com';
const pages=['index','about','works','contact'], labels=zh?['首页','关于','作品','联系']:['Home','About','Works','Contacts'];
const mark='<div class="petal" aria-hidden="true"><svg viewBox="0 0 160 160">'+Array.from({length:8},(_,i)=>'<ellipse cx="80" cy="43" rx="24" ry="40" fill="#ff80ae" transform="rotate('+i*45+' 80 80)"/>').join('')+'<circle cx="80" cy="80" r="34" fill="#fff7fb"/><g fill="#84204b"><ellipse cx="70" cy="74" rx="3" ry="6"/><ellipse cx="90" cy="74" rx="3" ry="6"/></g><path d="M67 86Q80 102 93 86" fill="none" stroke="#84204b" stroke-width="3" stroke-linecap="round"/></svg></div>';
const host=document.createElement('div');host.id='shell';
const intro=tr('Hi，我是狄诗妮。<br>在广州与珠海之间，做品牌策略、<br>创意传播和视觉叙事。','Hi, I’m Disney.<br>I work across brand strategy and visual storytelling in Guangzhou and Zhuhai.');
const names={disney:'World Tree',lvmh:'Fenty Beauty',art:'L’Oréal',molly:'MOLLY',gelasige:'GELASIGE'};
const center='<div class="center">'+mark+'<p>'+intro+'</p></div>';
const home='<div class="desktop">'+center+portfolio.map((p,i)=>'<a class="file" href="works.html#'+p.id+'" style="--i:'+i+'"><img src="'+p.image+'" alt="">'+names[p.id]+'</a>').join('')+'</div>';
const about='<div class="bio">'+center+'<p>'+$('.about-copy .lead').textContent+'</p><a class="black" href="#career">'+tr('向下浏览','Scroll')+' ↓</a></div><div id="career"><h2>'+tr('我的经历','My experience')+'</h2><div class="roles">'+experiences.map((e,i)=>'<details><summary>'+e.role[zh?0:1]+' <small>'+e.date+'</small><br>@ '+(zh?['广州云智达创科技有限公司','广州梓懿信息科技有限公司','广东广播电视台 · DV现场','PGAC 平面艺术与摄影社'][i]:typeof e.company==='function'?e.company():e.company)+'</summary><p>'+e.text[zh?0:1]+'</p></details>').join('')+'</div><h2>'+tr('教育与技能','Education & skills')+'</h2><div class="edu">'+$('.education').innerHTML.replace(/<summary[\s\S]*?<\/summary>/,'')+'</div></div>';
const work='<div class="headline">'+tr('精选作品。<span>从品牌洞察到互动体验。</span>','Selected work. <span>Brand ideas and interactive experiences.</span>')+'</div><div class="controls"></div><div class="gallery"></div>';
const contact='<div class="headline">'+tr('来聊聊吧！<span>欢迎新的合作。</span>','Get in touch with me! <span>I’m open to new work.</span>')+'</div><div class="thread"><div class="who">'+mark+tr('狄诗妮','Disney')+' 〉</div><div class="chat"><small>'+tr('今天','Today')+' <time></time></small>'+[tr('嗨，你好！','Hey there!'),tr('想一起做点什么？留言给我。','Have an idea? Leave me a message.')].map(x=>'<p>'+x+'</p>').join('')+'</div><div id="delivery" role="status"></div><form><button type="button" id="plus" aria-label="Contacts">+</button><input maxlength="2000" required placeholder="iMessage" aria-label="Message"><button class="send" aria-label="Email">↑</button></form></div>';
host.innerHTML='<div class="bar"><div class="menu"><a href="index.html" class="logo">4nni</a>'+pages.map((p,i)=>'<a href="'+p+'.html" class="'+(p===page?'on':'')+'"><sup>'+(i+1)+'</sup><span>'+labels[i]+'</span></a>').join('')+'</div><div class="tools"><time></time><button id="lang">'+tr('EN','中')+'</button><a class="black" download href="CV_Shini_Di_'+(zh?'CN':'EN')+'.pdf">'+tr('简历','Resume')+' ↗</a></div></div><div class="scene">'+({about,contact,works:work}[page]||home)+'</div><div class="foot" id="links"><div><span class="available">● '+tr('开放合作','Open to new work')+'</span> <a class="black" href="mailto:'+mail+'">'+tr('联系我','Contact Me')+' ↗</a></div><span>Copyright © 2026 by 4nni creative studio.</span><div class="links"></div></div>';
document.body.append(host);
for(const b of $$('[data-copy]')){b.innerText={wechat:tr('微信','WeChat'),phone:tr('电话','Phone'),email:tr('邮箱','Email'),all:tr('复制全部','Copy all')}[b.dataset.copy];host.querySelector('.links').append(b)}
$('#lang').onclick=()=>{localStorage.setItem('shini-language',zh?'en':'zh');location.reload()};
function clock(){for(const t of host.querySelectorAll('time'))t.textContent=new Date().toLocaleString('en-GB',{timeZone:'Asia/Shanghai',...(t.closest('.tools')?{weekday:'short',day:'numeric',month:'short'}:{}),hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,15000);
if(page==='works'){
 const controls=$('.controls');for(const el of $$('[data-filter],#work-sort,#work-count'))controls.append(el);
 $('.gallery').append($('#project-grid'));
 for(const b of $$('.project-card')){const p=projectData(portfolio.find(x=>x.id===b.dataset.project));b.innerHTML='<div class="poster"><img src="'+p.image+'" alt=""><i>↗</i></div>'+p.title+'<small>'+p.type+'</small>'}
 const selected=$('.gallery [data-project="'+CSS.escape(location.hash.slice(1))+'"]');if(selected)selected.scrollIntoView({block:'center'})
}
if(page==='contact'){$('#plus').onclick=()=>$('#links').scrollIntoView();$('.thread form').onsubmit=async e=>{
 e.preventDefault();const input=e.target.querySelector('input'),message=input.value.trim(),status=$('#delivery'),send=$('.send');
 if(!message||send.disabled)return;
 input.readOnly=send.disabled=true;status.textContent=tr('正在提交…','Sending…');
 try{
 const response=await fetch('https://formsubmit.co/ajax/'+mail,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({message,_subject:'4nni creative studio · Website message',_captcha:'false'}),signal:AbortSignal.timeout(20000)});
 const data=await response.json();
 if(!response.ok||String(data.success)!=='true'||/activat|confirm your email/i.test(data.message||''))throw Error();
 const bubble=document.createElement('p');bubble.className='out';bubble.textContent=message;$('.chat').append(bubble);bubble.scrollIntoView({block:'nearest'});input.value='';status.textContent=tr('留言已提交','Message submitted');
 }catch{status.textContent=tr('未能确认提交，请重试或联系 ','Could not confirm submission. Try again or email ')+mail}
 finally{input.readOnly=send.disabled=false}
}}
host.onpointermove=e=>{host.style.setProperty('--x',100*e.clientX/innerWidth+'%');host.style.setProperty('--y',100*e.clientY/innerHeight+'%')};
