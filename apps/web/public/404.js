// Turn path-style links (/d/abc, /account, /join/xyz) into the app's hash routes.
(function () {
  var p = location.pathname.replace(/\/+$/, '');
  if (/^\/(d\/[\w-]+(\/(present|presenter|play)(\/\d+)?)?|account|reset\/[\w.-]+|join\/[\w.-]+)$/.test(p)) {
    location.replace('/#' + p);
  }
})();
