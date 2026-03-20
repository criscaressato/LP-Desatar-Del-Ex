import { motion } from "motion/react";
import { Star } from "lucide-react";
import { Typography } from "./Typography";

interface VisualTestimonialCardProps {
  content: string;
  author: string;
  role: string;
  image: string;
  index: number;
  key?: number | string;
}

export const VisualTestimonialCard = ({ content, author, role, image, index }: VisualTestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="p-8 rounded-[40px] bg-zinc-900/50 border border-white/5 hover:border-brand-red/20 transition-all group flex flex-col h-full"
    >
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-brand-red text-brand-red" />
        ))}
      </div>
      
      <Typography variant="p" className="text-zinc-300 text-lg font-medium italic leading-relaxed mb-8 flex-grow">
        "{content}"
      </Typography>

      <div className="flex items-center gap-4 pt-6 border-t border-white/5">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-red/20">
          <img 
            src={image} 
            alt={author} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest italic">{author}</h4>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em]">{role}</p>
        </div>
      </div>
    </motion.div>
  );
};
