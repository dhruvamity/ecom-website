"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";

export default function AccountPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [orders, setOrders] = useState<any[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);

  const [activeTab, setActiveTab] = useState<"orders" | "addresses" | "details">("orders");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    async function loadOrders() {
      if (session && (session as any).accessToken && activeTab === "orders") {
        try {
          const { fetchMyOrders } = await import('@/lib/api');
          const data = await fetchMyOrders((session as any).accessToken);
          setOrders(data);
        } catch (error) {
          console.error("Failed to load orders", error);
        } finally {
          setIsLoadingOrders(false);
        }
      }
    }
    loadOrders();
  }, [session, activeTab]);

  if (status === "loading") {
    return <main className="min-h-[50vh] flex items-center justify-center">Loading...</main>;
  }

  if (!session) {
    return null; // Will redirect
  }

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/login");
  };

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
      <div className="flex justify-between items-center mb-stack-md pb-4 border-b border-outline-variant">
        <div>
          <h1 className="font-display-md text-display-md text-primary">My Account</h1>
          <p className="font-body-md text-on-surface-variant">Welcome back, {session?.user?.name}!</p>
        </div>
        <button onClick={handleLogout} className="text-secondary font-title-sm hover:underline">
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation Sidebar */}
        <div className="md:col-span-1 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab("orders")}
            className={`text-left px-6 py-4 rounded-xl font-title-md transition-all ${activeTab === 'orders' ? 'bg-primary text-on-primary shadow-sm' : 'bg-surface hover:bg-surface-container text-on-surface'}`}
          >
            Order History
          </button>
          <button 
            onClick={() => setActiveTab("addresses")}
            className={`text-left px-6 py-4 rounded-xl font-title-md transition-all ${activeTab === 'addresses' ? 'bg-primary text-on-primary shadow-sm' : 'bg-surface hover:bg-surface-container text-on-surface'}`}
          >
            Saved Addresses
          </button>
          <button 
            onClick={() => setActiveTab("details")}
            className={`text-left px-6 py-4 rounded-xl font-title-md transition-all ${activeTab === 'details' ? 'bg-primary text-on-primary shadow-sm' : 'bg-surface hover:bg-surface-container text-on-surface'}`}
          >
            Account Details
          </button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-2">
          
          {activeTab === "orders" && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <h2 className="font-headline-md text-headline-md text-primary mb-6">Recent Orders</h2>
              
              {isLoadingOrders ? (
                <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 text-center text-on-surface-variant shadow-sm mb-4">
                  <p>Loading orders...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 text-center text-on-surface-variant shadow-sm mb-4">
                  <span className="material-symbols-outlined text-4xl mb-2 opacity-50">shopping_bag</span>
                  <p>You haven't placed any orders yet.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {orders.map((order) => (
                    <div key={order.id} className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
                      <div className="flex justify-between items-center border-b border-outline-variant pb-4 mb-4">
                        <div>
                          <p className="text-sm text-on-surface-variant">Order ID: {order.id}</p>
                          <p className="text-sm text-on-surface-variant">{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-title-md text-primary">${order.totalAmount.toFixed(2)}</p>
                          <span className="inline-block mt-1 px-3 py-1 bg-tertiary/10 text-tertiary rounded-full text-xs font-bold uppercase tracking-wider">
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {order.orderItems.map((item: any) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span>{item.quantity}x {item.product?.name || 'Product'}</span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="text-center mt-8">
                <Link href="/shop" className="text-secondary hover:underline font-title-sm">
                  Browse products
                </Link>
              </div>
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <h2 className="font-headline-md text-headline-md text-primary mb-6">Saved Addresses</h2>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 text-center text-on-surface-variant shadow-sm mb-4">
                <span className="material-symbols-outlined text-4xl mb-2 opacity-50">location_on</span>
                <p>No addresses saved yet.</p>
                <button className="mt-4 px-6 py-2 bg-primary text-on-primary rounded-full font-title-sm hover:bg-surface-tint transition-all">Add Address</button>
              </div>
            </div>
          )}

          {activeTab === "details" && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <h2 className="font-headline-md text-headline-md text-primary mb-6">Account Details</h2>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm mb-4">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-on-surface-variant mb-1">Name</label>
                    <p className="font-body-lg text-on-surface">{session?.user?.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm text-on-surface-variant mb-1">Email</label>
                    <p className="font-body-lg text-on-surface">{session?.user?.email}</p>
                  </div>
                  <button className="mt-4 text-secondary font-title-sm hover:underline">Change Password</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}
