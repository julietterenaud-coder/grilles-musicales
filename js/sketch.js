//paramétrer la grille
let affichage2 = false;
let affichage3 = false;
let affichage4 = false;
let grille = 30;
let marge = 10;
let sound, amp,timeCode;
let affichage1 = false;
let temps =0;
 let lissage = 0.1;
 let video;
 let speed = 0.5;
 ; //ralentir la vitesse de variation de la grille
//niveau de détail de la grille
let zoom = 0.002;
function preload(){
  sound = loadSound('sound/hide_cs01_slowed.mp3')
}
function setup() {
    //colorMode(HSL)
    createCanvas(windowWidth, windowHeight);
    amp = new p5.Amplitude();
    video = createVideo('img/Design sans titre.mp4')
   // video = createVideo('img/ll.gif')
    video.volume(0)
    video.hide()
    video.loop()
    video.speed(speed)
}
//lecture de la musique
function mousePressed(){
 print(timeCode)//impression du time code1
 let lecture = sound.isPlaying();
 if(lecture == false){
      sound.play()
 }    
}
function draw() {
	if(sound.isPlaying){
		timeCode = sound.currentTime(); ///time code actuel de la musique
	}
   background(0,0,0)
  //
     let level = amp.getLevel();
  // Affiche la vidéo en arrière-plan, taille variable selon l'amplitude
  let scaleFactor = map(level, 0.06, 0.30, 0.07, 0.06); // Ajuste ces valeurs
  image(video, windowWidth/2, windowHeight/2, windowWidth * scaleFactor, windowHeight * scaleFactor);

  // --- Dessine les grilles ---
  grille2(level); // Passe level à grille2 pour l'utiliser
  if (affichage1) grille3(level);
  if (affichage2) grille4();
  if (affichage3) grille1();
  if (affichage4) grille5();

  // Incrémente le temps pour le bruit
  temps += 0.01;
    
  // grille4 ();   
}
function keyPressed(){
   if(key=='1'){
     affichage1 = !affichage1
   }
  if(key=='2'){
    affichage2 = !affichage2
  }
    if(key=='3'){
      affichage3 = !affichage3
    }
    if(key=='4'){
      affichage4 = !affichage4
    }
   }

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
///Une fonction = un effet avec une structure similaire
function grille1(){
//image(video,1,1)
      for (let x = marge; x < width-marge; x+=grille) {
        for (let y = marge; y < height-marge; y+=grille) {
            let paramX = x*zoom;
            let paramY = y*zoom;
      let noise3d = noise(paramX,paramY,temps*0.2)*150
      noStroke()
      rectMode(CENTER)
      push()
      translate(x,y)
      rotate(noise3d)
	    fill(0,noise3d,noise3d,noise3d*2)
	    ellipse(10,100,grille/2)
      pop()
      }
   }}
 
function grille2(){
  //image(video,windowWidth/2,windowHeight/2,windowWidth*0.06,windowHeight*0.06)
    let ecart = 100// modifier cette variable pour avoir de plus grandes variations
let level = amp.getLevel();
   temps+=level*0.02;
  // background(255)
 for (let y = marge; y <height-marge; y+=grille) {
    beginShape()
    strokeWeight(10)
     noStroke()
     //stroke(0)
     //fill(0)
    for (let x = marge; x<width-marge; x+=grille) {
       fill(level,60,200,60)
      
      
       let paramX=x*zoom;
       let paramY =y*zoom;
       let noise3d = noise(paramX,paramY,temps)//obtenir des valeurs négatives et positives
       noise3d = map(noise3d,0,1,-ecart,ecart)
    
      
     if(noise3d>0.5 || x>width-grille-marge-0.5 || x==marge){
            vertex(x,y+noise3d)// desssiner chaque points de la ligne
     }
     }
     endShape()
 }
 
}
function grille3(){
    
 
    let ecart = 500// modifier cette variable pour avoir de plus grandes variations
let level = amp.getLevel();
   temps+=level*0.1;
  // background(255)
 for (let y = marge; y <height-marge; y+=grille) {
    beginShape()
    strokeWeight(20,20,100,20)
    // noStroke
     //stroke(0)
     //fill(0)
    for (let x = marge; x<width-marge; x+=grille) {
       fill(10,60,200,60)
      
      
       let paramX=x*noise(frameCount*0.002)*0.01;
       let paramY =y*noise(frameCount*0.002)*0.01;
      //  let paramX=x*zoom
      //  let paramY =y*zoom
       let noise3d = noise(paramX,paramY,temps)//obtenir des valeurs négatives et positives
       noise3d = map(noise3d,0,1,-ecart,ecart)
      
     if(noise3d>0.5 || x>width-grille-marge-0.5 || x==marge){
            vertex(x,y+noise3d)// desssiner chaque points de la ligne
     }
     }
     endShape()
 }
}
 function grille4(){
//image(video,windowWidth/2,windowHeight/2,windowWidth*0.06,windowHeight*0.06);
 for (let x = marge; x < width-marge; x+=grille) {
        for (let y = marge; y < height-marge; y+=grille) {
            let paramX = x*zoom;
            let paramY = y*zoom;
      let noise3d = noise(paramX/2,paramY/2,temps*1)*150
      rectMode(CENTER)
      push()
      translate(x,y)
      rotate(noise3d)
	    fill(noise3d,60,60)
	    square(10,10,grille)
      pop()
      }
   }}
  function grille5(){
    for (let x = marge; x < width-marge; x+=grille) {
        for (let y = marge; y < height-marge; y+=grille) {
            let paramX = x*zoom;
            let paramY = y*zoom;
      let noise3d = noise(paramX,paramY,temps*0.9)*150;
   noStroke(0);
    square(x,y,noise3d/2);
   fill(100,20,100,noise3d);
   // text('jacquemoud',x,y);
    }}
 
  }