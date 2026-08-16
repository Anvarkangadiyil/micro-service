'use client';

import { useAuth } from '@/features/auth';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export const CheckoutForm = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-serif text-stone-900 border-b border-stone-200 pb-2">Contact Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" defaultValue={user?.name || ''} className="border-stone-200 focus-visible:ring-amber-500" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={user?.email || ''} className="border-stone-200 focus-visible:ring-amber-500" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif text-stone-900 border-b border-stone-200 pb-2">Shipping Address</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Textarea id="address" placeholder="123 Main St" className="resize-none border-stone-200 focus-visible:ring-amber-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" className="border-stone-200 focus-visible:ring-amber-500" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="zip">ZIP Code</Label>
              <Input id="zip" className="border-stone-200 focus-visible:ring-amber-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
