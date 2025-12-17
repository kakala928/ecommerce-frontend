import { Routes, Route } from 'react-router-dom';
import ProductList from './pages/Product/ProductList';
import UserLogin from './pages/User/Login';

function App() {
  return (
    <div className="app-container" style={{ padding: '20px' }}>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/login" element={<UserLogin />} />
      </Routes>
    </div>
  );
}

export default App;