const API_URL = process.env.API_URL || 'https://your-backend-url/api';

async function request(path: string, options: RequestInit = {}) {
  const url = `${API_URL}${path}`;
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`${res.status} ${res.statusText}: ${text}`);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    // For now, rethrow; callers should handle loading/error state
    throw err;
  }
}

export async function getProducts() {
  return request('/products');
}

export async function getProductById(id: string) {
  return request(`/products/${id}`);
}

export async function addToCart(productId: string, quantity = 1) {
  return request('/cart', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  });
}

export async function placeOrder(orderData: any) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });
}

export default { request, getProducts, getProductById, addToCart, placeOrder };
