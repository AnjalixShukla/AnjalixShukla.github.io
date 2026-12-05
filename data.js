// Shared project data + lightbox + flipbook for all three portfolio versions
window.PF = {
  name: 'Anjali Shukla',
  behance: 'https://www.behance.net/anjalishukla18',
  projects: [
    { id:'underwater', lead:2, kind:'game', title:'Snake Game: Underwater Wonders', short:'Skins, sprites & a living reef',
      text:'A Snake.io-style game for Milo Play where every snake is a sea creature. I designed the skins, split each into head, body, fin and tail pieces so it bends in-engine, and drew my first sprite sheets for straight, zig-zag, folding and U-turn moves.',
      quote:['These were all her ideas. All the additional snake skins she designed were implemented in the game.','Praveen Rajasekaran, mentor'],
      tags:['Character skins','Sprite sheets','Fresco','Illustrator'],
      imgs:[['sn-scene','In-game scene: final skins, orbs and potions on the sea floor'],['sprites','Sprite sheet: straight, zig-zag, folding and U-turn frames'],['sn-bg','Game background: the sandy sea floor'],['snake-body','Body segments for the developer'],['axolotl','Axolotl skin: concepts'],['lionfish','Lionfish skin, legendary tier: concepts'],['crownfish','Crownfish skin: concepts'],['koi','Koi skin: concepts'],['hammerhead','Hammerhead skin: concepts'],['seahorse','Sea horse skin: concepts']] },
    { id:'powerups', sub:'underwater', subLabel:'orbs and power-ups', lead:2, kind:'game', title:'Orbs & Power-ups', short:'Collectibles for the Snake Game',
      text:'Orbs and potions for the Snake Game. Each potion’s shape tells you what it does: a heart for health, a shield, a lightning bolt for speed and a double-bubble for double points.',
      quote:['The orbs were her idea, and she did a good job designing the concepts for them.','Praveen Rajasekaran, mentor'],
      tags:['Props','Vector art'],
      imgs:[['pu-potions','Potions: health, shield, speed, double points'],['pu-orbs','Orbs: glass, coral, bubble, glow']] },
    { id:'alphabet', lead:2, kind:'game', title:'Alphabet Bubble Game', short:'Underwater & space foregrounds',
      text:'Kids pop letter bubbles by moving in front of Milo Play’s camera. I designed the underwater and space foregrounds: busy edges, a clear centre, and colours that keep every letter readable.',
      quote:['Based on the reference provided, she quickly turned around the foreground for the game.','Praveen Rajasekaran, mentor'],
      tags:['Foreground art','Mood boards','Illustrator'],
      imgs:[['tint/ab-fg1','Final foreground: underwater'],['ab-space','Final foreground: space'],['ab-mood1','Mood board: underwater'],['ab-mood2','Mood board: space']] },
    { id:'digest', lead:2, kind:'game', title:'Digestive System Game', short:'Concept & level design', wip:true,
      text:'A strawberry travels through the body, one organ per level. I helped shape the idea, sketched the layouts and chose the palette; AI only applied the colour.',
      quote:['Anjali helped quite a bit to explore a concept for this new game we were designing.','Praveen Rajasekaran, mentor'],
      tags:['Game concept','Level layout','In development'],
      imgs:[['dg-mouth-ai','Mouth level, coloured with AI from my palette'],['dg-mouth','Mouth level: my layout and colour palette'],['dg-stomach','Level layout: stomach'],['dg-small','Level layout: small intestine'],['dg-large','Level layout: large intestine'],['dg-all','First layouts of all three levels']] },
    { id:'space', lead:1, kind:'game', title:'Shape the World', short:'Level 4, on the moon',
      text:'Level 4 of a shape-matching game, set on the moon. A muted background and bright props lead a child’s eye to the shapes, and every prop is a separate asset.',
      tags:['Level design','Environment art','Props'],
      imgs:[['tint/finallvl','Final level layout'],['sw-assets','Shape assets and props'],['sw-bg','Background'],['ab-mood2','Mood board: space'],['concept1','Reference from my mentor: in-game level with the shape panel']] },
    { id:'crane', lead:2, kind:'game', title:'Number Blocks Game', short:'A construction site for learning numbers', wip:true,
      text:'Learning numbers on a construction site. I redid the level until it felt right for kids, the last version over a weekend, then made 100 number bricks where no two same colours share a row or column.',
      quote:['Anjali took this on and completed it over a weekend so the developer could implement it.','Praveen Rajasekaran, mentor'],
      tags:['Level design','UI / GUI','In development'],
      imgs:[['cranelayout','Level layout'],['tint/bricks','Number bricks 1 to 100'],['tint/nb-sizes','Block sizes for 1-, 2- and 3-digit numbers'],['tint/cranemood','Moodboard'],['nb-early1','Earlier level design 1'],['nb-early2','Earlier level design 2']] },
    { id:'hub', lead:2, side:true, kind:'game', ui:true, title:'Milo Play UI', short:'Screens, buttons & dialogs',
      text:'Screens, buttons and dialogs across Milo Play games, each exported as its own layer for the developers.',
      quote:['The UI elements were consistent with the Milo Play style.','Praveen Rajasekaran, mentor'],
      tags:['Game UI','UI kits'],
      imgs:[['cheese2','Say cheese photo screen'],['leader2','Leaderboard'],['tint/ui-milo','Milo Play buttons, star counter and loading bars'],['tint/ui-boxes','Downloading and update dialog boxes'],['ui-parts','Photo booth and leaderboard pieces: titles, crowns, profile and camera frames'],['nb-gui','Number Blocks GUI: coins, level, hint, moves and target'],['cg-gui','Colour Identification GUI: pause, music, volume, settings, coins and target'],['tint/crowd','Cheering crowd']] },
    { id:'minis', lead:2, kind:'game', title:'Other Projects', short:'Colour Identification & a sliding puzzle',
      text:'Colour Identification: a basket, coloured chicks and eggs, changed from glossy to matte after feedback. Sliding Block Puzzle: arcade boards that grow from 4 blocks to 6 and more.',
      quote:['Anjali came up with good concepts for the block board.','Praveen Rajasekaran, mentor'],
      tags:['Props','Puzzle design'],
      imgs:[['cg-screen','Colour Identification game screen'],['arcade','Sliding Block Puzzle: arcade level'],['tint/cg-matte','Colour Identification: final matte eggs'],['tint/cg-glossy','Eggs: first glossy version'],['tint/cg-chicks','Coloured chicks'],['sb-sheet','Sliding Block Puzzle: Arcade and Forest Temple boards with their blocks']] },
    { id:'bavraa', lead:2, kind:'film', title:'Bavraa Maan', short:'Story, characters & boards',
      logline:'A young researcher visits a remote village to record its traditions and uncovers the truth behind a witch-hunting accusation, racing to expose it before an innocent woman pays the price.',
      text:'A social-awareness story inspired by real cases of witch-hunting in rural India.',
      brief:'Write a one-minute story from scratch, built around character or environment.',
      tags:['Adobe Photoshop','Guided by Prof. Prakash Moorthy & Prof. Mark D’Rozario'], flip:true,
      vids:[['cartest','Animation test: the car arrives in the village',1]],
      imgs:[['bm-c1x','Concept art: Dia inside the car'],['bm-c2x','Concept art: inside the village home'],['bm-dia','Character turnaround: Dia'],['bm-dadi','Character turnaround: Dadi Ma'],['bm-raghu-w','Character turnaround: Raghu'],['bm-boardx','Storyboard']] },
    { id:'mr', kind:'film', title:'Mr. Perfectionist', short:'Concept to animatic',
      logline:'A man who needs everything spotless brings home the VAC 70000, a robot vacuum that takes the word “clean” far more seriously than he ever did.',
      text:'A comedy about obsession, told through a man and his machine.',
      brief:'A fun, crazy 1 to 2 minute story taken from concept to storyboard to animatic.',
      tags:['Storyboarder','Adobe Photoshop','Guided by Prof. Prakash Moorthy'],
      leadVids:2, board:['mr',40],
      vids:[['mask','',1],['perfectionist','Animatic',0]],
      imgs:[] },
    { id:'annie', peek:'an-m1', lead:2, kind:'film', title:'Annie’s Song', short:'Frame-by-frame animation',
      done:true,
      logline:'Two people, a handful of petals, and a few lines of a love song brought to life.',
      text:'Hand-drawn, frame-by-frame animation.',
      brief:'A frame-by-frame interpretation of lines from a song, focusing on emotion, timing, motion and visual storytelling.',
      tags:['Adobe Fresco','Guided by Prof. Rahul'],
      leadVids:2,
      vids:[['blossom','',1],['annie','The animation (with sound)',0]],
      imgs:[['an-sk1','Concept sketch: the couple'],['an-sk2','Concept sketch: cupped hands'],['an-m1','Main sketch: the couple'],['an-m3','Main sketch: petals in cupped hands']] }
  ],
  nick:'Anju',
  about:'Story-driven designer with a love for sketching, horror, and expressive visuals. Turns chaos into concepts and actually follows through. Quick learner, adaptable, and good at getting people (and ideas) moving. A little dramatic, but it shows up as better work, not missed deadlines.',
  study:'Final-year B.Des Animation & Digital Media, Unitedworld Institute of Design',
  intern:'Game Artist intern at Make Things Simple Solutions, Chennai (July\u2013October 2026), mentored by Praveen Rajasekaran. I worked on seven games for Milo Play, a motion-powered console that gets children moving while they learn',
  skillGroups:[
    ['2D Animation',['Walk cycles','Acting & body mechanics','Frame-by-frame animation','Timing & spacing']],
    ['3D Skills',['3D modeling (props & environments)','UV mapping','Texturing','Material creation','Character animation']],
    ['Story & Design',['Concept art','Character design','Visual development','Sketching','Inking','Art direction']],
    ['Core Skills',['Design thinking','Communication','Time management','Observation','Adaptability']]
  ],
  skills:['2D animation','3D modeling & texturing','Concept art','Character design','Game UI & props'],
  tools:['Unreal Engine','Adobe Fresco','Photoshop','Substance Painter','Premiere Pro','After Effects','Illustrator','Maya','Procreate','ZBrush','Storyboarder'],
  hobbies:['Sketching','Baking','Dance','Creative writing','Crocheting','Singing','Gaming'],
  email:'Shukla.anjali2857@gmail.com',
  links:[
    ['Animation portfolio','https://www.behance.net/anjalishukla18'],
    ['LinkedIn','https://www.linkedin.com/in/anjali-shukla-10838035a/'],
    ['Instagram','https://www.instagram.com/anjalishukla.work/']
  ],
  cv:[['cv','My CV']]
};
PF.byId = Object.fromEntries(PF.projects.map(p=>[p.id,p]));
PF.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
PF.src = k => 'img/'+k+'.webp';

