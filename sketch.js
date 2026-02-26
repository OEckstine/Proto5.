let myFont;

const phrase = "Love Me?";
let fontSize = 70;

let state = "idle"; 
let chars = [];

let phraseX, phraseY;

function preload() {
  myFont = loadFont("SourceSans3-BoldItalic.ttf");
}

function setup() {
  createCanvas(600, 600);
  textFont(myFont);
  textSize(fontSize);
  textAlign(LEFT, BASELINE);
  noStroke();

  centerPhrase();
}

function centerPhrase() {
  const w = textWidth(phrase);
  phraseX = (width - w) / 2;
  phraseY = height / 2;
}

function draw() {
  background(145, 22, 13);
  fill(255);

  if (state === "idle") {
    text(phrase, phraseX, phraseY);
  } else {
    for (const p of chars) {
      p.vy += 0.4; 
      p.x += p.vx;
      p.y += p.vy;

      if (p.y > height - 10) {
        p.y = height - 10;
        p.vy *= -0.7;
        p.vx *= 0.95;
      }

      text(p.ch, p.x, p.y);
    }
  }
}

function mousePressed() {
  if (state === "idle") {
    explodePhrase();
    state = "exploded";
  } else {
    chars = [];
    state = "idle";
  }
}

function explodePhrase() {
  chars = [];

  let xCursor = phraseX;

  for (let i = 0; i < phrase.length; i++) {
    const ch = phrase[i];
    const cw = textWidth(ch);

    const angle = random(TWO_PI);
    const speed = random(5, 12);

    const vx = cos(angle) * speed;
    const vy = sin(angle) * speed;

    chars.push({
      ch: ch,
      x: xCursor,
      y: phraseY,
      vx: vx,
      vy: vy
    });

    xCursor += cw;
  }
}