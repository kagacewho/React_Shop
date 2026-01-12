import { Link } from 'react-router-dom';
import { CURRENCY, ROUTES } from '../utils/constants';

function CartItem({
  product,
  onRemove,
  showActions = true,
}) {
  return (
    <div
      key={product.id}
      className="w-full h-32 border flex items-center justify-between gap-5 pr-5 rounded-md"
    >
      <div className="h-full flex items-center gap-5">
        <div
          className="flex-1 h-full aspect-square bg-center bg-no-repeat bg-cover"
          style={{
            backgroundImage: `url(${product.photo})`,
          }}
        />
        <h3 className="text-xl">{product.name}</h3>
      </div>

      <div className="flex items-center gap-3">
        <p>
          {product.price} {CURRENCY.SYMBOL}
        </p>
        {showActions && (
          <>
            <Link to={`${ROUTES.PRODUCT}/${product.id}`}>
              View
            </Link>
            <button
              onClick={() => {
                if (window.confirm(`Remove ${product.name}?`)) {
                  onRemove(product.id);
                }
              }}
              className="text-red-500"
            >
              Remove
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CartItem;