import { INGREDIENTS, RECIPES } from './recipes.js';
import { sound } from './sound.js';

// Application State
const state = {
  potContents: {}, // Format: { ingredientId: quantity }
  activeCategory: 'all',
  searchQuery: '',
  currentRecipe: null,
  servingsMultiplier: 1, // Portions scale multiplier
  activeTimers: {}, // Format: { stepIndex: { intervalId, timeLeft, totalDuration } }
  checkedSteps: {},  // Format: { recipeId: [stepIndexes] }
  activePopoverIngredientId: null // ID of ingredient showing weight popover
};

// DOM Elements Cache
const DOM = {
  ingredientsContainer: document.getElementById('ingredients-container'),
  potItemsContainer: document.getElementById('pot-items-container'),
  potPlaceholder: document.getElementById('pot-placeholder'),
  cookingPot: document.getElementById('cooking-pot'),
  potLiquidLevel: document.getElementById('pot-liquid-level'),
  clearPotBtn: document.getElementById('clear-pot-btn'),
  recipesListContainer: document.getElementById('recipes-list-container'),
  
  // Header Stats
  statIngredientsVal: document.querySelector('#stat-ingredients .stat-value'),
  statCaloriesVal: document.querySelector('#stat-calories .stat-value'),
  
  // Live Nutrition below Pot
  potProtein: document.getElementById('pot-protein'),
  potFat: document.getElementById('pot-fat'),
  potCarbs: document.getElementById('pot-carbs'),
  potProteinFill: document.querySelector('.protein-fill'),
  potFatFill: document.querySelector('.fat-fill'),
  potCarbsFill: document.querySelector('.carbs-fill'),
  
  // Pantry elements
  ingredientSearch: document.getElementById('ingredient-search'),
  categoryTabs: document.querySelectorAll('.category-tabs .tab-btn'),
  
  // Drawer elements
  recipeDrawer: document.getElementById('recipe-drawer'),
  drawerOverlay: document.getElementById('drawer-overlay'),
  closeDrawerBtn: document.getElementById('close-drawer-btn'),
  drawerRecipeCategory: document.getElementById('drawer-recipe-category'),
  drawerRecipeName: document.getElementById('drawer-recipe-name'),
  drawerRecipeDesc: document.getElementById('drawer-recipe-desc'),
  drawerPrepTime: document.getElementById('drawer-prep-time'),
  drawerCookTime: document.getElementById('drawer-cook-time'),
  drawerIngredientsContainer: document.getElementById('drawer-ingredients-container'),
  drawerStepsContainer: document.getElementById('drawer-steps-container'),
  stepsProgressFill: document.getElementById('steps-progress-fill'),
  
  // Drawer SVG nutrition rings
  ringCalories: document.getElementById('ring-calories'),
  ringProtein: document.getElementById('ring-protein'),
  ringFat: document.getElementById('ring-fat'),
  ringCarbs: document.getElementById('ring-carbs'),
  nutriValCalories: document.getElementById('nutri-val-calories'),
  nutriValProtein: document.getElementById('nutri-val-protein'),
  nutriValFat: document.getElementById('nutri-val-fat'),
  nutriValCarbs: document.getElementById('nutri-val-carbs')
};

// Initial setup
function init() {
  updateTabCounts();
  renderPantry();
  renderPot();
  setupEventListeners();
}

