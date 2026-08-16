'use client';

import { Label } from '@/components/ui/label';
import { CreditCard } from 'lucide-react';

export const PaymentMethod = () => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-serif text-stone-900 border-b border-stone-200 pb-2">Payment Method</h3>
      
      <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-2">
          <input 
            type="radio" 
            id="mock-payment" 
            name="payment" 
            defaultChecked 
            className="text-amber-600 focus:ring-amber-500"
          />
          <Label htmlFor="mock-payment" className="flex items-center cursor-pointer text-stone-900">
            <CreditCard className="w-4 h-4 mr-2" />
            Standard Checkout
          </Label>
        </div>
        <p className="text-sm text-stone-500 pl-7">
          This is a mock storefront. Payment integration is coming soon.
        </p>
      </div>
    </div>
  );
};
