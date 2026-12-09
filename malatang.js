const ingredients = [
  { id: 'bokchoy', name: '청경채', emoji: '🥬', category: 'vegetable', price: 1800, color: '#b5cf81', shape: 'leafy', image: 'photo-1512621776951-a57141f2eefd' },
  { id: 'cabbage', name: '알배추', emoji: '🥬', category: 'vegetable', price: 1500, color: '#e5d7a2', shape: 'leafy', image: 'photo-1518843875459-f738682238a6' },
  { id: 'sprouts', name: '숙주', emoji: '🌱', category: 'vegetable', price: 1500, color: '#d9d59b', shape: 'leafy', image: 'photo-1540420773420-3366772f4999' },
  { id: 'spinach', name: '시금치', emoji: '🥬', category: 'vegetable', price: 1600, color: '#709557', shape: 'leafy', image: 'photo-1512621776951-a57141f2eefd' },
  { id: 'enoki', name: '팽이버섯', emoji: '🍄', category: 'vegetable', price: 1800, color: '#f0d8bd', shape: 'mushroom', image: 'photo-1504545102780-26774c1bb073' },
  { id: 'king-oyster', name: '새송이버섯', emoji: '🍄', category: 'vegetable', price: 2000, color: '#d0bfa5', shape: 'mushroom', image: 'photo-1504545102780-26774c1bb073' },
  { id: 'wood-ear', name: '목이버섯', emoji: '🍄', category: 'vegetable', price: 2200, color: '#78624d', shape: 'mushroom', image: 'photo-1504545102780-26774c1bb073' },
  { id: 'shiitake', name: '표고버섯', emoji: '🍄', category: 'vegetable', price: 2000, color: '#977451', shape: 'mushroom', image: 'photo-1504545102780-26774c1bb073' },
  { id: 'lotus', name: '연근', emoji: '🪷', category: 'vegetable', price: 2000, color: '#e8d1bf', shape: 'round', image: 'photo-1518843875459-f738682238a6' },
  { id: 'potato', name: '감자', emoji: '🥔', category: 'vegetable', price: 1500, color: '#cba777', shape: 'round', image: 'photo-1518977676601-b53f82aba655' },
  { id: 'broccoli', name: '브로콜리', emoji: '🥦', category: 'vegetable', price: 1800, color: '#718d59', shape: 'leafy', image: 'photo-1512621776951-a57141f2eefd' },
  { id: 'corn', name: '옥수수', emoji: '🌽', category: 'vegetable', price: 1700, color: '#e4bb54', shape: 'round', image: 'photo-1518843875459-f738682238a6' },
  { id: 'beef', name: '우삼겹', emoji: '🥩', category: 'meat', price: 3500, color: '#c44d42', shape: 'meat', image: 'photo-1607623814075-e51df1bdc82f' },
  { id: 'lamb', name: '양고기', emoji: '🥓', category: 'meat', price: 3800, color: '#c97463', shape: 'meat', image: 'photo-1607623814075-e51df1bdc82f' },
  { id: 'pork-belly', name: '대패삼겹', emoji: '🥓', category: 'meat', price: 3300, color: '#db8e78', shape: 'meat', image: 'photo-1544025162-d76694265947' },
  { id: 'meatball', name: '소고기완자', emoji: '🧆', category: 'meat', price: 2500, color: '#a75640', shape: 'round', image: 'photo-1607623814075-e51df1bdc82f' },
  { id: 'fishcake', name: '어묵', emoji: '🍥', category: 'meat', price: 2200, color: '#f0bf80', shape: 'round', image: 'photo-1604908176997-125f25cc6f3d' },
  { id: 'shrimp', name: '새우', emoji: '🍤', category: 'seafood', price: 3200, color: '#e68163', shape: 'seafood', image: 'photo-1559737558-2f5a35f4523b' },
  { id: 'squid', name: '오징어', emoji: '🦑', category: 'seafood', price: 2800, color: '#e7d0bc', shape: 'seafood', image: 'photo-1559737558-2f5a35f4523b' },
  { id: 'crabstick', name: '크래미', emoji: '🦀', category: 'seafood', price: 2000, color: '#d76c54', shape: 'seafood', image: 'photo-1559737558-2f5a35f4523b' },
  { id: 'fishball', name: '피쉬볼', emoji: '⚪', category: 'seafood', price: 2200, color: '#e4d7bf', shape: 'round', image: 'photo-1559737558-2f5a35f4523b' },
  { id: 'tofu', name: '푸주', emoji: '🥢', category: 'noodle', price: 2000, color: '#e4bc73', shape: 'tofu', image: 'photo-1604908176997-125f25cc6f3d' },
  { id: 'tofu-skin', name: '건두부', emoji: '▰', category: 'noodle', price: 1800, color: '#e5d5ad', shape: 'tofu', image: 'photo-1604908176997-125f25cc6f3d' },
  { id: 'noodles', name: '중국당면', emoji: '🍜', category: 'noodle', price: 1800, color: '#e9c987', shape: 'noodle', image: 'photo-1569718212165-3a8278d5f624' },
  { id: 'wide-noodles', name: '넓적당면', emoji: '🍜', category: 'noodle', price: 1800, color: '#f0dcae', shape: 'noodle', image: 'photo-1555126634-323283e090fa' },
  { id: 'potato-noodles', name: '감자당면', emoji: '🍜', category: 'noodle', price: 1800, color: '#e6c782', shape: 'noodle', image: 'photo-1555126634-323283e090fa' },
  { id: 'ramen', name: '라면사리', emoji: '🍜', category: 'noodle', price: 1500, color: '#e4c371', shape: 'noodle', image: 'photo-1569718212165-3a8278d5f624' },
  { id: 'bunmoja', name: '분모자', emoji: '🍡', category: 'noodle', price: 1800, color: '#f1dfbf', shape: 'noodle', image: 'photo-1555126634-323283e090fa' },
  { id: 'ricecake', name: '떡', emoji: '🍡', category: 'noodle', price: 1500, color: '#f1dfbf', shape: 'noodle', image: 'photo-1555126634-323283e090fa' }
];