// Lightbox: PF.lb.open(list, index) where list = [[key, caption], ...]
PF.lb = (() => {
  const el = document.createElement('div');
  el.className = 'pf-lb';
  el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','Artwork viewer');
  el.innerHTML = '<img alt=""><p></p><button class="pf-x" aria-label="Close">✕</button><button class="pf-p" aria-label="Previous">‹</button><button class="pf-n" aria-label="Next">›</button>';
  const st = document.createElement('style');
  st.textContent = '.pf-lb{position:fixed;inset:0;z-index:999;background:rgba(15,6,8,.94);display:none;align-items:center;justify-content:center;padding:56px 64px 64px}.pf-lb.on{display:flex}.pf-lb img{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px}.pf-lb p{position:absolute;left:0;right:0;bottom:14px;margin:0;text-align:center;color:#fff;font:700 15px/1.3 system-ui,sans-serif;padding:0 70px}.pf-lb button{position:absolute;width:48px;height:48px;border-radius:50%;border:0;background:#fff;color:#222;font:800 22px system-ui,sans-serif;cursor:pointer}.pf-lb button:focus-visible{outline:3px solid #ffb3a5;outline-offset:3px}.pf-x{top:12px;right:12px}.pf-p{left:10px;top:50%;translate:0 -50%}.pf-n{right:10px;top:50%;translate:0 -50%}@media(max-width:600px){.pf-lb{padding:60px 8px 76px}.pf-lb .pf-p,.pf-lb .pf-n{top:auto;bottom:10px;translate:none}.pf-lb p{bottom:24px}}';
  let list = [], cur = 0, back = null;
  const img = el.querySelector('img'), cap = el.querySelector('p');
  const show = i => { cur = (i + list.length) % list.length; img.src = PF.src(list[cur][0]); img.alt = list[cur][1]; cap.textContent = list[cur][1]; };
  const close = () => { el.classList.remove('on'); back && back.focus && back.focus(); };
  el.querySelector('.pf-x').onclick = close;
  el.querySelector('.pf-p').onclick = () => show(cur - 1);
  el.querySelector('.pf-n').onclick = () => show(cur + 1);
  el.addEventListener('click', e => { if (e.target === el) close(); });
  addEventListener('keydown', e => { if (!el.classList.contains('on')) return; e.stopPropagation();
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); }, true);
  const mount = () => { document.head.appendChild(st); document.body.appendChild(el); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', mount) : mount();
  return { open(l, i) { back = document.activeElement; list = l; show(i || 0); el.classList.add('on'); el.querySelector('.pf-x').focus(); }, isOpen: () => el.classList.contains('on') };
})();

