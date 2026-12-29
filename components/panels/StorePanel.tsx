import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import type { Product } from '../../types';
import { fetchPrintfulProducts, type PrintfulProduct } from '../../services/printful';
import { createCheckoutSession } from '../../services/stripe';

const StorePanel: React.FC = () => {
  const { addToCart, cart, removeFromCart, updateCartQuantity, cartTotal } = useData();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [printfulProducts, setPrintfulProducts] = useState<PrintfulProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [addedToast, setAddedToast] = useState<{
    name: string;
    count: number;
    price: number;
  } | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const products = await fetchPrintfulProducts();
      setPrintfulProducts(products);
      const defaults: Record<string, number> = {};
      products.forEach((p) => {
        if (p.variants.length > 0) {
          defaults[p.id] = p.variants[0].id;
        }
      });
      setSelectedVariants(defaults);
    } catch (err) {
      setError('Failed to load merchandise catalog. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = (product: PrintfulProduct) => {
    const selectedVariantId = selectedVariants[product.id];
    const variant = product.variants.find((v) => v.id === selectedVariantId);

    const cartProduct: Product = {
      id: `${product.id}_${selectedVariantId}`,
      name: variant ? `${product.name} - ${variant.name}` : product.name,
      price: variant?.price || product.price,
      image: product.image,
      category: product.category,
      description: product.description,
    };

    addToCart(cartProduct);
    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 2200);

    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0) + 1;
    setAddedToast({
      name: cartProduct.name,
      count: totalCount,
      price: cartTotal + cartProduct.price,
    });
    setTimeout(() => setAddedToast(null), 4000);
  };

  const handleCheckout = async () => {
    if (cart.length === 0 || isCheckingOut) return;
    setIsCheckingOut(true);
    try {
      const { url } = await createCheckoutSession(cart);
      if (url) {
        window.location.href = url;
      }
    } catch (err) {
      console.error('Checkout error:', err);
      alert('Checkout failed. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="c-editorial">
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">Studio &amp; field gear</div>
          <h1>Merchandise</h1>
          <p className="c-lead">
            Official Lockbox &amp; The Professor apparel and field goods, printed to order via Printful with Stripe checkout.
          </p>
        </div>
      </section>

      <section className="c-block c-soft">
        <div className="c-wrap">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-[#ccd9d9]">
            <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
              {isLoading
                ? 'Loading catalog...'
                : `${printfulProducts.length} items available`}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={loadProducts}
                disabled={isLoading}
                className="px-3.5 py-2 rounded-md bg-white border border-[#ccd9d9] hover:border-[#00776e] text-xs font-mono text-[#102238]"
              >
                {isLoading ? 'Refreshing...' : '↻ Refresh'}
              </button>
              <button
                type="button"
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="c-btn c-btn-dark text-sm py-2.5 px-4"
              >
                Cart ({itemCount})
              </button>
            </div>
          </div>

          {isLoading && (
            <div className="py-20 text-center">
              <div className="w-10 h-10 mx-auto border-4 border-[#00776e] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-[#465b69]">Loading merchandise from Printful...</p>
            </div>
          )}

          {error && !isLoading && (
            <div className="py-16 text-center bg-white border border-[#ccd9d9] rounded-xl p-8">
              <p className="text-red-700 font-semibold mb-4">{error}</p>
              <button type="button" onClick={loadProducts} className="c-btn c-btn-dark">
                Try again
              </button>
            </div>
          )}

          {!isLoading && !error && printfulProducts.length === 0 && (
            <div className="py-16 text-center bg-white border border-[#ccd9d9] rounded-xl p-8 text-[#465b69]">
              No merchandise items are currently published.
            </div>
          )}

          {!isLoading && !error && printfulProducts.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div
                className={`col-span-1 ${
                  isCartOpen ? 'lg:col-span-2' : 'lg:col-span-3'
                } grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6`}
              >
                {printfulProducts.map((product) => {
                  const unitPrice =
                    product.variants.find((v) => v.id === selectedVariants[product.id])
                      ?.price || product.price;
                  const justAdded = recentlyAddedId === product.id;

                  return (
                    <article
                      key={product.id}
                      className="bg-white border border-[#ccd9d9] rounded-xl overflow-hidden flex flex-col shadow-[0_4px_18px_rgba(16,34,56,0.04)]"
                    >
                      <div className="aspect-square bg-[#f1f8f7] overflow-hidden border-b border-[#ccd9d9]">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="!text-lg leading-snug">{product.name}</h3>
                          <span className="font-mono font-bold text-[#00776e] shrink-0">
                            ${unitPrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-[#465b69] mb-3">
                          {product.category}
                        </div>

                        {product.variants.length > 1 && (
                          <select
                            value={selectedVariants[product.id] || ''}
                            onChange={(e) =>
                              setSelectedVariants({
                                ...selectedVariants,
                                [product.id]: Number(e.target.value),
                              })
                            }
                            className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded-md px-3 py-2 text-sm text-[#102238] mb-3 focus:border-[#00776e] focus:outline-none"
                          >
                            {product.variants.map((variant) => (
                              <option key={variant.id} value={variant.id}>
                                {variant.name} — ${variant.price.toFixed(2)}
                              </option>
                            ))}
                          </select>
                        )}

                        <p className="text-sm text-[#465b69] mb-4 flex-1">
                          {product.description}
                        </p>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className={`w-full py-2.5 px-4 rounded-md font-bold text-sm transition-colors ${
                            justAdded
                              ? 'bg-[#00776e] text-white'
                              : 'bg-[#102238] hover:bg-[#00776e] text-white'
                          }`}
                        >
                          {justAdded ? 'Added to cart ✓' : 'Add to cart'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {isCartOpen && (
                <aside className="bg-white border border-[#ccd9d9] rounded-xl p-5 h-fit shadow-sm">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#ccd9d9]">
                    <h3 className="!text-xl">Cart ({itemCount})</h3>
                    <button
                      type="button"
                      onClick={() => setIsCartOpen(false)}
                      className="text-sm text-[#465b69] hover:text-[#102238]"
                    >
                      Close
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <p className="text-sm text-[#465b69] py-6 text-center">
                      Your cart is empty.
                    </p>
                  ) : (
                    <div className="space-y-3 mb-5">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-3 p-3 bg-[#f1f8f7] rounded-lg border border-[#ccd9d9]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded object-cover bg-white border border-[#ccd9d9]"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-[#102238] truncate">
                              {item.name}
                            </div>
                            <div className="font-mono text-xs text-[#00776e]">
                              ${item.price.toFixed(2)}
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, -1)}
                                className="w-6 h-6 rounded bg-white border border-[#ccd9d9] text-xs font-bold"
                              >
                                -
                              </button>
                              <span className="font-mono text-xs">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, 1)}
                                className="w-6 h-6 rounded bg-white border border-[#ccd9d9] text-xs font-bold"
                              >
                                +
                              </button>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="ml-auto text-xs text-red-700 hover:underline"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-3 border-t border-[#ccd9d9]">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-semibold">Subtotal</span>
                      <span className="font-mono font-bold text-lg text-[#00776e]">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={cart.length === 0 || isCheckingOut}
                      onClick={handleCheckout}
                      className="w-full py-3 rounded-md bg-[#102238] hover:bg-[#00776e] text-white font-bold text-sm disabled:opacity-40"
                    >
                      {isCheckingOut ? 'Redirecting to Stripe...' : 'Checkout via Stripe'}
                    </button>
                  </div>
                </aside>
              )}
            </div>
          )}

          {addedToast && (
            <div className="fixed bottom-6 left-6 z-50 max-w-sm bg-[#06182c] text-white border border-[#57e2ce]/60 rounded-xl p-4 shadow-2xl flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#57e2ce] text-[#06182c] font-bold flex items-center justify-center shrink-0">
                ✓
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold truncate">Added to cart</div>
                <div className="text-xs text-[#cedce5] truncate">{addedToast.name}</div>
                <div className="font-mono text-xs text-[#57e2ce] mt-0.5">
                  {addedToast.count} item{addedToast.count > 1 ? 's' : ''} · $
                  {addedToast.price.toFixed(2)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(true);
                  setAddedToast(null);
                }}
                className="px-3 py-1.5 rounded bg-[#57e2ce] text-[#06182c] font-bold text-xs shrink-0"
              >
                View
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default StorePanel;
