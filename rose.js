const page=location.pathname.split('/').pop().split('.')[0]||'index', zh=lang==='zh', mail='shinidi628@gmail.com';
const pages=['index','about','works','contact'], labels=zh?['首页','关于','作品','联系']:['Home','About','Works','Contact'];
const mark='<div class="petal" aria-hidden="true"><svg viewBox="0 0 160 160">'+Array.from({length:8},(_,i)=>'<ellipse cx="80" cy="43" rx="24" ry="40" fill="#ff80ae" transform="rotate('+i*45+' 80 80)"/>').join('')+'<circle cx="80" cy="80" r="34" fill="#fff7fb"/><g fill="#84204b"><ellipse cx="70" cy="74" rx="3" ry="6"/><ellipse cx="90" cy="74" rx="3" ry="6"/></g><path d="M67 86Q80 102 93 86" fill="none" stroke="#84204b" stroke-width="3" stroke-linecap="round"/></svg></div>';
const host=document.createElement('div');host.id='shell';
const intro=tr('Hi，我是狄诗妮。<br>品牌创意 + 内容文案<br>小红书/公众号内容包 · 短视频脚本剪辑','Hi, I’m Disney.<br>Brand creativity + copywriting<br>Xiaohongshu & WeChat content · Short-video scripts & editing');
const names={disney:'World Tree',lvmh:'Fenty Beauty',art:'L’Oréal',molly:'MOLLY',gelasige:'GELASIGE'};
const center='<div class="center">'+mark+'<p>'+intro+'</p></div>';
const stageData=[...portfolio].sort((a,b)=>a.number.localeCompare(b.number)).map(raw=>{const p=projectData(raw);return{id:p.id,number:p.number,title:p.title,type:p.type,date:p.date,role:p.role,award:p.award,image:p.image,client:p.client}});
const home='<section class="stage" aria-label="'+tr('精选项目','Selected projects')+'"><div class="stage-info"><p class="stage-identity">'+tr('狄诗妮 Shini Di','Shini Di')+'<br>2025–2026</p><p class="micro">'+tr('精选作品','SELECTED WORK')+' / <span id="stage-num">01</span></p><h1 id="stage-title"></h1><div class="ruler" aria-hidden="true">'+'<i></i>'.repeat(24)+'</div><dl class="params"><div><dt>'+tr('性质 / 结果','NATURE / RESULT')+'</dt><dd id="stage-award"></dd></div><div><dt>'+tr('类型','TYPE')+'</dt><dd id="stage-type"></dd></div><div><dt>'+tr('日期','DATE')+'</dt><dd id="stage-date"></dd></div><div><dt>'+tr('角色','ROLE')+'</dt><dd id="stage-role"></dd></div></dl><p class="stage-position">'+tr('狄诗妮 · 品牌创意 + 内容文案<br>小红书/公众号内容包 · 短视频脚本剪辑','Disney Di · Brand creativity + copywriting<br>Xiaohongshu & WeChat content · Video scripts & editing')+'</p><a class="stage-open" id="stage-open" href="works.html">'+tr('查看项目','OPEN PROJECT')+' ↗</a></div><div class="stage-viewport" id="stage-viewport" tabindex="0" aria-label="'+tr('左右切换项目','Browse projects')+'"><div class="stage-track" id="stage-track">'+stageData.map((p,i)=>'<figure class="stage-slide" data-i="'+i+'"><img src="'+p.image+'" alt="'+p.title+'"><figcaption><span>'+p.number+'</span>'+p.client+'</figcaption></figure>').join('')+'</div></div><div class="stage-count" id="stage-count">01 / 05</div><div class="stage-bar"><a href="works.html#writing">'+tr('文案作品','COPYWRITING')+' ↗</a><a href="contact.html">'+tr('服务与合作','SERVICES')+' ↗</a><span class="stage-dots" id="stage-dots" aria-hidden="true">'+stageData.map((_,i)=>'<i data-i="'+i+'"></i>').join('')+'</span><span class="stage-nav"><button id="stage-prev" aria-label="'+tr('上一个','Previous')+'">←</button><button id="stage-next" aria-label="'+tr('下一个','Next')+'">→</button></span></div></section>';
const about='<div class="bio">'+center+'<p>'+$('.about-copy .lead').textContent+'</p><a class="black" href="#career">'+tr('向下浏览','Scroll')+' ↓</a></div><div id="career"><h2>'+tr('我的经历','My experience')+'</h2><div class="roles">'+experiences.map((e,i)=>'<details><summary>'+e.role[zh?0:1]+' <small>'+e.date+'</small><br>@ '+(zh?['广州云智达创科技有限公司','广州梓懿信息科技有限公司','广东广播电视台 · DV现场','PGAC 平面艺术与摄影社'][i]:typeof e.company==='function'?e.company():e.company)+'</summary><p>'+e.text[zh?0:1]+'</p></details>').join('')+'</div><h2>'+tr('教育与技能','Education & skills')+'</h2><div class="edu">'+$('.education').innerHTML.replace(/<summary[\s\S]*?<\/summary>/,'')+'</div></div>';

