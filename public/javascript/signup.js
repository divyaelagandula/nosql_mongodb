const url = 'http://localhost:3000';
const form = document.querySelector('form');
form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const Confirm_password = document.getElementById('Confirm_password').value;

    if (password !== Confirm_password) {
        alert('Passwords do not match. Please try again.');
        return;
    }
    const userData = {
        name,
        email,
        password
    };
    try {
        const result = await axios.post(`${url}/user/signup`, userData);
        console.log('Signup successful:', result.data);
       
        alert('Signup successful! You can now log in.');
        form.reset();
    }
    catch (error) {
        if (error.status === 400) {
            alert(error.response.data.message);
        } else {
            console.error('Error during signup:', error);
            alert('An error occurred during signup. Please try again.');
        }
    }
});