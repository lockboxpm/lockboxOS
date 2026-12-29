import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { createCheckoutSession } from '../services/stripe';

interface FloatingCartProps {
  onNavigate?: (panel: string) => void;
}

const FloatingCart: React.FC<FloatingCartProps> = ({ onNavigate }) => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const count = getCartCount();

  const handleCheckout = async () => {
    if (cartItems.length === 0 || isCheckingOut) return;
    setIsCheckingOut(true);
    try {
      const { url } = await createCheckoutSession(cartItems);
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Checkout failed. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (count === 0 && !isOpen) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#06182c] text-white border border-[#57e2ce]/50 shadow-xl hover:bg-[#00776e] transition-all flex items-center justify-center print:hidden"
        aria-label={`Shopping cart (${count} items)`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        {count > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#57e2ce] text-[#06182c] text-xs font-mono font-bold flex items-center justify-center">
            {count}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-[#06182c]/60 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white border-l border-[#ccd9d9] text-[#102238] z-50 flex flex-col shadow-2xl">
            <div className="p-5 border-b border-[#ccd9d9] bg-[#06182c] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="/mark-on-dark.svg" alt="" className="w-6 h-6" />
                <h2 className="text-lg font-bold">Your Cart ({count})</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[#cedce5] hover:text-white"
                aria-label="Close cart"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12 text-[#465b69]">
                  <p className="font-semibold text-[#102238]">Your cart is empty</p>
                  {onNavigate && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        onNavigate('store');
                      }}
                      className="mt-4 c-btn c-btn-dark text-sm"
                    >
                      Browse merchandise
                    </button>
                  )}
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3.5 bg-[#f1f8f7] rounded-lg border border-[#ccd9d9]"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-md object-cover bg-white border border-[#ccd9d9]"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-[#102238] truncate">{item.name}</h3>
                      <p className="text-xs text-[#465b69]">{item.category}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded bg-white border border-[#ccd9d9] text-[#102238] hover:border-[#00776e] flex items-center justify-center text-sm font-bold"
                        >
                          -
                        </button>
                        <span className="text-sm font-mono w-6 text-center">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded bg-white border border-[#ccd9d9] text-[#102238] hover:border-[#00776e] flex items-center justify-center text-sm font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-mono font-bold text-[#00776e]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-red-700 hover:underline mt-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-5 border-t border-[#ccd9d9] bg-[#f1f8f7] space-y-3">
                <div className="flex justify-between items-center text-[#102238]">
                  <span className="font-semibold">Subtotal</span>
                  <span className="font-mono font-bold text-lg text-[#00776e]">
                    ${getCartTotal().toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-3 bg-[#102238] hover:bg-[#00776e] text-white font-bold rounded-md transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isCheckingOut ? 'Redirecting to Stripe...' : 'Checkout with Stripe'}
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full py-1.5 text-xs text-[#465b69] hover:text-red-700"
                >
                  Clear cart
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};

export default FloatingCart;
