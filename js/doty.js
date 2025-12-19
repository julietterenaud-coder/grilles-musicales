

function preload(){

   
}



function setup() {
 createCanvas(windowWidth, windowHeight);
 //background(250,250,250);
 colorMode(HSL);
 
    
 }




function draw() {
     background(2,25,20);
    for (let x = 0; x <width; x+=50) {
    for (let y = 0; y <height; y+=50) {
    fill(random(210),random(210),random(225),random(225),200);
    noStroke();
let color = noise(x+y+frameCount*0.01)*50;

 let s = noise(x*y+frameCount*0.01 )*80;
    ellipse(x,y,s);
    //text('jacquemoud',x,y);
    }}
 
}