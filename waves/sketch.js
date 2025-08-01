function setup() {
  createCanvas(800, 800);
}


function draw() {
  background(255);

stroke(0);
strokeWeight(2);
noFill;

beginShape();

for (let x = 0; x < width; x++) {

  vertex(x, random(0, 200));
  
}

endShape();

noLoop();
}
