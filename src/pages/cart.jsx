import { Link } from 'react-router-dom';
import { CURRENCY, ROUTES } from '../utils/constants';

function Cart({ cart, onUpdateQuantity, onRemoveFromCart }) {
  const total = cart.reduce((acc, p) => acc + p.price * (p.quantity || 1), 0);

  if (cart.length === 0) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f9fafb',
        padding: '40px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>Your cart is empty</h1>
        <p style={{ color: '#6b7280', marginBottom: '32px' }}>Looks like you haven't added anything yet.</p>
        <Link to={ROUTES.SHOP}>
          <button style={{
            padding: '16px 48px',
            backgroundColor: '#555555',
            color: 'white',
            fontSize: '18px',
            fontWeight: '500',
            borderRadius: '9999px',
            border: 'none',
            cursor: 'pointer'
          }}>
            Continue shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      padding: '40px 20px'
    }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px' }}>Cart</h1>

      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {cart.map((product) => (
          <div key={product.id} style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            transition: 'all 0.2s ease'
          }} onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
          }} onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              backgroundImage: `url(${product.photo})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '12px',
              flexShrink: 0
            }} />

            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>{product.name}</h3>
              <p style={{ fontSize: '18px', fontWeight: '500', color: '#555555' }}>
                {product.price} {CURRENCY.SYMBOL}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button onClick={() => onUpdateQuantity(product.id, -1)} style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#f3f4f6',
                border: '1px solid #d1d5db',
                fontSize: '20px',
                cursor: 'pointer'
              }}>-</button>
              <span style={{ fontSize: '18px', minWidth: '40px', textAlign: 'center', fontWeight: '500' }}>
                {product.quantity || 1}
              </span>
              <button onClick={() => onUpdateQuantity(product.id, 1)} style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#f3f4f6',
                border: '1px solid #d1d5db',
                fontSize: '20px',
                cursor: 'pointer'
              }}>+</button>
            </div>

            <button onClick={() => onRemoveFromCart(product.id)} style={{
              color: '#ffffff',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer'
            }}>
              Remove
            </button>
          </div>
        ))}

        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
          padding: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <p style={{ fontSize: '24px', fontWeight: '600' }}>
            Total: {total} {CURRENCY.SYMBOL}
          </p>
          <Link to={ROUTES.CHECKOUT}>
            <button style={{
              padding: '18px 56px',
              backgroundColor: '#555555',
              color: 'white',
              fontSize: '20px',
              fontWeight: '500',
              borderRadius: '9999px',
              border: 'none',
              cursor: 'pointer'
            }}>
              Checkout
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;