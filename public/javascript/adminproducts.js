

const token = localStorage.getItem('token');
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

const url='http://localhost:3000';
async function getProducts() {
    try{
        const response = await axios.get(`${url}/api/product/getproducts`,{headers:{'authorization':token}});
        console.log('Fetched products:', response.data);
        const products = response.data.data;
        const productsContainer = document.getElementById('products-container');
        productsContainer.innerHTML = '';
        for (const product of products) {
            const productDiv = document.createElement('div');
            productDiv.classList.add('product');
            productDiv.innerHTML = `
                <h2>${product.title}</h2>
                <img src="${product.imageUrl}" alt="${product.title}" />
                <p>Price: $${product.price}</p>
                <p>${product.description}</p>
               
                <button onclick="deleteProduct('${product._id}')">Delete Product</button>
                <button onclick="editProduct('${product._id}')">Edit Product</button>
            `;
            productsContainer.appendChild(productDiv);
        };
    }
    catch(error){
    
        console.error('Error fetching products:', error);
        alert('An error occurred while fetching the products. Please try again.');
    }
    
}

async function editProduct(updateId) {
window.location.href = `${url}/add-product?id=${updateId}`;
    
}
async function deleteProduct(productId) {
    try{
        confirmation = window.confirm("Are you sure you want to delete this product?");
        if (!confirmation) {
            return; // If the user cancels, exit the function
        }
        const response=await axios.delete(`${url}/api/product/deleteproduct/${productId}`,{headers:{'authorization':token}});
        console.log('Product deleted successfully:',response.data);
        alert('Product deleted successfully!');
        getProducts();//refresh the product list after deletion
    }
    catch(error){
        console.error('Error deleting product:',error);
        alert('An error occurred while deleting the product. Please try again.');
    }
}
    