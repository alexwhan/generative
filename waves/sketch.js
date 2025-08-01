function setup() {
  createCanvas(800, 800);

  nVertical = 15;
  nHorizontal = 20;
  overlap = 0;
}


function draw() {
  background(255);

  stroke(0);
  strokeWeight(2);
  noFill();

 
  for (let y = 0; y < nVertical; y++) {
    
    let amplitude = overlap + height / nVertical / 2;
    let frequency = width / nHorizontal;
    let yStart = (height / nVertical) * y;
    
    
    beginShape();

    for (let x = 0; x < width; x++) {
      // beginShape();

      vertex(x, ((x / width * 2) * amplitude * (sin(x * TWO_PI / frequency)) + yStart));

      lerp()

      // endShape();

    }

    endShape();
  }
  

  noLoop();
}
