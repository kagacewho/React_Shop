import Button from '../components/button';
import { ROUTES } from '../utils/constants';
import { useNavigate } from 'react-router-dom';

function Account({ onLogout }) {
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const navigate = useNavigate();

  return (
    <div className="p-5">
      <h1 className="text-4xl mb-5">Account</h1>
      <p>Username: {user.username}</p>
      <div className="mt-5">
        <Button
          onClick={() => {
            localStorage.removeItem('user');
            onLogout(false);
            navigate(ROUTES.SHOP);
          }}
        >
          <p className="text-red-500">Logout</p>
        </Button>
      </div>
    </div>
  );
}

export default Account;