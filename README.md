# YouTube Green Theme Extension

A Chrome extension that adds a "Green Theme" option to YouTube's appearance settings, replacing YouTube's signature red accent colors with a fresh, nature-inspired green color scheme.

## Features

- 🎨 **Custom Green Theme**: Replaces YouTube's red accents with green tones
- 🔧 **Native Integration**: Seamlessly integrates with YouTube's existing appearance menu
- 🌓 **Dark/Light Mode Compatible**: Works perfectly with both YouTube themes
- ⚡ **Instant Switching**: Theme changes apply immediately without page reload
- 💾 **Persistent Preferences**: Your theme choice is saved and synced across devices
- 🔄 **Dynamic Content Support**: Handles YouTube's dynamic loading with MutationObserver
- 📱 **All Layouts Supported**: Works on home page, video pages, search, shorts, and more

## Installation

### Method 1: Chrome Web Store (Recommended)
*Note: This extension is not yet published on the Chrome Web Store*

### Method 2: Developer Mode Installation

1. **Download the Extension**
   - Download or clone this repository to your computer
   - Extract the files if downloaded as a ZIP

2. **Enable Developer Mode in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Toggle "Developer mode" on (top-right corner)

3. **Load the Extension**
   - Click "Load unpacked" button
   - Select the folder containing the extension files
   - The extension should now appear in your extensions list

4. **Verify Installation**
   - Navigate to [YouTube](https://www.youtube.com)
   - Look for the YouTube Green extension icon in your browser toolbar
   - The extension should be active and ready to use

## How to Use

1. **Access the Theme Toggle**
   - Go to any YouTube page
   - Click on your profile picture (top-right corner)
   - Select "Appearance" from the dropdown menu
   - You'll see a new "Green Theme" toggle option

2. **Enable Green Theme**
   - Toggle the "Green Theme" switch to ON
   - The page will instantly apply the green color scheme
   - Your preference will be automatically saved

3. **Disable Green Theme**
   - Return to the Appearance menu
   - Toggle the "Green Theme" switch to OFF
   - YouTube will return to its default red theme

## What Changes

The green theme modifies the following YouTube elements:

### Primary Elements
- YouTube logo color
- Subscribe buttons
- Like/dislike buttons (when active)
- Video progress bars
- Volume sliders

### Interface Elements
- Links and video titles
- Navigation highlights
- Search suggestions
- Playlist indicators
- Live stream badges

### Interactive Elements
- Button hover states
- Focus indicators
- Toggle switches
- Menu item highlights
- Notification indicators

## Technical Details

### Files Structure
```
├── manifest.json       # Extension configuration
├── content.js          # Main functionality and YouTube integration
├── background.js       # Storage management and lifecycle events
├── styles.css          # Green theme CSS overrides
├── icon16.png          # Extension icon (16x16)
├── icon48.png          # Extension icon (48x48)
├── icon128.png         # Extension icon (128x128)
└── README.md           # This file
```

### Permissions
- `storage`: Save user preferences
- `activeTab`: Access YouTube pages
- `https://www.youtube.com/*`: Apply theme to YouTube

### Browser Compatibility
- Chrome 88+ (Manifest V3 support required)
- Microsoft Edge 88+ (Chromium-based)
- Other Chromium-based browsers with Manifest V3 support

## Troubleshooting

### Theme Toggle Not Appearing
- Refresh the YouTube page
- Make sure you're on youtube.com (not m.youtube.com)
- Check that the extension is enabled in chrome://extensions/
- Try clicking on different YouTube pages (home, video, etc.)

### Theme Not Applying
- Verify the toggle is switched ON in the Appearance menu
- Clear browser cache and reload YouTube
- Check browser console for any error messages
- Try disabling other YouTube-related extensions temporarily

### Theme Reverts After Page Load
- This is normal behavior - the extension reapplies the theme automatically
- If theme doesn't reapply, try refreshing the page
- Check that the extension has proper permissions

### Performance Issues
- The extension uses MutationObserver to handle dynamic content
- If you experience slowdowns, try disabling the extension temporarily
- Report persistent issues on the project's issue tracker

## Privacy & Data

- **No Data Collection**: This extension does not collect, store, or transmit any personal data
- **Local Storage Only**: Theme preferences are stored locally in Chrome's sync storage
- **No External Requests**: The extension operates entirely offline
- **No Analytics**: No usage tracking or analytics are implemented

## Contributing

Contributions are welcome! Please feel free to:

- Report bugs or issues
- Suggest new features
- Submit pull requests
- Improve documentation

## License

This project is open source and available under the MIT License.

## Changelog

### Version 1.0.0
- Initial release
- Green theme implementation
- Native YouTube integration
- Dark/light mode compatibility
- Persistent preference storage
- Dynamic content support

## Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Look for existing issues in the project repository
3. Create a new issue with detailed information about your problem

---

**Enjoy your new green YouTube experience! 🌱**