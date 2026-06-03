/**
 * ExtensionsOS Calculator Application Logic
 * Implements interactive pricing setup, single/multi-method configuration,
 * custom accessible dropdown selectors, and dynamic calculations.
 */

// Global State
const state = {
  currentScreen: 'dashboard', // 'dashboard' or 'calculator'
  multiMethodMode: false,
  selectedMethods: [], // Array of method strings: ['weft', 'tape_in', 'fusion', 'toppers']
  activeMethod: null, // Currently active tab method
  configs: {
    weft: { brand: '', type: '', length: '', pieces: 1, stylistLevel: 'Level 1' },
    tape_in: { brand: '', type: '', length: '', pieces: 1, stylistLevel: 'Level 1' },
    fusion: { brand: '', type: '', length: '', pieces: 20, stylistLevel: 'Level 1' }, // start with 20 bonds
    toppers: { brand: '', type: '', length: '', pieces: 1, stylistLevel: 'Level 1' }
  }
};

// Database: Brands, Types, Lengths, and Pricing Data
const database = {
  methods: {
    weft: {
      name: 'Weft Extensions',
      unitLabel: 'Row',
      unitLabelPlural: 'Rows',
      typicalText: 'Typical: 1-3 rows',
      defaultPieces: 1,
      minPieces: 1,
      maxPieces: 5,
      brands: ['Aqua', 'Bellami', 'Bombshell', 'Donna Bella', 'Habit', 'Hair Compounds', 'Hot Heads'],
      types: {
        'Aqua': ['Hand Tied Weft', 'Machine Weft', 'Genius Weft'],
        'Bellami': ['Volume Weft', 'Flex Weft', 'Hand Tied Weft'],
        'Bombshell': ['Hand Tied Weft', 'Gold Class Weft'],
        'Donna Bella': ['Hand Tied Weft', 'Flat Weft'],
        'Habit': ['Habit Hand Tied Weft'],
        'Hair Compounds': ['Hand Tied Weft', 'Machine Weft'],
        'Hot Heads': ['Sew-In Weft']
      },
      lengths: ['14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch'],
      stylistPricing: {
        'Level 1': 200,
        'Level 2': 250,
        'Level 3': 300,
        'Master': 350
      },
      // Base wholesale price per row per length (default maps to these)
      pricing: {
        '14 inch': 180,
        '16 inch': 210,
        '18 inch': 265, // Match screenshot: Weft, Aqua, 18 inch = $265
        '20 inch': 295,
        '22 inch': 325,
        '24 inch': 360
      }
    },
    tape_in: {
      name: 'Tape-In Extensions',
      unitLabel: 'Pack',
      unitLabelPlural: 'Packs',
      typicalText: 'Typical: 40-80 pieces (2-4 packs)',
      defaultPieces: 1,
      minPieces: 1,
      maxPieces: 8,
      brands: ['Aqua', 'Donna Bella', 'Hot Heads'],
      types: {
        'Aqua': ['Tape In', 'Single Sided Tape In'],
        'Donna Bella': ['Tape In', 'Single Sided Tape In'],
        'Hot Heads': ['Original Tape In', 'Ultimate Tape In']
      },
      lengths: ['12 inch', '14 inch', '16 inch', '18 inch', '22 inch', '22 inch curly/wavy'],
      stylistPricing: {
        'Level 1': 55, // Match screenshot: Tape In Service Cost Level 1 = $55
        'Level 2': 65,
        'Level 3': 75,
        'Master': 90
      },
      pricing: {
        '12 inch': 95,
        '14 inch': 105,
        '16 inch': 115,
        '18 inch': 125,
        '22 inch': 140, // Match screenshot: Tape In, Donna Bella, 22 inch = $140
        '22 inch curly/wavy': 155
      }
    },
    fusion: {
      name: 'Fusion Extensions',
      unitLabel: 'Bond',
      unitLabelPlural: 'Bonds',
      typicalText: 'Typical: 80-150 bonds',
      defaultPieces: 20,
      minPieces: 10,
      maxPieces: 200,
      stepPieces: 10, // increase/decrease by 10 bonds
      brands: ['Aqua', 'Bellami', 'Donna Bella', 'Great Lengths'],
      types: {
        'Aqua': ['K-Tip (Keratin Bond)', 'I-Tip (Microbead)'],
        'Bellami': ['K-Tip', 'I-Tip'],
        'Donna Bella': ['K-Tip', 'I-Tip', 'Flat Tip'],
        'Great Lengths': ['Pre-Bonded Keratin', 'GL Apps']
      },
      lengths: ['16 inch', '18 inch', '20 inch', '22 inch'],
      stylistPricing: {
        'Level 1': 2.50, // Per bond service cost
        'Level 2': 3.00,
        'Level 3': 3.50,
        'Master': 4.50
      },
      pricing: {
        '16 inch': 2.80, // Price per single bond
        '18 inch': 3.10,
        '20 inch': 3.50,
        '22 inch': 3.90
      }
    },
    toppers: {
      name: 'Toppers',
      unitLabel: 'Topper',
      unitLabelPlural: 'Toppers',
      typicalText: 'Typical: 1 topper installation',
      defaultPieces: 1,
      minPieces: 1,
      maxPieces: 3,
      brands: ['Aqua', 'Jon Renau', 'Bellami'],
      types: {
        'Aqua': ['Lace Top Topper', 'Mono Top Topper'],
        'Jon Renau': ['EasiPart French Mono', 'Top Wave Mono', 'Top Smart Lace'],
        'Bellami': ['Lace Topper']
      },
      lengths: ['12 inch', '14 inch', '18 inch', '20 inch'],
      stylistPricing: {
        'Level 1': 150,
        'Level 2': 180,
        'Level 3': 220,
        'Master': 280
      },
      pricing: {
        '12 inch': 399,
        '14 inch': 450,
        '18 inch': 550,
        '20 inch': 650
      }
    }
  }
};

