let rows = 30;
let cols = 30;
let circleSize = 15;

let randomVals1 = [];
let randomVals2 = [];

function setup() {
  createCanvas(800, 800);
  
  for (let i = 0; i < cols; i++) {
    randomVals1[i] = [];
    randomVals2[i] = [];
    for (let j = 0; j < rows; j++) {
      let startAngle = random(0, 2 * PI);
      // randomVals1[i][j] = startAngle + random(0, 2 * PI);
      // randomVals2[i][j] = startAngle +PI/random(1, 10);
    }
  }
  
}


function draw() {
  background(220);
  
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = (i + 0.5) * width / cols;
      let y = (j + 0.5) * height / rows;
      
      for (let k = 0; k < 3; k++) {
        let wh = width / (cols + 5);
        let strokeVal = wh / 10;
        let r = wh - (k * 2 * strokeVal)
        stroke(k* 50, k*75 + 40, k * 90 + 50);
        strokeWeight(strokeVal);
      noFill();
      
        let startAngle = random(0, 2 * PI);

      arc(x, y, r, r,
        startAngle,
        startAngle + random(0, 2 * PI)
      );
      }
      
      
      

      noLoop();
    }
  }
}
