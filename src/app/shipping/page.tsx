import React from 'react';

const PolicyLayout = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="bg-background pt-32 pb-20">
    <div className="container-wide px-6 max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-6xl font-heading mb-12 tracking-tight">{title}</h1>
      <div className="prose prose-zinc prose-lg max-w-none prose-headings:font-heading prose-p:text-muted-foreground prose-p:leading-relaxed">
        {children}
      </div>
    </div>
  </div>
);

export default function ShippingPolicy() {
  return (
    <PolicyLayout title="Shipping Policy">
      <section className="mb-12">
        <h2 className="text-2xl font-heading mb-4">Delivery Timeline</h2>
        <p>At Glow by Devindi, we strive to get your hand-poured candles to you as quickly as possible. Since our candles are made in small batches, please allow 1-2 business days for order processing.</p>
        <ul className="list-disc pl-6 mt-4 space-y-2 text-muted-foreground">
          <li><strong>Colombo & Suburbs:</strong> 2-4 business days</li>
          <li><strong>Islandwide:</strong> 3-7 business days</li>
          <li><strong>Custom Orders:</strong> Timeline will be discussed during consultation</li>
        </ul>
      </section>
      
      <section className="mb-12">
        <h2 className="text-2xl font-heading mb-4">Shipping Rates</h2>
        <p>Shipping rates are calculated based on the weight of your order and the delivery location. Standard rates are as follows:</p>
        <ul className="list-disc pl-6 mt-4 space-y-2 text-muted-foreground">
          <li><strong>Colombo 1-15:</strong> LKR 350</li>
          <li><strong>Colombo Suburbs:</strong> LKR 450</li>
          <li><strong>Islandwide:</strong> LKR 550+ (Variable based on weight)</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-heading mb-4">Tracking Your Order</h2>
        <p>Once your order is dispatched, you will receive a notification via SMS or Email with your tracking details. You can track your package through our courier partner's website.</p>
      </section>
    </PolicyLayout>
  );
}
