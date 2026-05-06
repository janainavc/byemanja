import React from "react";
import { motion } from "motion/react";

export const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-brand-white pt-32 pb-32 px-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-4"
        >
          <h4 className="text-[10px] font-sans tracking-[0.5em] uppercase opacity-40">Legal</h4>
          <h1 className="text-6xl md:text-8xl tracking-tighter">Privacy Policy</h1>
          <p className="text-xl font-sans italic opacity-40">Last updated: May 2026</p>
        </motion.div>

        <div className="space-y-12 text-lg leading-relaxed text-brand-black/70 font-sans">
          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">Introduction</h2>
            <p>
              Your privacy is fundamental to the experience we provide at Byemanja. This policy outlines how we handle your personal data, from the moment you browse our artists to the final delivery of your visual legacy.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">Data Collection</h2>
            <p>
              When you use Byemanja, we collect information necessary to facilitate the connection between you and our artists. This includes your name, email, booking preferences, and, with your consent, location data to suggest local photographers.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">The Use of Images</h2>
            <p>
              Ownership of the images captured during your session is governed by the specific agreement between you and the photographer. Byemanja does not claim ownership of any visual content created through our platform. We may only use images for promotional purposes with your explicit, separate written consent.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">Third-Party Services</h2>
            <p>
              We use trusted third-party services like Klaviyo for our artistic journal updates and Stripe for secure payments. These partners have their own privacy policies and are selected based on their commitment to data security.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl text-brand-black">Contact</h2>
            <p>
              If you have any questions regarding your data or wish to exercise your right to be forgotten, please contact us at concierge@byemanja.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
