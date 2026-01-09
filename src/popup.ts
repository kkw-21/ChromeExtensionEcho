document.getElementById('saveBtn')?.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (tab.id) {
        chrome.tabs.sendMessage(tab.id, { action: 'SCRAPE' }, (response) => {
            console.log('Scraped Data:', response);
            chrome.runtime.sendMessage({ type: 'SAVE_CONVERSATION', data: response });
        });
    }
});
