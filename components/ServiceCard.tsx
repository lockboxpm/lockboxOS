import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';

interface ServiceCardProps {
  id: string;
  price: number;
  priceLabel?: string;
  title: string;
  description: string;
  category: string;
  badge?: string;
  badgeColor?: 'violet' | 'emerald' | 'rose' | 'amber' | 'cyan' | 'blue';
  accentColor?: 'violet' | 'emerald' | 'rose' | 'amber' | 'cyan' | 'blue' | 'slate';
  isRecurring?: boolean;
  interval?: 'month' | 'year';
  isQuoteOnly?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  id,
  price,
  priceLabel,
  title,
  description,
  category,
  badge,
  isRecurring = false,
  interval = 'year',
  isQuoteOnly = false,
}) => {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id,
      name: title,
      price,
      image: '/brand/avatar.png',
      category,
      description: description.replace(/<[^>]+>/g, ''),
      isRecurring,
      interval,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const cleanDesc = description.replace(
    /class=['"]text-[^'"]+['"]/g,
    'class="font-semibold text-[#102238]"'
  );

  return (
    <div className="bg-white rounded-xl p-5 border border-[#ccd9d9] hover:border-[#00776e] transition-colors relative flex flex-col shadow-[0_2px_10px_rgba(16,34,56,0.03)]">
      {badge && (
        <div className="absolute -top-2.5 right-3 bg-[#06182c] text-[#57e2ce] font-mono text-[10px] font-bold px-2.5 py-0.5 rounded">
          {badge}
        </div>
      )}
      <div className="text-2xl font-bold text-[#102238] tracking-tight mb-1">
        {priceLabel || `$${price.toLocaleString()}`}
        {isRecurring && (
          <span className="text-xs font-mono font-normal text-[#465b69]">
            /{interval === 'year' ? 'yr' : 'mo'}
          </span>
        )}
      </div>
      <div className="text-[#00776e] font-bold text-sm mb-2.5">{title}</div>
      <p
        className="text-sm text-[#465b69] flex-1 leading-relaxed m-0"
        dangerouslySetInnerHTML={{ __html: cleanDesc }}
      />

      {!isQuoteOnly ? (
        <button
          type="button"
          onClick={handleAddToCart}
          className={`mt-4 w-full py-2.5 px-3 text-xs font-bold rounded-md transition-colors flex items-center justify-center gap-2 ${
            justAdded
              ? 'bg-[#00776e] text-white'
              : 'bg-[#102238] hover:bg-[#00776e] text-white'
          }`}
        >
          {justAdded ? 'Added to cart ✓' : 'Add to cart'}
        </button>
      ) : (
        <a
          href="/intake"
          className="mt-4 w-full py-2.5 px-3 bg-[#f1f8f7] hover:bg-[#00776e] text-[#102238] hover:text-white text-xs font-bold rounded-md border border-[#ccd9d9] text-center no-underline transition-colors"
        >
          Request custom quote →
        </a>
      )}
    </div>
  );
};

export default ServiceCard;