const copyPosts=[
{title:'要是所有出差都是吃喝看球就好了',en:'If Every Business Trip Were Food, Drinks and Football',cover:'xhs-swisse-1.jpg',images:['xhs-swisse-1.jpg','xhs-swisse-1-2.jpg','xhs-swisse-1-3.jpg','xhs-swisse-1-4.jpg'],id:'6a5e2ade0000000006013189',likes:602,saves:62,comments:337,stats:'602 赞 · 62 藏 · 337 评',statsEn:'602 likes · 62 saves · 337 comments',note:'跟拍视角看世界杯，熬夜场景自然带出营养支持；评论抽奖 + 选题征集。',noteEn:'A behind-the-scenes World Cup viewing story that turns late-night matches into a natural product moment, with a comment giveaway and topic call-out.'},
{title:'@所有人！看看你们的旅行美图',en:'Show Us Your Travel Photos',cover:'xhs-swisse-2.jpg',images:['xhs-swisse-2.jpg','xhs-swisse-2-2.jpg','xhs-swisse-2-3.jpg','xhs-swisse-2-4.jpg','xhs-swisse-2-5.jpg','xhs-swisse-2-6.jpg','xhs-swisse-2-7.jpg'],id:'6a66e784000000001f01c6e6',likes:445,saves:38,comments:190,stats:'445 赞 · 38 藏 · 190 评',statsEn:'445 likes · 38 saves · 190 comments',note:'UGC 带图评论征集，把品牌笔记变成用户晒图场。',noteEn:'A UGC photo call-out that turns a brand post into a user-content moment.'},
{title:'7月，带大家看看南半球的雪',en:'July Snow in the Southern Hemisphere',cover:'xhs-swisse-3.jpg',images:['xhs-swisse-3.jpg','xhs-swisse-3-2.jpg','xhs-swisse-3-3.jpg','xhs-swisse-3-4.jpg','xhs-swisse-3-5.jpg','xhs-swisse-3-6.jpg','xhs-swisse-3-7.jpg'],id:'6a68a791000000000c0148f4',likes:292,saves:33,comments:214,stats:'292 赞 · 33 藏 · 214 评',statsEn:'292 likes · 33 saves · 214 comments',note:'南美跟拍系列收官，串联三站行程与分层抽奖。',noteEn:'The South America series finale, tying three stops together with a tiered giveaway.'}];
/* Phone-frame shelf (Mike Matas device presentation). Swisse phones open
   on the real Xiaohongshu cover image, then content and engagement pages,
   swipeable inside the frame. */
