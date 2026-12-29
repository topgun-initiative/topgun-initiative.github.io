// Forwards a shared link to the web game, keeping the challenge. Only the two challenge forms
// and the post and campaign codes are carried over; anything else in the address is dropped.
(function () {
  var h = location.hash;
  var q = location.search;
  if (!/^#(c=[A-Za-z0-9+\/_-]+|p=[A-Za-z0-9.+%_-]+)$/.test(h)) h = '';
  // Keep only the post code and campaign labels, each a short plain word.
  q = q.slice(1).split('&').filter(function (part) { return /^(p|utm_(source|medium|campaign|content))=[a-z0-9._-]{1,66}$/i.test(part); }).join('&');
  if (q) q = '?' + q;
  location.replace('https://advithhruday.github.io/glimpsy/' + q + h);
})();
