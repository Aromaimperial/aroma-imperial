const perfumes = [
 {name:'9PM Night Out',category:'Hombre',family:'Dulce · Especiado',notes:'Aroma intenso para quienes disfrutan las fragancias con carácter.'},
 {name:'Hawas Fire',category:'Unisex',family:'Fresco · Especiado',notes:'Una opción llamativa para destacar en cualquier ocasión.'},
 {name:'Stronger With You',category:'Hombre',family:'Dulce · Amaderado',notes:'Cálido, envolvente y con personalidad.'},
 {name:'Sauvage Elixir',category:'Hombre',family:'Especiado · Amaderado',notes:'Un perfil intenso y elegante.'},
 {name:'Le Male Elixir',category:'Hombre',family:'Dulce · Avainillado',notes:'Cálido y seductor, ideal para la noche.'},
 {name:'Creed Aventus',category:'Hombre',family:'Afrutado · Amaderado',notes:'Un estilo elegante y versátil.'},
 {name:'Good Girl',category:'Mujer',family:'Dulce · Floral',notes:'Una fragancia femenina con carácter.'},
 {name:'Yara Candy',category:'Mujer',family:'Dulce · Afrutado',notes:'Un perfil divertido, goloso y juvenil.'},
 {name:'Valentino Donna Born in Roma',category:'Mujer',family:'Avainillado · Floral',notes:'Moderno, femenino y sofisticado.'},
 {name:'Erba Pura',category:'Unisex',family:'Afrutado · Cítrico',notes:'Una mezcla vibrante y llamativa.'},
 {name:'Baccarat Rouge',category:'Unisex',family:'Dulce · Ambarado',notes:'Un aroma distintivo y envolvente.'},
 {name:'Amber Oud Gold Edition',category:'Árabe',family:'Dulce · Ambarado',notes:'Una propuesta cálida de inspiración oriental.'},
 {name:'Khamrah Dukhan',category:'Árabe',family:'Ambarado · Especiado',notes:'Intenso, cálido y especiado.'},
 {name:'Nebras',category:'Árabe',family:'Avainillado · Dulce',notes:'Un perfil dulce y acogedor.'},
 {name:'Mayar',category:'Árabe',family:'Floral · Afrutado',notes:'Una alternativa femenina y luminosa.'},
 {name:'Club de Nuit Intense Man',category:'Hombre',family:'Afrutado · Amaderado',notes:'Un perfil marcado y elegante.'}
];
const grid=document.querySelector('#products'), search=document.querySelector('#search'), empty=document.querySelector('#empty');let active='Todos';
function render(){const q=search.value.trim().toLocaleLowerCase('es');const list=perfumes.filter(p=>(active==='Todos'||p.category===active)&&`${p.name} ${p.category} ${p.family}`.toLocaleLowerCase('es').includes(q));grid.innerHTML=list.map(p=>{const msg=encodeURIComponent(`Hola, estoy viendo el catálogo web de Aroma Imperial y me interesa ${p.name}. ¿Me pueden informar el precio y la disponibilidad?`);return `<article class="product"><div class="product-art" aria-label="Espacio reservado para fotografía de ${p.name}"><span>FOTOGRAFÍA DEL PRODUCTO</span></div><div class="meta">${p.category}</div><h3>${p.name}</h3><p class="notes">${p.family}<br>${p.notes}</p><a class="ask" href="https://wa.me/573126272909?text=${msg}" target="_blank" rel="noopener">CONSULTAR POR WHATSAPP ↗</a></article>`}).join('');empty.hidden=list.length>0;}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()}));search.addEventListener('input',render);document.querySelector('#year').textContent=new Date().getFullYear();render();
