async function loadListings() {
  const token = getToken();
  const listings = await apiRequest('/job-listings', 'GET', null, token);
  const div = document.querySelector('#listings');
  div.innerHTML = listings.map(l => 
    `<p><b>${l.title}</b> at ${l.Company ? l.Company.name : 'Unknown'}</p>`
  ).join('');
}

async function addListing(e) {
  e.preventDefault();
  const token = getToken();
  const title = document.querySelector('#title').value;
  const companyId = document.querySelector('#companyId').value;
  await apiRequest('/job-listings', 'POST', { title, companyId }, token);
  loadListings();
}