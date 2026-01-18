var token = localStorage.getItem('token');
if (!token) {
    // If no token is found, redirect to login page
    window.location.href = 'http://localhost:3000/login';
}
window.addEventListener('DOMContentLoaded', (event) => {    
    getProducts();
})
//fetch methodes it recive html...it does't loads the js and css linked to that html
//so have to write separate fetch for navbar
fetch('/navbar')//fetch default sends a GET request
    .then(response => response.text())
    .then(html => {
        document.getElementById('navbar').innerHTML = html;
        if (localStorage.getItem('isAdmin') === 'true') {
            document.querySelector('a[href="/add-product"]').style.display = 'block';
            document.querySelector('a[href="/admin-products"]').style.display = 'block';
        }
    })
    .catch(error => console.error('Error loading navbar:', error));
// The above code fetches the navbar HTML and inserts it into the div with id 'navbar'.
// This allows us to reuse the navbar across different pages without duplicating code.

// You can add more JavaScript code here for handling the add product form submission if needed.

var url='http://localhost:3000';
async function getProducts() {
    try{
        const response = await axios.get(`${url}/api/product/getproducts`,{headers:{'authorization':token}});
        console.log('Fetched products:', response.data);
        const products = response.data.data;
        const productsContainer = document.getElementById('products-container');
        productsContainer.innerHTML = '';
        for (const product of products) {
            const productDiv = document.createElement('div');
            console.log('Product in loop:', product._id);//it is showing id correctly..not returns objectid('----')
            productDiv.classList.add('product');
            productDiv.innerHTML = `
                <h2>${product.title}</h2>
                <img src="${product.imageUrl}" alt="${product.title}" />
                <p>Price: $${product.price}</p>
                <p>${product.description}</p>
                <button onclick="addToCart('${product._id}')">Add to Cart</button>
                <button onclick="viewDetails('${product._id}')">View Details</button>
            `;
            productsContainer.appendChild(productDiv);
        };
    }
    catch(error){
    
        console.error('Error fetching products:', error);
        alert('An error occurred while fetching the products. Please try again.');
    }
    
}
function viewDetails(productId) {
   
        window.location.href = `${url}/productdetails?id=${productId}`;
}
async function addToCart(productId) {
    try{
        const response=await axios.post(`${url}/api/cart/addtocart`,{productId:productId},{headers:{'authorization':token}});
        console.log('Add to cart response:',response.data);
       
        alert('Product added to cart successfully!');
        window.location.href=`${url}/cart`;//redirect to cart page after adding product to cart
    }
    catch(error){
        console.error('Error adding product to cart:',error);
        alert('An error occurred while adding the product to cart. Please try again.');
    }
}     