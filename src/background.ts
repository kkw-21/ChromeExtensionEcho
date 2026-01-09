console.log('Echo Background Worker Active');

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'SAVE_CONVERSATION') {
        console.log('Saving conversation to Echo backend:', message.data);
        // TODO: Implement Vercel backend integration
        sendResponse({ status: 'success' });
    }
});
