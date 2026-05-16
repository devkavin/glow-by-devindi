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

export default function ReturnsPolicy() {
  return (
    <PolicyLayout title="Returns & Exchanges">
      <section className="mb-12">
        <h2 className="text-2xl font-heading mb-4">Our Commitment</h2>
        <p>We want you to love your Glow by Devindi candles. If for any reason you are not satisfied with your purchase, we are here to help.</p>
      </section>
      
      <section className="mb-12">
        <h2 className="text-2xl font-heading mb-4">Damaged Items</h2>
        <p>If your candle arrives damaged during transit, please contact us within 24 hours of delivery with a photo of the damaged item and the packaging. We will send a replacement free of charge or issue a full refund.</p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-heading mb-4">Exchanges</h2>
        <p>If you change your mind about a scent, we offer exchanges for unused and unlit candles within 7 days of delivery. The customer is responsible for return shipping costs and the shipping cost of the new item.</p>
      </section>

      <section>
        <h2 className="text-2xl font-heading mb-4">Non-Returnable Items</h2>
        <p>Please note that custom orders and candles that have been lit cannot be returned or exchanged unless they are defective.</p>
      </section>
    </PolicyLayout>
  );
}