const phoneBar=app=>'<div class="phone-status"><span>9:41</span><i></i><span class="phone-sig">●●●○</span></div><div class="phone-appbar"><span class="phone-back">‹</span><strong>'+app+'</strong><span class="phone-follow">'+tr('关注','Follow')+'</span></div>';
const phoneDots=n=>'<div class="phone-dots">'+Array.from({length:n},(_,i)=>'<button type="button" data-dot="'+i+'" aria-label="'+tr('第','Page ')+(i+1)+tr('页','')+'"></button>').join('')+'</div>';
const phoneArrows=()=>'<button type="button" class="phone-arrow phone-prev" aria-label="'+tr('上一张','Previous image')+'">‹</button><button type="button" class="phone-arrow phone-next" aria-label="'+tr('下一张','Next image')+'">›</button>';
function xhsPhone(p,i){
 const title=tr(p.title,p.en),note=tr(p.note,p.noteEn);
 const slides=p.images.map((src,j)=>'<div class="phone-slide phone-cover-img"><img src="'+src+'" alt="'+title+' '+(j+1)+' / '+p.images.length+'" loading="'+(j?'lazy':'eager')+'"></div>');
 return '<article class="phone-item"><div class="phone"><div class="phone-screen">'+phoneBar('Swisse '+tr('斯维诗',''))+
 '<div class="phone-media"><div class="phone-carousel" tabindex="0" aria-label="'+title+'">'+slides.join('')+'</div>'+phoneArrows()+'</div>'+phoneDots(p.images.length)+
 '<div class="phone-actions"><span>♡ '+p.likes+'</span><span>☆ '+p.saves+'</span><span>💬 '+p.comments+'</span><span class="phone-share">↗</span></div>'+
 '</div></div><div class="phone-label"><p><span>0'+(i+1)+'</span> '+tr('小红书 · 品牌社媒','Xiaohongshu · Brand social')+'</p><h3>'+title+'</h3><small>'+tr('角色：文案创作','Role: copywriter')+' · '+note+'</small><a target="_blank" rel="noopener" href="https://www.xiaohongshu.com/discovery/item/'+p.id+'">'+tr('查看原文','Read the post')+' ↗</a></div>'+plaque('02-A·0'+(i+1),'Swisse × '+tr('花儿与少年','Divas Hit the Road'),tr('小红书图文 · 2026','Xiaohongshu post · 2026'))+'</article>';
}
const plaque=(num,name,meta)=>'<div class="exhibit-plaque"><span>'+num+'</span><strong>'+name+'</strong><small>'+meta+'</small></div>';
/* 广告显微镜: the owner's coursework account, run end-to-end by her —
   persona positioning, bio, copywriting, shooting and editing. The three
   featured posts are video notes; no cover originals, so each phone opens
   on the cover headline as typography with a play marker. */
