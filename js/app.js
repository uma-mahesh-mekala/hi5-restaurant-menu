// QR Restaurant Menu - Main Application Logic

class MenuApp {
    constructor() {
        this.menuData = null;
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.activeFilters = {
            type: 'all',        // veg, nonveg, beverage, all
            category: 'all',    // category name or 'all'
            protein: 'all',     // chicken, fish, prawns, mutton, paneer, all
            dishType: 'all'     // biryani, curry, starter, tandoori, roti, all
        };
        this.init();
    }

    async init() {
        this.showLoader();
        this.setupTheme();
        await this.loadMenu();
        this.renderFilters();
        this.renderMenu();
        this.hideLoader();
        this.setupEventListeners();
    }

    showLoader() {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.remove('hidden');
    }

    hideLoader() {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 300);
        }
    }

    setupTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.innerHTML = this.currentTheme === 'dark'
                ? '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"/></svg>'
                : '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>';
        }
    }

    async loadMenu() {
        try {
            const response = await fetch('menu.json');
            if (!response.ok) throw new Error('Failed to load menu');
            this.menuData = await response.json();
        } catch (error) {
            console.error('Error loading menu:', error);
            this.showError('Unable to load menu. Please refresh the page.');
        }
    }

    renderMenu() {
        if (!this.menuData) return;

        // Render restaurant header
        this.renderHeader();

        // Render menu categories
        this.renderCategories();
    }

    renderHeader() {
        const header = document.getElementById('restaurantHeader');
        if (!header || !this.menuData.restaurant) return;

        header.innerHTML = `
      <div class="text-center animate-fade-in">
        <h1 class="restaurant-title">${this.menuData.restaurant.name}</h1>
        <p class="restaurant-tagline">${this.menuData.restaurant.tagline}</p>
        ${this.menuData.restaurant.description ? `<p class="restaurant-description">${this.menuData.restaurant.description}</p>` : ''}
      </div>
    `;
    }

    renderFilters() {
        const filterContainer = document.getElementById('filterContainer');
        if (!filterContainer || !this.menuData) return;

        // Basic type filters
        const typeFilters = [
            { id: 'all', label: 'All', icon: '🍽️' },
            { id: 'veg', label: 'Veg', icon: '●', color: 'veg' },
            { id: 'nonveg', label: 'Non-Veg', icon: '▲', color: 'nonveg' }
        ];

        // Protein-based filters (for non-veg items)
        const proteinFilters = [
            { id: 'chicken', label: 'Chicken', icon: '🐔' },
            { id: 'fish', label: 'Fish', icon: '🐟' },
            { id: 'prawns', label: 'Prawns', icon: '🍤' },
            { id: 'mutton', label: 'Mutton', icon: '🥩' },
            { id: 'paneer', label: 'Paneer', icon: '🧀' }
        ];

        // Dish type filters
        const dishTypeFilters = [
            { id: 'biryani', label: 'Biryani', icon: '🍛' },
            { id: 'curry', label: 'Curry', icon: '🥘' },
            { id: 'starter', label: 'Starter', icon: '🍗' },
            { id: 'tandoori', label: 'Tandoori', icon: '🔥' },
            { id: 'roti', label: 'Roti & Naan', icon: '🫓' }
        ];

        filterContainer.innerHTML = `
      <div class="filter-section animate-fade-in">
        <h3 class="filter-title">🍽️ Main Filters</h3>
        <div class="filter-buttons">
          ${typeFilters.map(filter => `
            <button 
              class="filter-btn ${this.activeFilters.type === filter.id && this.activeFilters.protein === 'all' && this.activeFilters.dishType === 'all' ? 'active' : ''} ${filter.color || ''}"
              data-filter-type="${filter.id}"
              data-filter-protein="all"
              data-filter-dish-type="all"
            >
              <span class="filter-icon">${filter.icon}</span>
              <span>${filter.label}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="filter-section animate-fade-in" style="animation-delay: 0.05s">
        <h3 class="filter-title">🥗 By Ingredient</h3>
        <div class="filter-buttons">
          ${proteinFilters.map(filter => `
            <button 
              class="filter-btn ${this.activeFilters.protein === filter.id ? 'active' : ''}"
              data-filter-type="${filter.id === 'paneer' ? 'veg' : 'nonveg'}"
              data-filter-protein="${filter.id}"
              data-filter-dish-type="all"
            >
              <span class="filter-icon">${filter.icon}</span>
              <span>${filter.label}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="filter-section animate-fade-in" style="animation-delay: 0.1s">
        <h3 class="filter-title">🍴 By Dish Type</h3>
        <div class="filter-buttons">
          ${dishTypeFilters.map(filter => `
            <button 
              class="filter-btn ${this.activeFilters.dishType === filter.id ? 'active' : ''}"
              data-filter-type="all"
              data-filter-protein="all"
              data-filter-dish-type="${filter.id}"
            >
              <span class="filter-icon">${filter.icon}</span>
              <span>${filter.label}</span>
            </button>
          `).join('')}
        </div>
      </div>

      ${this.activeFilters.type !== 'all' || this.activeFilters.protein !== 'all' || this.activeFilters.dishType !== 'all' ? `
        <div class="filter-section animate-fade-in" style="animation-delay: 0.15s">
          <button class="filter-btn reset-btn" data-reset="true">
            <span>✖</span>
            <span>Clear All Filters</span>
          </button>
        </div>
      ` : ''}
    `;

        // Add event listeners to filter buttons
        filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (e.currentTarget.dataset.reset === 'true') {
                    this.resetFilters();
                } else {
                    const type = e.currentTarget.dataset.filterType;
                    const protein = e.currentTarget.dataset.filterProtein;
                    const dishType = e.currentTarget.dataset.filterDishType;
                    this.applyAdvancedFilter(type, protein, dishType);
                }
            });
        });
    }

    applyAdvancedFilter(type, protein, dishType) {
        this.activeFilters = { type, protein, dishType, category: 'all' };
        this.renderFilters();
        this.renderCategories();

        // Smooth scroll to menu
        const menuContainer = document.getElementById('menuContainer');
        if (menuContainer) {
            menuContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    resetFilters() {
        this.activeFilters = {
            type: 'all',
            category: 'all',
            protein: 'all',
            dishType: 'all'
        };
        this.renderFilters();
        this.renderCategories();
    }

    applyFilter(type, category) {
        this.activeFilters = { type, category, protein: 'all', dishType: 'all' };
        this.renderFilters();
        this.renderCategories();

        // Smooth scroll to menu
        const menuContainer = document.getElementById('menuContainer');
        if (menuContainer) {
            menuContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    renderCategories() {
        const container = document.getElementById('menuContainer');
        if (!container || !this.menuData.categories) return;

        // Filter categories and items based on active filters
        const filteredCategories = this.menuData.categories
            .map(category => {
                // Filter items by all active filters
                const filteredItems = category.items.filter(item => {
                    // Type filter (veg/nonveg)
                    if (this.activeFilters.type !== 'all' && item.type !== this.activeFilters.type) {
                        return false;
                    }

                    // Protein filter (chicken, fish, prawns, mutton, paneer)
                    if (this.activeFilters.protein !== 'all') {
                        const itemNameLower = item.name.toLowerCase();
                        if (!itemNameLower.includes(this.activeFilters.protein)) {
                            return false;
                        }
                    }

                    // Dish type filter (biryani, curry, starter, tandoori, roti)
                    if (this.activeFilters.dishType !== 'all') {
                        const categoryLower = category.name.toLowerCase();
                        const itemNameLower = item.name.toLowerCase();

                        if (this.activeFilters.dishType === 'biryani' && !categoryLower.includes('biryani') && !itemNameLower.includes('biryani')) {
                            return false;
                        }
                        if (this.activeFilters.dishType === 'curry' && !categoryLower.includes('currie') && !itemNameLower.includes('curry')) {
                            return false;
                        }
                        if (this.activeFilters.dishType === 'starter' && !categoryLower.includes('starter')) {
                            return false;
                        }
                        if (this.activeFilters.dishType === 'tandoori' && !categoryLower.includes('tandoori')) {
                            return false;
                        }
                        if (this.activeFilters.dishType === 'roti' && !categoryLower.includes('roti') && !categoryLower.includes('naan')) {
                            return false;
                        }
                    }

                    return true;
                });

                if (filteredItems.length === 0) return null;

                return { ...category, items: filteredItems };
            })
            .filter(cat => cat !== null);

        // Show message if no items match
        if (filteredCategories.length === 0) {
            container.innerHTML = `
        <div class="no-results animate-fade-in">
          <div class="no-results-icon">🔍</div>
          <h3>No items found</h3>
          <p>Try selecting different filters or clear all filters</p>
        </div>
      `;
            return;
        }

        // Show active filter badge
        let activeFilterText = '';
        if (this.activeFilters.type !== 'all') {
            activeFilterText = this.activeFilters.type === 'veg' ? '● Vegetarian' : '▲ Non-Vegetarian';
        }
        if (this.activeFilters.protein !== 'all') {
            activeFilterText += (activeFilterText ? ' • ' : '') + this.activeFilters.protein.charAt(0).toUpperCase() + this.activeFilters.protein.slice(1);
        }
        if (this.activeFilters.dishType !== 'all') {
            activeFilterText += (activeFilterText ? ' • ' : '') + this.activeFilters.dishType.charAt(0).toUpperCase() + this.activeFilters.dishType.slice(1);
        }

        container.innerHTML = `
      ${activeFilterText ? `
        <div class="active-filter-badge animate-fade-in">
          <span>Showing: ${activeFilterText}</span>
        </div>
      ` : ''}
      ${filteredCategories.map((category, index) => `
        <div class="category-section animate-slide-up" style="animation-delay: ${index * 0.1}s">
          <h2 class="category-title">${category.name}</h2>
          <div class="menu-items">
            ${category.items.map(item => this.renderMenuItem(item)).join('')}
          </div>
        </div>
      `).join('')}
    `;
    }

    renderMenuItem(item) {
        const typeIcon = this.getTypeIcon(item.type);
        const typeClass = this.getTypeClass(item.type);

        return `
      <div class="menu-item">
        <div class="menu-item-header">
          <div class="menu-item-name-wrapper">
            ${typeIcon ? `<span class="type-indicator ${typeClass}">${typeIcon}</span>` : ''}
            <span class="menu-item-name">${item.name}</span>
          </div>
          <span class="menu-item-price">${item.price}</span>
        </div>
        ${item.description ? `<p class="menu-item-description">${item.description}</p>` : ''}
      </div>
    `;
    }

    getTypeIcon(type) {
        const icons = {
            'veg': '●',
            'nonveg': '▲',
            'beverage': '☕'
        };
        return icons[type] || '';
    }

    getTypeClass(type) {
        return type === 'veg' ? 'veg-indicator' :
            type === 'nonveg' ? 'nonveg-indicator' :
                'beverage-indicator';
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.currentTheme);
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        this.setupTheme();
    }

    showError(message) {
        const container = document.getElementById('menuContainer');
        if (container) {
            container.innerHTML = `
        <div class="error-message">
          <p>⚠️ ${message}</p>
        </div>
      `;
        }
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new MenuApp());
} else {
    new MenuApp();
}