const sideDishes = [
  { id: 'tangsuyuk', name: '꿔바로우', emoji: '🍖', detail: '✨', price: 7800, color: '#e8a355', note: '바삭 새콤' },
  { id: 'mandu', name: '군만두', emoji: '🥟', detail: '🥢', price: 4500, color: '#d9aa67', note: '노릇노릇' },
  { id: 'chili-shrimp', name: '칠리새우', emoji: '🍤', detail: '🌶️', price: 8500, color: '#df7651', note: '달콤 매콤' },
  { id: 'flower-bun', name: '연유꽃빵', emoji: '🥯', detail: '🥛', price: 4500, color: '#ecd2a2', note: '달콤 바삭' },
  { id: 'cucumber-salad', name: '오이무침', emoji: '🥒', detail: '🌶️', price: 3500, color: '#8ebc74', note: '아삭 새콤' }
];

const brothColors = { bone: '#f2d9a8', mushroom: '#9a7651', mala: '#c94c32' };
const spiceColors = ['#d3a56a', '#e58d4c', '#d86435', '#c63b2e', '#852b29'];
const spiceNames = ['순한맛', '살짝 매콤', '얼얼하게', '화끈하게', '아주 맵게'];
const MAX_BOWL_PIECES = 20;
const grid = document.querySelector('#ingredient-grid');
const sideGrid = document.querySelector('#side-grid');
const pickedList = document.querySelector('#picked-list');
const scene = document.querySelector('#cooking-scene');
const sceneStatus = document.querySelector('#scene-status');
const bowlFood = document.querySelector('#bowl-food');
const sidePlate = document.querySelector('#side-plate');
const sidePlateFood = document.querySelector('#side-plate-food');
const emptyBowl = document.querySelector('#empty-bowl');
const toast = document.querySelector('#toast');
const completionScreen = document.querySelector('#completion-screen');
const completionBowl = document.querySelector('#completion-bowl');
const completionBowlFood = document.querySelector('#completion-bowl-food');
const completionSidePlate = document.querySelector('#completion-side-plate');
const completionSideFood = document.querySelector('#completion-side-food');
const stirButton = document.querySelector('#stir-button');
const completionBiteCount = document.querySelector('#completion-bite-count');
const cookingScreen = document.querySelector('#cooking-screen');
const cookingFood = document.querySelector('#cooking-food');
const cookingSidePlate = document.querySelector('#cooking-side-plate');
const cookingSideFood = document.querySelector('#cooking-side-food');
const entryScreen = document.querySelector('#entry-screen');
const entryDoor = document.querySelector('#entry-door');
const entryOpenButton = document.querySelector('#entry-open-button');
const sideScreen = document.querySelector('#side-screen');
const paymentScreen = document.querySelector('#payment-screen');
const selected = new Map();
const selectedPieceCounts = new Map();
const scoopPieceHistory = new Map();
const selectedSides = new Map();
let category = 'all';
let broth = 'mala';
let spice = 2;
let toastTimer;
let cookTimer;
let stirTimer;
let cookingCountdownTimer;
let entryStarted = false;
let bowlHeld = false;
let checkoutSnapshot = [];
let checkoutTotal = 0;
let walletBalance = Math.max(0, Number(localStorage.getItem('malatang-wallet') || 50000));

