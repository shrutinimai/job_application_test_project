async function handleLogin(e) {
  e.preventDefault();
  const email = document.querySelector('#email').value;
  const password = document.querySelector('#password').value;
  try {
    const res = await apiRequest('/auth/login', 'POST', { email, password });
    setToken(res.token);
    alert('Login successful');
    window.location.href = '/dashboard';
  } catch (err) {
    alert('Login failed');
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const name = document.querySelector('#name').value;
  const email = document.querySelector('#email').value;
  const password = document.querySelector('#password').value;
  try {
    const res = await apiRequest('/auth/register', 'POST', { name, email, password });
    alert('Registration successful, please log in.');
    window.location.href = '/login';
  } catch (err) {
    alert('Registration failed');
  }
}
