import { ProductCard } from "@/components/ProductCard";
import { productRepository } from "@/lib/products";
import { isStripeConfigured } from "@/lib/stripe";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await productRepository.list();
  const stripeReady = isStripeConfigured();

  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="container-bg flex flex-col items-center justify-center text-center min-h-[70vh] py-24">
          <h1 className="hero-title">CYBERSHOP LTD</h1>
          <p className="hero-subtitle mt-5">
            International Technology Marketplace
          </p>
          <a href="#catalog" className="btn-bg mt-10">
            Our Catalog
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-black">
        <div className="container-bg py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">About Us</h2>
            <span className="accent-underline" />
            <div className="mt-8 space-y-4 text-white/80 leading-relaxed">
              <p>
                We specialize in innovative, unique solutions for professionals
                in the technology, hardware and consumer electronics industry.
              </p>
              <p>
                With years of experience in product curation and global
                logistics, we are sourcing &amp; providing premium-grade
                hardware and devices for individuals and enterprises alike.
              </p>
              <p>
                We provide customized solutions tailored to the unique needs of
                each customer, while ensuring uncompromising quality, fast and
                accurate service.
              </p>
              <p className="text-white font-semibold">
                We are a certified merchant integrating with leading payment
                providers worldwide.
              </p>
              <p>
                We are excited to partner with you in delivering the next
                generation of products while serving you for many years ahead.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80')",
              }}
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="bg-black">
        <div className="container-bg py-20">
          <div className="text-center">
            <h2 className="section-title">Our Values</h2>
            <span className="accent-underline accent-underline-center" />
          </div>
          <div className="mt-14 grid sm:grid-cols-3 gap-12 text-center">
            {VALUES.map((v) => (
              <div key={v.title} className="flex flex-col items-center">
                <span className="value-icon">{v.icon}</span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-white/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outstanding Service */}
      <section className="bg-black">
        <div className="container-bg py-20 grid lg:grid-cols-[300px_1fr] gap-12 items-center">
          <div className="relative aspect-square w-full max-w-[300px] mx-auto">
            <div
              className="absolute inset-0 bg-cover bg-center rounded-full opacity-90"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80')",
              }}
            />
          </div>
          <div>
            <h2 className="section-title">
              Outstanding Service Is The Key To Our Success
            </h2>
            <span className="accent-underline" />
            <div className="mt-8 space-y-4 text-white/80 leading-relaxed">
              <p>
                Our customers know they can count on us to come up with the best
                solution for their specific needs. CyberShop accompanies the
                customer from initial discovery through fulfilment and
                aftercare.
              </p>
              <p>
                Our global connections, know-how, and dedication to keeping up
                to date guarantee that you&apos;ve come to the right place. Rest
                assured that you&apos;ve found the right partners to offer you
                optimal solutions based on your need.
              </p>
              <p>
                No order is too small — we will serve you for many years ahead,
                ready for any challenge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="bg-black">
        <div className="container-bg py-20">
          <div className="text-center">
            <h2 className="section-title">Our Catalog</h2>
            <span className="accent-underline accent-underline-center" />
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">
              A hand-curated selection of premium technology. Secure checkout
              powered by Stripe.
            </p>
          </div>

          {!stripeReady && (
            <div className="mt-8 mx-auto max-w-xl rounded border border-amber-400/40 bg-amber-400/5 px-4 py-3 text-sm text-amber-200 text-center">
              Stripe keys not detected — set STRIPE_SECRET_KEY to enable
              checkout.
            </div>
          )}

          {products.length === 0 ? (
            <p className="mt-10 surface-card px-6 py-10 text-center text-white/70">
              No products yet. Open{" "}
              <a className="underline text-[color:var(--accent)]" href="/admin">
                /admin
              </a>{" "}
              to add your first item.
            </p>
          ) : (
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[color:var(--accent)]">
        <div className="container-bg py-14 flex flex-col items-center text-center gap-5">
          <h2 className="text-2xl md:text-3xl font-semibold text-white">
            You need it? We can make it happen!
          </h2>
          <p className="text-white/90">
            Unlock unique technology solutions with CyberShop Ltd.
          </p>
          <a
            href="#contact"
            className="btn-bg btn-bg-outline border-white text-white"
          >
            Contact Today!
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-black">
        <div className="container-bg py-20">
          <div className="text-center">
            <h2 className="section-title">Contact</h2>
            <span className="accent-underline accent-underline-center" />
          </div>
          <form
            className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-3 max-w-4xl mx-auto"
            action="mailto:hello@cybershop.example"
            method="post"
          >
            <input
              className="input-bg"
              type="text"
              name="name"
              placeholder="Name"
              required
            />
            <input
              className="input-bg"
              type="text"
              name="phone"
              placeholder="Phone"
            />
            <input
              className="input-bg"
              type="email"
              name="email"
              placeholder="Email address"
              required
            />
            <button type="submit" className="btn-bg">
              Contact Us
            </button>
          </form>
          <div className="mt-10 grid sm:grid-cols-3 gap-6 text-center text-white/80 max-w-4xl mx-auto">
            <div>
              <p className="font-semibold text-white">Headquarters</p>
              <p className="mt-1 text-sm">Online · Worldwide shipping</p>
            </div>
            <div>
              <p className="font-semibold text-white">Phone</p>
              <p className="mt-1 text-sm">+1 (555) 010-2024</p>
            </div>
            <div>
              <p className="font-semibold text-white">Email</p>
              <p className="mt-1 text-sm">hello@cybershop.example</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const VALUES = [
  {
    title: "Certified Merchants",
    text: "Stripe-certified secure checkout, PCI-DSS compliant flow.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Zm-1 14-4-4 1.4-1.4L11 13.2l5.6-5.6L18 9l-7 7Z" />
      </svg>
    ),
  },
  {
    title: "Customized Solutions",
    text: "For every customer, any need, any time.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.4-2.5.9a7.5 7.5 0 0 0-1.7-1l-.4-2.6h-4l-.4 2.6a7.5 7.5 0 0 0-1.7 1l-2.5-.9-2 3.4L4.6 11a7.5 7.5 0 0 0 0 2L2.5 14.6l2 3.4 2.5-.9a7.5 7.5 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.5 7.5 0 0 0 1.7-1l2.5.9 2-3.4L19.4 13ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z" />
      </svg>
    ),
  },
  {
    title: "Accurate Service",
    text: "Fast, efficient, and reliable all the way.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 11h-2V7h2Zm0 4h-2v-2h2Z" />
      </svg>
    ),
  },
];