function renderIngredients() {
  const visible = ingredients.filter((item) => category === 'all' || item.category === category);
  document.querySelector('#ingredient-total').textContent = ingredients.length;
  grid.innerHTML = visible.map((item) => {
    const artIndex = ingredients.indexOf(item);
    const artAngle = (artIndex * 37) % 25 - 12;
    const artScale = [0.88, 1, 1.08][artIndex % 3];
    return `
      <button class="ingredient-card" type="button" draggable="true" data-id="${item.id}" aria-label="${item.name}, 100그램 ${item.price.toLocaleString()}원. 눌러 담기">
        <span class="ingredient-photo ${item.shape}" style="--ingredient-color:${item.color};--art-angle:${artAngle}deg;--art-scale:${artScale}">${renderBinArt(item)}<span class="fresh-dot"></span></span>
        <span class="ingredient-info"><strong>${item.name}</strong><span>${item.price.toLocaleString()}<small>원 / 100g</small></span></span>
        <span class="add-ingredient" aria-hidden="true">+</span>
      </button>`;
  }).join('');
  updateIngredientCapacity();
}

function getPieceCount() {
  return [...selectedPieceCounts.values()].reduce((sum, quantity) => sum + quantity, 0);
}

function updateIngredientCapacity() {
  const pieceCount = getPieceCount();
  document.querySelector('#ingredient-capacity').textContent = `${pieceCount} / ${MAX_BOWL_PIECES}개`;
  grid.querySelectorAll('.ingredient-card').forEach((card) => {
    card.disabled = pieceCount >= MAX_BOWL_PIECES;
  });
}

