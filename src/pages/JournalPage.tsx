import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const POSTS = [
  {
    id: 1,
    slug: "golden-hour-biarritz",
    title: "The Golden Hour in Biarritz",
    category: "Technique",
    date: "May 12, 2026",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Exploring the unique quality of light on the Basque coast and how to capture its ethereal glow."
  },
  {
    id: 2,
    slug: "portrait-of-anaise",
    title: "Portrait of an Artist: Anaïse",
    category: "Interviews",
    date: "April 28, 2026",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200",
    excerpt: "A deep dive into the creative process of one of our most requested portrait photographers."
  },
  {
    id: 3,
    slug: "authenticity-digital-age",
    title: "Minimalism in Street Photography",
    category: "Philosophy",
    date: "April 15, 2026",
    image: "https://images.unsplash.com/photo-1449156059431-789955744099?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Why less is often more when capturing the raw essence of urban movement."
  },
  {
    id: 4,
    slug: "golden-hour-biarritz",
    title: "The Fine Art of Film",
    category: "Equipment",
    date: "March 30, 2026",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Why many Byemanja artists are returning to analog processes for their most intimate work."
  }
];

export const JournalPage = () => {
  return (
    <div className="min-h-screen bg-brand-white">
      {/* Header */}
      <section className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center space-y-6"
        >
          <h4 className="text-[10px] font-sans tracking-[0.5em] uppercase opacity-40">The Collection</h4>
          <h1 className="text-6xl md:text-8xl">Journal</h1>
          <p className="text-xl font-sans italic text-brand-black/50 max-w-2xl mx-auto">
            Discussions on light, sight, and the art of modern photography.
          </p>
        </motion.div>
      </section>

      {/* Featured Post */}
      <section className="px-8 pb-32 max-w-7xl mx-auto">
        <Link to="/journal/authenticity-digital-age" className="group block">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200" 
                alt="Featured article"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              />
            </div>
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] font-sans tracking-widest uppercase opacity-40">Editor's Choice</span>
                <h2 className="text-5xl md:text-6xl leading-tight">Authenticity in the Digital Age</h2>
                <p className="text-lg text-brand-black/60 leading-relaxed font-sans">
                  In an era dominated by filters and instant gratification, we explore what it means to capture a truly authentic moment. How do our photographers find the truth in their subjects?
                </p>
              </div>
              <div className="flex items-center space-x-4 text-xs font-sans tracking-widest uppercase group-hover:pl-4 transition-all">
                <span>Read Feature</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </motion.div>
        </Link>
      </section>

      {/* Grid */}
      <section className="px-8 pb-32 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-24">
          {POSTS.map((post, i) => (
            <Link key={post.id} to={`/journal/${post.slug}`} className="group">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="space-y-8"
              >
                <div className="aspect-[16/9] overflow-hidden rounded-sm bg-brand-border">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-sans tracking-widest uppercase opacity-40">
                    <span>{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-3xl group-hover:opacity-60 transition-opacity">{post.title}</h3>
                  <p className="text-brand-black/60 font-sans line-clamp-2">{post.excerpt}</p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter - Integrated from Klaviyo if needed, but here's a stylized section */}
      <section className="py-32 px-8 border-t border-brand-border text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-4xl">Stories to your inbox</h2>
          <p className="text-brand-black/50 font-sans">Join our community of visual artists and enthusiasts.</p>
          <div className="klaviyo-form-SkRciX"></div>
        </div>
      </section>
    </div>
  );
};
