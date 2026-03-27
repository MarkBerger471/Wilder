// Redirect to login if not authenticated
(function() {
  if (sessionStorage.getItem('wilder_auth') !== 'true') {
    // Determine the path to login.html based on current location
    var path = window.location.pathname;
    if (path.indexOf('/pages/') !== -1) {
      window.location.replace('../login.html');
    } else {
      window.location.replace('login.html');
    }
  }
})();