// UI Elements Map
const elements = {
  // Navigation & Screens
  backBtn: document.getElementById('back-btn'),
  screenDashboard: document.getElementById('screen-dashboard'),
  screenCalculator: document.getElementById('screen-calculator'),
  openCalcBtn: document.getElementById('open-calc-btn'),
  extensionsOsCard: document.getElementById('extensions-os-card'),
  
  // Method Grid Selection
  multiMethodToggle: document.getElementById('multi-method-toggle'),
  methodsGrid: document.getElementById('methods-grid'),
  methodsSummaryLabel: document.getElementById('methods-summary-label'),
  methodSectionTitle: document.getElementById('method-section-title'),
  
  // Tab Bar
  multiMethodNav: document.getElementById('multi-method-nav'),
  tabsContainer: document.getElementById('tabs-container'),
  tabScrollLeft: document.getElementById('tab-scroll-left'),
  tabScrollRight: document.getElementById('tab-scroll-right'),
  
  // Config Fields & Card
  configCard: document.getElementById('config-card'),
  configMethodTitle: document.getElementById('config-method-title'),
  groupBrand: document.getElementById('group-brand'),
  groupType: document.getElementById('group-type'),
  groupLength: document.getElementById('group-length'),
  groupPieces: document.getElementById('group-pieces'),
  groupStylist: document.getElementById('group-stylist'),
  
  // Pieces
  typicalPiecesRange: document.getElementById('typical-pieces-range'),
  piecesMinus: document.getElementById('pieces-minus'),
  piecesPlus: document.getElementById('pieces-plus'),
  piecesValue: document.getElementById('pieces-value'),
  packCalcLabel: document.getElementById('pack-calc-label'),
  
  // Stylist Level
  stylistLevelsGrid: document.getElementById('stylist-levels-grid'),
  stylistTierLabel: document.getElementById('stylist-tier-label'),
  
  // Dropdown Triggers and Lists
  brandTrigger: document.getElementById('brand-select-trigger'),
  brandValue: document.getElementById('brand-select-value'),
  brandOptions: document.getElementById('brand-select-options'),
  
  typeTrigger: document.getElementById('type-select-trigger'),
  typeValue: document.getElementById('type-select-value'),
  typeOptions: document.getElementById('type-select-options'),
  
  lengthTrigger: document.getElementById('length-select-trigger'),
  lengthValue: document.getElementById('length-select-value'),
  lengthOptions: document.getElementById('length-select-options'),
  
  // Pricing Card
  pricingCard: document.getElementById('pricing-card'),
  pricingMethodsCount: document.getElementById('pricing-methods-count'),
  pricingBreakdownList: document.getElementById('pricing-breakdown-list'),
  totalHairCost: document.getElementById('total-hair-cost'),
  totalServiceCost: document.getElementById('total-service-cost'),
  combinedPriceVal: document.getElementById('combined-price-val'),
  
  // Reset Action
  startOverBtn: document.getElementById('start-over-btn')
};

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  initCustomSelects();
});