// Flipbook of the Bavraa Maan animation test inside a container element
PF.flip = box => {
  const fr = [0,1,2,3,4,5,6,7].map(i => { const im = new Image(); im.src = PF.src('leaf'+i); im.alt = i ? '' : 'Bavraa Maan animation test: a leaf falls past a warning sign'; im.className = 'pf-fr'; box.appendChild(im); return im; });
  let f = 0; fr[0].classList.add('on');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tick = () => { if (!box.isConnected) return; fr[f].classList.remove('on'); f = (f + 1) % fr.length; fr[f].classList.add('on'); setTimeout(tick, f === 0 ? 1200 : f === fr.length - 1 ? 700 : 170); };
  setTimeout(tick, 1200);
};

// Shared HTML snippets (each site styles .pf-* classes itself)
PF.linksHTML = () => `<div class="pf-links">${PF.links.map(([n,u])=>`<a class="pf-link" href="${u}">${PF.esc(n)}</a>`).join('')}</div><p class="pf-mail">Email: <a href="mailto:${PF.email}">${PF.esc(PF.email)}</a></p>`;
PF.skillsHTML = () => PF.skillGroups.map(([g,l])=>`<div class="pf-sg"><b>${PF.esc(g)}</b><span>${l.map(PF.esc).join(', ')}</span></div>`).join('');
PF.chips = (arr, cls='tag') => arr.map(t=>`<span class="${cls}">${PF.esc(t)}</span>`).join('');

