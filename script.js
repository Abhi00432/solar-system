const galaxy = document.querySelector('.galaxy');

// Create 200 stars
for (let i = 0; i < 200; i++) {
  const star = document.createElement('div');
  star.className = 'star';

  const distance = Math.random() * 400 + 100;
  const duration = Math.random() * 50 + 30;
  const angle = Math.random() * 360;

  star.style.setProperty('--distance', `${distance}px`);
  star.style.left = '50%';
  star.style.top = '50%';
  star.style.transform = `rotate(${angle}deg) translateX(${distance}px)`;
  star.style.animationDuration = `${duration}s`;

  galaxy.appendChild(star);
}
for (let i = 0; i < 300; i++) {
  const star = document.createElement('div');
  star.className = 'star';

  const distance = Math.random() * 500 + 50;
  const duration = Math.random() * 60 + 20;
  const angle = Math.random() * 360;

  star.style.setProperty('--distance', `${distance}px`);
  star.style.left = '50%';
  star.style.top = '50%';
  star.style.transform = `rotate(${angle}deg) translateX(${distance}px)`;
  star.style.animationDuration = `${duration}s`;

  // Random glow boost
  if (Math.random() > 0.8) {
    star.style.boxShadow = '0 0 10px white, 0 0 30px lightblue';
    star.style.width = '3px';
    star.style.height = '3px';
  }

  galaxy.appendChild(star);
}
