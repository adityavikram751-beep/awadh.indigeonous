import type { Metadata } from "next";
import { ShieldCheck, Truck, Sparkles } from "lucide-react";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Pooja Samagri Shop — Awadh",
  description:
    "Shop pure, handcrafted pooja samagri sourced from Awadh & Uttar Pradesh artisans: brass bells, Ayodhya earthen diyas, sandalwood dhoop, rudraksha malas, copper kalash & Ramcharitmanas.",
};

export default function ShopPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <section className="bg-[#F3ECE1] border-b border-[#E5D8C5] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
            पावन पूजा सामग्री • Sacred Store
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#231A14] leading-tight">
            Authentic Pooja Samagri
          </h1>
          <p className="text-base text-[#614F42] mt-3 max-w-2xl leading-relaxed">
            Every brass lamp, natural dhoop cone, earthen diya, and sacred text is curated for
            purity and dispatched gently from Sultanpur, Ayodhya &amp; Lucknow. Click any product for full
            details, pack options, Add to Bag, or instant Buy Now.
          </p>

          <div className="mt-8 flex flex-wrap gap-6 text-xs sm:text-sm text-[#4E3F34]">
            <span className="inline-flex items-center gap-2 font-medium">
              <Truck className="w-4 h-4 text-[#9B2C25]" />
              Free shipping across Awadh &amp; India
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <Sparkles className="w-4 h-4 text-[#C56B1F]" />
              Charcoal-free &amp; temple-pure
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#2F523A]" />
              Cash on Delivery &amp; UPI accepted
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <ShopCatalog />
      </section>
    </div>
  );
}
