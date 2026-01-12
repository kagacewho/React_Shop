import { Link } from 'react-router-dom';
import { CURRENCY, ROUTES } from '../utils/constants';

function Product({ data }) {
  return (
    <Link to={`${ROUTES.PRODUCT}/${data.id}`}>
      <div className="product-card">
        <div
          className="product-image"
          style={{ backgroundImage: `url(${data.photo})` }}
        />
        <div className="product-info">
          <p className="font-medium truncate">{data.name}</p>
          <p className="text-lg font-semibold">
            {data.price} {CURRENCY.SYMBOL}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default Product;