// Event Listeners Setup
function setupEventListeners() {
  // Screen Transition: Dashboard -> Calculator
  elements.openCalcBtn.addEventListener('click', () => navigateScreen('calculator'));
  elements.extensionsOsCard.addEventListener('click', (e) => {
    // If user clicked the card itself, navigate as well
    if (e.target !== elements.openCalcBtn) {
      navigateScreen('calculator');
    }
  });

  // Screen Transition: Back to Dashboard
  elements.backBtn.addEventListener('click', () => navigateScreen('dashboard'));
  
  // Multi-Method Toggle
  elements.multiMethodToggle.addEventListener('click', toggleMultiMethodMode);
  
  // Method Cards Selection
  const methodCards = elements.methodsGrid.querySelectorAll('.method-card');
  methodCards.forEach(card => {
    card.addEventListener('click', () => {
      const methodKey = card.getAttribute('data-method');
      handleMethodSelection(methodKey, card);
    });
  });
  
  // Pieces Counter Buttons
  elements.piecesMinus.addEventListener('click', () => adjustPieces(-1));
  elements.piecesPlus.addEventListener('click', () => adjustPieces(1));
  
  // Tab Scrolling Actions
  elements.tabScrollLeft.addEventListener('click', () => scrollTabs('left'));
  elements.tabScrollRight.addEventListener('click', () => scrollTabs('right'));
  
  // Global Reset Button
  elements.startOverBtn.addEventListener('click', resetCalculator);
}

// NAVIGATION
function navigateScreen(screenName) {
  state.currentScreen = screenName;
  
  if (screenName === 'dashboard') {
    elements.screenDashboard.classList.remove('hidden');
    elements.screenCalculator.classList.add('hidden');
    elements.backBtn.classList.add('hidden');
    resetCalculator();
  } else if (screenName === 'calculator') {
    elements.screenDashboard.classList.add('hidden');
    elements.screenCalculator.classList.remove('hidden');
    elements.backBtn.classList.remove('hidden');
  }
}

// MULTI-METHOD MODE TOGGLE
function toggleMultiMethodMode() {
  state.multiMethodMode = !state.multiMethodMode;
  
  // Visual update of toggle button
  if (state.multiMethodMode) {
    elements.multiMethodToggle.classList.add('active');
    elements.multiMethodToggle.querySelector('span').textContent = 'Multi-Method On';
    elements.methodsSummaryLabel.classList.remove('hidden');
    elements.methodSectionTitle.textContent = 'SELECT METHODS';
  } else {
    elements.multiMethodToggle.classList.remove('active');
    elements.multiMethodToggle.querySelector('span').textContent = 'Add Multiple';
    elements.methodsSummaryLabel.classList.add('hidden');
    elements.methodSectionTitle.textContent = 'SELECT METHOD';
    
    // If multiple methods were selected, keep only the first one
    if (state.selectedMethods.length > 1) {
      const firstMethod = state.selectedMethods[0];
      state.selectedMethods = [firstMethod];
      
      // Update visual grid selection
      const cards = elements.methodsGrid.querySelectorAll('.method-card');
      cards.forEach(card => {
        const mKey = card.getAttribute('data-method');
        if (mKey === firstMethod) {
          card.classList.add('selected');
        } else {
          card.classList.remove('selected');
        }
      });
    }
  }
  
  updateMethodSelectionUI();
}

