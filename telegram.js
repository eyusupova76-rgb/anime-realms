// Telegram Mini App initialization (works as a normal website too)
(function(){
  if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor('#0c0d18'); tg.setBackgroundColor('#0c0d18'); } catch(e) {}
  }
})();
