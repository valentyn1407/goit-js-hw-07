const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const userEmail = formData.get('email').trim();
    const userPassword = formData.get('password').trim();
    
    if (userEmail === '' || userPassword === '') {
        alert('All form fields must be filled in');
        return
    }
    const userData = {
            email: userEmail,
            password: userPassword,
    };
    
    console.log(userData);

    loginForm.reset();
})
