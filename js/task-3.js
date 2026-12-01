const input = document.querySelector('#name-input');
const userName = document.querySelector('#name-output');

input.addEventListener('input', () => {
    const value = input.value.trim();
    // userName.textContent = event.target.value;

    if (value !== '') {
        userName.textContent = value;
    } else {
        userName.textContent = 'Anonymous';
    }
})