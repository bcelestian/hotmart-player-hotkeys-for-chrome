// background.js
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

chrome.commands.onCommand.addListener(async (command) => {
  console.log(`Command received: ${command}`);
  
  const { hotmart_player_tab } = await chrome.storage.session.get('hotmart_player_tab');

  console.log('Current hotmart_player_tab:', hotmart_player_tab);

  if (hotmart_player_tab === undefined) {
    console.log("no active hotmart_player_tab, ignoring command");
    return;
  }

  if (command === "play_pause") {
    // Handle play/pause command
    console.log('Play/Pause command triggered');
    chrome.tabs.sendMessage(hotmart_player_tab, { type: 'play_pause' })
      .catch(() => clearVideoPlayerTab(hotmart_player_tab));
  } else if (command === "jump_forward") {
    // Handle jump forward command
    console.log('Jump forward command triggered');
    chrome.tabs.sendMessage(hotmart_player_tab, { type: 'jump_forward' })
      .catch(() => clearVideoPlayerTab(hotmart_player_tab));
  } else if (command === "jump_backward") {
    // Handle jump backward command
    console.log('Jump backward command triggered');
    chrome.tabs.sendMessage(hotmart_player_tab, { type: 'jump_backward' })
      .catch(() => clearVideoPlayerTab(hotmart_player_tab));
  }
});

// catch the message from content.js to set the hotmart_player_tab
chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.type === 'set_hotmart_player_tab') {
    console.log('Setting hotmart_player_tab to tabId:', sender.tab.id);
    chrome.storage.session.set({ 'hotmart_player_tab': sender.tab.id });
  }
});

const clearVideoPlayerTab = async (tabId) => {
  const { hotmart_player_tab } = await chrome.storage.session.get(
    'hotmart_player_tab'
  );

  if (hotmart_player_tab === tabId) {
    console.log('Clearing hotmart_player_tab from storage');
    await chrome.storage.session.remove('hotmart_player_tab');
  }
};