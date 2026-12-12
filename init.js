// Loaded synchronously in <head> so the first paint already has the right theme.
// Kept in its own file (not inline) so the Content Security Policy can stay at script-src 'self'.
(function () {
  var html = document.documentElement;

  // localStorage throws in some privacy modes; fall back to the OS preference
  var theme = null;
  try { theme = localStorage.getItem('theme'); } catch (e) { /* not available */ }
  if (!theme) theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  if (theme === 'light') html.setAttribute('data-theme', 'light');
})();
