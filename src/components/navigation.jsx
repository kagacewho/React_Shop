import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

function Navigation({ isAuthenticated, cartLength }) {
  return (
    <nav>
      <ul>
        <li><Link to={ROUTES.SHOP}>Shop</Link></li>
        <li className="relative">
          <Link to={ROUTES.CART}>
            Cart
            {cartLength > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartLength}
              </span>
            )}
          </Link>
        </li>
        <li>
          {isAuthenticated ? (
            <Link to={ROUTES.ACCOUNT}>Account</Link>
          ) : (
            <Link to={ROUTES.LOGIN}>Login</Link>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;