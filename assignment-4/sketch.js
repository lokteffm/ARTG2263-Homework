// Prototyping with Code
// Morgan Lokteff
// lokteff.m@northeastern.edu
// Assignment 4
// Valentines Pattern
function setup() {
  createCanvas(1024, 1024);
  noLoop();
}

// Make heart
function heart(x, y, s) {
  beginShape();
  vertex(x, y);
  bezierVertex(x - s / 2, y - s / 2, x - s, y + s / 4, x, y + s);
  bezierVertex(x + s, y + s / 4, x + s / 2, y - s / 2, x, y);
  endShape(CLOSE);
}

function draw() {
  background(255);
  noStroke();

  let cols = 8;
  let rows = 8;
  let W = width / cols;
  let H = height / rows;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let x = j * W + W / 2;
      let y = i * H + H / 2;

      // Gradient
      let rat = (i + j) / (rows + cols);

      if ((i + j) % 2 === 0) {
        // Heart
        let r = 255;
        let g = 200 - rat * 180;
        let b = 200 - rat * 180;
        fill(r, g, b);
        heart(x, y - 10, W * 0.6);
      } else {
        // Circle
        let r = 600 - rat * 100;
        let g = 230 - rat * 200;
        let b = 155;
        fill(r, g, b);
        ellipse(x, y, W * 0.5, H * 0.5);
      }
    }
  }
}
function keyPressed() {
if (key == 'S' || key == 's') {
saveCanvas("assignment[4]_pattern_lokteff_morgan");
}
}