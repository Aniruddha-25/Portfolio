// Picks the theme from the visitor's local time before first paint, so the page never flashes the
// wrong one: light from 6:00 AM to 5:59 PM, dark otherwise.
// A separate file because the Content Security Policy blocks inline scripts.
(function () {
  var hour = new Date().getHours()
  document.documentElement.dataset.theme = hour >= 6 && hour < 18 ? 'light' : 'dark'
})()
