import { initGame } from './battle.js';
import { showMainMenu, updateMainMenuDisplay, exposeUIToWindow, loadGame, attachGlobalEventListeners } from './ui.js';

document.addEventListener('DOMContentLoaded', ()=>{
  const splashScreen = document.getElementById('splashScreen');
  const loadingScreen = document.getElementById('loadingScreen');
  const appContainer = document.getElementById('app');

  // Immediately show loading screen and hide main app
  if (loadingScreen) loadingScreen.classList.add('active');
  if (appContainer) appContainer.classList.add('app-hidden');

  // Continue with loading flow immediately

  setTimeout(() => {
    // 2. Hide Splash Screen, Show Loading Screen
    if (splashScreen) splashScreen.classList.remove('active');
    if (loadingScreen) loadingScreen.classList.add('active');

    // Perform game initialization while loading screen is visible
    loadGame();
    initGame();
    exposeUIToWindow(); 
    attachGlobalEventListeners();

    setTimeout(() => {
      // 3. Hide Loading Screen, Show Main App
      if (loadingScreen) loadingScreen.classList.remove('active');
      if (appContainer) appContainer.classList.remove('app-hidden');
      
      // Ensure the main menu screen within the app is properly activated
      showMainMenu(); 
      updateMainMenuDisplay();
    }, 1500); // Simulate loading for 1.5 seconds, then transition to main menu
  }, 2000); // Show splash screen for 2 seconds
});