// Prototyping with Code
// Morgan Lokteff
// lokteff.m@northeastern.edu
// Assignment 5
// Lovely Screensaver
let hearts = [];
let stars  = [];
let timer = 0;
//setup
function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();

  for (let i = 0; i < 20; i++) {
    hearts.push( makeHeart(true) ); 
  }
  
  for (let i = 0; i < 35; i++) {
    stars.push( makeStar() );
  }
}
function draw() {
  background(255); // white
  timer++;        

  drawAllStars();
  drawAllHearts();
  drawClock();
}
//hearts
function makeHeart(randomStart) {
  return {
    x:     random(width),                               
    y:     randomStart ? random(height) : height + 40,  
    size:  random(width * 0.02, width * 0.055),         
    speed: random(0.4, 1.0) * (height / 600),           
  };
}

function drawAllHearts() {
  for (let i = 0; i < hearts.length; i++) {
    let h = hearts[i];
    h.y -= h.speed;
    fill(255, 182, 193, 200);
    drawHeartShape(h.x, h.y, h.size);
    if (h.y < -h.size * 2) {
      hearts[i] = makeHeart(false);
    }
  }
}
//stars
function makeStar() {
  return {
    x:     random(width),
    y:     random(height),
    size:  random(width * 0.01, width * 0.025),
    phase: random(TWO_PI), 
  };
}

function drawAllStars() {
  for (let s of stars) {
    s.phase += 0.04;
    let sz = s.size * (0.7 + 0.3 * sin(s.phase));

    fill(255, 180, 200, 180); //pink
    drawStarShape(s.x, s.y, sz);
  }
}

//clock
function drawClock() {
  let cx = width / 2;  
  let cy = height / 2; 
  let r  = min(width, height) * 0.18;
  noFill();
  stroke(255, 200, 210, 120);
  strokeWeight(r * 0.1);
  circle(cx, cy, r * 2);
  let sec = second()
  stroke(255, 160, 185, 220);
  arc(cx, cy, r * 2, r * 2,
      -HALF_PI,                       
      -HALF_PI + (sec / 60) * TWO_PI);   

//heart in center
  noStroke();
  fill(255, 182, 193, 230);
  drawHeartShape(cx, cy, r * 0.7);

//date and time
  noStroke();
  fill(220, 130, 160);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  textSize(r * 0.28);
  text(nf(month(), 2) + "/" + nf(day(), 2) + "/" + year(),  cx, cy + r * 1.35);

  textSize(r * 0.25);
  text(nf(hour(), 2) + ":" + nf(minute(), 2) + ":" + nf(second(), 2), cx, cy + r * 1.7);
}

//heart shape
function drawHeartShape(x, y, sz) {
  let s = sz * 0.028; // scale
  push();
  translate(x, y);
  beginShape();
  for (let a = 0; a < TWO_PI; a += 0.05) {
    let hx =  16 * pow(sin(a), 3);
    let hy = -(13 * cos(a) - 5 * cos(2*a) - 2 * cos(3*a) - cos(4*a));
    vertex(hx * s, hy * s);
  }
  endShape(CLOSE);
  pop();
}
//star shape
function drawStarShape(x, y, r) {
  let innerR = r * 0.4; 
  beginShape();
  for (let i = 0; i < 10; i++) {
    let angle = (i * PI / 5) - HALF_PI;
    let rad   = (i % 2 === 0) ? r : innerR; 
    vertex(x + cos(angle) * rad, y + sin(angle) * rad);
  }
  endShape(CLOSE);
}
