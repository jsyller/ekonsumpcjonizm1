let buttons = [];
let dodanoImg;
let dodano = false;

let czas = -1;
let y = 300;

let font;

let produkty = [];

let nazwy = ['BLUZA', 'JEANSY', 'KURTKA SKÓRZANA', 'PŁASZCZ', 'SANDAŁY', 'SKÓRZANE MOKASYNY', 'JEANS SHORTY', 'SHORTY', 'SUKIENKA', 'TOP', 'TORBA', 'KOSZULKA'];

let skutki = ['14 kg CO₂, 50 litrów wody, toksyczny klej','33,4 kg CO₂, 3 781 litrów wody, barwniki','45 kg CO₂, 2 500 litrów wody, PFAS (wieczne chemikalia)', '7 kg CO₂, 2 700 litrów wody, pestycydy', '28,64 kg CO₂, 2 000 litrów wody, metale ciężkie', '15 g CO₂, 1 litr wody, ropa naftowa', '13 kg CO₂, 600 litrów wody, toksyczność galwaniczna', '5,5 kg CO₂, 700 litrów wody, rakotwórcze opary', '110 kg CO₂, 14 000 litrów wody, rakotwórczy chrom', '15 kg CO₂, 3 000 litrów wody, formaldehyd','110 kg CO₂, 14 000 litrów wody, rakotwórczy chrom', '33,4 kg CO₂, 3 781 litrów wody, barwniki'];

let ceny = ['159.99zł', '189.99zł', '479.99zł', '225.99zł', '99.99zł', '115.99zł', '119.99zł', '99.99zł', '139.99zł', '79.99zł', '119.99zł', '59.99zł'];

let wybranyProdukt = 0;
let koszyk = [];
let koszyk2 = [];
let kosz = false;


let showGif = false;

function preload(){
  
  produkty[0] = loadImage('bluza.png');
  produkty[1] = loadImage('jeansy.png');
  produkty[2] = loadImage('kurtka.png');
  produkty[3] = loadImage('plaszcz.png');
  produkty[4] = loadImage('sandal.png');
  produkty[5] = loadImage('skorzane mokasyny.png');
  produkty[6] = loadImage('spodenki jeans.png');
  produkty[7] = loadImage('spodenki materialowe.png');
  produkty[8] = loadImage('sukienka.png');
  produkty[9] = loadImage('top navy.png');
  produkty[10] = loadImage('torba.png');
  produkty[11] = loadImage('tshirt blue.png');
  
  dodanoImg = loadImage('dodanodokoszyka.jpg');
  elmo = loadImage('climatechange-global-warming.gif');
  realizacja = loadImage('realizacja.jpg', 'w trakcie');
  
}


function setup() {
  createCanvas(4096, 5000);
  imageMode(CENTER);

  font = loadFont('Inter_24pt-ExtraLight.ttf');
  textFont(font);  
  textSize(55);

  zrealizuj = createImg('zrealizuj.jpg', 'przycisk zrealizuj');
  zrealizuj.position(-1000, -1000);
  
  for(let i=0; i<12; i++){
    buttons[i] = createImg('dodaj.jpg', 'przycisk dodaj' + (i+1));
    buttons[i].position(1800, i*400+330);
    buttons[i].mousePressed(() => popup(i));
  }
  
  myImg = createImg('pasek2.jpg','pasek');
  myImg.position(0, 0);
  myImg.style('position','fixed');  
  
  mojKoszyk = createImg('koszyk.jpg', 'moj koszyk');
  mojKoszyk.position(3500, 55);
  mojKoszyk.style('position', 'fixed');
  mojKoszyk.mousePressed(dokoszyka);
}


function popup(indeks){
  dodano = true;
  
  setTimeout(function(){
    dodano = false;
  }, 3000)
  
  wybranyProdukt = indeks;
  
  y = mouseY;
  
  let nazwa = nazwy[wybranyProdukt];
  let skutek = skutki[wybranyProdukt];

  koszyk.push(nazwa);
  koszyk2.push(skutek);
  print(koszyk);
  print(koszyk2);
}


function dokoszyka(){
  kosz = true;
}

function gif(){
  showGif = true;
}

function draw() {
  background(250);
  
  if(kosz==true){
    for(let i=0; i<12; i++){
      buttons[i].position(-100, -100);
    }
    stroke(5);
    fill('#ffffff');
    rect(80, 330, width-160, 4600);
    
    zrealizuj.position( width-1600, 1700);
    zrealizuj.mousePressed(gif);
   
    for (let i = 0; i < koszyk.length; i++) {
      textAlign(LEFT, TOP);
      fill('#000000');
      text(koszyk[i], 200, 500 + i * 200);
      fill('#d90000');
      text('-->' + koszyk2[i], 225, 600 + i*200);
    }

    if(showGif){
      image(elmo, width-1000, 1000, 1205, 900);
      zrealizuj.position(-1000, -1000);
      image(realizacja, width-1000, 1700);
      fill('#000000');
      text('Dzięki, że razem z wielkimi korporacjami wspierasz ocieplenie klimatu!', width-1850, 1800);
      text('To dla nas gwarancja na ciepłe wakacje :)', width-1850, 1900);
    }
    
  }else{
    
    for(let i=0; i<12; i++){
      image(produkty[i], 250, i*400+400, 275, 358);
      text(nazwy[i], 500, i*400+400);
      text(ceny[i], 1400, i*400+400);
    }
  }
  
  if(dodano){
    image(dodanoImg, 2700, y);
  }
  
}

