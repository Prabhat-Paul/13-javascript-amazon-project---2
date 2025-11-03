import { getProduct, loadProductsFetch } from './products.js';
import { formatCurrency } from '../scripts/utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';


export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

export function renderOrdersHTML() {
  let ordersHTML = '';

  if (orders.length === 0 || orders ===undefined) {
    ordersHTML = `
      <div class="empty-orders-message">
       <p> <b>No orders yet.</b> </p>
      </div>
    `;
  } else {
    orders.forEach((order) => {
      const orderTimeString = dayjs(order.orderTime).format('MMMM D');
      
      ordersHTML += `
        <div class="order-container">
          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${orderTimeString}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${formatCurrency(order.totalCostCents)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${order.id}</div>
            </div>
          </div>

          <div class="order-details-grid">
            ${generateProductsHTML(order)}
          </div>
        </div>
        
      `;
    });
  }

  document.querySelector('.js-orders-grid').innerHTML = ordersHTML;

  updateCartQuantityOnOrdersPage();
  
}

function generateProductsHTML(order) {
  let productsHTML = '';

  (order.products || order.cart || []).forEach((productDetails) => {
    const product = getProduct(productDetails.productId);
    
    if (!product) {
      return;
    }
    
    const deliveryDateString = dayjs(productDetails.estimatedDeliveryTime).format('MMMM D');

    productsHTML += `
      <div class="product-image-container">
        <img src="${product.image}">
      </div>

      <div class="product-details">
        <div class="product-name">
          ${product.name}
        </div>
        <div class="product-delivery-date">
          Arriving on: ${deliveryDateString}
        </div>
        <div class="product-quantity">
          Quantity: ${productDetails.quantity}
        </div>
        <button class="buy-again-button button-primary js-buy-again" data-product-id="${product.id}">
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
        </button>
      </div>

      <div class="product-actions">
        <a href="tracking.html?orderId=${order.id}&productId=${product.id}">
          <button class="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    `;
  });

  return productsHTML;
}

function updateCartQuantityOnOrdersPage() {
  // Update cart quantity in the header on orders page
  const cartQuantityElement = document.querySelector('.js-cart-quantity');
  if (cartQuantityElement) {
    const cartFromStorage = JSON.parse(localStorage.getItem('cart')) || [];
    const cartQuantity = cartFromStorage.reduce((total, item) => total + item.quantity, 0);
    cartQuantityElement.innerHTML = cartQuantity;
  }
}

// Initialize function to load and render orders
export function initOrders() {
  loadProductsFetch().then(() => {
    renderOrdersHTML();
  });
}

// Auto-run only if the orders-grid element exists (on orders.html page)
if (document.querySelector('.js-orders-grid')) {
  initOrders();
  
}