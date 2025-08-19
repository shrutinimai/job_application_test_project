async function loadDashboard() {
  const token = getToken();
  const stats = await apiRequest('/dashboard', 'GET', null, token);
  const byStatus = stats.byStatus.reduce((acc, curr) => {
    acc[curr.status] = curr.count;
    return acc;
  }, {});

  const div = document.querySelector('#stats');
  div.innerHTML = `
    <p>Total Applications: ${stats.total}</p>
    <p>Applied: ${byStatus.applied || 0}</p>
    <p>Interviewed: ${byStatus.interviewed || 0}</p>
    <p>Offered: ${byStatus.offered || 0}</p>
  `;
}