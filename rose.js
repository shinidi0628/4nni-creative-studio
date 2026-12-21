const page=location.pathname.split('/').pop().split('.')[0]||'index', zh=lang==='zh', mail='shinidi628@gmail.com';
const pages=['index','about','works','writing','contact'], labels=zh?['首页','关于','作品','文案','联系']:['Home','About','Works','Copywriting','Contact'];
const mark='<div class="petal" aria-hidden="true"><svg viewBox="0 0 160 160">'+Array.from({length:8},(_,i)=>'<ellipse cx="80" cy="43" rx="24" ry="40" fill="#ff80ae" transform="rotate('+i*45+' 80 80)"/>').join('')+'<circle cx="80" cy="80" r="34" fill="#fff7fb"/><g fill="#84204b"><ellipse cx="70" cy="74" rx="3" ry="6"/><ellipse cx="90" cy="74" rx="3" ry="6"/></g><path d="M67 86Q80 102 93 86" fill="none" stroke="#84204b" stroke-width="3" stroke-linecap="round"/></svg></div>';
const host=document.createElement('div');host.id='shell';
const intro=tr('Hi，我是狄诗妮。<br>品牌创意 + 内容文案<br>小红书/公众号内容包 · 短视频脚本剪辑','Hi, I’m Disney.<br>Brand creativity + copywriting<br>Xiaohongshu & WeChat content · Short-video scripts & editing');
const names={disney:'World Tree',lvmh:'Fenty Beauty',art:'L’Oréal',molly:'MOLLY',gelasige:'GELASIGE'};
const center='<div class="center">'+mark+'<p>'+intro+'</p></div>';
const stageData=[...portfolio].sort((a,b)=>a.number.localeCompare(b.number)).map(raw=>{const p=projectData(raw);return{id:p.id,number:p.number,title:p.title,type:p.type,date:p.date,role:p.role,award:p.award,image:p.image,client:p.client}});
const home='<section class="stage" aria-label="'+tr('精选项目','Selected projects')+'"><div class="stage-info"><p class="stage-identity">'+tr('狄诗妮 Shini Di','Shini Di')+'<br>2025–2026</p><p class="micro">'+tr('精选作品','SELECTED WORK')+' / <span id="stage-num">01</span></p><h1 id="stage-title"></h1><div class="ruler" aria-hidden="true">'+'<i></i>'.repeat(24)+'</div><dl class="params"><div><dt>'+tr('性质 / 结果','NATURE / RESULT')+'</dt><dd id="stage-award"></dd></div><div><dt>'+tr('类型','TYPE')+'</dt><dd id="stage-type"></dd></div><div><dt>'+tr('日期','DATE')+'</dt><dd id="stage-date"></dd></div><div><dt>'+tr('角色','ROLE')+'</dt><dd id="stage-role"></dd></div></dl><p class="stage-position">'+tr('狄诗妮 · 品牌创意 + 内容文案<br>小红书/公众号内容包 · 短视频脚本剪辑','Disney Di · Brand creativity + copywriting<br>Xiaohongshu & WeChat content · Video scripts & editing')+'</p><a class="stage-open" id="stage-open" href="works.html">'+tr('查看项目','OPEN PROJECT')+' ↗</a></div><div class="stage-viewport" id="stage-viewport" tabindex="0" aria-label="'+tr('左右切换项目','Browse projects')+'"><div class="stage-track" id="stage-track">'+stageData.map((p,i)=>'<figure class="stage-slide" data-i="'+i+'"><img src="'+p.image+'" alt="'+p.title+'"><figcaption><span>'+p.number+'</span>'+p.client+'</figcaption></figure>').join('')+'</div></div><div class="stage-count" id="stage-count">01 / 05</div><div class="stage-bar"><a href="writing.html">'+tr('文案专区','COPYWRITING')+' ↗</a><a href="contact.html">'+tr('服务与合作','SERVICES')+' ↗</a><span class="stage-dots" id="stage-dots" aria-hidden="true">'+stageData.map((_,i)=>'<i data-i="'+i+'"></i>').join('')+'</span><span class="stage-nav"><button id="stage-prev" aria-label="'+tr('上一个','Previous')+'">←</button><button id="stage-next" aria-label="'+tr('下一个','Next')+'">→</button></span></div></section>';
const about='<div class="bio">'+center+'<p>'+$('.about-copy .lead').textContent+'</p><a class="black" href="#career">'+tr('向下浏览','Scroll')+' ↓</a></div><div id="career"><h2>'+tr('我的经历','My experience')+'</h2><div class="roles">'+experiences.map((e,i)=>'<details><summary>'+e.role[zh?0:1]+' <small>'+e.date+'</small><br>@ '+(zh?['广州云智达创科技有限公司','广州梓懿信息科技有限公司','广东广播电视台 · DV现场','PGAC 平面艺术与摄影社'][i]:typeof e.company==='function'?e.company():e.company)+'</summary><p>'+e.text[zh?0:1]+'</p></details>').join('')+'</div><h2>'+tr('教育与技能','Education & skills')+'</h2><div class="edu">'+$('.education').innerHTML.replace(/<summary[\s\S]*?<\/summary>/,'')+'</div></div>';
const work='<div class="headline">'+tr('精选作品。<span>从品牌洞察到互动体验。</span>','Selected work. <span>Brand ideas and interactive experiences.</span>')+'</div><div class="controls"></div><div class="gallery"></div>';

