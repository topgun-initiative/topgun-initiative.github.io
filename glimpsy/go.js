// Forwards a shared link to the web game, keeping the challenge. Only the two challenge forms
// and the short post code are carried over; anything else in the address is dropped.
(function () {
  var h = location.hash;
  var q = location.search;
  if (!/^#(c=[A-Za-z0-9+\/_-]+|p=[A-Za-z0-9.+%_-]+)$/.test(h)) h = '';
  if (!/^\?p=[a-z0-9._-]{1,66}$/i.test(q)) q = '';
  location.replace('https://advithhruday.github.io/glimpsy/' + q + h);
})();
