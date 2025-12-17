import { useContext } from "react";
import Modal from "./UI/Modal.jsx";
import Button from "./UI/Button.jsx";
import UserProgressContext from "../store/UserProgressContext.jsx";
import CartContext from "../store/CartContext.jsx";

export default function Checkout() {
  const userProgressCtx = useContext(UserProgressContext);
  const cartCtx = useContext(CartContext);

  const cartTotal = cartCtx.items.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  function handleClose() {
    userProgressCtx.hideCheckout();
  }

  function handleSubmit(event) {
    event.preventDefault();

    // later → send order to backend
    console.log("Order submitted");

    userProgressCtx.hideCheckout();
  }

  return (
    <Modal
      className="checkout"
      open={userProgressCtx.progress === "checkout"}
      onClose={handleClose}
    >
      <form onSubmit={handleSubmit}>
        <h2>Checkout</h2>

        <p>Total Amount: <strong>Rs. {cartTotal.toLocaleString("en-LK")}</strong></p>

        <div className="control">
          <label>Full Name</label>
          <input type="text" required />
        </div>

        <div className="control">
          <label>E-Mail Address</label>
          <input type="email" required />
        </div>

        <div className="control">
          <label>Street</label>
          <input type="text" required />
        </div>

        <div className="control-row">
          <div className="control">
            <label>Postal Code</label>
            <input type="text" required />
          </div>

          <div className="control">
            <label>City</label>
            <input type="text" required />
          </div>
        </div>

        <p className="modal-actions">
          <Button type="button" textOnly onClick={handleClose}>
            Close
          </Button>
          <Button>Submit Order</Button>
        </p>
      </form>
    </Modal>
  );
}
