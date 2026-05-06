import React from "react";
import { motion } from "motion/react";

export const TermsPage = () => {
  return (
    <div className="min-h-screen bg-brand-white pt-32 pb-32 px-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-4"
        >
          <h4 className="text-[10px] font-sans tracking-[0.5em] uppercase opacity-40">Agreement</h4>
          <h1 className="text-6xl md:text-8xl tracking-tighter">Terms & Conditions</h1>
          <p className="text-xl font-sans italic opacity-40">Last updated: May 2026</p>
        </motion.div>

        <div className="space-y-12 text-lg leading-relaxed text-brand-black/70 font-sans">
          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">The Booking Request</h2>
            <p>
              Byemanja acts as a curated marketplace connecting independent photography artists with clients. A booking is considered confirmed only once the artist has accepted the request and the initial deposit has been processed.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">Cancellations & Rescheduling</h2>
            <p>
              We understand that moments can be unpredictable. Rescheduling is permitted up to 72 hours before the session, subject to the artist's availability. Cancellations made within 48 hours of the session may be subject to a fee.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">Artistic Freedom</h2>
            <p>
              When you book through Byemanja, you are choosing an artist for their unique vision. The photographer maintains creative control over the editing process, and the final selection of delivered images is at their professional discretion.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">Platform Conduct</h2>
            <p>
              Byemanja is a community of respect. Any harassment or inappropriate conduct during a session or through our communication channels will result in immediate termination of the service and a permanent ban from the platform.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
