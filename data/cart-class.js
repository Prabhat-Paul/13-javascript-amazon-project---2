class Cart {
  cartItems ; //any class assigned by(=) and end by(;)
  #localStorageKey ; // using # to transform it into a private prop.

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }// Constructor is basically a set-up code for every object.

  #loadFromStorage(){
    this.cartItems =JSON.parse(localStorage.getItem(this.#localStorageKey));

    if(!this.cartItems){
      this.cartItems= [{
        productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity:2,
        deliveryOptionId:'1'
      },{
        productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity:1,
        deliveryOptionId:'2'
      }];
    };
  }

  saveToStorage(){
    localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItems));
  }

  addToCart(productId){
    let matchingItem;
    
    this.cartItems.forEach((cartItem)=>{
      if(productId===cartItem.productId){
        matchingItem=cartItem;
      }
    });

    const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);

    const quantity=quantitySelector ? Number(quantitySelector.value) : 1;

    if(matchingItem){
      // matchingItem.quantity+=1;
      matchingItem.quantity+=quantity;
    } else {
      this.cartItems.push({
        productId: productId,
        quantity: 1,
        quantity: quantity,
        deliveryOptionId: '1'
      });
    } 
    this.saveToStorage();
  }

  removeFromCart(productId){
    const newCart=[];

    this.cartItemst.forEach((cartItem)=>{
      if((cartItem.productId) !== productId){
        newCart.push(cartItem);
      }
    });

    this.cartItemst = newCart;

    this.saveToStorage();
  }

  calculateCartQuantity(){
    let cartQuantity = 0;

    this.cartItems.forEach((cartItem)=>{
      cartQuantity+= cartItem.quantity 
    });

    return cartQuantity;
  }

  updateQuantity(productId,newQuantity){
    let matchingItem;

    this.cartItems.forEach((cartItem)=>{
      if(productId===cartItem.productId){
        matchingItem = cartItem
      }
    });
    
    matchingItem.quantity = newQuantity;

    this.saveToStorage();
  }

  updateDeliveryOption(productId,deliveryOptionId){
    let matchingItem;
    
    this.cartItems.forEach((cartItem)=>{
      if(productId===cartItem.productId){
        matchingItem=cartItem;
      }
    });

    matchingItem.deliveryOptionId= deliveryOptionId;

    this.saveToStorage();

  }
}


const cart = new Cart('cart-oop');//Instance:this object created from Cart class
const businessCart = new Cart('cart-business');//Instance


console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);










