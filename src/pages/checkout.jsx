import Button from '../components/button';
import { CURRENCY, ROUTES } from '../utils/constants';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/cartItem';
import InputGroup from '../components/inputGroup';
import { useState } from 'react';
import { validation } from '../utils/validation';

function Checkout({ cart, onClearCart }) {
  const total = cart.reduce((acc, product) => acc + product.price, 0);
  const [form, setForm] = useState({ fullName: '', phone: '', address: '', paymentType: 'on_delivery' });
  const [formError, setFormError] = useState({ fullName: false, phone: false, address: false, paymentType: false });

  const navigate = useNavigate();

  function onSubmit(e) {
    e.preventDefault();

    const newFormError = {
      fullName: validation.checkText(form.fullName),
      phone: validation.checkText(form.phone),
      address: validation.checkText(form.address),
      paymentType: validation.checkText(form.paymentType),
    };

    setFormError(newFormError);

    if (!validation.checkErrors(newFormError)) {
      onClearCart();
      navigate(ROUTES.ORDER_SUCCESS);
    }
  }

  return (
    <div className="p-5">
      <h1 className="text-4xl mb-5">Checkout</h1>
      <section className="flex flex-col gap-5">
        {cart.map((product) => (
          <CartItem key={product.id} product={product} showActions={false} />
        ))}
        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <InputGroup
            labelName="Full Name"
            type="text"
            value={form.fullName}
            isError={formError.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
          />
          <InputGroup
            labelName="Phone"
            type="text"
            value={form.phone}
            isError={formError.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
          />
          <InputGroup
            labelName="Address"
            type="text"
            value={form.address}
            isError={formError.address}
            onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
          />
          <InputGroup
            labelName="Pay on delivery"
            type="radio"
            value="on_delivery"
            isError={formError.paymentType}
            onChange={(e) => setForm((prev) => ({ ...prev, paymentType: e.target.value }))}
            checked={form.paymentType === 'on_delivery'}
          />
          <InputGroup
            labelName="Pay now"
            type="radio"
            value="online"
            isError={formError.paymentType}
            onChange={(e) => setForm((prev) => ({ ...prev, paymentType: e.target.value }))}
            checked={form.paymentType === 'online'}
          />
          <div className="flex justify-between">
            <p>
              Total: {total} {CURRENCY.SYMBOL}
            </p>
            <div className="flex gap-5">
              <Link to={ROUTES.CART}>
                <Button>Back to cart</Button>
              </Link>
              <Button type="submit">Submit order</Button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}

export default Checkout;