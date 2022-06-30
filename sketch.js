let socket = io();

let btnX1;
let btnX2;
let btnY;
let btnRadius;
let number;

function setup() {
  createCanvas(windowWidth, windowHeight);
  init();
  
  number = 0;
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
  init();
}

function init(){
  btnX1 = width*0.5 - 150;
  btnX2 = width*0.5 + 150;
  btnY = height*0.5;
  btnRadius = 50;
}

function draw() {
  background(0);
  
  fill(255);
  textSize(200);
  textAlign(CENTER,CENTER);
  text(number,width*0.5,height*0.5+20);
  
  push();
    translate(btnX1,btnY);
    stroke(255);
    strokeWeight(2);
    noFill();
    ellipse(0,0,btnRadius*2,btnRadius*2);
    triangle(
      -20,0,
      10,-20,
      10,20
    );
  pop();
  
  push();
    translate(btnX2,btnY);
    stroke(255);
    strokeWeight(2);
    noFill();
    ellipse(0,0,btnRadius*2,btnRadius*2);
    triangle(
      20,0,
      -10,-20,
      -10,20
    );
  pop();
}

function mousePressed(){
  
  // 왼쪽 버튼
  if(dist(mouseX,mouseY,btnX1,btnY)<btnRadius){
    number = number - 1;
    if(number < 0){
       number = 0;
    }
    socket.emit("value", number);
  }
  
  // 오른쪽 버튼
  if(dist(mouseX,mouseY,btnX2,btnY)<btnRadius){
    number = number + 1;
    if(number > 9){
       number = 9;
    }
    socket.emit("value", number);
  }
  
}