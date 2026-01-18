const form=document.querySelector('form');
const url='http://localhost:3000';
form.addEventListener('submit',async (event)=>{
    event.preventDefault();//to prevent default behaviour of form submission
    try{
        const email=document.getElementById('email').value;
        const password=document.getElementById('password').value;

        const loginData={email,password};
        const response=await axios.post(`${url}/user/login`,loginData);
        console.log('Login successful:',response.data.user);
        localStorage.setItem('token',response.data.token);
        localStorage.setItem('isAdmin',response.data.user.isAdmin);
        alert('Login successful!');
        form.reset();//to clear the form after submission
        // Redirect to shop page after successful login
       window.location.href=`${url}/shop`;
    }
    catch(error){
        if(error.response && error.response.status===401){
            alert(error.response.data.message);
        }else{
            console.error('Error during login:',error);
            alert('An error occurred during login. Please try again.');
        }
    }
})