// -------------------------------------------------------------
// EVENT LISTENERS
// -------------------------------------------------------------
function setupEventListeners() {
  // Search filter
  DOM.ingredientSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.toLowerCase().trim();
    renderPantry();
  });

  // Category filter tabs
  DOM.categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sound.playClick();
      DOM.categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeCategory = tab.dataset.category;
      renderPantry();
    });
  });

  // Clear Pot Button
  DOM.clearPotBtn.addEventListener('click', () => {
    clearPot();
  });

  // Drawer closing
  DOM.closeDrawerBtn.addEventListener('click', () => {
    sound.playClick();
    closeRecipeDrawer();
  });
  DOM.drawerOverlay.addEventListener('click', () => {
    closeRecipeDrawer();
  });

  // Portion Selector inside Drawer
  const portionButtons = document.querySelectorAll('.portion-btn');
  portionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sound.playClick();
      portionButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.servingsMultiplier = parseInt(btn.dataset.servings);
      
      // Update drawer contents with new portion scale
      if (state.currentRecipe) {
        calculateAndRenderRecipeNutrition(state.currentRecipe);
        renderDrawerIngredients(state.currentRecipe);
      }
    });
  });

  // Drag and Drop (HTML5 Drag and Drop API)
  DOM.cookingPot.addEventListener('dragover', (e) => {
    e.preventDefault();
    DOM.cookingPot.classList.add('drag-over');
  });

  DOM.cookingPot.addEventListener('dragleave', () => {
    DOM.cookingPot.classList.remove('drag-over');
  });

  DOM.cookingPot.addEventListener('drop', (e) => {
    e.preventDefault();
    DOM.cookingPot.classList.remove('drag-over');
    
    const ingredientId = e.dataTransfer.getData('text/plain');
    if (ingredientId) {
      addIngredient(ingredientId);
    }
  });

  // Global escape key to close drawer or popover
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.activePopoverIngredientId) {
        closePopover();
      } else if (DOM.recipeDrawer.getAttribute('aria-hidden') === 'false') {
        closeRecipeDrawer();
      }
    }
  });

  // Click outside to close popover
  document.addEventListener('click', (e) => {
    if (state.activePopoverIngredientId) {
      const popover = document.querySelector('.pot-qty-popover');
      const clickedFloatingItem = e.target.closest('.pot-item-floating');
      if (popover && !popover.contains(e.target) && !clickedFloatingItem) {
        closePopover();
      }
    }
  });
}

// -------------------------------------------------------------
// PANTRY RENDERING & TAB COUNTS
// -------------------------------------------------------------
function updateTabCounts() {
  DOM.categoryTabs.forEach(tab => {
    const category = tab.dataset.category;
    let count = 0;
    
    if (category === 'all') {
      count = INGREDIENTS.length;
    } else {
      count = INGREDIENTS.filter(ing => ing.category === category).length;
    }

    const countEl = tab.querySelector('.tab-count');
    if (countEl) {
      countEl.textContent = count;
    }
  });
}

function renderPantry() {
  DOM.ingredientsContainer.innerHTML = '';
  
  const filtered = INGREDIENTS.filter(ing => {
    const matchesCategory = state.activeCategory === 'all' || ing.category === state.activeCategory;
    const matchesSearch = ing.name.toLowerCase().includes(state.searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    DOM.ingredientsContainer.innerHTML = `
      <div class="empty-pantry-message" style="grid-column: span 2; padding: 20px; text-align: center; color: var(--text-sub); font-size: 0.85rem;">
        Ничего не найдено 🧐
      </div>
    `;
    return;
  }

  filtered.forEach(ing => {
    const card = document.createElement('div');
    card.className = 'ingredient-card';
    card.draggable = true;
    card.setAttribute('aria-label', `Ингредиент: ${ing.name}`);
    
    card.innerHTML = `
      <span class="ing-emoji">${ing.emoji}</span>
      <span class="ing-name">${ing.name}</span>
      <span class="ing-cal">${ing.calories} ккал / 100г</span>
      <span class="ing-add-badge">+</span>
    `;

    // Drag events
    card.addEventListener('dragstart', (e) => {
      card.classList.add('dragging');
      e.dataTransfer.setData('text/plain', ing.id);
      e.dataTransfer.effectAllowed = 'copy';
      // Lazy init AudioContext
      sound.init();
    });

    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
    });

    // Click to add
    card.addEventListener('click', () => {
      addIngredient(ing.id);
    });

    DOM.ingredientsContainer.appendChild(card);
  });
}

// -------------------------------------------------------------
// COOKING POT LOGIC
// -------------------------------------------------------------
function addIngredient(id) {
  const ing = INGREDIENTS.find(i => i.id === id);
  if (!ing) return;

  if (state.potContents[id]) {
    // If already in pot, increment by step size
    state.potContents[id] += ing.defaultQty;
  } else {
    state.potContents[id] = ing.defaultQty;
  }

  sound.playBubble();
  renderPot();

  // If a popover is active for this ingredient, update it
  if (state.activePopoverIngredientId === id) {
    openPopover(id);
  }
}