function renderSideDishes() {
  sideGrid.innerHTML = sideDishes.map((item) => {
    const quantity = selectedSides.get(item.id) || 0;
    return `
      <button class="side-card${quantity ? ' is-picked' : ''}" type="button" data-side-id="${item.id}" aria-pressed="${quantity > 0}" aria-label="${item.name}, ${item.price.toLocaleString()}원. 사이드 담기">
        <span class="side-art" data-side="${item.id}" style="--side-color:${item.color}"><span class="side-main">${item.emoji}</span><span class="side-detail">${item.detail}</span></span>
        <span class="side-info"><strong>${item.name}</strong><small>${item.note}</small><b>${item.price.toLocaleString()}원</b></span>
        <span class="side-add" aria-hidden="true">${quantity ? `×${quantity}` : '+'}</span>
      </button>`;
  }).join('');
  document.querySelector('#side-dialog-count').textContent =
    [...selectedSides.values()].reduce((sum, quantity) => sum + quantity, 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function renderBinArt(item) {
  const slots = [
    [16, 29, -11], [48, 23, 8], [80, 31, -5],
    [29, 70, 7], [62, 69, -8], [87, 71, 12]
  ];
  return slots.map(([left, top, angle], index) => `
    <span class="bin-piece" style="--piece-left:${left}%;--piece-top:${top}%;--piece-angle:${angle}deg;--piece-delay:${index * -0.3}s">${window.malatangArt(item)}</span>`).join('');
}

function addIngredient(id) {
  const item = ingredients.find((ingredient) => ingredient.id === id);
  if (!item) return;
  const remainingPieces = MAX_BOWL_PIECES - getPieceCount();
  if (remainingPieces <= 0) {
    showToast(`그릇에는 재료를 최대 ${MAX_BOWL_PIECES}개까지 담을 수 있어요.`);
    return;
  }
  const piecesAdded = Math.min(piecesPerScoop(item), remainingPieces);
  selected.set(id, (selected.get(id) || 0) + 1);
  selectedPieceCounts.set(id, (selectedPieceCounts.get(id) || 0) + piecesAdded);
  scoopPieceHistory.set(id, [...(scoopPieceHistory.get(id) || []), piecesAdded]);
  renderBowl();
}

function piecesPerScoop(item) {
  return item.shape === 'mushroom' || item.shape === 'noodle' || item.id === 'sprouts' ? 3 : 2;
}

function renderBowl() {
  const entries = [...selected.entries()];
  const sideEntries = [...selectedSides.entries()];
  const count = getPieceCount();
  const sideCount = sideEntries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const ingredientTotal = entries.reduce((sum, [id, quantity]) => sum + ingredients.find((item) => item.id === id).price * quantity, 0);
  const sideTotal = sideEntries.reduce((sum, [id, quantity]) => sum + sideDishes.find((item) => item.id === id).price * quantity, 0);
  document.querySelector('#header-count').textContent = count + sideCount;
  document.querySelector('#ingredient-count').textContent = entries.length;
  document.querySelector('#side-count').textContent = sideCount;
  document.querySelector('#total-price').textContent = (ingredientTotal + sideTotal).toLocaleString();
  updateIngredientCapacity();
  emptyBowl.hidden = count > 0;
  const totalFoodPieces = count;
  const columns = totalFoodPieces > 10
    ? Math.min(5, Math.ceil(Math.sqrt(totalFoodPieces * 1.7)))
    : Math.min(4, Math.ceil(Math.sqrt(totalFoodPieces * 1.2)));
  const rows = Math.ceil(totalFoodPieces / columns);
  const xStep = Math.min(22, 72 / Math.max(1, columns - 1));
  const yStep = rows > 1 ? 58 / (rows - 1) : 44;
  const firstRowTop = rows > 1 ? 43 - yStep * (rows - 1) / 2 : 43;
  const foodPieces = entries.flatMap(([id]) => {
    const item = ingredients.find((ingredient) => ingredient.id === id);
    return Array.from({ length: selectedPieceCounts.get(id) || 0 }, (_, pieceIndex) => ({ item, pieceIndex }));
  });
  const slots = foodPieces.map((_, position) => {
      const row = Math.floor(position / columns);
      const rowStart = row * columns;
      const piecesInRow = Math.min(columns, totalFoodPieces - rowStart);
      const column = position - rowStart;
      const rowStagger = row % 2 === 0 ? -xStep * 0.1 : xStep * 0.1;
      const leftJitter = Math.sin((position + 1) * 12.9898) * xStep * 0.012;
      const topJitter = Math.cos((position + 1) * 78.233) * yStep * 0.01;
      const left = 50 + (column - (piecesInRow - 1) / 2) * xStep + rowStagger + leftJitter;
      const top = firstRowTop + row * yStep + topJitter;
      return { left, top, sizeVariation: [0.96, 1, 0.94, 0.98, 0.99, 0.95][position % 6], tilt: Math.sin((position + 1) * 4.37) * 2 };
  });
  let shuffleSeed = (totalFoodPieces * 9301 + 49297) % 233280;
  for (let index = slots.length - 1; index > 0; index--) {
    shuffleSeed = (shuffleSeed * 9301 + 49297) % 233280;
    const swapIndex = shuffleSeed % (index + 1);
    [slots[index], slots[swapIndex]] = [slots[swapIndex], slots[index]];
  }
  bowlFood.innerHTML = foodPieces.map(({ item, pieceIndex }, position) => {
      const { left, top, sizeVariation, tilt } = slots[position];
      const dimensions = { leafy: [58, 42], mushroom: [48, 50], meat: [58, 38], seafood: [50, 48], round: [46, 46], tofu: [50, 27], noodle: [52, 29] }[item.shape] || [54, 45];
      const cellWidth = bowlFood.clientWidth * xStep / 100;
      const cellHeight = bowlFood.clientHeight * yStep / 100;
      const scale = Math.min(1, (cellWidth - 3) / dimensions[0], (cellHeight - 3) / dimensions[1]) * sizeVariation;
      return `<span class="bowl-piece ${item.shape}" style="--piece-color:${item.color};--piece-left:${left}%;--piece-top:${top}%;--piece-delay:${pieceIndex * 70}ms;width:${dimensions[0] * scale}px;height:${dimensions[1] * scale}px;rotate:${tilt}deg" title="${item.name}">${window.malatangArt(item)}</span>`;
  }).join('');
  renderSidePlate(sideEntries);
  pickedList.innerHTML = [
    ...entries.map(([id, quantity]) => {
      const item = ingredients.find((ingredient) => ingredient.id === id);
      return `<li><span class="picked-emoji">${window.malatangArt(item)}</span><span class="picked-name">${item.name}<small>${item.price.toLocaleString()}원 / 100g</small></span><span class="picked-quantity">× ${quantity}</span><button class="remove-ingredient" type="button" data-remove="${id}" aria-label="${item.name} 하나 빼기">−</button></li>`;
    }),
    ...sideEntries.map(([id, quantity]) => {
      const item = sideDishes.find((dish) => dish.id === id);
      return `<li class="picked-side"><span class="picked-emoji">${item.emoji}</span><span class="picked-name">${item.name}<small>사이드 1접시</small></span><span class="picked-quantity">× ${quantity}</span><button class="remove-ingredient" type="button" data-remove-side="${id}" aria-label="${item.name} 하나 빼기">−</button></li>`;
    })
  ].join('');
}

function renderSidePlate(sideEntries) {
  sidePlate.hidden = sideEntries.length === 0;
  scene.classList.toggle('has-sides', sideEntries.length > 0);
  const pieces = sideEntries.flatMap(([id, quantity]) =>
    Array.from({ length: quantity }, () => sideDishes.find((dish) => dish.id === id))
  );
  const slots = pieces.map((_, index) => {
    const count = pieces.length;
    if (count === 1) return [50, 50];
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const radiusX = count <= 4 ? 28 : 34;
    const radiusY = count <= 4 ? 25 : 31;
    return [50 + Math.cos(angle) * radiusX, 50 + Math.sin(angle) * radiusY];
  });
  sidePlateFood.innerHTML = pieces.map((item, index) => {
    const [left, top] = slots[index];
    return `<span class="side-plate-piece" style="--plate-left:${left}%;--plate-top:${top}%" title="${item.name}">${item.emoji}</span>`;
  }).join('');
}

function showCompletion() {
  const brothNames = { bone: '사골', mushroom: '버섯', mala: '마라' };
  const ingredientsInOrder = [...selected.keys()].map((id) => ingredients.find((item) => item.id === id).name);
  const sidesInOrder = [...selectedSides.keys()].map((id) => sideDishes.find((item) => item.id === id).name);
  checkoutSnapshot = [
    ...[...selected.entries()].map(([id, quantity]) => {
      const item = ingredients.find((ingredient) => ingredient.id === id);
      return { name: item.name, quantity, price: item.price * quantity };
    }),
    ...[...selectedSides.entries()].map(([id, quantity]) => {
      const item = sideDishes.find((dish) => dish.id === id);
      return { name: item.name, quantity, price: item.price * quantity };
    })
  ];
  checkoutTotal = Number(String(document.querySelector('#total-price').textContent).replace(/,/g, ''));
  completionBowlFood.innerHTML = bowlFood.innerHTML;
  completionSideFood.innerHTML = sidePlateFood.innerHTML;
  completionSidePlate.hidden = selectedSides.size === 0;
  document.querySelector('#completion-note').textContent = [...ingredientsInOrder, ...sidesInOrder].join(' · ');
  document.querySelector('#completion-title').innerHTML = '내 취향 한 그릇,<br><em>완성!</em>';
  document.querySelector('#completion-flavor').textContent = selected.size > 0
    ? `${brothNames[broth]} 육수 · ${spiceNames[spice]}`
    : '사이드 메뉴';
  document.querySelector('#completion-total').textContent = document.querySelector('#total-price').textContent;
  const remainingBites = completionBowlFood.children.length + completionSideFood.children.length;
  completionBiteCount.textContent = `한입씩 먹어 보세요 · ${remainingBites}개 남음`;
  document.querySelector('#completion-done').disabled = remainingBites === 0;
  document.querySelector('#completion-done').textContent = '한입 먹기';
  completionScreen.classList.add('is-served');
  completionScreen.showModal();
}

function eatOneBite(source = 'all') {
  let atePiece = false;
  if (source !== 'side') {
    const bowlPiece = completionBowlFood.lastElementChild;
    if (bowlPiece) {
      const item = ingredients.find((ingredient) => ingredient.name === bowlPiece.title);
      bowlPiece.remove();
      atePiece = true;
      if (item) {
        const pieceCount = (selectedPieceCounts.get(item.id) || 0) - 1;
        if (pieceCount <= 0) selectedPieceCounts.delete(item.id);
        else selectedPieceCounts.set(item.id, pieceCount);
        const livePiece = [...bowlFood.children].reverse().find((piece) => piece.title === item.name);
        livePiece?.remove();
      }
    }
  }
  if (!atePiece && source !== 'bowl') {
    const sidePiece = completionSideFood.lastElementChild;
    if (sidePiece) {
      const item = sideDishes.find((dish) => dish.name === sidePiece.title);
      sidePiece.remove();
      atePiece = true;
      if (item) {
        const quantity = selectedSides.get(item.id) || 0;
        if (quantity <= 1) selectedSides.delete(item.id);
        else selectedSides.set(item.id, quantity - 1);
        renderSideDishes();
        renderSidePlate([...selectedSides.entries()]);
        document.querySelector('#side-count').textContent = [...selectedSides.values()].reduce((sum, value) => sum + value, 0);
      }
      if (completionSideFood.children.length === 0) completionSidePlate.hidden = true;
    }
  }
  if (!atePiece) return;
  const remainingBites = completionBowlFood.children.length + completionSideFood.children.length;
  const biteButton = document.querySelector('#completion-done');
  completionBiteCount.textContent = remainingBites > 0 ? `한입씩 먹어 보세요 · ${remainingBites}개 남음` : '깔끔하게 한 그릇 비웠어요!';
  biteButton.disabled = remainingBites === 0;
  if (remainingBites === 0) {
    biteButton.textContent = '완그릇 성공!';
    document.querySelector('#completion-title').innerHTML = '맛있게 먹었다!<br><em>완그릇 성공</em>';
    document.querySelector('#completion-note').textContent = '다음 한 그릇도 내 취향대로 담아 보세요.';
    window.setTimeout(showPayment, 700);
  }
  updateIngredientCapacity();
}

function showPayment() {
  if (completionScreen.open) {
    completionScreen.classList.remove('is-served');
    completionScreen.close();
  }
  const paymentItems = document.querySelector('#payment-items');
  paymentItems.innerHTML = checkoutSnapshot.map((item) =>
    `<div class="payment-item"><span>${item.name} × ${item.quantity}</span><strong>${item.price.toLocaleString()}원</strong></div>`
  ).join('');
  document.querySelector('#payment-total').textContent = checkoutTotal.toLocaleString();
  const remainingBalance = walletBalance - checkoutTotal;
  document.querySelector('#payment-balance').textContent = Math.max(0, remainingBalance).toLocaleString();
  const paymentButton = document.querySelector('#payment-button');
  paymentButton.disabled = remainingBalance < 0;
  paymentButton.innerHTML = remainingBalance < 0
    ? '잔액이 부족합니다'
    : '결제하기 <span>↗</span>';
  document.querySelector('#payment-screen').showModal();
}

grid.addEventListener('click', (event) => {
  const card = event.target.closest('[data-id]');
  if (card) addIngredient(card.dataset.id);
});

sideGrid.addEventListener('click', (event) => {
  const card = event.target.closest('[data-side-id]');
  if (!card) return;
  const id = card.dataset.sideId;
  selectedSides.set(id, (selectedSides.get(id) || 0) + 1);
  renderSideDishes();
  renderBowl();
});

grid.addEventListener('dragstart', (event) => {
  const card = event.target.closest('[data-id]');
  if (!card || !event.dataTransfer) return;
  event.dataTransfer.setData('text/plain', card.dataset.id);
  event.dataTransfer.effectAllowed = 'copy';
  scene.classList.add('is-drop-ready');
});

grid.addEventListener('dragend', () => scene.classList.remove('is-drop-ready'));
scene.addEventListener('dragover', (event) => { event.preventDefault(); });
scene.addEventListener('drop', (event) => {
  event.preventDefault();
  const id = event.dataTransfer?.getData('text/plain');
  if (id) addIngredient(id);
  scene.classList.remove('is-drop-ready');
});

pickedList.addEventListener('click', (event) => {
  const removeSideButton = event.target.closest('[data-remove-side]');
  if (removeSideButton) {
    const id = removeSideButton.dataset.removeSide;
    const quantity = selectedSides.get(id) || 0;
    if (quantity <= 1) selectedSides.delete(id);
    else selectedSides.set(id, quantity - 1);
    renderSideDishes();
    renderBowl();
    return;
  }
  const removeButton = event.target.closest('[data-remove]');
  if (!removeButton) return;
  const id = removeButton.dataset.remove;
  const quantity = selected.get(id) || 0;
  const item = ingredients.find((ingredient) => ingredient.id === id);
  const scoopHistory = scoopPieceHistory.get(id) || [];
  const removedPieces = scoopHistory.pop() || piecesPerScoop(item);
  if (quantity <= 1) selected.delete(id);
  else selected.set(id, quantity - 1);
  if (scoopHistory.length === 0) scoopPieceHistory.delete(id);
  else scoopPieceHistory.set(id, scoopHistory);
  const remainingPieces = (selectedPieceCounts.get(id) || 0) - removedPieces;
  if (remainingPieces <= 0) selectedPieceCounts.delete(id);
  else selectedPieceCounts.set(id, remainingPieces);
  renderBowl();
});

document.querySelector('.category-tabs').addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  category = button.dataset.category;
  document.querySelectorAll('.category-tab').forEach((tab) => {
    const isActive = tab === button;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-pressed', String(isActive));
  });
  renderIngredients();
});

