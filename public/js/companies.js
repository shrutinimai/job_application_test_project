async function loadCompanies() {
  const token = getToken();
  const companies = await apiRequest('/companies', 'GET', null, token);
  const div = document.querySelector('#companies');
  div.innerHTML = companies.map(c => 
    `<p><b>${c.name}</b> - ${c.industry || ''}</p>`
  ).join('');
}

async function addCompany(e) {
  e.preventDefault();
  const token = getToken();
  const name = document.querySelector('#name').value;
  const industry = document.querySelector('#industry').value;
  await apiRequest('/companies', 'POST', { name, industry }, token);
  loadCompanies();
}
