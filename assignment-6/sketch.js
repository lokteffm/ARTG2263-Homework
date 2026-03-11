// Prototyping with Code
// Morgan Lokteff
// lokteff.m@northeastern.edu
// Assignment 6
// Draw: Click+drag | Erase: Hold E | Change size: +/- | Clear: C | Save: S
let brushSize = 30;
let hue = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100);
  background(0, 0, 95); 
}

function draw() {
  hue = (hue + 1) % 360;

  if (mouseIsPressed) {
    if (keyIsDown(69)) {
      noStroke();
      fill(0, 0, 95);
      circle(mouseX, mouseY, brushSize * 2);
    } else {
      drawStar(mouseX, mouseY, brushSize / 2, brushSize, 5);
    }
  }

  noStroke();
  fill(0, 0, 20, 150);
  rect(0, height - 30, width, 30);
  fill(0, 0, 95);
  textSize(13);
  textAlign(LEFT, CENTER);
  text("Draw: click+drag      Erase: hold E      Size: + / -      Clear: C      Save: S", 10, height - 15);
}

function drawStar(x, y, r1, r2, points) {
  fill(hue, 40, 100);
  stroke(hue, 50, 85);
  strokeWeight(1);

  let angle = TWO_PI / points;
  beginShape();
  for (let i = 0; i < points * 2; i++) {
    let r = (i % 2 === 0) ? r2 : r1;
    let a = angle * i / 2 - HALF_PI;
    vertex(x + cos(a) * r, y + sin(a) * r);
  }
  endShape(CLOSE);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('my_drawing', 'png');
  }
  if (key === 'c' || key === 'C') {
    background(0, 0, 95);
  }
  if (key === '+' || key === '=') {
    brushSize = brushSize + 5;
  }
  if (key === '-') {
    brushSize = max(10, brushSize - 5);
  }
}