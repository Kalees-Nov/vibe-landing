// Get the canvas & context
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

// Match canvas to screen size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Create particles array
const particles = [];
for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * canvas.width,  // Random X position
    y: Math.random() * canvas.height, // Random Y position
    radius: Math.random() * 3,        // Circle size
    dx: (Math.random() - 0.5) * 1,     // X movement speed
    dy: (Math.random() - 0.5) * 1      // Y movement speed
  });
}

// Draw and move particles
function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear previous frame
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'; // White with transparency

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });

  requestAnimationFrame(drawParticles); // Repeat forever
}

// GSAP animations
gsap.to(".overlay", { opacity: 1, y: -20, duration: 2, ease: "power2.out" });
gsap.from(".overlay h1", { opacity: 0, y: 50, duration: 1, delay: 0.5 });
gsap.from(".overlay p", { opacity: 0, y: 30, duration: 1, delay: 1 });

// Resize canvas when window changes
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Start particle animation
drawParticles();
