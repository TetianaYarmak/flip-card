const cards = [
  { id: 'facebook-logo-black' },
  { id: 'instagram-logo-black' },
  { id: 'shopify-logo-black' },
  { id: 'skype-logo-black' },
  { id: 'pinterest-logo-black' },
  { id: 'wix.com-logo-black' },
  { id: 'saleforse-logo-black' },
  { id: 'soundcloud-logo-black' },
];

const grid = document.getElementById('cardGrid');

cards.forEach(card => {
  const flipCard = document.createElement('div');
  flipCard.className = 'flip-card';
  flipCard.innerHTML = `
    <div class="flip-card-inner">
      <div class="flip-card-front">
        <svg class="icon">
          <use xlink:href="images/sprite-logo.svg#${card.id}"></use>
        </svg>
      </div>
      <div class="flip-card-back">
        <svg class="icon">
          <use xlink:href="images/sprite-logo.svg#${card.id}"></use>
        </svg>
      </div>
    </div>
  `;
  grid.appendChild(flipCard);
});