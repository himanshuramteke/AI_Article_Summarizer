# AI Article Summarizer Chrome Extension

A Chrome extension that uses Google's Gemini AI to generate intelligent summaries of web articles with just one click.

## Features

- 📄 **Smart Text Extraction**: Automatically detects and extracts article content from web pages
- 🤖 **AI-Powered Summaries**: Uses Google Gemini 1.5 Flash for high-quality summaries
- 📋 **Multiple Summary Types**:
  - **Brief**: 2-3 sentence overview
  - **Detailed**: Comprehensive summary with all main points
  - **Bullet Points**: Key insights in easy-to-read bullet format
- 📋 **Copy to Clipboard**: One-click copying of generated summaries
- ⚡ **Fast & Efficient**: Works on any article webpage instantly
- 🔒 **Privacy-Focused**: Your API key is stored locally in your browser

## Installation

### Option 1: Install from Chrome Web Store (Coming Soon)
*This extension will be available on the Chrome Web Store soon.*

### Option 2: Manual Installation (Developer Mode)

1. **Download the extension files**:
   - Clone or download this repository to your computer

2. **Enable Developer Mode in Chrome**:
   - Open Chrome and navigate to `chrome://extensions/`
   - Toggle "Developer mode" on (top-right corner)

3. **Load the extension**:
   - Click "Load unpacked" button
   - Select the folder containing the extension files
   - The extension should now appear in your extensions list

4. **Pin the extension** (optional):
   - Click the puzzle piece icon in Chrome's toolbar
   - Find "AI Summary for Articles" and click the pin icon

## Setup

### Getting a Google Gemini API Key

1. **Visit Google AI Studio**:
   - Go to [https://aistudio.google.com/](https://aistudio.google.com/)
   - Sign in with your Google account

2. **Get API Key**:
   - Click on "Get API Key" in the left sidebar
   - Click "Create API Key" and select a Google Cloud project
   - Copy the generated API key

3. **Configure the extension**:
   - Click the extension icon in Chrome
   - If it's your first time, the options page will open automatically
   - Paste your API key and click "Save"

## Usage

1. **Navigate to any article** on the web (works best with news articles, blog posts, etc.)

2. **Click the extension icon** in your Chrome toolbar

3. **Choose summary type**:
   - **Brief**: Quick 2-3 sentence summary
   - **Detailed**: Comprehensive overview
   - **Bullet Points**: Key points in list format

4. **Click "Summarize This Page"** and wait for the AI to process the content

5. **Copy the summary** using the "Copy Summary" button if needed

## Supported Websites

The extension works on most websites that contain article content, including:
- News websites (CNN, BBC, Reuters, etc.)
- Blog platforms (Medium, WordPress sites, etc.)
- Documentation sites
- Academic articles
- Any webpage with substantial text content

**Note**: The extension only works on `http://` and `https://` URLs. It cannot access local files or browser pages like `chrome://`.

## File Structure

```
ai-article-summariser/
├── manifest.json          # Extension configuration
├── popup.html            # Extension popup interface
├── popup.js              # Popup functionality and API calls
├── content.js            # Content script for text extraction
├── background.js         # Background script for initialization
├── options.html          # Settings page for API key
├── options.js            # Settings page functionality
├── icon.png              # Extension icon
└── README.md            # This file
```

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions Required**:
  - `activeTab`: Access current webpage content
  - `storage`: Save API key securely
  - `scripting`: Inject content scripts
- **API**: Google Gemini 1.5 Flash
- **Text Limit**: 20,000 characters (automatically truncated if longer)

## Troubleshooting

### Common Issues

**"API key not found" error**:
- Make sure you've set up your Gemini API key in the extension options
- Right-click the extension icon → "Options" to set your API key

**"Could not extract article text"**:
- The page might not contain substantial text content
- Try refreshing the page and try again
- Some websites block content extraction

**"This extension only works on web pages"**:
- Make sure you're on an `http://` or `https://` website
- The extension doesn't work on browser pages like `chrome://` or `file://`

**"Could not connect to the page"**:
- Try refreshing the webpage and try again
- Make sure the website allows content scripts

### API Issues

**"API request failed"**:
- Check your internet connection
- Verify your API key is correct and has quota remaining
- Visit [Google AI Studio](https://aistudio.google.com/) to check your API usage

## Privacy & Security

- **Your API key** is stored locally in your browser using Chrome's storage API
- **Article content** is sent to Google's Gemini API for processing
- **No data** is stored on external servers by this extension
- **API calls** are made directly from your browser to Google's servers

## Development

### Prerequisites
- Google Chrome (version 88+)
- Google Gemini API key

### Local Development
1. Clone this repository
2. Make changes to the code
3. Load the extension in Chrome (Developer mode)
4. Test your changes

### Contributing
Feel free to submit issues, feature requests, or pull requests to improve the extension.

## License

This project is open source and available under the MIT License.

## Changelog

### Version 1.0
- Initial release
- Basic article summarization
- Three summary types (Brief, Detailed, Bullets)
- Copy to clipboard functionality
- Google Gemini integration

## Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the Chrome Developer Console for error messages
3. Open an issue on the project repository

---

**Made with ❤️ for better reading experiences**
