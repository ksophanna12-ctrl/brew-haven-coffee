import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingBag,
  FiArrowLeft,
  FiX,
  FiCheckCircle,
} from "react-icons/fi"
import { useCart } from "../context/CartContext"

function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal, clearCart } =
    useCart()

  const [showCheckout, setShowCheckout] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState("pending")
  const [orderId] = useState(
    () => `BHC-${Date.now().toString().slice(-8)}`
  )

  useEffect(() => {
    if (!showCheckout || paymentStatus !== "pending") return

    const timer = setTimeout(() => {
      setPaymentStatus("success")
    }, 5000)

    return () => clearTimeout(timer)
  }, [showCheckout, paymentStatus])

  const handleCheckout = () => {
    setPaymentStatus("pending")
    setShowCheckout(true)
  }

  const closeCheckout = () => {
    setShowCheckout(false)
    if (paymentStatus === "success") {
      clearCart()
    }
  }

  const qrData = encodeURIComponent(
    `BrewHavenCoffee|Order:${orderId}|Amount:$${subtotal.toFixed(2)}|DEMO`
  )
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}`

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <section className="cart-hero">
          <div className="cart-hero-overlay" />
          <div className="cart-hero-content">
            <span className="about-breadcrumb">Home / Cart</span>
            <h1>Your Cart</h1>
          </div>
        </section>

        <section className="cart-body">
          <div className="section-container cart-empty">
            <FiShoppingBag />
            <h2>កន្ត្រករបស់អ្នកទទេ</h2>
            <p>
              មិនទាន់មានទំនិញនៅក្នុងកន្ត្រកទេ។ សូមចូលមើលម៉ឺនុយ
              ហើយបន្ថែមទំនិញ។
            </p>
            <Link to="/menu" className="btn btn-primary">
              <FiArrowLeft /> ទៅកាន់ម៉ឺនុយ
            </Link>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <section className="cart-hero">
        <div className="cart-hero-overlay" />
        <div className="cart-hero-content">
          <span className="about-breadcrumb">Home / Cart</span>
          <h1>Your Cart</h1>
        </div>
      </section>

      <section className="cart-body">
        <div className="section-container cart-grid">
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <span className="cart-item-price">
                    ${Number(item.price).toFixed(2)}
                  </span>
                </div>
                <div className="cart-item-qty">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    <FiMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    <FiPlus />
                  </button>
                </div>
                <span className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                  type="button"
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}

            <button type="button" className="cart-clear" onClick={clearCart}>
              សម្អាតកន្ត្រកទាំងអស់
            </button>
          </div>

          <div className="cart-summary">
            <h2>សរុប</h2>
            <div className="cart-summary-row">
              <span>តម្លៃរង</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row cart-summary-total">
              <span>សរុបទាំងអស់</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              className="btn btn-primary cart-checkout"
              onClick={handleCheckout}
            >
              បង់ប្រាក់ជាមួយ ABA PayWay
            </button>
            <Link to="/menu" className="cart-continue">
              <FiArrowLeft /> បន្តទិញទំនិញបន្ថែម
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Checkout QR Modal (DEMO ONLY) ---------- */}
      {showCheckout && (
        <div className="checkout-modal">
          <div className="checkout-modal-content">
            <button
              type="button"
              className="checkout-modal-close"
              onClick={closeCheckout}
              aria-label="Close"
            >
              <FiX />
            </button>

            <span className="checkout-demo-tag">Demo Mode</span>

            {paymentStatus === "pending" ? (
              <>
                <h2>ស្កេន QR ដើម្បីទូទាត់</h2>
                <p className="checkout-order-id">Order #{orderId}</p>

                <div className="qr-wrapper">
                  <img src={qrImageUrl} alt="Payment QR Code" />
                </div>

                <p className="checkout-amount">
                  ចំនួនទឹកប្រាក់: <strong>${subtotal.toFixed(2)}</strong>
                </p>

                <div className="checkout-waiting">
                  <span className="spinner" />
                  <span>កំពុងរង់ចាំការទូទាត់...</span>
                </div>
              </>
            ) : (
              <div className="checkout-success">
                <FiCheckCircle className="checkout-success-icon" />
                <h2>ការទូទាត់ជោគជ័យ!</h2>
                <p className="checkout-order-id">Order #{orderId}</p>
                <p>
                  អរគុណសម្រាប់ការទិញទំនិញ។ ការបញ្ជាទិញរបស់អ្នកកំពុងត្រូវបានរៀបចំ។
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={closeCheckout}
                >
                  បិទ
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
