async function loadApplications() {
    const token = getToken();
    if (!token) return window.location.href = '/login';
    const apps = await apiRequest('/applications', 'GET', null, token);
    const div = document.querySelector('#applications');
    div.innerHTML = apps.map(a => 
      `<p><b>${a.jobTitle}</b> @ ${a.companyName} - ${a.status}</p>`
    ).join('');
}

async function addApplication(e) {
    e.preventDefault();
    const token = getToken();
    const jobTitle = document.querySelector('#jobTitle').value;
    const companyName = document.querySelector('#companyName').value;
    const applicationDate = new Date().toISOString().split('T')[0]; // Assuming today's date
    const status = document.querySelector('#status').value;
    const notes = document.querySelector('#notes').value;
    await apiRequest('/applications', 'POST', { jobTitle, companyName, applicationDate, status, notes }, token);
    loadApplications();
}