function removeIngredient(id) {
  if (state.potContents[id]) {
    delete state.potContents[id];
    closePopover();
    sound.playSwoosh();
    renderPot();
  }
}

function clearPot() {
  state.potContents = {};
  closePopover();
  sound.playSwoosh();
  renderPot();
}

function renderPot() {
  DOM.potItemsContainer.innerHTML = '';
  
  const contentKeys = Object.keys(state.potContents);
  const isEmpty = contentKeys.length === 0;

  // Toggle placeholder & boiling animation states
  if (isEmpty) {
    DOM.potPlaceholder.style.display = 'block';
    DOM.cookingPot.classList.remove('boiling');
    DOM.potLiquidLevel.style.height = '0%';
    DOM.clearPotBtn.disabled = true;
  } else {
    DOM.potPlaceholder.style.display = 'none';
    DOM.cookingPot.classList.add('boiling');
    DOM.clearPotBtn.disabled = false;
  }

  // Statistics calculation variables
  let totalIngredientsCount = contentKeys.length;
  let totalCalories = 0;
  let totalProtein = 0;
  let totalFat = 0;
  let totalCarbs = 0;
  let totalWeight = 0;

  contentKeys.forEach((id, index) => {
    const ing = INGREDIENTS.find(i => i.id === id);
    const qty = state.potContents[id];
    if (!ing) return;

    // Calculate nutritional values based on quantity (per 100g or unit)
    const factor = ing.unit === 'шт' ? qty : (qty / 100);
    totalWeight += ing.unit === 'шт' ? (qty * 60) : qty; // Assume average egg weight is 60g for statistics
    totalCalories += Math.round(ing.calories * factor);
    totalProtein += ing.protein * factor;
    totalFat += ing.fat * factor;
    totalCarbs += ing.carbs * factor;

    // Create floating ingredient inside the pot
    const floatEl = document.createElement('div');
    floatEl.className = 'pot-item-floating';
    floatEl.dataset.id = id;
    
    // Add quantity badge inside floating emoji for clear visual feedback
    const badgeText = ing.unit === 'шт' ? `${qty}шт` : `${qty}г`;
    floatEl.innerHTML = `${ing.emoji}<span class="floating-qty-badge" style="position:absolute; bottom:-6px; font-size:0.6rem; background:var(--accent-color); color:white; padding:1px 4px; border-radius:10px; font-weight:700;">${badgeText}</span>`;
    floatEl.title = `${ing.name}: ${qty} ${ing.unit} (Кликните для настройки)`;

    // Liquid height calculation
    const liquidHeightPct = Math.min(25 + (totalWeight / 20), 80);
    DOM.potLiquidLevel.style.height = `${liquidHeightPct}%`;

    // Position floating emojis nicely inside the liquid region using trigonometry
    const angle = (index / totalIngredientsCount) * Math.PI;
    const radiusX = 85; 
    const radiusY = 22; 
    
    // Spread coordinates evenly within the bowl bounds
    const centerX = 140;
    const posX = centerX + Math.cos(angle + 0.3) * radiusX * 0.8 - 22; 
    
    // Liquid level top coordinate
    const liquidTopY = 200 - (200 * (liquidHeightPct / 100));
    // Float slightly below the liquid surface
    const posY = liquidTopY + 12 + (Math.sin(angle) * radiusY);

    floatEl.style.left = `${posX}px`;
    floatEl.style.top = `${Math.min(posY, 140)}px`;
    
    // Stagger float animations
    floatEl.style.animationDelay = `${index * 0.4}s`;

    // Open quantity popover menu on click
    floatEl.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.playClick();
      openPopover(id);
    });

    DOM.potItemsContainer.appendChild(floatEl);
  });

  // Format macro statistics
  totalProtein = totalProtein.toFixed(1);
  totalFat = totalFat.toFixed(1);
  totalCarbs = totalCarbs.toFixed(1);

  // Update Header Stats
  DOM.statIngredientsVal.textContent = totalIngredientsCount;
  DOM.statCaloriesVal.textContent = totalCalories;

  // Update live nutrition display under the pot
  DOM.potProtein.textContent = `${totalProtein}г`;
  DOM.potFat.textContent = `${totalFat}г`;
  DOM.potCarbs.textContent = `${totalCarbs}г`;

  // Animate mini progress tracks (Max scaling: Protein 100g, Fat 80g, Carbs 200g)
  DOM.potProteinFill.style.width = `${Math.min((totalProtein / 100) * 100, 100)}%`;
  DOM.potFatFill.style.width = `${Math.min((totalFat / 80) * 100, 100)}%`;
  DOM.potCarbsFill.style.width = `${Math.min((totalCarbs / 200) * 100, 100)}%`;

  // Update matched recipes list
  updateRecipeSuggestions();
}

