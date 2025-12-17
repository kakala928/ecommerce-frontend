import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await axios.get('/api/products');
        setProducts(res.data);
      } catch (err) {
        alert('获取商品列表失败：' + err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) return <div>加载中...</div>;

  return (
    <div>
      <h1>商品列表</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {products.map((item) => (
          <div key={item.id} style={{ border: '1px solid #eee', padding: '10px' }}>
            <h3>{item.name}</h3>
            <p>价格：${item.price}</p>
            {item.img_urls && JSON.parse(item.img_urls)[0] && (
              <img 
                src={JSON.parse(item.img_urls)[0]} 
                alt={item.name} 
                style={{ width: '100%', height: '150px', objectFit: 'cover' }} 
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}