// YouTube Green Theme Extension - Content Script
// Handles theme toggle integration and dynamic content management

class YouTubeGreenTheme {
  constructor() {
    this.isEnabled = false;
    this.observer = null;
    this.toggleButton = null;
    this.init();
  }

  // Initialize the extension
  async init() {
    // Load saved theme preference
    await this.loadThemePreference();
    
    // Wait for YouTube to load, then inject theme toggle
    this.waitForYouTube(() => {
      this.injectThemeToggle();
      this.setupMutationObserver();
    });
  }

  // Load theme preference from storage
  async loadThemePreference() {
    try {
      const result = await chrome.storage.sync.get(['greenThemeEnabled']);
      this.isEnabled = result.greenThemeEnabled || false;
      this.applyTheme();
    } catch (error) {
      console.log('YouTube Green: Could not load theme preference');
    }
  }

  // Save theme preference to storage
  async saveThemePreference() {
    try {
      await chrome.storage.sync.set({ greenThemeEnabled: this.isEnabled });
    } catch (error) {
      console.log('YouTube Green: Could not save theme preference');
    }
  }

  // Wait for YouTube to load properly
  waitForYouTube(callback) {
    const checkInterval = setInterval(() => {
      // Check if YouTube's main navigation is loaded
      const nav = document.querySelector('ytd-masthead') || document.querySelector('#masthead');
      if (nav) {
        clearInterval(checkInterval);
        // Small delay to ensure everything is properly loaded
        setTimeout(callback, 1000);
      }
    }, 100);

    // Fallback timeout
    setTimeout(() => {
      clearInterval(checkInterval);
      callback();
    }, 10000);
  }

  // Inject theme toggle into YouTube's appearance menu
  injectThemeToggle() {
    // Look for the appearance menu button first
    const appearanceButton = this.findAppearanceButton();
    if (!appearanceButton) {
      // Retry after delay if not found
      setTimeout(() => this.injectThemeToggle(), 2000);
      return;
    }

    // Add click listener to appearance button to inject our toggle when menu opens
    appearanceButton.addEventListener('click', () => {
      setTimeout(() => this.addToggleToMenu(), 300);
    });
  }

  // Find YouTube's appearance button
  findAppearanceButton() {
    // Try multiple selectors for different YouTube layouts
    const selectors = [
      '[aria-label*="Appearance"]',
      '[title*="Appearance"]',
      'button[aria-label*="appearance"]',
      'yt-button-renderer[aria-label*="Appearance"]'
    ];

    for (const selector of selectors) {
      const button = document.querySelector(selector);
      if (button) return button;
    }

    // Look in settings menu
    const settingsButtons = document.querySelectorAll('button, yt-button-renderer');
    for (const button of settingsButtons) {
      const text = button.textContent || button.getAttribute('aria-label') || '';
      if (text.toLowerCase().includes('appearance')) {
        return button;
      }
    }

    return null;
  }

  // Add our green theme toggle to the appearance menu
  addToggleToMenu() {
    const menu = document.querySelector('tp-yt-iron-dropdown[aria-label*="Appearance"], ytd-popup-container');
    if (!menu || menu.querySelector('.green-theme-toggle')) {
      return;
    }

    // Create the toggle button using YouTube's styling
    const toggleContainer = document.createElement('div');
    toggleContainer.className = 'green-theme-toggle';
    toggleContainer.style.cssText = `
      padding: 8px 16px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 40px;
      border-radius: 8px;
      margin: 4px 0;
    `;

    toggleContainer.innerHTML = `
      <div style="display: flex; align-items: center; color: var(--yt-spec-text-primary);">
        <svg style="width: 24px; height: 24px; margin-right: 16px; fill: currentColor;" viewBox="0 0 24 24">
          <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6Z"/>
        </svg>
        <span>Green Theme</span>
      </div>
      <div class="toggle-switch" style="
        width: 36px;
        height: 20px;
        background-color: ${this.isEnabled ? '#4CAF50' : 'var(--yt-spec-outline)'};
        border-radius: 10px;
        position: relative;
        transition: background-color 0.3s ease;
      ">
        <div style="
          width: 16px;
          height: 16px;
          background-color: white;
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: ${this.isEnabled ? '18px' : '2px'};
          transition: left 0.3s ease;
        "></div>
      </div>
    `;

    // Add hover effect
    toggleContainer.addEventListener('mouseenter', () => {
      toggleContainer.style.backgroundColor = 'var(--yt-spec-badge-chip-background)';
    });

    toggleContainer.addEventListener('mouseleave', () => {
      toggleContainer.style.backgroundColor = 'transparent';
    });

    // Add click handler
    toggleContainer.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.toggleTheme();
    });

    // Insert the toggle into the menu
    const menuContent = menu.querySelector('div[slot="dropdown-content"], ytd-multi-page-menu-renderer');
    if (menuContent) {
      // Try to insert after existing appearance options
      const existingOptions = menuContent.querySelectorAll('ytd-compact-link-renderer, tp-yt-paper-item');
      if (existingOptions.length > 0) {
        existingOptions[existingOptions.length - 1].after(toggleContainer);
      } else {
        menuContent.appendChild(toggleContainer);
      }
    }
  }

  // Toggle the green theme on/off
  toggleTheme() {
    this.isEnabled = !this.isEnabled;
    this.applyTheme();
    this.saveThemePreference();
    
    // Update the toggle switch visual state
    const toggleSwitch = document.querySelector('.green-theme-toggle .toggle-switch');
    if (toggleSwitch) {
      const slider = toggleSwitch.querySelector('div');
      toggleSwitch.style.backgroundColor = this.isEnabled ? '#4CAF50' : 'var(--yt-spec-outline)';
      slider.style.left = this.isEnabled ? '18px' : '2px';
    }
  }

  // Apply or remove the green theme
  applyTheme() {
    document.documentElement.classList.toggle('youtube-green-theme', this.isEnabled);
  }

  // Setup MutationObserver to handle dynamic content
  setupMutationObserver() {
    if (this.observer) {
      this.observer.disconnect();
    }

    this.observer = new MutationObserver((mutations) => {
      let shouldReinject = false;

      mutations.forEach((mutation) => {
        // Check if new nodes were added that might contain the appearance menu
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            // Check if appearance menu was added
            if (node.matches && (
              node.matches('tp-yt-iron-dropdown') || 
              node.matches('ytd-popup-container') ||
              node.querySelector('tp-yt-iron-dropdown, ytd-popup-container')
            )) {
              setTimeout(() => this.addToggleToMenu(), 100);
            }
          }
        });
      });
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
}

// Initialize the extension when the DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new YouTubeGreenTheme();
  });
} else {
  new YouTubeGreenTheme();
}