// -------------------------------------------------------------
// INGREDIENT QUANTITY POPOVER
// -------------------------------------------------------------
function openPopover(ingredientId) {
  closePopover(); // Remove active popovers if any
  
  const qty = state.potContents[ingredientId];
  if (qty === undefined) return;
  
  const ing = INGREDIENTS.find(i => i.id === ingredientId);
  const floatingEl = document.querySelector(`.pot-item-floating[data-id="${ingredientId}"]`);
  if (!floatingEl) return;

  state.activePopoverIngredientId = ingredientId;

  // Create Popover Element
  const popover = document.createElement('div');
  popover.className = 'pot-qty-popover';
  popover.innerHTML = `
    <div class="popover-title">${ing.emoji} ${ing.name}</div>
    <div class="popover-ctrls">
      <button class="popover-btn minus">-</button>
      <span class="popover-qty-val">${qty}${ing.unit}</span>
      <button class="popover-btn plus">+</button>
    </div>
    <button class="popover-btn-delete">Убрать</button>
  `;

  // Position Popover above the floating item inside pot-panel
  DOM.cookingPot.appendChild(popover);
  
  const fRect = floatingEl.getBoundingClientRect();
  const cRect = DOM.cookingPot.getBoundingClientRect();
  
  // Calculate relative top/left offsets
  const topOffset = fRect.top - cRect.top - 82; // 82px above floating item
  const leftOffset = fRect.left - cRect.left + (fRect.width / 2) - (155 / 2); // Center horizontally
  
  popover.style.top = `${topOffset}px`;
  popover.style.left = `${leftOffset}px`;

  // Event Listeners for Popover Controls
  const plusBtn = popover.querySelector('.plus');
  const minusBtn = popover.querySelector('.minus');
  const deleteBtn = popover.querySelector('.popover-btn-delete');

  plusBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.playClick();
    const step = ing.unit === 'шт' ? 1 : 50;
    state.potContents[ingredientId] += step;
    renderPot();
    // Refresh popover digits
    popover.querySelector('.popover-qty-val').textContent = `${state.potContents[ingredientId]}${ing.unit}`;
  });

  minusBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.playClick();
    const step = ing.unit === 'шт' ? 1 : 50;
    state.potContents[ingredientId] -= step;

    if (state.potContents[ingredientId] <= 0) {
      removeIngredient(ingredientId);
    } else {
      renderPot();
      // Refresh popover digits
      popover.querySelector('.popover-qty-val').textContent = `${state.potContents[ingredientId]}${ing.unit}`;
    }
  });

  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    removeIngredient(ingredientId);
  });
}

function closePopover() {
  const popover = document.querySelector('.pot-qty-popover');
  if (popover) {
    popover.remove();
  }
  state.activePopoverIngredientId = null;
}