document.querySelector('.broth-buttons').addEventListener('click', (event) => {
  const button = event.target.closest('[data-broth]');
  if (!button) return;
  broth = button.dataset.broth;
  scene.dataset.broth = broth;
  document.querySelectorAll('.broth-choice').forEach((choice) => {
    const isSelected = choice === button;
    choice.classList.toggle('is-selected', isSelected);
    choice.setAttribute('aria-pressed', String(isSelected));
  });
});

document.querySelector('.spice-buttons').addEventListener('click', (event) => {
  const button = event.target.closest('[data-level]');
  if (!button) return;
  spice = Number(button.dataset.level);
  scene.dataset.spice = spice;
  scene.style.setProperty('--spice-color', spiceColors[spice]);
  document.querySelector('#spice-caption').textContent = `${spiceNames[spice]}, ${spice}단계`;
  document.querySelectorAll('.spice-choice').forEach((choice) => {
    const isSelected = choice === button;
    choice.classList.toggle('is-selected', isSelected);
    choice.setAttribute('aria-pressed', String(isSelected));
  });
});

document.querySelector('#completion-close').addEventListener('click', () => {
  completionScreen.classList.remove('is-served');
  completionScreen.close();
});
document.querySelector('#open-side-menu').addEventListener('click', () => {
  renderSideDishes();
  sideScreen.showModal();
});
document.querySelector('#side-screen-close').addEventListener('click', () => sideScreen.close());
document.querySelector('#side-menu-done').addEventListener('click', () => sideScreen.close());
document.querySelector('#payment-button').addEventListener('click', () => {
  const paymentButton = document.querySelector('#payment-button');
  if (walletBalance < checkoutTotal) return;
  walletBalance -= checkoutTotal;
  localStorage.setItem('malatang-wallet', String(walletBalance));
  document.querySelector('#wallet-balance').textContent = walletBalance.toLocaleString();
  paymentButton.disabled = true;
  paymentButton.innerHTML = '결제 완료 ✓';
  showToast('결제가 완료되었습니다. 감사합니다!');
  window.setTimeout(() => {
    paymentScreen.close();
    paymentButton.disabled = false;
    paymentButton.innerHTML = '결제하기 <span>↗</span>';
    document.querySelector('#reset-button').click();
  }, 900);
});
document.querySelector('#completion-done').addEventListener('click', eatOneBite);
completionBowl.addEventListener('click', () => eatOneBite('bowl'));
completionSidePlate.addEventListener('click', () => eatOneBite('side'));

