const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function fetchProducts() {
  const res = await fetch(`${API_URL}/products`, { next: { revalidate: 60 } });
  if (!res.ok) {
    console.error('Failed to fetch products');
    return [];
  }
  return res.json();
}

export async function fetchProduct(id: string) {
  const res = await fetch(`${API_URL}/products/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) {
    console.error(`Failed to fetch product ${id}`);
    return null;
  }
  return res.json();
}

export async function createOrder(orderPayload: any, token?: string) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers,
    body: JSON.stringify(orderPayload),
  });
  if (!res.ok) {
    throw new Error('Failed to create order');
  }
  return res.json();
}

export async function fetchMyOrders(token: string) {
  const res = await fetch(`${API_URL}/orders/my-orders`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    cache: 'no-store'
  });
  if (!res.ok) {
    console.error('Failed to fetch orders');
    return [];
  }
  return res.json();
}
