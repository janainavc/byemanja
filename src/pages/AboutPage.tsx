import React from "react";
import { motion } from "motion/react";

export const AboutPage = () => {
  return (
    <div className="min-h-screen bg-brand-white">
      {/* Hero */}
      <section className="pt-32 pb-24 px-8 max-w-7xl mx-auto border-b border-brand-border">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <h4 className="text-[10px] font-sans tracking-[0.5em] uppercase opacity-40">Our Story</h4>
          <h1 className="text-7xl md:text-9xl tracking-tighter">Beyond the Lens</h1>
          <p className="text-2xl font-sans italic text-brand-black/60 max-w-3xl leading-relaxed">
            Byemanja was born from a simple observation: the most meaningful moments are often the most fleeting, and the art of capturing them should be as effortless as the moments themselves.
          </p>
        </motion.div>
      </section>

      {/* Philosophy */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
          <h2 className="text-5xl">The Byemanja Philosophy</h2>
          <div className="space-y-6 text-lg text-brand-black/70 font-sans leading-relaxed">
            <p>
              We believe that photography is more than just a service—it's a collaborative art form. Our platform is a curated sanctuary for visual storytellers who prioritize authenticity over artifice.
            </p>
            <p>
              By connecting discerning individuals with world-class artists, we ensure that every session is not just an appointment, but an experience that results in timeless visual legacies.
            </p>
          </div>
        </div>
        <div className="relative aspect-square">
          <img 
            src="https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&q=80&w=1200" 
            alt="Photographer at work"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
          />
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-8 bg-brand-black text-brand-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="space-y-6">
              <h3 className="text-3xl">Curated Excellence</h3>
              <p className="opacity-60 font-sans text-lg leading-relaxed">
                We hand-select every artist on our platform, ensuring they meet the highest standards of technical skill and artistic vision.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl">Seamless Connection</h3>
              <p className="opacity-60 font-sans text-lg leading-relaxed">
                Our technology fades into the background, focusing on the connection between subject and storyteller.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl">Timeless Quality</h3>
              <p className="opacity-60 font-sans text-lg leading-relaxed">
                We prioritize legacy over trends, delivering imagery that remains beautiful and relevant for generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Artistic Director */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl mb-4">Artistic Direction</h2>
          <p className="text-brand-black/50 font-sans tracking-widest uppercase text-xs">The vision behind the platform</p>
        </div>
        <div className="max-w-xl mx-auto text-center space-y-8">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden grayscale mb-8">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" 
              alt="Artistic Director"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-3xl font-display italic">"Photography is the only language that can be understood anywhere in the world."</h3>
          <p className="font-sans text-xs tracking-widest uppercase opacity-40">— Marc-Antoine, Founder</p>
        </div>
      </section>
    </div>
  );
};
