// Replace the sample entries with her real artwork, filenames and descriptions.
const artworks = [
  {title:'Things that bloom',category:'Illustration',image:'assets/bloom.svg',description:'A little celebration of growing at your own pace.'},
  {title:'Sunny side up',category:'Painting',image:'assets/sun.svg',description:'A daydream about warm afternoons and bright skies.'},
  {title:'A little love',category:'Sketch',image:'assets/love.svg',description:'A playful collection of hearts, lines and tiny thoughts.'},
  {title:'Peachy skies',category:'Painting',image:'assets/sky.svg',description:'Soft colours and shapes inspired by the end of a summer day.'},
  {title:'Strawberry daydream',category:'Illustration',image:'assets/berry.svg',description:'Something sweet, a little silly and full of colour.'},
  {title:'Little moon',category:'Sketch',image:'assets/moon.svg',description:'A quiet little sketch for the night-time thinkers.'}
];
const pages = [...document.querySelectorAll('[data-page]')];
const navigation = [...document.querySelectorAll('[data-nav]')];
function navigate(){
  let page = location.hash.slice(1);
  if(!['home','gallery','about'].includes(page)) page='home';
  pages.forEach(el=>el.hidden=el.dataset.page!==page);
  navigation.forEach(el=>el.dataset.nav===page?el.setAttribute('aria-current','page'):el.removeAttribute('aria-current'));
  document.title=({home:'Home',gallery:'My art',about:'About me'})[page]+' — Made of Daydreams';
  if(location.hash!=='#main') window.scrollTo(0,0);
}
window.addEventListener('hashchange',navigate);navigate();
const dialog=document.getElementById('artDialog');
function showArt(art){
  document.getElementById('artImage').src=art.image;
  document.getElementById('artImage').alt=art.title;
  document.getElementById('artTitle').textContent=art.title;
  document.getElementById('artCategory').textContent=art.category;
  document.getElementById('artDescription').textContent=art.description;
  dialog.showModal();
}
dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function renderArt(element,items){
  element.replaceChildren();
  items.forEach(art=>{
    const button=document.createElement('button');button.className='art-card';button.type='button';button.setAttribute('aria-label','View '+art.title);
    const img=document.createElement('img');img.src=art.image;img.alt=art.title;img.loading='lazy';
    const meta=document.createElement('span');meta.className='art-meta';
    const title=document.createElement('strong');title.textContent=art.title;
    const category=document.createElement('small');category.textContent=art.category+' ↗';
    meta.append(title,category);button.append(img,meta);button.addEventListener('click',()=>showArt(art));element.append(button);
  });
}
renderArt(document.getElementById('featuredGrid'),artworks.slice(0,3));
renderArt(document.getElementById('galleryGrid'),artworks);
const filters=[...document.querySelectorAll('[data-filter]')];
filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
  renderArt(document.getElementById('galleryGrid'),artworks.filter(a=>btn.dataset.filter==='All'||a.category===btn.dataset.filter));
}));
const themePanel=document.getElementById('themePanel'),themeToggle=document.getElementById('themeToggle');
const choices=[...document.querySelectorAll('[data-theme-choice]')];
function setTheme(theme){
  if(!['scrapbook','pop','soft'].includes(theme))theme='scrapbook';
  document.documentElement.dataset.theme=theme;
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===theme)));
  try{localStorage.setItem('daydream-theme',theme)}catch(e){}
}
let initial='scrapbook';try{initial=localStorage.getItem('daydream-theme')||initial}catch(e){}setTheme(initial);
function setPanel(open){themePanel.hidden=!open;themeToggle.setAttribute('aria-expanded',String(open));}
themeToggle.addEventListener('click',()=>setPanel(themePanel.hidden));
choices.forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.themeChoice)));
document.addEventListener('click',e=>{if(!themePanel.hidden&&!themePanel.contains(e.target)&&!themeToggle.contains(e.target))setPanel(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!themePanel.hidden){setPanel(false);themeToggle.focus()}});