const microPosts=[
{title:'说好的皮薄馅大，怎么全靠我想象？',en:'“Thin Skin, Generous Filling” — Says Who?',img:'xhs-scope-1.jpg',id:'6b07d4020000000024032c2e',likes:50,note:'外卖图与实物落差的吐槽式拆解，把消费者的被忽悠感拍成共鸣。',noteEn:'A comic teardown of delivery-photo vs. reality gaps.'},
{title:'直播间里的优惠，真的有那么划算吗？',en:'Are Livestream Deals Really Deals?',img:'xhs-scope-2.jpg',id:'6af298dc000000001802c5a3',likes:29,note:'拆直播间话术层层加码的促单套路，教观众算清真实优惠。',noteEn:'Unpacking layered livestream sales tactics and the real maths behind “deals”.'},
{title:'女装版型好，全靠姿势凹',en:'Great Fit, or Just the Pose?',img:'xhs-scope-3.jpg',id:'6b05093d000000002303e587',likes:25,note:'戳破女装版型靠凹姿势的拍摄套路，替消费者把坑先踩一遍。',noteEn:'Exposing how posing sells womenswear fit — testing the trap so viewers don’t have to.'},
{title:'销售夸夸，钱包哗哗。断货是话术，喜欢才算数！',en:'Flattery Sells — “Almost Sold Out” Is Just a Script',img:'xhs-scope-4.jpg',id:'6af54f67000000001603e40f',likes:22,note:'拆销售夸夸与断货话术的促单逻辑，分清话术和真喜欢。',noteEn:'Breaking down flattery and false-scarcity sales scripts.'},
{title:'你不懂！这是我的理想生活',en:'You Don’t Get It — This Is My Ideal Life',img:'xhs-scope-5.jpg',id:'6afe8949000000002a024bea',likes:12,note:'拆「理想生活」式种草话术，看生活方式叙事怎么把杯子卖成态度。',noteEn:'How “ideal life” storytelling sells a cup as an attitude.'},
{title:'哇塞这广告也太软了',en:'Wow, This Ad Is So Soft',img:'xhs-scope-6.jpg',id:null,likes:null,note:'留学中介软广的拆解：中介勿扰，越说越扰。',noteEn:'Teardown of study-abroad agency soft ads that never stop messaging.'}];
function microPhone(p,i){
 const title=tr(p.title,p.en),note=tr(p.note,p.noteEn);
 /* Video note: <video> with the real cover as poster. Add p.video (mp4 path)
    to a microPosts entry and it plays inline; without a file the poster
    cover + play badge show. */
 const url=p.id?'https://www.xiaohongshu.com/explore/'+p.id:'https://www.xiaohongshu.com/user/profile/67a58111000000000e01ee96';
 const slide='<a class="phone-slide phone-video scope-cover" target="_blank" rel="noopener" href="'+url+'" aria-label="'+title+'"><img src="'+p.img+'" alt="'+title+'" loading="lazy"><span class="play-badge" aria-hidden="true">▶</span><span class="watch-hint">'+tr('在小红书观看','Watch on Xiaohongshu')+' ↗</span></a>';
 return '<article class="phone-item"><div class="phone"><div class="phone-screen">'+phoneBar(tr('广告显微镜','Ad Microscope'))+
 '<div class="phone-media"><div class="phone-carousel phone-carousel-single" aria-label="'+title+'">'+slide+'</div></div>'+phoneDots(1)+
 '<div class="phone-actions">'+(p.likes?'<span>♡ '+p.likes+'</span>':'')+'<span>'+tr('视频笔记','Video')+'</span><span class="phone-share">↗</span></div>'+
 '</div></div><div class="phone-label"><p><span>0'+(i+1)+'</span> '+tr('小红书 · 个人作业账号','Xiaohongshu · Coursework account')+'</p><h3>'+title+'</h3><small>'+tr('角色：人设定位 · 简介 · 文案 · 拍摄剪辑','Role: persona · bio · copy · shoot & edit')+' · '+note+'</small><a target="_blank" rel="noopener" href="'+(p.id?'https://www.xiaohongshu.com/explore/'+p.id:'https://www.xiaohongshu.com/user/profile/67a58111000000000e01ee96')+'">'+tr('查看原文','Read the post')+' ↗</a></div>'+plaque('02-B·0'+(i+1),tr('广告显微镜','Ad Microscope'),tr('视频笔记 · 2026','Video note · 2026'))+'</article>';
}
function wechatPhone(p,i){
 const title=tr(p.title,p.en),note=tr(p.note,p.noteEn);
 return '<article class="wechat-item"><a class="wechat-card" target="_blank" rel="noopener" href="'+p.url+'"><div class="wechat-cover"><small>vibe.co</small><strong>'+title+'</strong></div><div class="wechat-body"><h3>'+title+'</h3><p>'+note+'</p><div class="wechat-meta"><span class="wechat-avatar">v</span><span>vibe.co</span><span>'+p.date+'</span><span class="wechat-read">'+tr('阅读原文','Read article')+' ↗</span></div></div></a><div class="phone-label"><p><span>0'+(i+1)+'</span> '+tr('微信公众号 · 品牌内容','WeChat · Brand content')+'</p><small>'+tr('角色：公众号内容搭建与推文创作（官号从 0 到 1 期间）','Role: account setup and article writing (0-to-1 launch)')+'</small></div>'+plaque('02-C·0'+(i+1),'vibe.co',tr('微信公众号 · ','WeChat · ')+p.date)+'</article>';
}
const wechatPosts=[
{title:'vibe.co 官方微信公众号，正式上线！',en:'The vibe.co WeChat Official Account Is Live',url:'https://mp.weixin.qq.com/s/JY22TJJ9tHLKbBR8a9SbKw',date:'2026-02-11',note:'品牌官宣型：节日借势 + 吉祥物视觉，上线宣告—栏目预告—关于我们—数据背书—关注转化。',noteEn:'A launch announcement with festive mascot visuals: announcement, content preview, about, proof points and a follow call-to-action.'},
{title:'认识Vibe.co｜我们希望重新定义电视广告',en:'Meet Vibe.co: Redefining TV Advertising',url:'https://mp.weixin.qq.com/s/q7kisjsIT3wbXoXjEh2vtQ',date:'2026-04-16',note:'行业教育型长文：引言 / 什么是 CTV / 为什么选择 Vibe.co / 能带来什么，信息图卡片式排版。',noteEn:'An industry-education long read on CTV, structured with infographic cards.'}];
const writingSection='<header class="section-head"><p><span>02</span> '+tr('文案','COPYWRITING')+'</p><h2>'+tr('品牌社媒文案与互动机制','Brand social copy & engagement mechanics')+'</h2><small>'+tr('在手机里滑动查看每篇笔记','Swipe inside each phone to browse the post')+'</small></header><div class="copy-wrap"><p class="copy-intro">'+tr('Swisse 斯维诗 ×《花儿与少年》小红书合作文案 · 角色：文案创作','Swisse × Divas Hit the Road on Xiaohongshu · Role: copywriter')+'</p><div class="phone-shelf">'+copyPosts.map(xhsPhone).join('')+'</div><p class="copy-intro copy-intro-2">'+tr('广告显微镜 · 个人作业账号 · 人设定位、自我简介、文案、拍摄剪辑一人跑通全流程','Ad Microscope · coursework account run end-to-end: persona, bio, copy, shooting & editing')+'</p><p class="micro-bio">'+tr('「韭菜型人格｜资深种草受害者｜营销话术体验官 / 上知限时秒杀 下知满减凑单 / 理论上看穿一切套路 实际上仍会心动 / 专业研究那些让你忍不住下单的营销小心思」· 10 篇笔记 · 粉丝 31 · 获赞与收藏 207','“Professional marketing-trap spotter — sees through every trick, still falls for them.” · 10 posts · 31 followers · 207 likes & saves')+' <a target="_blank" rel="noopener" href="https://www.xiaohongshu.com/user/profile/67a58111000000000e01ee96">'+tr('账号主页','Profile')+' ↗</a></p><div class="phone-shelf">'+microPosts.map(microPhone).join('')+'</div><p class="copy-intro copy-intro-2">'+tr('vibe.co 微信公众号 · 角色：公众号内容搭建与推文创作（官号从 0 到 1 期间）','vibe.co WeChat Official Account · Role: account setup and article writing (0-to-1 launch)')+'</p><div class="phone-shelf phone-shelf-2">'+wechatPosts.map(wechatPhone).join('')+'</div><p class="copy-more">'+tr('短视频脚本与新闻稿样本整理中，欢迎私聊索取。','Video scripts and news samples are being curated — happy to share on request.')+'</p></div>';
const interestsSection='<header class="section-head"><p><span>03</span> '+tr('兴趣与实验','INTERESTS & EXPERIMENTS')+'</p><h2>'+tr('工作之外，我是这样的人','Beyond work, this is me')+'</h2><small>'+tr('兴趣不是简历的注脚，它们是我看世界的方式。','Interests are not footnotes to a CV — they are how I read the world.')+'</small></header><div class="interest-grid">'+[
[tr('K-Pop 与海外趋势','K-Pop & global trends'),tr('我爱看 K-Pop，喜欢 NCT WISH、RIIZE，TXT 的歌也基本都听；平时常逛海外网站。追星久了，我对粉丝运营、应援文化和海外流行趋势的传播节奏有很具体的体感——这也是我做海外本地化研究时最顺手的直觉来源。','I love K-Pop — NCT WISH and RIIZE are favourites, and I listen to most of TXT too — and I spend a lot of time on overseas sites. Years of fandom gave me a concrete feel for fan operations, support culture and how global trends travel — the same intuition I bring to localization research.')],
[tr('文创与 zine · 3min','Stationery, zines & 3min'),tr('我喜欢逛文创店、手账和纸品，正在筹备自己的文创品牌 3min——「三分钟热度也能成为热爱」。先从一本手账、一本 zine 开始，慢慢把它做成真的。','I haunt stationery shops and love paper goods. I am building my own stationery brand, 3min — “three-minute enthusiasm can become love” — starting with a planner and a zine.')],
[tr('网页实验','Web experiments'),tr('实验进行中。我喜欢把想法直接做成能打开的网页，之后有趣的网页设计实验会放在这里。','Experiments in progress. I like turning ideas into pages you can actually open — future web design experiments will live here.')]
].map((c,i)=>'<article class="interest-card"><p><span>0'+(i+1)+'</span></p><h3>'+c[0]+'</h3><p class="interest-body">'+c[1]+'</p>'+(i===2?'<span class="interest-soon">'+tr('实验进行中 · 敬请期待','In progress · Coming soon')+'</span>':'')+plaque('03·0'+(i+1),c[0],tr('个人收藏','Personal collection'))+'</article>').join('')+'</div>';