// -------------------------------------------------------------
// RECIPE SUGGESTIONS ALGORITHM
// -------------------------------------------------------------
function updateRecipeSuggestions() {
  DOM.recipesListContainer.innerHTML = '';
  
  const potKeys = Object.keys(state.potContents);
  
  // Calculate matching details for each recipe
  const suggestions = RECIPES.map(recipe => {
    const recipeKeys = recipe.ingredients.map(i => i.id);
    
    // Find intersection
    const matching = recipeKeys.filter(id => potKeys.includes(id));
    const matchPercentage = recipeKeys.length > 0 
      ? Math.round((matching.length / recipeKeys.length) * 100)
      : 0;

    // Find missing ingredients
    const missing = recipe.ingredients
      .filter(i => !potKeys.includes(i.id))
      .map(i => INGREDIENTS.find(item => item.id === i.id))
      .filter(Boolean);

    return {
      recipe,
      matchPercentage,
      matchingCount: matching.length,
      missing
    };
  });

  // Sort: highest match percent first. If matching count is identical, sort by complexity
  suggestions.sort((a, b) => {
    if (b.matchPercentage !== a.matchPercentage) {
      return b.matchPercentage - a.matchPercentage;
    }
    return b.matchingCount - a.matchingCount;
  });

  suggestions.forEach(({ recipe, matchPercentage, missing }) => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    
    let matchClass = 'low';
    if (matchPercentage >= 80) matchClass = 'high';
    else if (matchPercentage >= 40) matchClass = 'med';

    if (matchPercentage === 100) {
      card.classList.add('perfect-match');
    }

    // Missing ingredients list formatting
    let missingHTML = '';
    if (missing.length > 0 && matchPercentage > 0) {
      const names = missing.slice(0, 3).map(m => m.name).join(', ');
      const suffix = missing.length > 3 ? ` и еще ${missing.length - 3}` : '';
      missingHTML = `<div class="missing-ingredients">Не хватает: ${names}${suffix}</div>`;
    } else if (matchPercentage === 0) {
      missingHTML = `<div class="missing-ingredients" style="color: var(--text-sub);">Полноценный рецепт</div>`;
    }

    card.innerHTML = `
      <div class="recipe-card-header">
        <span class="recipe-name">${recipe.name}</span>
        <span class="match-badge ${matchClass}">${matchPercentage}% совп.</span>
      </div>
      <p class="recipe-desc">${recipe.description}</p>
      ${missingHTML}
      <div class="recipe-meta">
        <span>📂 ${recipe.category}</span>
        <span>⏱️ ${recipe.prepTime + recipe.cookTime} мин</span>
      </div>
    `;

    card.addEventListener('click', () => {
      sound.playClick();
      openRecipeDrawer(recipe);
    });

    DOM.recipesListContainer.appendChild(card);
  });
}