function activatePlateWithKeyboard(event, source) {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  eatOneBite(source);
}

completionBowl.addEventListener('keydown', (event) => activatePlateWithKeyboard(event, 'bowl'));
completionSidePlate.addEventListener('keydown', (event) => activatePlateWithKeyboard(event, 'side'));
stirButton.addEventListener('click', () => {
  if (!scene.classList.contains('is-cooking')) return;
  window.clearTimeout(stirTimer);
  scene.classList.add('is-stirring');
  stirButton.classList.add('is-active');
  stirButton.setAttribute('aria-pressed', 'true');
  sceneStatus.textContent = '휘휘 젓는 중';
  stirTimer = window.setTimeout(() => {
    scene.classList.remove('is-stirring');
    stirButton.classList.remove('is-active');
    stirButton.setAttribute('aria-pressed', 'false');
    if (scene.classList.contains('is-cooking')) sceneStatus.textContent = '보글보글 끓는 중';
  }, 850);
});
document.querySelector('#completion-reset').addEventListener('click', () => {
  completionScreen.classList.remove('is-served');
  completionScreen.close();
  document.querySelector('#reset-button').click();
});

document.querySelector('#reset-button').addEventListener('click', () => {
  window.clearTimeout(cookTimer);
  window.clearTimeout(stirTimer);
  window.clearInterval(cookingCountdownTimer);
  if (cookingScreen.open) cookingScreen.close();
  if (completionScreen.open) completionScreen.close();
  completionScreen.classList.remove('is-served');
  selected.clear();
  selectedPieceCounts.clear();
  scoopPieceHistory.clear();
  selectedSides.clear();
  scene.classList.remove('is-cooking', 'is-stirring', 'is-ready', 'is-side-order');
  stirButton.classList.remove('is-active');
  stirButton.setAttribute('aria-pressed', 'false');
  sceneStatus.textContent = '재료를 기다리는 중';
  renderSideDishes();
  renderBowl();
  showToast('그릇과 사이드 주문을 비웠어요.');
});