const work='<div class="headline">'+tr('作品。<span>策划案与文案，都是作品。</span>','Work. <span>Plans and copywriting, side by side.</span>')+'</div><nav class="work-index" aria-label="'+tr('作品索引','Work index')+'"><a href="#plans" data-index="plans"><span>01</span>'+tr('策划案','Plans')+'</a><a href="#writing" data-index="writing"><span>02</span>'+tr('文案','Copywriting')+'</a><a href="#interests" data-index="interests"><span>03</span>'+tr('兴趣与实验','Interests')+'</a></nav><section class="work-section" id="plans"><header class="section-head"><p><span>01</span> '+tr('策划案','PLANS')+'</p><h2>'+tr('品牌策划与创意提案','Brand plans & creative proposals')+'</h2><small>'+tr('5 个竞赛项目 · 横版提案页完整呈现','5 competition projects · full proposal pages')+'</small></header><div class="controls"></div><div class="gallery"></div></section><section class="work-section" id="writing">'+writingSection+'</section><section class="work-section" id="interests">'+interestsSection+'</section>';
const services='<section class="services"><h2>'+tr('可合作的服务','Services')+'</h2><div class="service-grid">'+[
[tr('小红书内容包月','Xiaohongshu monthly content'),tr('选题 + 文案 + 封面排版','Topics, copy and cover design')],
[tr('公众号内容包月','WeChat monthly content'),tr('选题 + 文案 + 排版发布','Topics, writing, layout and publishing')],
[tr('短视频脚本 + 剪辑','Short-video scripts & editing'),tr('脚本、剪辑、字幕与封面','Scripts, editing, captions and covers')],
[tr('提案 PPT 优化 / 竞品简报','Pitch decks & competitor briefs'),tr('叙事结构、视觉一致性与市场研究','Narrative structure, visual consistency and research')]
].map(x=>'<article><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>').join('')+'</div><p class="service-note">'+tr('每周可投入 10–20 小时 · 远程交付 · 报价私聊确认','10–20 hours per week · Remote delivery · Pricing on request')+'</p></section>';
/* Contact form -> FormSubmit AJAX (no account needed, static-site friendly).
   IMPORTANT: FormSubmit requires one-time activation — the first submission
   sends an activation email to the inbox owner, who must click the link in
   it before messages are delivered. After publishing, send one test message,
   click the activation link in shinidi628@gmail.com, then send another test
   to confirm delivery. Until activation, the form shows the mailto fallback. */
