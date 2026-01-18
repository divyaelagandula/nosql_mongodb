window.addEventListener('DOMContentLoaded', (event) => {    
    getOrders();
})
var token=localStorage.getItem('token');
if(!token){
    // If no token is found, redirect to login page
    window.location.href='http://localhost:3000/login';
}   
var url='http://localhost:3000';
async function getOrders() {
    try{
        const response = await axios.get(`${url}/api/cart/getorders`,{headers:{'authorization':token}});
        console.log('Fetched orders:', response.data);
        const orders = response.data.data;
        const ordersContainer = document.getElementById('orders-list');
        ordersContainer.innerHTML = '';
        if(orders.length>0){
        for (const order of orders) {
            const orderDiv = document.createElement('div');
            orderDiv.classList.add('order');
            let itemsHtml = '';
            order.items.forEach(item => {
                itemsHtml += `<li>${item.product.title} - Quantity: ${item.quantity} - Price: $${item.product.price}</li>`;
            });
            orderDiv.innerHTML = `
                <h4>Order ID: ${order._id}</h4>
                <ul>
                    ${itemsHtml}
                </ul>
                <h5>Total Amount: $${order.totalAmount}</h5>
                <hr/>
            `;
            ordersContainer.appendChild(orderDiv);
        };
    }else{
        const h1=document.querySelector('h1');
        h1.innerText='No Orders Found';
    }
    }
    catch(error){
        console.error('Error fetching orders:', error);
        alert('An error occurred while fetching orders. Please try again.');
    }
}
