const form = document.querySelector('.form-demo');
const status = form.querySelector('.form-status');

form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Campos válidos. La demostración se ejecuta localmente.';
});

form.addEventListener('reset', () => {
    status.textContent = '';
});
