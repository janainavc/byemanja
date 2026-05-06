import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Share2 } from "lucide-react";

const POSTS_DATA: Record<string, any> = {
  "golden-hour-biarritz": {
    title: "The Golden Hour in Biarritz",
    category: "Technique",
    date: "May 12, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000",
    content: [
      {
        type: "paragraph",
        text: "There is a specific moment, just before the sun dips below the Atlantic horizon, where the entire Basque coast is bathed in a light so soft it feels like a memory. In Biarritz, this 'Golden Hour' is legendary among photographers. But capturing it requires more than just being there; it requires understanding the unique atmospheric conditions of the Bay of Biscay."
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=1200",
        caption: "Waiting for the light at Côte des Basques."
      },
      {
        type: "paragraph",
        text: "The salt spray from the ocean acts as a natural diffuser, catching the amber light and creating a soft glow that can't be replicated in any studio. To make the most of it, we recommend shooting slightly underexposed to preserve the deep oranges and magentas of the sky, allowing the shadows to remain rich and meaningful."
      },
      {
        type: "paragraph",
        text: "Our photographers often spend hours scouting locations before the light even begins to change. From the rugged cliffs near the lighthouse to the wide expanses of the Grande Plage, every spot offers a different narrative of the dying day."
      }
    ]
  },
  "portrait-of-anaise": {
    title: "Portrait of an Artist: Anaïse",
    category: "Interviews",
    date: "April 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=2000",
    content: [
      {
        type: "paragraph",
        text: "Anaïse doesn't just take photos; she observes silences. As one of Byemanja's most sought-after portrait artists, her approach is rooted in deep human connection. 'A portrait is a negotiation,' she tells us during our morning at her light-filled studio."
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1200",
        caption: "Anaïse in her natural element."
      },
      {
        type: "paragraph",
        text: "For Anaïse, the camera is the last thing that comes out. The first hour of a session is often just talk, coffee, and finding a shared rhythm. This patience shows in her work—the eyes of her subjects always seem to be telling a story they only just remembered."
      }
    ]
  },
  "authenticity-digital-age": {
    title: "Authenticity in the Digital Age",
    category: "Philosophy",
    date: "May 20, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=2000",
    content: [
      {
        type: "paragraph",
        text: "We live in an age of curation. Every meal, every sunset, every smile is filtered and framed before it's even fully experienced. At Byemanja, we've noticed a growing counter-movement: a desperate hunger for the raw, the unpolished, and the true."
      },
      {
        type: "paragraph",
        text: "The digital age has made photography more accessible than ever, but it has also made it more disposable. Authentic photography isn't about capturing perfection; it's about capturing a feeling that is honest. Sometimes that means a slightly blurred background, a stray hair, or a look shared when the subject thought the session was over."
      }
    ]
  }
};

export const JournalPostPage = () => {
  const { slug } = useParams();
  const post = slug ? POSTS_DATA[slug] : null;

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl">Page not found</h2>
          <Link to="/journal" className="text-brand-black/50 hover:text-brand-black underline transition-colors">Return to Journal</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-white pb-32">
      {/* Hero Header */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-black/20" />
        <Link 
          to="/journal" 
          className="absolute top-32 left-8 md:left-12 flex items-center space-x-2 text-brand-white hover:pl-2 transition-all z-20"
        >
          <ArrowLeft size={18} />
          <span className="text-xs font-sans tracking-widest uppercase">Back to Journal</span>
        </Link>

        <div className="absolute bottom-16 left-8 md:left-12 text-brand-white z-20 max-w-4xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-sans tracking-[0.5em] uppercase opacity-70 mb-4 block">
              {post.category} — {post.date}
            </span>
            <h1 className="text-6xl md:text-8xl tracking-tighter leading-tight">
              {post.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pt-24 px-8 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          {/* Metadata Sidebar */}
          <aside className="w-full md:w-48 space-y-12 shrink-0">
            <div className="space-y-2">
              <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Reading Time</p>
              <div className="flex items-center space-x-2 text-sm">
                <Clock size={14} className="opacity-40" />
                <span>{post.readTime}</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Share</p>
              <div className="flex space-x-4">
                <button className="hover:opacity-50 transition-opacity"><Share2 size={18} /></button>
              </div>
            </div>
          </aside>

          {/* Article Text */}
          <div className="flex-1 space-y-12">
            {post.content.map((block: any, i: number) => {
              if (block.type === "paragraph") {
                return (
                  <p key={i} className="text-xl leading-relaxed text-brand-black/70 font-sans first-letter:text-5xl first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                    {block.text}
                  </p>
                );
              }
              if (block.type === "image") {
                return (
                  <figure key={i} className="space-y-4">
                    <div className="aspect-video overflow-hidden rounded-sm">
                      <img 
                        src={block.url} 
                        alt={block.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="text-xs italic font-sans opacity-40 text-center">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              return null;
            })}
          </div>
        </div>
      </section>

      {/* Suggested */}
      <section className="mt-48 px-8 max-w-7xl mx-auto border-t border-brand-border pt-24 text-center">
        <h3 className="text-3xl mb-12">Related Discussions</h3>
        <Link to="/journal" className="inline-block px-12 py-4 border border-brand-black rounded-full font-sans text-xs tracking-widest uppercase hover:bg-brand-black hover:text-brand-white transition-all">
          Explore the Full Journal
        </Link>
      </section>
    </div>
  );
};
