const introCard = document.getElementById('introCard');
const closeBtn = document.getElementById('closeIntroBtn');
const music = document.getElementById('bgMusic');
const emojiContainer = document.getElementById('emojiContainer');
const cardIcon = document.getElementById('cardIcon');
const clickHint = document.getElementById('clickHint');
const emojiTypes = ['🦇','💀','✨','💜','👻'];


function openCard() {
  introCard.classList.add('active');
  music.play();
}


closeBtn.addEventListener('click', () => {
  introCard.classList.remove('active');
});


cardIcon.addEventListener('click', openCard);
clickHint.addEventListener('click', openCard);


function createEmojiFromCard() {
  if (!introCard.classList.contains('active')) return;

  const emoji = document.createElement('div');
  emoji.classList.add('emoji');
  emoji.textContent = emojiTypes[Math.floor(Math.random() * emojiTypes.length)];

  
  const rect = introCard.getBoundingClientRect();
  emoji.style.top = `${rect.top + window.scrollY + rect.height/2}px`;
  emoji.style.left = `${rect.left + window.scrollX + rect.width/2}px`;

  emoji.style.setProperty('--fly-x', 100 + Math.random() * 300 + 'px');
  emoji.style.setProperty('--fly-y', Math.random() * 200 - 100 + 'px');

  const duration = 2 + Math.random() * 2;
  emoji.style.animationDuration = `${duration}s`;

  emojiContainer.appendChild(emoji);
  setTimeout(() => emoji.remove(), duration * 1000);
}

setInterval(createEmojiFromCard, 300);

document.addEventListener('DOMContentLoaded', () => {
  const emojiContainer = document.getElementById('emojiContainer');
  const emojiTypes = ['🦇','💀','✨','💜','👻'];

  function createEmoji() {
    const emoji = document.createElement('div');
    emoji.classList.add('emoji');
    emoji.textContent = emojiTypes[Math.floor(Math.random() * emojiTypes.length)];

    emoji.style.top = `${Math.random() * window.innerHeight}px`;
    emoji.style.left = `${Math.random() * window.innerWidth}px`;

    emoji.style.setProperty('--fly-x', 100 + Math.random() * 300 + 'px');
    emoji.style.setProperty('--fly-y', Math.random() * 200 - 100 + 'px');

    const duration = 2 + Math.random() * 3;
    emoji.style.animationDuration = `${duration}s`;

    emojiContainer.appendChild(emoji);

    setTimeout(() => {
      emoji.remove();
    }, duration * 1000);
  }

  setInterval(createEmoji, 400);
});
