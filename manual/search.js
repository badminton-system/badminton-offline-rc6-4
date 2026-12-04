
const input=document.querySelector('#query');
const results=document.querySelector('#search-results');
const count=document.querySelector('#search-count');
const normalize=value=>value.normalize('NFKC').toLocaleLowerCase('ja').replace(/\s+/g,' ').trim();
const articles=[...document.querySelectorAll('article')].map(el=>({id:el.id,title:el.querySelector('h2').textContent,text:normalize(el.textContent)}));
input.addEventListener('input',()=>{
 const terms=normalize(input.value).split(' ').filter(Boolean);
 const matches=terms.length?articles.filter(a=>terms.every(term=>a.text.includes(term))):[];
 results.replaceChildren(...matches.map(a=>{
  const row=document.createElement('li'),link=document.createElement('a');
  link.href='#'+a.id;link.textContent=a.title;row.append(link);return row;
 }));
 count.textContent=terms.length?matches.length+'件':'';
});
