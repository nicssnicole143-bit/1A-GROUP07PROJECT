document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value;
    var msg = document.getElementById('msg');

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      msg.textContent = 'Enter a valid email address.';
      return;
    }
    if (password.length < 6) {
      msg.textContent = 'Password must be at least 6 characters.';
      return;
    }
    msg.textContent = '';
    window.location.href = "nav.html";
    // TODO: send email and password to your server here (e.g. with fetch)
    alert('Form is valid. Connect this to your backend.');
  });