// METHOD SELECTION HANDLER
function handleMethodSelection(methodKey, cardElement) {
  if (state.multiMethodMode) {
    // Multi-Method selection logic
    const index = state.selectedMethods.indexOf(methodKey);
    if (index > -1) {
      // Deselect
      state.selectedMethods.splice(index, 1);
      cardElement.classList.remove('selected');
    } else {
      // Select
      state.selectedMethods.push(methodKey);
      cardElement.classList.add('selected');
    }
  } else {
    // Single-Method selection logic
    const cards = elements.methodsGrid.querySelectorAll('.method-card');
    cards.forEach(card => card.classList.remove('selected'));
    
    state.selectedMethods = [methodKey];
    cardElement.classList.add('selected');
  }
  
  updateMethodSelectionUI();
}

// UPDATE METHOD UI AND TRANSITIONS
function updateMethodSelectionUI() {
  const count = state.selectedMethods.length;
  
  // Show/Hide summary labels
  if (state.multiMethodMode) {
    elements.methodsSummaryLabel.textContent = `${count} method${count !== 1 ? 's' : ''} selected`;
  }
  
  // Reset active method if it was deselected
  if (count === 0) {
    state.activeMethod = null;
    elements.multiMethodNav.classList.add('hidden');
    elements.configCard.classList.add('hidden');
    elements.pricingCard.classList.add('hidden');
    elements.startOverBtn.classList.add('hidden');
    return;
  }
  
  elements.startOverBtn.classList.remove('hidden');
  
  // Multi-method setup vs Single-method setup
  if (state.multiMethodMode && count > 1) {
    elements.multiMethodNav.classList.remove('hidden');
    
    // Re-render tab buttons
    renderTabs();
    
    // Set active tab to the most recently added or first selected method if none active
    if (!state.activeMethod || !state.selectedMethods.includes(state.activeMethod)) {
      state.activeMethod = state.selectedMethods[0];
    }
    
    setActiveTabUI(state.activeMethod);
  } else {
    elements.multiMethodNav.classList.add('hidden');
    state.activeMethod = state.selectedMethods[0];
  }
  
  // Reveal and render the configurations card for the active method
  elements.configCard.classList.remove('hidden');
  renderConfigurationCard();
  calculatePricing();
}

// MULTI-METHOD TABS RENDER
function renderTabs() {
  elements.tabsContainer.innerHTML = '';
  
  state.selectedMethods.forEach(methodKey => {
    const methodData = database.methods[methodKey];
    const tabBtn = document.createElement('button');
    tabBtn.className = 'tab-btn';
    tabBtn.setAttribute('data-tab-method', methodKey);
    tabBtn.textContent = methodData.name;
    
    tabBtn.addEventListener('click', () => {
      state.activeMethod = methodKey;
      setActiveTabUI(methodKey);
      renderConfigurationCard();
    });
    
    elements.tabsContainer.appendChild(tabBtn);
  });
}

function setActiveTabUI(activeMethodKey) {
  const tabs = elements.tabsContainer.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    const methodKey = tab.getAttribute('data-tab-method');
    if (methodKey === activeMethodKey) {
      tab.classList.add('active');
      // Scroll active tab into view
      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      tab.classList.remove('active');
    }
  });
}

