function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    document.querySelector('.dateTime').textContent = now.toLocaleDateString('en-US', options);
}

updateDateTime();
setInterval(updateDateTime, 1000);

document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.querySelector('input[name="name"]').value.trim();
    const mail = document.querySelector('input[name="mail"]').value.trim();
    const msg = document.querySelector('#message').value.trim();

    if (!name || !mail || !msg) {
        alert(' Please fill in all fields before submitting!');
        return;
    }

    alert(' Message sent successfully!');
    this.reset();
});