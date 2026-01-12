import { useParams, useNavigate } from 'react-router-dom';
import { CURRENCY, ROUTES } from '../utils/constants';

function Product({ products, cart, onAddToCart, onRemoveFromCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <p style={{ textAlign: 'center', padding: '40px' }}>Product not found</p>;
  }

  const isInCart = cart.some((p) => p.id === product.id);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
          padding: '40px',
          display: 'flex',
          gap: '40px',
          alignItems: 'flex-start'
        }}>
          <div style={{
            flex: '0 0 500px',
            height: '500px',
            backgroundImage: `url(${product.photo})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '20px'
          }} />

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px', justifyContent: 'center' }}>
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '16px' }}>{product.name}</h1>
              <p style={{ fontSize: '18px', color: '#6b7280', lineHeight: '1.6', marginBottom: '24px' }}>
                {product.description}
              </p>
              <p style={{ fontSize: '32px', fontWeight: '600', color: '#555555' }}>
                {product.price} {CURRENCY.SYMBOL}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
              {isInCart ? (
                <button onClick={() => onRemoveFromCart(product.id)} style={{
                  padding: '16px 32px',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  fontSize: '18px',
                  fontWeight: '500',
                  borderRadius: '9999px',
                  border: '1px solid #d1d5db',
                  cursor: 'pointer'
                }}>
                  Remove from cart
                </button>
              ) : (
                <button onClick={() => onAddToCart(product)} style={{
                  padding: '16px 48px',
                  backgroundColor: '#555555',
                  color: 'white',
                  fontSize: '18px',
                  fontWeight: '500',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  Add to cart
                </button>
              )}

              <button onClick={() => navigate(ROUTES.SHOP)} style={{
                padding: '16px 32px',
                backgroundColor: '#f3f4f6',
                color: '#374151',
                fontSize: '18px',
                fontWeight: '500',
                borderRadius: '9999px',
                border: '1px solid #d1d5db',
                cursor: 'pointer'
              }}>
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;