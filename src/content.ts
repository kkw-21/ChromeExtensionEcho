console.log('Echo Content Script Loaded');

function scrapeConversation() {
    const url = window.location.href;
    let data = {};

    if (url.includes('chatgpt.com')) {
        // Basic ChatGPT scraping logic
        const messages = document.querySelectorAll('.message-content');
        data = { source: 'ChatGPT', count: messages.length };
    } else if (url.includes('claude.ai')) {
        data = { source: 'Claude' };
    } else if (url.includes('gemini.google.com')) {
        data = { source: 'Gemini' };
    }

    return data;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'SCRAPE') {
        const data = scrapeConversation();
        sendResponse(data);
    }
});