const contactTypes=[['小红书内容包月','Xiaohongshu monthly content'],['公众号内容包月','WeChat monthly content'],['短视频脚本 + 剪辑','Short-video scripts & editing'],['提案 PPT 优化 / 竞品简报','Pitch decks & competitor briefs'],['其他合作','Something else']];
const contact='<div class="headline">'+tr('来聊聊吧！<span>欢迎新的合作，留言会直接发到我的邮箱。</span>','Get in touch! <span>Your message goes straight to my inbox.</span>')+'</div><div class="thread"><div class="who">'+mark+tr('狄诗妮','Disney')+' 〉</div><div class="chat"><small>'+tr('今天','Today')+' <time></time></small>'+[tr('嗨，你好！','Hey there!'),tr('想一起做点什么？填好下面几项，我会在邮箱里收到。','Have an idea? Fill this in and it lands in my inbox.')].map(x=>'<p>'+x+'</p>').join('')+'</div><form class="contact-form" novalidate>'
+'<label><span>'+tr('你的名字','Your name')+' *</span><input name="name" required maxlength="80" autocomplete="name" placeholder="'+tr('怎么称呼你','What should I call you')+'"></label>'
+'<label><span>'+tr('联系方式（邮箱 / 微信）','Email or WeChat')+' *</span><input name="contact" required maxlength="120" autocomplete="email" placeholder="'+tr('方便我回复你','So I can reply')+'"></label>'
+'<label class="wide"><span>'+tr('合作类型','Type of work')+'</span><select name="type">'+contactTypes.map(t=>'<option value="'+tr(t[0],t[1])+'">'+tr(t[0],t[1])+'</option>').join('')+'</select></label>'
+'<label class="wide"><span>'+tr('留言','Message')+' *</span><textarea name="message" required maxlength="2000" rows="4" placeholder="'+tr('简单说说你的项目、时间和期待…','Tell me about your project, timeline and hopes…')+'"></textarea></label>'
+'<input type="text" name="_honey" class="honey" tabindex="-1" autocomplete="off" aria-hidden="true">'
+'<div class="form-foot"><button class="send-link" type="submit">'+tr('发送留言','Send message')+' ↗</button><span id="delivery" role="status"></span></div>'
+'<a id="mailto-fallback" class="mailto-fallback" hidden href="mailto:'+mail+'">'+tr('发送没成功？点这里用你的邮箱直接发给我','Didn’t go through? Email me directly instead')+' ↗</a>'
+'</form></div>'+services+'<div class="service-spacer"></div>';