// -------------------------------------------------------------
// RECIPE DRAWER LOGIC
// -------------------------------------------------------------
function openRecipeDrawer(recipe) {
  state.currentRecipe = recipe;
  state.servingsMultiplier = 1; // Reset portion scale
  
  // Set portion buttons active state to 1 serving
  const portionButtons = document.querySelectorAll('.portion-btn');
  portionButtons.forEach(btn => {
    if (btn.dataset.servings === "1") {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Fill text details
  DOM.drawerRecipeCategory.textContent = recipe.category;
  DOM.drawerRecipeName.textContent = recipe.name;
  DOM.drawerRecipeDesc.textContent = recipe.description;
  DOM.drawerPrepTime.textContent = `${recipe.prepTime} мин`;
  DOM.drawerCookTime.textContent = `${recipe.cookTime} мин`;

  // Style badge/rings color depending on category (special accents for soups)
  if (recipe.category === 'Супы') {
    DOM.drawerRecipeCategory.style.backgroundColor = 'var(--secondary-light)';
    DOM.drawerRecipeCategory.style.color = 'var(--secondary-color)';
  } else {
    DOM.drawerRecipeCategory.style.backgroundColor = 'var(--accent-light)';
    DOM.drawerRecipeCategory.style.color = 'var(--accent-color)';
  }

  // Draw nutrition analysis for the recipe
  calculateAndRenderRecipeNutrition(recipe);

  // Render Ingredients Checklist
  renderDrawerIngredients(recipe);

  // Render Steps
  renderDrawerSteps(recipe);

  // Show Drawer UI
  DOM.recipeDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // Lock main scroll
}

function closeRecipeDrawer() {
  DOM.recipeDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = ''; // Unlock main scroll

  // Clear all running timers to prevent leaks
  Object.keys(state.activeTimers).forEach(stepIdx => {
    clearInterval(state.activeTimers[stepIdx].intervalId);
  });
  state.activeTimers = {};
  state.currentRecipe = null;
}

// Recipe Nutrition Ring Renderers (Portion scale multiplier integrated)
function calculateAndRenderRecipeNutrition(recipe) {
  let calories = 0, protein = 0, fat = 0, carbs = 0;

  recipe.ingredients.forEach(ri => {
    const ing = INGREDIENTS.find(i => i.id === ri.id);
    if (!ing) return;
    const factor = ing.unit === 'шт' ? ri.qty : (ri.qty / 100);
    calories += Math.round(ing.calories * factor);
    protein += ing.protein * factor;
    fat += ing.fat * factor;
    carbs += ing.carbs * factor;
  });

  // Apply portions scale multiplier
  calories = Math.round(calories * state.servingsMultiplier);
  protein = parseFloat((protein * state.servingsMultiplier).toFixed(1));
  fat = parseFloat((fat * state.servingsMultiplier).toFixed(1));
  carbs = parseFloat((carbs * state.servingsMultiplier).toFixed(1));

  DOM.nutriValCalories.textContent = calories;
  DOM.nutriValProtein.textContent = Math.round(protein);
  DOM.nutriValFat.textContent = Math.round(fat);
  DOM.nutriValCarbs.textContent = Math.round(carbs);

  // Circle max variables adjusted for 1, 2, 4 portion scales
  const maxCalories = 800 * state.servingsMultiplier;
  const maxProtein = 50 * state.servingsMultiplier;
  const maxFat = 40 * state.servingsMultiplier;
  const maxCarbs = 100 * state.servingsMultiplier;

  // Set Progress Circles
  setProgressRing(DOM.ringCalories, calories, maxCalories, 213.6);
  setProgressRing(DOM.ringProtein, protein, maxProtein, 188.4);
  setProgressRing(DOM.ringFat, fat, maxFat, 188.4);
  setProgressRing(DOM.ringCarbs, carbs, maxCarbs, 188.4);
}

function setProgressRing(circleEl, val, maxVal, circumference) {
  const percent = Math.min((val / maxVal) * 100, 100);
  const offset = circumference - (percent / 100) * circumference;
  circleEl.style.strokeDashoffset = offset;
}

// Ingredients listing in detail drawer (Portions scale integrated)
function renderDrawerIngredients(recipe) {
  DOM.drawerIngredientsContainer.innerHTML = '';
  
  recipe.ingredients.forEach(ri => {
    const ing = INGREDIENTS.find(i => i.id === ri.id);
    if (!ing) return;
    
    // Scale needed quantity
    const neededQty = ri.qty * state.servingsMultiplier;
    const potQty = state.potContents[ri.id] || 0;
    const isMatching = potQty >= neededQty;
    
    const li = document.createElement('li');
    
    if (isMatching) {
      li.innerHTML = `
        <span><span class="ing-status-icon">✅</span> ${ing.emoji} ${ing.name}</span>
        <strong>${neededQty} ${ing.unit}</strong>
      `;
    } else {
      li.className = 'missing-ing';
      const diff = neededQty - potQty;
      const extraInfo = potQty > 0 ? ` (есть ${potQty} ${ing.unit})` : ' (отсутствует)';
      li.innerHTML = `
        <span><span class="ing-status-icon">❌</span> ${ing.emoji} ${ing.name}${extraInfo}</span>
        <strong>Нужно еще ${diff} ${ing.unit}</strong>
      `;
    }
    
    DOM.drawerIngredientsContainer.appendChild(li);
  });
}

// Steps listing in detail drawer
function renderDrawerSteps(recipe) {
  DOM.drawerStepsContainer.innerHTML = '';
  
  // Load checked status from state cache
  const checkedList = state.checkedSteps[recipe.id] || [];
  
  recipe.steps.forEach((step, index) => {
    const isCompleted = checkedList.includes(index);
    const card = document.createElement('div');
    card.className = `step-card ${isCompleted ? 'completed' : ''}`;
    card.dataset.index = index;

    let timerHTML = '';
    if (step.timer) {
      timerHTML = `
        <div class="step-timer-wrapper" data-step="${index}" data-time="${step.timer}">
          <span class="timer-icon">⏱️</span>
          <span class="timer-digits">${formatTime(step.timer)}</span>
          <button class="timer-ctrl-btn play" aria-label="Старт">▶️</button>
          <button class="timer-ctrl-btn reset" aria-label="Сброс" style="display:none">🔄</button>
        </div>
      `;
    }

    card.innerHTML = `
      <input type="checkbox" class="step-checkbox" id="step-chk-${index}" ${isCompleted ? 'checked' : ''}>
      <div class="step-content">
        <span class="step-number">Шаг ${index + 1}</span>
        <p class="step-text">${step.text}</p>
        ${timerHTML}
      </div>
    `;

    // Hook checkbox state toggling
    const checkbox = card.querySelector('.step-checkbox');
    checkbox.addEventListener('change', () => {
      toggleStepComplete(recipe.id, index, checkbox.checked, card);
    });

    // Hook timer controls if available
    if (step.timer) {
      setupTimerControls(card.querySelector('.step-timer-wrapper'), recipe.id, index);
    }

    DOM.drawerStepsContainer.appendChild(card);
  });

  updateStepsProgressBar(recipe);
}

function toggleStepComplete(recipeId, stepIndex, isChecked, stepCard) {
  sound.playClick();
  
  if (!state.checkedSteps[recipeId]) {
    state.checkedSteps[recipeId] = [];
  }

  if (isChecked) {
    if (!state.checkedSteps[recipeId].includes(stepIndex)) {
      state.checkedSteps[recipeId].push(stepIndex);
    }
    stepCard.classList.add('completed');
  } else {
    state.checkedSteps[recipeId] = state.checkedSteps[recipeId].filter(idx => idx !== stepIndex);
    stepCard.classList.remove('completed');
  }

  const recipe = RECIPES.find(r => r.id === recipeId);
  if (recipe) {
    updateStepsProgressBar(recipe);
  }
}

function updateStepsProgressBar(recipe) {
  const checkedList = state.checkedSteps[recipe.id] || [];
  const pct = recipe.steps.length > 0
    ? Math.round((checkedList.length / recipe.steps.length) * 100)
    : 0;
  
  DOM.stepsProgressFill.style.width = `${pct}%`;
}

// -------------------------------------------------------------
// TIMER UTILITIES
// -------------------------------------------------------------
function setupTimerControls(timerWrapper, recipeId, stepIndex) {
  const playBtn = timerWrapper.querySelector('.timer-ctrl-btn.play');
  const resetBtn = timerWrapper.querySelector('.timer-ctrl-btn.reset');
  const digits = timerWrapper.querySelector('.timer-digits');
  const totalDuration = parseInt(timerWrapper.dataset.time);

  // Initialize or fetch timer state
  if (!state.activeTimers[stepIndex]) {
    state.activeTimers[stepIndex] = {
      intervalId: null,
      timeLeft: totalDuration,
      totalDuration: totalDuration
    };
  }

  const tState = state.activeTimers[stepIndex];
  
  // Render current timer state digits (in case we reopened the drawer)
  digits.textContent = formatTime(tState.timeLeft);
  if (tState.intervalId) {
    playBtn.textContent = '⏸️';
    resetBtn.style.display = 'inline-flex';
  } else if (tState.timeLeft < totalDuration) {
    resetBtn.style.display = 'inline-flex';
  }

  playBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.playClick();
    
    if (tState.intervalId) {
      // Pause
      clearInterval(tState.intervalId);
      tState.intervalId = null;
      playBtn.textContent = '▶️';
    } else {
      // Start/Resume
      playBtn.textContent = '⏸️';
      resetBtn.style.display = 'inline-flex';
      
      tState.intervalId = setInterval(() => {
        tState.timeLeft--;
        digits.textContent = formatTime(tState.timeLeft);
        
        if (tState.timeLeft <= 0) {
          // Timer finished
          clearInterval(tState.intervalId);
          tState.intervalId = null;
          playBtn.textContent = '▶️';
          playBtn.style.display = 'none'; // Hide play when finished
          digits.classList.add('timer-finished');
          sound.playBell();
          
          // Auto check checkbox when timer finishes
          const stepCard = timerWrapper.closest('.step-card');
          const checkbox = stepCard.querySelector('.step-checkbox');
          if (!checkbox.checked) {
            checkbox.checked = true;
            toggleStepComplete(recipeId, stepIndex, true, stepCard);
          }
        }
      }, 1000);
    }
  });

  resetBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.playClick();
    
    clearInterval(tState.intervalId);
    tState.intervalId = null;
    tState.timeLeft = totalDuration;
    
    digits.textContent = formatTime(totalDuration);
    digits.classList.remove('timer-finished');
    playBtn.textContent = '▶️';
    playBtn.style.display = 'inline-flex';
    resetBtn.style.display = 'none';
  });
}

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Start application
window.addEventListener('DOMContentLoaded', init);
