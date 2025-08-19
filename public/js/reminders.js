async function loadReminders() {
    const token = getToken();
    const reminders = await apiRequest('/reminders', 'GET', null, token);
    const div = document.querySelector('#reminders');
    div.innerHTML = reminders.map(r => 
        `<p>Reminder for App #${r.applicationId} - ${r.message} at ${new Date(r.remindAt).toLocaleString()}</p>`
    ).join('');
}

async function addReminder(e) {
    e.preventDefault();
    const token = getToken();
    const applicationId = document.querySelector('#applicationId').value;
    const remindAt = document.querySelector('#remindAt').value;
    const email = document.querySelector('#email').value;
    const subject = document.querySelector('#subject').value;
    const message = document.querySelector('#message').value;
    await apiRequest('/reminders', 'POST', { applicationId, remindAt, email, subject, message }, token);
    loadReminders();
}