function startCookingDisplay() {
  cookingFood.innerHTML = bowlFood.innerHTML;
  cookingSideFood.innerHTML = '';
  cookingSidePlate.hidden = true;
  document.querySelector('#cooking-soup').style.setProperty('--cooking-broth', brothColors[broth]);
  const brothNames = { bone: '사골', mushroom: '버섯', mala: '마라' };
  document.querySelector('#cooking-flavor').textContent = selected.size > 0
    ? `${brothNames[broth]} 육수 · ${spiceNames[spice]}`
    : '사이드 메뉴 준비 중';
  document.querySelector('#cooking-countdown').textContent = '9초';
  document.querySelector('#cooking-progress-bar').style.width = '0%';
  cookingScreen.showModal();

  let remaining = 9;
  window.clearInterval(cookingCountdownTimer);
  cookingCountdownTimer = window.setInterval(() => {
    remaining -= 1;
    document.querySelector('#cooking-countdown').textContent = `${Math.max(0, remaining)}초`;
    document.querySelector('#cooking-progress-bar').style.width = `${((9 - remaining) / 9) * 100}%`;
  }, 1000);
}

document.querySelector('#order-button').addEventListener('click', () => {
  if (selected.size === 0 && selectedSides.size === 0) {
    showToast('먼저 재료나 사이드 메뉴를 골라 주세요.');
    return;
  }
  window.clearTimeout(cookTimer);
  window.clearTimeout(stirTimer);
  scene.classList.remove('is-ready', 'is-side-order', 'is-stirring');
  stirButton.classList.remove('is-active');
  stirButton.setAttribute('aria-pressed', 'false');
  scene.classList.add('is-cooking');
  if (selected.size === 0) scene.classList.add('is-side-order');
  sceneStatus.textContent = selected.size > 0 ? '불 올리고 끓이는 중' : '사이드 메뉴 준비 중';
  if (selected.size > 0) startCookingDisplay();
  cookTimer = window.setTimeout(() => {
    if (selected.size === 0 && selectedSides.size === 0) return;
    window.clearInterval(cookingCountdownTimer);
    document.querySelector('#cooking-countdown').textContent = '0초';
    document.querySelector('#cooking-progress-bar').style.width = '100%';
    if (cookingScreen.open) cookingScreen.close();
    scene.classList.remove('is-cooking', 'is-stirring');
    stirButton.classList.remove('is-active');
    stirButton.setAttribute('aria-pressed', 'false');
    scene.classList.add('is-ready');
    sceneStatus.textContent = '완성! 맛있게 드세요';
    showCompletion();
  }, selected.size > 0 ? 9000 : 1400);
  const brothNames = { bone: '사골', mushroom: '버섯', mala: '마라' };
  const ingredientTotal = [...selected.entries()].reduce((sum, [id, quantity]) => sum + ingredients.find((item) => item.id === id).price * quantity, 0);
  const sideTotal = [...selectedSides.entries()].reduce((sum, [id, quantity]) => sum + sideDishes.find((item) => item.id === id).price * quantity, 0);
  const orderName = selected.size > 0 ? `${brothNames[broth]} 육수 · ${spiceNames[spice]} 마라탕` : '사이드 메뉴';
  const sideNote = selectedSides.size > 0 ? ` · 사이드 ${selectedSides.size}종` : '';
  showToast(selected.size > 0
    ? `${orderName}${sideNote} 끓이는 중 · ${(ingredientTotal + sideTotal).toLocaleString()}원`
    : `사이드 메뉴 준비 중 · ${(sideTotal).toLocaleString()}원`);
});

