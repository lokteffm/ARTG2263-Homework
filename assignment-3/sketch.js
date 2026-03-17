//Morgan Lokteff, lokteff.m@northeastern.edu, Prototyping with Code, lab 6
function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(190, 216, 230); // Pastel blue
  
  noStroke(); // Remove stroke
 fill(400, 230, 160); // Blonde color
  ellipse(300, 300, 230, 270);
   fill(190, 216, 230); // Pastel blue
  rect(180,360,250,120)
  fill(240); // Grey color
  // legs
  ellipse(260, 440, 35, 50);
  ellipse(340, 440, 35, 50);
   // Left ear
  triangle(210, 160, 210, 230, 290, 200);
  
  // Right ear
  triangle(390, 160, 390, 230, 310, 200);
   fill(255); // White color
  // Body
  ellipse(300, 370, 180, 160);
  
  // Head
  ellipse(300, 260, 200, 160);
  
  fill(240); // Grey color
  // arms
  ellipse(230, 360, 30, 60);
  ellipse(370, 360, 30, 60);
   fill(90); // black
  // Eyes
  ellipse(240, 275, 30, 25);
  ellipse(360, 275, 30, 25);
 fill(400, 230, 160); // Blonde color
   rect(195, 220, 25, 140); // Left piece
  rect(380, 220, 25, 140); // Right piece
  push();
   rotate(PI/-10);
  ellipse(180,280,120,70);
  pop();
  push();
  rotate(PI/10);
ellipse(395, 95, 120, 70);
  pop();
 
// mouth
  noFill();
  stroke(90);
  strokeWeight(2);
  arc(290, 280, 20, 30, 0, PI);
  arc(310, 280, 20, 30, 0, PI);
  
 // text
  fill(90);
  noStroke();
  textSize(20);
  textAlign(RIGHT, BOTTOM);
  text("Me as a Cat!", 590, 590);

}
