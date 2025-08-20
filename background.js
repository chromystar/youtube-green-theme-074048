// YouTube Green Theme Extension - Background Script
// Handles storage management and extension lifecycle events

class BackgroundManager {
  constructor() {
    this.init();
  }

  init() {
    // Set up event listeners
    this.setupEventListeners();
    
    // Initialize default settings on first install
    this.handleInstall();
  }

  setupEventListeners() {
    // Handle extension installation
    chrome.runtime.onInstalled.addListener((details) => {
      this.onInstalled(details);
    });

    // Handle messages from content script (if needed for future features)
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
    });

    // Handle storage changes to sync across tabs
    chrome.storage.onChanged.addListener((changes, namespace) => {
      this.handleStorageChange(changes, namespace);
    });
  }

  // Handle extension installation or update
  async onInstalled(details) {
    console.log('YouTube Green Theme installed/updated:', details.reason);

    if (details.reason === 'install') {
      // Set default preferences on first install
      await this.setDefaultPreferences();
    } else if (details.reason === 'update') {
      // Handle updates if needed
      await this.handleUpdate(details.previousVersion);
    }
  }

  // Set default preferences
  async setDefaultPreferences() {
    try {
      const defaults = {
        greenThemeEnabled: false,
        version: chrome.runtime.getManifest().version,
        installDate: new Date().toISOString()
      };

      await chrome.storage.sync.set(defaults);
      console.log('YouTube Green Theme: Default preferences set');
    } catch (error) {
      console.error('YouTube Green Theme: Error setting default preferences:', error);
    }
  }

  // Handle extension updates
  async handleUpdate(previousVersion) {
    try {
      // Update version in storage
      await chrome.storage.sync.set({
        version: chrome.runtime.getManifest().version,
        updateDate: new Date().toISOString()
      });

      console.log(`YouTube Green Theme updated from ${previousVersion} to ${chrome.runtime.getManifest().version}`);
    } catch (error) {
      console.error('YouTube Green Theme: Error handling update:', error);
    }
  }

  // Handle messages from content scripts
  handleMessage(message, sender, sendResponse) {
    switch (message.type) {
      case 'GET_THEME_STATE':
        this.getThemeState().then(sendResponse);
        return true; // Keep message channel open for async response

      case 'SET_THEME_STATE':
        this.setThemeState(message.enabled).then(() => {
          sendResponse({ success: true });
        }).catch((error) => {
          sendResponse({ success: false, error: error.message });
        });
        return true;

      case 'RESET_SETTINGS':
        this.resetSettings().then(() => {
          sendResponse({ success: true });
        }).catch((error) => {
          sendResponse({ success: false, error: error.message });
        });
        return true;

      default:
        console.log('YouTube Green Theme: Unknown message type:', message.type);
    }
  }

  // Get current theme state
  async getThemeState() {
    try {
      const result = await chrome.storage.sync.get(['greenThemeEnabled']);
      return { enabled: result.greenThemeEnabled || false };
    } catch (error) {
      console.error('YouTube Green Theme: Error getting theme state:', error);
      return { enabled: false };
    }
  }

  // Set theme state
  async setThemeState(enabled) {
    try {
      await chrome.storage.sync.set({ 
        greenThemeEnabled: enabled,
        lastChanged: new Date().toISOString()
      });
      console.log('YouTube Green Theme: Theme state updated:', enabled);
    } catch (error) {
      console.error('YouTube Green Theme: Error setting theme state:', error);
      throw error;
    }
  }

  // Reset all settings to defaults
  async resetSettings() {
    try {
      await chrome.storage.sync.clear();
      await this.setDefaultPreferences();
      console.log('YouTube Green Theme: Settings reset to defaults');
    } catch (error) {
      console.error('YouTube Green Theme: Error resetting settings:', error);
      throw error;
    }
  }

  // Handle storage changes
  handleStorageChange(changes, namespace) {
    if (namespace === 'sync') {
      // Notify all YouTube tabs about theme changes
      if (changes.greenThemeEnabled) {
        this.notifyTabsOfThemeChange(changes.greenThemeEnabled.newValue);
      }
    }
  }

  // Notify all YouTube tabs about theme changes
  async notifyTabsOfThemeChange(enabled) {
    try {
      const tabs = await chrome.tabs.query({ url: 'https://www.youtube.com/*' });
      
      for (const tab of tabs) {
        chrome.tabs.sendMessage(tab.id, {
          type: 'THEME_CHANGED',
          enabled: enabled
        }).catch(() => {
          // Ignore errors for tabs that might not have the content script loaded
        });
      }
    } catch (error) {
      console.error('YouTube Green Theme: Error notifying tabs:', error);
    }
  }

  // Initialize extension state
  async handleInstall() {
    try {
      // Check if this is a fresh install
      const result = await chrome.storage.sync.get(['version']);
      if (!result.version) {
        await this.setDefaultPreferences();
      }
    } catch (error) {
      console.error('YouTube Green Theme: Error handling install:', error);
    }
  }
}

// Initialize the background manager
new BackgroundManager();