const copyPosts=[
{title:'要是所有出差都是吃喝看球就好了',en:'If Every Business Trip Were Food, Drinks and Football',id:'6a5e2ade0000000006013189',stats:'602 赞 · 62 藏 · 337 评',statsEn:'602 likes · 62 saves · 337 comments',note:'跟拍视角看世界杯，熬夜场景自然带出营养支持；评论抽奖 + 选题征集。',noteEn:'A behind-the-scenes World Cup viewing story that turns late-night matches into a natural product moment, with a comment giveaway and topic call-out.'},
{title:'@所有人！看看你们的旅行美图',en:'Show Us Your Travel Photos',id:'6a66e784000000001f01c6e6',stats:'445 赞 · 38 藏 · 190 评',statsEn:'445 likes · 38 saves · 190 comments',note:'UGC 带图评论征集，把品牌笔记变成用户晒图场。',noteEn:'A UGC photo call-out that turns a brand post into a user-content moment.'},
{title:'7月，带大家看看南半球的雪',en:'July Snow in the Southern Hemisphere',id:'6a68a791000000000c0148f4',stats:'292 赞 · 33 藏 · 214 评',statsEn:'292 likes · 33 saves · 214 comments',note:'南美跟拍系列收官，串联三站行程与分层抽奖。',noteEn:'The South America series finale, tying three stops together with a tiered giveaway.'}];
const writing='<div class="headline">'+tr('文案作品。<span>品牌社媒文案与互动机制设计。</span>','Copywriting. <span>Brand social copy and engagement mechanics.</span>')+'</div><div class="copy-wrap"><p class="copy-intro">'+tr('Swisse 斯维诗 ×《花儿与少年》小红书合作文案 · 角色：文案创作','Swisse × Divas Hit the Road on Xiaohongshu · Role: copywriter')+'</p><div class="copy-grid">'+copyPosts.map(p=>'<article class="copy-card"><span class="copy-tag">'+tr('小红书 · 品牌社媒','Xiaohongshu · Brand social')+'</span><h2>'+tr(p.title,p.en)+'</h2><p>'+tr(p.note,p.noteEn)+'</p><p class="copy-stats">'+tr(p.stats,p.statsEn)+'</p><a class="black" target="_blank" rel="noopener" href="https://www.xiaohongshu.com/discovery/item/'+p.id+'">'+tr('查看原文','Read the post')+' ↗</a></article>').join('')+'</div>'+'<p class="copy-intro copy-intro-2">'+tr('vibe.co 微信公众号 · 角色：公众号内容搭建与推文创作（官号从 0 到 1 期间）','vibe.co WeChat Official Account · Role: account setup and article writing (0-to-1 launch)')+'</p><div class="copy-grid copy-grid-2">'+[
{title:'vibe.co 官方微信公众号，正式上线！',en:'The vibe.co WeChat Official Account Is Live',url:'https://mp.weixin.qq.com/s/JY22TJJ9tHLKbBR8a9SbKw',date:'2026-02-11',note:'品牌官宣型：节日借势 + 吉祥物视觉，上线宣告—栏目预告—关于我们—数据背书—关注转化。',noteEn:'A launch announcement with festive mascot visuals: announcement, content preview, about, proof points and a follow call-to-action.'},
{title:'认识Vibe.co｜我们希望重新定义电视广告',en:'Meet Vibe.co: Redefining TV Advertising',url:'https://mp.weixin.qq.com/s/q7kisjsIT3wbXoXjEh2vtQ',date:'2026-04-16',note:'行业教育型长文：引言 / 什么是 CTV / 为什么选择 Vibe.co / 能带来什么，信息图卡片式排版。',noteEn:'An industry-education long read on CTV, structured with infographic cards.'}
].map(p=>'<article class="copy-card"><span class="copy-tag">'+tr('微信公众号 · 品牌内容','WeChat · Brand content')+'</span><h2>'+tr(p.title,p.en)+'</h2><p>'+tr(p.note,p.noteEn)+'</p><p class="copy-stats">'+tr('微信公众号','WeChat')+' · '+p.date+'</p><a class="black" target="_blank" rel="noopener" href="'+p.url+'">'+tr('查看原文','Read the post')+' ↗</a></article>').join('')+'</div><p class="copy-more">'+tr('短视频脚本与新闻稿样本整理中，欢迎私聊索取。','Video scripts and news samples are being curated — happy to share on request.')+'</p></div>';
const services='<section class="services"><h2>'+tr('可合作的服务','Services')+'</h2><div class="service-grid">'+[
[tr('小红书内容包月','Xiaohongshu monthly content'),tr('选题 + 文案 + 封面排版','Topics, copy and cover design')],
[tr('公众号内容包月','WeChat monthly content'),tr('选题 + 文案 + 排版发布','Topics, writing, layout and publishing')],
[tr('短视频脚本 + 剪辑','Short-video scripts & editing'),tr('脚本、剪辑、字幕与封面','Scripts, editing, captions and covers')],
[tr('提案 PPT 优化 / 竞品简报','Pitch decks & competitor briefs'),tr('叙事结构、视觉一致性与市场研究','Narrative structure, visual consistency and research')]
].map(x=>'<article><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>').join('')+'</div><p class="service-note">'+tr('每周可投入 10–20 小时 · 远程交付 · 报价私聊确认','10–20 hours per week · Remote delivery · Pricing on request')+'</p></section>';
const contact='<div class="headline">'+tr('来聊聊吧！<span>欢迎新的合作。</span>','Get in touch with me! <span>I’m open to new work.</span>')+'</div><div class="thread"><div class="who">'+mark+tr('狄诗妮','Disney')+' 〉</div><div class="chat"><small>'+tr('今天','Today')+' <time></time></small>'+[tr('嗨，你好！','Hey there!'),tr('想一起做点什么？留言给我。','Have an idea? Leave me a message.')].map(x=>'<p>'+x+'</p>').join('')+'</div><div id="delivery" role="status"></div><form><button type="button" id="plus" aria-label="Contacts">+</button><input maxlength="2000" required placeholder="iMessage" aria-label="Message"><button class="send" aria-label="Email">↑</button></form></div>'+services+'<div class="service-spacer"></div>';

