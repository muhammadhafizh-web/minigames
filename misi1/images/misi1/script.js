let poin=0, waktu, timerInterval, hint=2;

function startMisi(misi, durasi, bendaList, storageKey){
  poin = 0; waktu = durasi;
  let daftar = document.getElementById("daftarBenda");
  let gameArea = document.getElementById("gameArea");

  bendaList.forEach(b=>{
    let item = document.createElement("p");
    item.id = "list-"+b.name;
    item.innerText = b.name;
    daftar.appendChild(item);

    let img = document.createElement("img");
    img.src = b.img;
    img.style.top = Math.random()*400+"px";
    img.style.left = Math.random()*600+"px";
    img.onclick = ()=>ambilBenda(b, item, storageKey, img);
    gameArea.appendChild(img);
  });

  timerInterval = setInterval(()=>{
    waktu--;
    document.getElementById("timer").innerText = formatWaktu(waktu);
    if(waktu<=0) selesaiMisi(storageKey);
  },1000);
}

function ambilBenda(benda, item, storageKey, img){
  if(!item.classList.contains("found")){
    poin++;
    item.classList.add("found");
    item.innerText = benda.name+" ✓";
    document.getElementById("poin").innerText = poin;
    img.style.display="none";
    if(poin===document.querySelectorAll("#daftarBenda p").length){
      selesaiMisi(storageKey);
    }
  }
}

function selesaiMisi(storageKey){
  clearInterval(timerInterval);
  localStorage.setItem(storageKey, poin);
  document.getElementById("nextBtn").style.display = "block";
}

function formatWaktu(sec){
  let m = Math.floor(sec/60), s = sec%60;
  return (m<10?"0"+m:m)+":"+(s<10?"0"+s:s);
}
function nextMisi(url){ window.location.href = url; }

function gunakanHint(){
  if(hint>0){
    alert("Hint: Ada benda tersembunyi di sekitar layar!");
    hint--;
    document.getElementById("hintBtn").innerText = "Hint ("+hint+")";
  }
}

// ================== KLASIFIKASI ==================
function startKlasifikasi(durasi){
  waktu=durasi; poin=0;
  let bendaSemua=[
    {name:"Pensil", magnet:false, img:"images/benda/pensil.png"},
    {name:"Buku", magnet:false, img:"images/benda/buku.png"},
    {name:"Gunting", magnet:true, img:"images/benda/gunting.png"},
    {name:"Botol", magnet:false, img:"images/benda/botol.png"},
    {name:"Paper Klip", magnet:true, img:"images/benda/paper_klip.png"},
    {name:"Paku", magnet:true, img:"images/benda/paku.png"},
    {name:"Kunci", magnet:true, img:"images/benda/kunci.png"},
    {name:"Sendok", magnet:true, img:"images/benda/sendok.png"},
    {name:"Sisir", magnet:false, img:"images/benda/sisir.png"},
    {name:"Gelas", magnet:false, img:"images/benda/gelas.png"}
  ];
  let area=document.getElementById("itemsArea");
  bendaSemua.forEach(b=>{
    let img=document.createElement("img");
    img.src=b.img;
    img.draggable=true;
    img.dataset.magnet=b.magnet;
    img.ondragstart=e=>{e.dataTransfer.setData("magnet", b.magnet); e.dataTransfer.setData("id", b.img);};
    area.appendChild(img);
  });

  document.querySelectorAll(".dropzone").forEach(z=>{
    z.ondragover=e=>e.preventDefault();
    z.ondrop=e=>{
      e.preventDefault();
      let magnet=e.dataTransfer.getData("magnet")==="true";
      let id=e.dataTransfer.getData("id");
      if((z.id==="fero" && magnet)||(z.id==="nonfero" && !magnet)){
        poin++;
      }
      let img=document.querySelector("img[src='"+id+"']");
      if(img) img.remove();
      if(document.querySelectorAll("#itemsArea img").length===0){
        selesaiKlasifikasi();
      }
    };
  });

  timerInterval=setInterval(()=>{
    waktu--;
    document.getElementById("timer").innerText=formatWaktu(waktu);
    if(waktu<=0) selesaiKlasifikasi();
  },1000);
}

function selesaiKlasifikasi(){
  clearInterval(timerInterval);
  localStorage.setItem("poinKlasifikasi", poin);
  document.getElementById("nextBtn").style.display="block";
}
function randomizeItems(){
  const daftarWidth = document.getElementById("daftarBenda").offsetWidth + 20; // margin sedikit
  const daftarHeight = 0; // kalau mau vertical, bisa abaikan

  document.querySelectorAll(".item").forEach(item=>{
    let x = Math.random() * (window.innerWidth - daftarWidth - 120) + daftarWidth; 
    let y = Math.random() * (window.innerHeight - 200) + 80;
    item.style.left = x+"px";
    item.style.top = y+"px";
  });
}
