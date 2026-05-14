const newYear = new Date("January 1, 2027 00:00:00").getTime();

const countdown = setInterval(function () {
  const now = new Date().getTime();
  const diff = newYear - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;

  if (diff < 0) {
    clearInterval(countdown);
    document.getElementById("timer").innerHTML = "🎉 გილოცავთ ახალ წელს! 🎉";
  }
}, 1000);




const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];
let particles = [];

// Firework Rocket
class Firework {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;

    this.targetY = Math.random() * canvas.height / 2;

    this.speed = 5 + Math.random() * 3;

    this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;

    this.exploded = false;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  update() {
    this.y -= this.speed;

    this.draw();

    // trail
    ctx.beginPath();
    ctx.arc(this.x, this.y + 10, 2, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();

    if (this.y <= this.targetY && !this.exploded) {
      this.explode();
      this.exploded = true;
    }
  }

  explode() {
    for (let i = 0; i < 100; i++) {
      particles.push(
        new Particle(
          this.x,
          this.y,
          this.color
        )
      );
    }
  }
}

// Explosion Particles
class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;

    const angle = Math.random() * Math.PI * 5;
    const speed = Math.random() * 10;

    this.velocity = {
      x: Math.cos(angle) * speed,
      y: Math.sin(angle) * speed
    };

    this.alpha = 1;
    this.gravity = 0.03;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;

    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();

    ctx.restore();
  }

  update() {
    this.x += this.velocity.x;
    this.y += this.velocity.y;

    this.velocity.y += this.gravity;

    this.alpha -= 0.01;

    this.draw();
  }
}

function animate() {
  requestAnimationFrame(animate);

  ctx.fillStyle = "rgba(0,0,0,0.15)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((firework, index) => {
    firework.update();

    if (firework.exploded) {
      fireworks.splice(index, 1);
    }
  });

  particles.forEach((particle, index) => {
    particle.update();

    if (particle.alpha <= 0) {
      particles.splice(index, 1);
    }
  });
}

// launch fireworks
setInterval(() => {
  fireworks.push(new Firework());
}, 700);

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});