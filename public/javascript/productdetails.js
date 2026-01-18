var token=localStorage.getItem('token');
if(!token){
    // If no token is found, redirect to login page
    window.location.href='http://localhost:3000/login';
}   
const params=new URLSearchParams(window.location.search);
const productId=params.get('id');
var url='http://localhost:3000';
window.addEventListener('DOMContentLoaded', (event) => {    
    getProductDetails();
})
function getProductDetails() {
    try{
        axios.get(`${url}/api/product/getproductbyid/${productId}`,{headers:{'authorization':token}})
        .then(response=>{
            console.log('Fetched product details:',response.data);
            const product=response.data.data;
            const  productDetailsContainer=document.getElementById('product-details-container');
            productDetailsContainer.innerHTML=`
                <h2>${product.title}</h2>
                <img src="${product.imageUrl}" alt="${product.title}" />
                <p>Price: $${product.price}</p>
                <p>${product.description}</p>
                <button>Add to Cart</button>
            `;  
        })
        .catch(error=>{
            console.error('Error fetching product details:',error);
            alert('An error occurred while fetching the product details. Please try again.');
        });
    }
    catch(error){
        console.error('Error in getProductDetails function:',error);
        alert('An error occurred while fetching the product details. Please try again.');
    }
}