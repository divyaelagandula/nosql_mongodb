const urlparms=new URLSearchParams(window.location.search);
const updateId=urlparms.get('id');
console.log('Update ID:',updateId);
const token=localStorage.getItem('token');
const url='http://localhost:3000';
if(updateId){
    document.querySelector('button[type="submit"]').textContent='Update Product';
    async function fetchProductDetails(){
        try{
            const response=await axios.get(`${url}/api/product/getproductbyid/${updateId}`,{headers:{'authorization':token}})
            console.log('Fetched product for update:',response.data);
            const product=response.data.data;
            document.getElementById('title').value=product.title;
            document.getElementById('price').value=product.price;
            document.getElementById('imageUrl').value=product.imageUrl;
            document.getElementById('description').value=product.description;
        }
        catch(error){
            console.error('Error fetching product for update:',error);
            alert('An error occurred while fetching the product details. Please try again.');
        }
    }
    fetchProductDetails();
}
if(!token){
    // If no token is found, redirect to login page
    window.location.href='http://localhost:3000/login';
}   
fetch('/navbar')
    .then(response => response.text())
    .then(data => {
        document.getElementById('navbar').innerHTML = data;
        if (localStorage.getItem('isAdmin') === 'true') {
            document.querySelector('a[href="/add-product"]').style.display = 'block';
            document.querySelector('a[href="/admin-products"]').style.display = 'block';
        }
    })
    .catch(error => console.error('Error loading navbar:', error));
// The above code fetches the navbar HTML and inserts it into the div with id 'navbar'.
// This allows us to reuse the navbar across different pages without duplicating code.

// You can add more JavaScript code here for handling the add product form submission if needed.
const form=document.querySelector('form');

form.addEventListener('submit',async function(event){
    event.preventDefault();//to prevent default behaviour of form submission
    try{
const title=document.getElementById('title').value;
    const price=document.getElementById('price').value;
    const imageUrl=document.getElementById('imageUrl').value;
    const description=document.getElementById('description').value;

    if(updateId){
        // Update existing product
        const product={title,price,imageUrl,description};
        
        const response=await axios.put(`${url}/api/product/updateproduct/${updateId}`,product,{headers:{'authorization':token}});
        alert('Product updated successfully!');
        window.location.href=`${url}/admin-products`;//redirect to admin products page after update
        form.reset();//to clear the form after submission
        updateId.value='';
        return;
    }
    // Add new product
    const product={title,price,imageUrl,description};
    const response=await axios.post(`${url}/api/product/addproduct`,product,{headers:{'authorization':token}});
   
        alert('Product added successfully!');

        window.location.href=`${url}/add-product`;//to stay on the same page after submission
        form.reset();//to clear the form after submission
    
    }
    catch(error){
        console.error('Error adding product:',error);
        alert('An error occurred while adding the product. Please try again.');
    }
})
    