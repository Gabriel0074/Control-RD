let dados=JSON.parse(localStorage.getItem('dados')||'[]');
let chart;

function money(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}

function render(){
let r=0,d=0;
dados.forEach(x=>x.tipo==='receita'?r+=+x.valor:d+=+x.valor);
document.getElementById('receitas').innerText=money(r);
document.getElementById('despesas').innerText=money(d);
document.getElementById('saldo').innerText=money(r-d);

let tbody=document.getElementById('lista');
tbody.innerHTML='';
dados.forEach(x=>tbody.innerHTML+=`<tr><td>${x.desc}</td><td>${x.tipo}</td><td>${money(+x.valor)}</td></tr>`);

const ctx=document.getElementById('grafico');
if(chart) chart.destroy();
chart=new Chart(ctx,{type:'doughnut',data:{labels:['Receitas','Despesas'],datasets:[{data:[r,d]}]}});
localStorage.setItem('dados',JSON.stringify(dados));
}

function add(){
dados.push({desc:desc.value,valor:valor.value,tipo:tipo.value});
render();
}

render();
