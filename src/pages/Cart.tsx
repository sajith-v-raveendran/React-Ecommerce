import { Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";

interface CartProps {
  onContinueShopping: () => void;
}

function Cart({ onContinueShopping }: CartProps) {

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  return (
    <section className="cart-page">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <h2>Your cart is empty 🛒</h2>

          <p>Start adding products to your cart.</p>

          <button type="button" onClick={onContinueShopping}>
            Continue Shopping
          </button>
        </div>

      ) : (

        <div className="cart-layout">

          {/* Cart Items */}
          <div className="cart-items">

            {cart.map((item) => (

              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">

                  <h3>{item.name}</h3>

                  <p>₹{item.price.toLocaleString("en-IN")}</p>

                  <div className="quantity-controls">

                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      <Minus size={16} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => increaseQuantity(item.id)}
                    >
                      <Plus size={16} />
                    </button>

                  </div>

                </div>

                <div className="cart-item-actions">

                  <h3>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </h3>

                  <button
                    type="button"
                    className="remove-btn"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={20} />
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}
          <div className="order-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <hr />

            <div className="summary-row total">
              <strong>Total</strong>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <button
              type="button"
              className="checkout-btn"
              disabled
            >
              Checkout (Coming Soon)
            </button>

            <button
              type="button"
              className="clear-cart-btn"
              onClick={clearCart}
            >
              Clear Cart
            </button>

          </div>

        </div>

      )}

    </section>
  );
}

export default Cart;