function enterShop() {
  if (entryStarted) return;
  entryStarted = true;
  entryScreen.classList.remove('is-leaving', 'is-inside', 'is-bowl-held', 'is-finished');
  entryDoor.disabled = true;
  entryOpenButton.disabled = true;
  entryOpenButton.textContent = '문을 여는 중...';
  entryScreen.classList.add('is-door-open');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    entryScreen.classList.add('is-entering');
  }, reducedMotion ? 50 : 950);

  window.setTimeout(() => {
    entryScreen.classList.remove('is-entering');
    entryScreen.classList.add('is-inside');
    entryOpenButton.disabled = false;
    entryOpenButton.innerHTML = '마라탕 통 들기 <span>↗</span>';
    entryOpenButton.setAttribute('aria-label', '마라탕 통 들기');
    document.querySelector('#entry-title').textContent = '안으로 들어왔어요. 마라탕 통을 들어보세요.';
  }, reducedMotion ? 150 : 2350);
}

function holdBowl() {
  if (bowlHeld || !entryScreen.classList.contains('is-inside')) return;
  bowlHeld = true;
  entryOpenButton.disabled = true;
  entryOpenButton.textContent = '통을 들었어요';
  document.querySelector('#entry-title').textContent = '이제 재료를 골라 담아 보세요.';
  entryScreen.classList.add('is-bowl-held');

  window.setTimeout(() => {
    entryScreen.classList.add('is-finished');
    document.body.classList.remove('entry-active');
    document.querySelector('.market').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 900);
}

function leaveShop() {
  if (completionScreen.open) {
    completionScreen.classList.remove('is-served');
    completionScreen.close();
  }
  walletBalance = 50000;
  localStorage.setItem('malatang-wallet', String(walletBalance));
  document.querySelector('#wallet-balance').textContent = walletBalance.toLocaleString();
  entryStarted = false;
  bowlHeld = false;
  entryScreen.className = 'entry-screen is-leaving';
  entryDoor.disabled = false;
  entryOpenButton.disabled = false;
  entryOpenButton.innerHTML = '다시 들어가기 <span>↗</span>';
  document.querySelector('#entry-title').textContent = '가게 문 앞까지 돌아왔어요.';
  document.body.classList.add('entry-active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

entryDoor.addEventListener('click', enterShop);
entryOpenButton.addEventListener('click', () => {
  if (!entryStarted) enterShop();
  else if (entryScreen.classList.contains('is-inside')) holdBowl();
});
document.querySelector('#leave-shop').addEventListener('click', leaveShop);
document.querySelector('#entry-leave-shop').addEventListener('click', leaveShop);

document.body.classList.add('entry-active');
scene.style.setProperty('--spice-color', spiceColors[spice]);
document.querySelector('#wallet-balance').textContent = walletBalance.toLocaleString();
renderIngredients();
renderSideDishes();
renderBowl();