host.innerHTML='<div class="bar"><div class="menu"><a href="index.html" class="logo">4nni</a>'+pages.map((p,i)=>'<a href="'+p+'.html" class="'+(p===page?'on':'')+'"><sup>'+(i+1)+'</sup><span>'+labels[i]+'</span></a>').join('')+'</div><div class="tools"><time></time><button id="lang">'+tr('EN','中')+'</button><a class="black" download href="CV_Shini_Di_'+(zh?'CN':'EN')+'.pdf">'+tr('简历','Resume')+' ↗</a></div></div><div class="scene">'+({about,contact,works:work}[page]||home)+'</div><div class="foot" id="links"><div><span class="available">● '+tr('开放合作','Open to new work')+'</span> <a class="black" href="mailto:'+mail+'">'+tr('联系我','Contact Me')+' ↗</a></div><span>Copyright © 2026 by 4nni creative studio.</span><div class="links"></div></div>';
document.body.append(host);
for(const b of $$('[data-copy]')){b.innerText={wechat:tr('微信','WeChat'),phone:tr('电话','Phone'),email:tr('邮箱','Email'),all:tr('复制全部','Copy all')}[b.dataset.copy];host.querySelector('.links').append(b)}
$('#lang').onclick=()=>{localStorage.setItem('shini-language',zh?'en':'zh');location.reload()};
function clock(){for(const t of host.querySelectorAll('time'))t.textContent=new Date().toLocaleString('en-GB',{timeZone:'Asia/Shanghai',...(t.closest('.tools')?{weekday:'short',day:'numeric',month:'short'}:{}),hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,15000);
if(page==='works'){
 const controls=$('.controls');for(const el of $$('[data-filter],#work-sort,#work-count'))controls.append(el);
 $('.gallery').append($('#project-grid'));
 for(const b of $$('.project-card')){const p=projectData(portfolio.find(x=>x.id===b.dataset.project));b.innerHTML='<span class="folder"><span class="folder-tab"><i></i>'+p.number+' · '+p.client+'</span><span class="folder-paper"><img src="'+p.image+'" alt=""></span><span class="folder-front"><strong>'+p.title+'</strong><small>'+p.type+'</small><small class="award-label">'+p.award+'</small><span class="folder-open">'+tr('打开文件夹','Open folder')+' ↗</span></span></span>'+plaque('01·'+p.number,p.title,(p.date||'')+' · '+p.type)}
 const selected=$('.gallery [data-project="'+CSS.escape(location.hash.slice(1))+'"]');if(selected)selected.scrollIntoView({block:'center'})
 // phone carousels: swipe / dot navigation
 $$('.phone-carousel').forEach(car=>{
  const screen=car.closest('.phone-screen'),dots=[...screen.querySelectorAll('[data-dot]')];
  const prev=screen.querySelector('.phone-prev'),next=screen.querySelector('.phone-next');
  const count=car.children.length;
  const go=i=>car.scrollTo({left:Math.max(0,Math.min(count-1,i))*car.clientWidth,behavior:'smooth'});
  const sync=()=>{const i=Math.round(car.scrollLeft/(car.clientWidth||1));
   dots.forEach((d,j)=>d.classList.toggle('on',j===i));
   if(prev)prev.disabled=i<=0;if(next)next.disabled=i>=count-1};
  car.addEventListener('scroll',sync,{passive:true});sync();
  dots.forEach(d=>d.onclick=()=>go(+d.dataset.dot));
  if(prev)prev.onclick=()=>go(Math.round(car.scrollLeft/car.clientWidth)-1);
  if(next)next.onclick=()=>go(Math.round(car.scrollLeft/car.clientWidth)+1);
 });
 // video notes: tap poster/badge to play once a video file is attached
 $$('.phone-video').forEach(box=>{const v=box.querySelector('video'),badge=box.querySelector('.play-badge');
  if(!v||!v.getAttribute('src'))return;
  box.onclick=()=>{if(v.paused){v.play();badge.hidden=true}else{v.pause();badge.hidden=false}};
  v.addEventListener('ended',()=>badge.hidden=false)});
 // work index: anchor jump + scroll-spy with yellow underline
 const indexLinks=$$('.work-index a');
 const goSection=id=>{const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})};
 indexLinks.forEach(a=>a.onclick=e=>{e.preventDefault();history.replaceState(null,'','#'+a.dataset.index);goSection(a.dataset.index)});
 const spy=()=>{const y=host.scrollTop+host.clientHeight*.35;let cur='plans';
  for(const id of ['plans','writing','interests']){const el=document.getElementById(id);if(el&&el.offsetTop<=y)cur=id}
  indexLinks.forEach(a=>a.classList.toggle('on',a.dataset.index===cur))};
 host.addEventListener('scroll',spy,{passive:true});spy();
 if(['#writing','#plans','#interests'].includes(location.hash))requestAnimationFrame(()=>goSection(location.hash.slice(1)));

}
if(page==='contact'){
 const form=$('.contact-form'),status=$('#delivery'),fallback=$('#mailto-fallback'),btn=$('.send-link');
 form.onsubmit=async e=>{
  e.preventDefault();
  const fd=new FormData(form),data=Object.fromEntries(['name','contact','type','message','_honey'].map(k=>[k,String(fd.get(k)||'').trim()]));
  if(!data.name||!data.contact||!data.message){status.textContent=tr('请填好带 * 的三项','Please fill in the three required fields');return}
  if(btn.disabled)return;
  btn.disabled=true;fallback.hidden=true;status.textContent=tr('正在发送…','Sending…');
  try{
   const response=await fetch('https://formsubmit.co/ajax/'+mail,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({name:data.name,contact:data.contact,type:data.type,message:data.message,_honey:data._honey,_subject:'4nni creative studio · '+data.type+' · '+data.name,_captcha:'false',_template:'table'}),signal:AbortSignal.timeout(20000)});
   const res=await response.json();
   if(!response.ok||String(res.success)!=='true'||/activat|confirm your email/i.test(res.message||''))throw Error(res.message||'send failed');
   const bubble=document.createElement('p');bubble.className='out';bubble.textContent=data.message;$('.chat').append(bubble);bubble.scrollIntoView({block:'nearest'});
   form.reset();status.textContent=tr('已发送到我的邮箱，我会尽快回复你。','Sent to my inbox — I’ll reply soon.');
  }catch{
   status.textContent=tr('未能确认发送成功。','Could not confirm delivery.');
   fallback.href='mailto:'+mail+'?subject='+encodeURIComponent('4nni creative studio · '+data.type)+'&body='+encodeURIComponent(data.name+' ('+data.contact+')\n\n'+data.message);
   fallback.hidden=false;
  }finally{btn.disabled=false}
 };
}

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