host.innerHTML='<div class="bar"><div class="menu"><a href="index.html" class="logo">4nni</a>'+pages.map((p,i)=>'<a href="'+p+'.html" class="'+(p===page?'on':'')+'"><sup>'+(i+1)+'</sup><span>'+labels[i]+'</span></a>').join('')+'</div><div class="tools"><time></time><button id="lang">'+tr('EN','中')+'</button><a class="black" download href="CV_Shini_Di_'+(zh?'CN':'EN')+'.pdf">'+tr('简历','Resume')+' ↗</a></div></div><div class="scene">'+({about,contact,writing,works:work}[page]||home)+'</div><div class="foot" id="links"><div><span class="available">● '+tr('开放合作','Open to new work')+'</span> <a class="black" href="mailto:'+mail+'">'+tr('联系我','Contact Me')+' ↗</a></div><span>Copyright © 2026 by 4nni creative studio.</span><div class="links"></div></div>';
document.body.append(host);
for(const b of $$('[data-copy]')){b.innerText={wechat:tr('微信','WeChat'),phone:tr('电话','Phone'),email:tr('邮箱','Email'),all:tr('复制全部','Copy all')}[b.dataset.copy];host.querySelector('.links').append(b)}
$('#lang').onclick=()=>{localStorage.setItem('shini-language',zh?'en':'zh');location.reload()};
function clock(){for(const t of host.querySelectorAll('time'))t.textContent=new Date().toLocaleString('en-GB',{timeZone:'Asia/Shanghai',...(t.closest('.tools')?{weekday:'short',day:'numeric',month:'short'}:{}),hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,15000);
if(page==='works'){
 const controls=$('.controls');for(const el of $$('[data-filter],#work-sort,#work-count'))controls.append(el);
 $('.gallery').append($('#project-grid'));
 for(const b of $$('.project-card')){const p=projectData(portfolio.find(x=>x.id===b.dataset.project));b.innerHTML='<div class="poster"><img src="'+p.image+'" alt=""><i>↗</i></div>'+p.title+'<small>'+p.type+'</small><small class="award-label">'+p.award+'</small>'}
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

if(page==='index'||page==='home'){
 let cur=0;const track=$('#stage-track'),vp=$('#stage-viewport');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function show(i){cur=Math.max(0,Math.min(stageData.length-1,i));const p=stageData[cur];
  const slide=track.children[cur];track.style.transform='translateX('+((vp.clientWidth-slide.offsetWidth)/2-slide.offsetLeft)+'px)';
  $$('.stage-slide').forEach((el,j)=>el.classList.toggle('active',j===cur));
  $('#stage-num').textContent=p.number;$('#stage-title').textContent=p.title;
  $('#stage-award').textContent=p.award;$('#stage-type').textContent=p.type;
  $('#stage-date').textContent=p.date;$('#stage-role').textContent=p.role;
  $('#stage-count').textContent=String(cur+1).padStart(2,'0')+' / '+String(stageData.length).padStart(2,'0');
  $('#stage-open').href='works.html#'+p.id;
  $$('#stage-dots i').forEach((el,j)=>el.classList.toggle('on',j===cur));$('#stage-prev').disabled=cur===0;$('#stage-next').disabled=cur===stageData.length-1;}
 $('#stage-prev').onclick=()=>show(cur-1);$('#stage-next').onclick=()=>show(cur+1);
 $$('.stage-slide').forEach(el=>el.onclick=()=>{const i=+el.dataset.i;if(i!==cur)show(i);else location.href='works.html#'+stageData[cur].id});
 vp.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
 let wheelLock=false;
 vp.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&!e.shiftKey)return;e.preventDefault();if(wheelLock)return;wheelLock=true;show(cur+((e.deltaX||e.deltaY)>0?1:-1));setTimeout(()=>wheelLock=false,reduced?50:700)},{passive:false});
 let startX=null;
 vp.addEventListener('pointerdown',e=>startX=e.clientX);
 vp.addEventListener('pointerup',e=>{if(startX===null)return;const d=e.clientX-startX;startX=null;if(Math.abs(d)>40)show(cur+(d<0?1:-1))});
 show(0);addEventListener('resize',()=>show(cur));
}
host.onpointermove=e=>{host.style.setProperty('--x',100*e.clientX/innerWidth+'%');host.style.setProperty('--y',100*e.clientY/innerHeight+'%')};