function scrollTabs(direction) {
  const scrollAmount = 150;
  if (direction === 'left') {
    elements.tabsContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  } else {
    elements.tabsContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }
}

// CONFIGURATION CARD RENDER FOR THE ACTIVE METHOD
function renderConfigurationCard() {
  const methodKey = state.activeMethod;
  if (!methodKey) return;
  
  const methodData = database.methods[methodKey];
  const config = state.configs[methodKey];
  
  // Set main header title
  elements.configMethodTitle.textContent = `${methodData.name} Configuration`;
  
  // Reset Form Groups Visibility based on inputs progress
  resetFormFieldsProgress(config, methodData);
  
  // Setup Dropdowns with data
  populateDropdown(elements.brandOptions, methodData.brands, (selectedValue) => {
    config.brand = selectedValue;
    elements.brandValue.textContent = selectedValue;
    config.type = ''; // Reset type, length on brand change
    config.length = '';
    
    // Advance progress
    renderConfigurationCard();
    calculatePricing();
  }, config.brand);
  elements.brandValue.textContent = config.brand || 'Select brand...';
  
  // Populate Type if Brand is selected
  if (config.brand) {
    const types = methodData.types[config.brand] || [];
    populateDropdown(elements.typeOptions, types, (selectedValue) => {
      config.type = selectedValue;
      elements.typeValue.textContent = selectedValue;
      config.length = ''; // Reset length on type change
      
      renderConfigurationCard();
      calculatePricing();
    }, config.type);
    elements.typeValue.textContent = config.type || 'Select type...';
  }
  
  // Populate Length if Type is selected
  if (config.type) {
    populateDropdown(elements.lengthOptions, methodData.lengths, (selectedValue) => {
      config.length = selectedValue;
      elements.lengthValue.textContent = selectedValue;
      
      // Initialize default pieces count if not set or reset
      if (!config.pieces) {
        config.pieces = methodData.defaultPieces;
      }
      
      renderConfigurationCard();
      calculatePricing();
    }, config.length);
    elements.lengthValue.textContent = config.length || 'Select length...';
  }
  
  // Setup Pieces counter and Stylist level grid
  if (config.length) {
    updatePiecesUI(config, methodData);
    renderStylistLevels(config, methodData);
  }
}

// FORM DYNAMIC PROGRESSIVE REVEAL
function resetFormFieldsProgress(config, methodData) {
  // Brand is always visible
  elements.groupBrand.classList.remove('hidden');
  
  // Check Type
  if (config.brand) {
    elements.groupType.classList.remove('hidden');
  } else {
    elements.groupType.classList.add('hidden');
    elements.groupLength.classList.add('hidden');
    elements.groupPieces.classList.add('hidden');
    elements.groupStylist.classList.add('hidden');
    return;
  }
  
  // Check Length
  if (config.type) {
    elements.groupLength.classList.remove('hidden');
  } else {
    elements.groupLength.classList.add('hidden');
    elements.groupPieces.classList.add('hidden');
    elements.groupStylist.classList.add('hidden');
    return;
  }
  
  // Check Counter & Stylist Level
  if (config.length) {
    elements.groupPieces.classList.remove('hidden');
    elements.groupStylist.classList.remove('hidden');
  } else {
    elements.groupPieces.classList.add('hidden');
    elements.groupStylist.classList.add('hidden');
  }
}

// CUSTOM DROPDOWN SELECT SYSTEMS
function initCustomSelects() {
  const dropdownPairs = [
    { trigger: elements.brandTrigger, options: elements.brandOptions },
    { trigger: elements.typeTrigger, options: elements.typeOptions },
    { trigger: elements.lengthTrigger, options: elements.lengthOptions }
  ];
  
  dropdownPairs.forEach(({ trigger, options }) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      
      // Close all other dropdowns first
      dropdownPairs.forEach(pair => {
        if (pair.trigger !== trigger) {
          pair.trigger.classList.remove('open');
          pair.options.classList.add('hidden');
        }
      });
      
      // Toggle current
      const isOpen = trigger.classList.contains('open');
      if (isOpen) {
        trigger.classList.remove('open');
        options.classList.add('hidden');
      } else {
        trigger.classList.add('open');
        options.classList.remove('hidden');
      }
    });
  });
  
  // Close dropdowns on clicking outside
  document.addEventListener('click', () => {
    dropdownPairs.forEach(({ trigger, options }) => {
      trigger.classList.remove('open');
      options.classList.add('hidden');
    });
  });
}

