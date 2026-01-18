window.addEventListener('DOMContentLoaded', (event) => {    
    getProducts();
})
var token=localStorage.getItem('token');
if(!token){
    // If no token is found, redirect to login page
    window.location.href='http://localhost:3000/login';
}   
//fetch methodes it recive html...it does't loads the js and css linked to that html
//so have to write separate fetch for navbar
var url='http://localhost:3000';
async function getProducts() {
    try{
        const response = await axios.get(`${url}/api/cart/getcartproducts`,{headers:{'authorization':token}});
        console.log('Fetched products:', response.data);
        const products = response.data.data;
        let total=0;
        const productsContainer = document.getElementById('cart-items-container');
        productsContainer.innerHTML = '';
        if(products.length>0){
        for (const item of products) {
            const productDiv = document.createElement('div');
            console.log('Product in loop:', item.product._id);//it is showing id correctly..not returns objectid('----')
            productDiv.classList.add('product');
            productDiv.innerHTML = `
                <h5>${item.product.title}  Price: $${item.product.price}    Quantity: ${item.quantity}  </h5>
                
                <h6>               Total Price: $${item.product.price * item.quantity}</h6>
                <button onclick="removeFromCart('${item.product._id}')">Remove from Cart</button>

                <hr/>
                
            `;
            total=total+(item.product.price * item.quantity);
            productsContainer.appendChild(productDiv);
        };
        const totalContainer = document.getElementById('total-price');
        totalContainer.innerHTML = `<h3>Total Price: $${total}</h3>`;
        const orderButton = document.getElementById('order-button');
        orderButton.style.display = 'block';
        orderButton.onclick = async function() {
            try{
                const response = await axios.get(`${url}/api/cart/crate-order`, { headers: { 'authorization': token } });
                console.log('Order created:', response.data);
                alert('Order created successfully!');
                getProducts();//refresh the cart items after order
                window.location.href = 'http://localhost:3000/orders';
            }
            catch(error){
                console.error('Error creating order:', error);
                alert('An error occurred while creating the order. Please try again.');
            }
        };
    
    }else{
        const h1=document.querySelector('h1');
        h1.innerText='Your Cart is Empty';
     const orderButton = document.getElementById('order-button');
        orderButton.style.display = 'none';

        const totalContainer = document.getElementById('total-price');
        totalContainer.innerHTML = '';

    }
}
    catch(error){
    
        console.error('Error fetching products:', error);
        alert('An error occurred while fetching the products. Please try again.');
    }
    
}
async function removeFromCart(productId) {
    try{
        const confirmed = window.confirm('Are you sure you want to remove this product from the cart?');
        if (!confirmed) {
            return;
        }
        const response=await axios.post(`${url}/api/cart/removefromcart`,{productId},{headers:{'authorization':token}});
        console.log('Product removed from cart:',response.data);
        alert('Product removed from cart successfully!');
        getProducts();//refresh the cart items after removal
    }
    catch(error){
        console.error('Error removing product from cart:',error);
        alert('An error occurred while removing the product from the cart. Please try again.');
    }
}