// Shared drawer content builders (sites style the pf-* classes)
PF.projHTML = (p, opts={}) => `${opts.kicker&&p.kind==='game'?`<p class="pf-kick">Game artist internship · Make Things Simple Solutions</p>`:''}${p.logline?`<div class="pf-lg"><b>Logline:</b> ${PF.esc(p.logline)}</div>`:''}<p>${PF.esc(p.text)}</p><div class="pf-tags">${PF.chips(p.tags,'pf-tag')}</div>${p.flip?'<div class="pf-flip" data-flip></div>':''}<div class="pf-gal${p.fit?' fit':''}">${p.imgs.map((m,j)=>`<button data-p="${p.id}" data-j="${j}"${j===0&&p.imgs.length%2?' class="wide"':''}><img src="${PF.src(m[0])}" alt="${PF.esc(m[1])}" loading="lazy"></button>`).join('')}</div>`;
PF.aboutHTML = () => `<div class="pf-me"><img src="img/anju.webp" alt="Anjali's self-portrait holding a sign: Hi, meet me! Anjali (Anju)"><div><b>Anjali Shukla</b><span>${PF.esc(PF.study)}</span></div></div><div class="pf-lg"><b>Why me?</b> ${PF.esc(PF.about)}</div><p>${PF.esc(PF.intern)}.</p><h3 class="pf-h">Skills</h3>${PF.skillsHTML()}<h3 class="pf-h">Software</h3><div class="pf-tags">${PF.chips(PF.tools,'pf-tag')}</div><h3 class="pf-h">When I'm not drawing</h3><div class="pf-tags">${PF.chips(PF.hobbies,'pf-tag')}</div><button class="pf-btn" data-cv>View my CV</button>`;
PF.contactHTML = (hello='Thanks for stopping by!') => `<p class="pf-big">${PF.esc(hello)}</p><p>I'm open to game art, concept art, animation and illustration work. Looking forward to working with you :)</p>${PF.linksHTML()}<p class="pf-small">© 2026 Anjali Shukla. All artwork is my own.</p>`;
PF.filmsHTML = () => `<p>Pre-production work from my animation coursework: writing a story, designing its characters and world, then boarding and testing it.</p><div class="pf-tabs" role="tablist">${['bavraa','mr','annie'].map(k=>`<button role="tab" data-film="${k}">${PF.esc(PF.byId[k].title)}</button>`).join('')}</div><div class="pf-fbody"></div>`;
PF.wire = (root, film) => {
  root.querySelectorAll('[data-flip]').forEach(f=>{ if(!f.dataset.wired){ f.dataset.wired=1; PF.flip(f); } });
  const tabs = root.querySelectorAll('.pf-tabs [data-film]');
  if (tabs.length) {
    const show = k => { root.querySelector('.pf-fbody').innerHTML = PF.projHTML(PF.byId[k]); tabs.forEach(t=>t.setAttribute('aria-selected', t.dataset.film===k)); PF.wire(root.querySelector('.pf-fbody')); };
    tabs.forEach(t=>t.onclick=()=>show(t.dataset.film)); show(film||'bavraa');
  }
};
document.addEventListener('click', e => {
  const g = e.target.closest('.pf-gal button'); if (g) { PF.lb.open(PF.byId[g.dataset.p].imgs, +g.dataset.j); return; }
  if (e.target.closest('[data-cv]')) PF.lb.open(PF.cv, 0);
});