function populateDropdown(optionsContainer, items, onSelectCallback, currentValue) {
  optionsContainer.innerHTML = '';
  
  items.forEach(item => {
    const option = document.createElement('div');
    option.className = 'custom-select-option';
    if (item === currentValue) {
      option.classList.add('selected');
    }
    option.textContent = item;
    
    option.addEventListener('click', (e) => {
      e.stopPropagation();
      onSelectCallback(item);
      optionsContainer.classList.add('hidden');
      optionsContainer.previousElementSibling.classList.remove('open');
    });
    
    optionsContainer.appendChild(option);
  });
}

// PIECES COUNTER SYSTEM
function updatePiecesUI(config, methodData) {
  // Label updates based on method type (Rows for Weft, Bonds for Fusion, etc.)
  const label = elements.groupPieces.querySelector('.form-label');
  label.textContent = `NUMBER OF ${methodData.unitLabelPlural.toUpperCase()}`;
  elements.typicalPiecesRange.textContent = methodData.typicalText;
  
  // Update value display
  elements.piecesValue.textContent = config.pieces;
  
  // Dynamic calculation helper text under the counter (e.g. 1 pack x $140.00)
  const basePrice = getBaseProductPrice(state.activeMethod, config.length);
  const totalItemCost = basePrice * config.pieces;
  
  elements.packCalcLabel.textContent = `${config.pieces} ${config.pieces === 1 ? methodData.unitLabel.toLowerCase() : methodData.unitLabelPlural.toLowerCase()} × $${basePrice.toFixed(2)}`;
}

function adjustPieces(change) {
  const methodKey = state.activeMethod;
  if (!methodKey) return;
  
  const methodData = database.methods[methodKey];
  const config = state.configs[methodKey];
  
  const step = methodData.stepPieces || 1;
  const newValue = config.pieces + (change * step);
  
  if (newValue >= methodData.minPieces && newValue <= methodData.maxPieces) {
    config.pieces = newValue;
    updatePiecesUI(config, methodData);
    calculatePricing();
  }
}

// STYLIST LEVELS SELECTION
function renderStylistLevels(config, methodData) {
  elements.stylistLevelsGrid.innerHTML = '';
  
  const levels = Object.keys(methodData.stylistPricing);
  levels.forEach(level => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'stylist-btn';
    if (level === config.stylistLevel) {
      btn.classList.add('active');
    }
    btn.textContent = level;
    
    btn.addEventListener('click', () => {
      config.stylistLevel = level;
      // Re-highlight active button
      elements.stylistLevelsGrid.querySelectorAll('.stylist-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      calculatePricing();
    });
    
    elements.stylistLevelsGrid.appendChild(btn);
  });
  
  // Subtitle tier text
  elements.stylistTierLabel.textContent = methodData.unitLabel === 'Bond' 
    ? `Per-bond pricing ($${methodData.stylistPricing[config.stylistLevel].toFixed(2)}/bond)`
    : `Service fee tier ($${methodData.stylistPricing[config.stylistLevel].toFixed(2)}/${methodData.unitLabel.toLowerCase()})`;
}

// PRICING CALCULATION ENGINE
function getBaseProductPrice(methodKey, length) {
  const methodData = database.methods[methodKey];
  if (!methodData || !length) return 0;
  return methodData.pricing[length] || 0;
}

function getServicePrice(methodKey, pieces, stylistLevel) {
  const methodData = database.methods[methodKey];
  if (!methodData || !stylistLevel) return 0;
  const rate = methodData.stylistPricing[stylistLevel] || 0;
  return rate * pieces;
}

function calculatePricing() {
  let isAnyConfigured = false;
  let summaryBreakdownHtml = '';
  
  let totalHairCost = 0;
  let totalServiceCost = 0;
  
  // Calculate pricing for each selected method if configured
  state.selectedMethods.forEach(methodKey => {
    const config = state.configs[methodKey];
    const methodData = database.methods[methodKey];
    
    // Fully configured if we have brand, type, and length selected
    if (config.brand && config.type && config.length) {
      isAnyConfigured = true;
      
      const hairBasePrice = getBaseProductPrice(methodKey, config.length);
      const methodHairCost = hairBasePrice * config.pieces;
      const methodServiceCost = getServicePrice(methodKey, config.pieces, config.stylistLevel);
      const methodTotal = methodHairCost + methodServiceCost;
      
      totalHairCost += methodHairCost;
      totalServiceCost += methodServiceCost;
      
      const unitText = config.pieces === 1 ? methodData.unitLabel : methodData.unitLabelPlural;
      
      summaryBreakdownHtml += `
        <div class="breakdown-item">
          <div class="breakdown-item-header">
            <span>${methodData.name}</span>
            <span>$${methodTotal.toFixed(2)}</span>
          </div>
          <div class="breakdown-item-details">
            ${config.brand} ${config.type} • ${config.length} • ${config.pieces} ${unitText.toLowerCase()}
          </div>
          <div class="breakdown-item-lines">
            <div class="breakdown-subline">
              <span>Hair Cost</span>
              <span>$${methodHairCost.toFixed(2)}</span>
            </div>
            <div class="breakdown-subline">
              <span>Service Cost (${config.stylistLevel})</span>
              <span>$${methodServiceCost.toFixed(2)}</span>
            </div>
          </div>
        </div>
      `;
    }
  });
  
  if (isAnyConfigured) {
    elements.pricingCard.classList.remove('hidden');
    elements.pricingBreakdownList.innerHTML = summaryBreakdownHtml;
    
    // Method count update
    const activeCalcsCount = state.selectedMethods.filter(k => {
      const config = state.configs[k];
      return config.brand && config.type && config.length;
    }).length;
    elements.pricingMethodsCount.textContent = `${activeCalcsCount} method${activeCalcsCount !== 1 ? 's' : ''} combined`;
    
    // Grand totals
    elements.totalHairCost.textContent = `$${totalHairCost.toFixed(2)}`;
    elements.totalServiceCost.textContent = `$${totalServiceCost.toFixed(2)}`;
    
    const grandTotal = totalHairCost + totalServiceCost;
    elements.combinedPriceVal.textContent = `$${grandTotal.toFixed(2)}`;
  } else {
    elements.pricingCard.classList.add('hidden');
  }
}

// RESET & RESTART OVER
function resetCalculator() {
  state.selectedMethods = [];
  state.activeMethod = null;
  
  // Clear method grid visual selections
  const cards = elements.methodsGrid.querySelectorAll('.method-card');
  cards.forEach(card => card.classList.remove('selected'));
  
  // Clear configuration entries
  Object.keys(state.configs).forEach(key => {
    state.configs[key] = {
      brand: '',
      type: '',
      length: '',
      pieces: database.methods[key].defaultPieces,
      stylistLevel: 'Level 1'
    };
  });
  
  // Hide downstream UI panels
  elements.multiMethodNav.classList.add('hidden');
  elements.configCard.classList.add('hidden');
  elements.pricingCard.classList.add('hidden');
  elements.startOverBtn.classList.add('hidden');
  
  if (state.multiMethodMode) {
    elements.methodsSummaryLabel.textContent = '0 methods selected';
  }
}
