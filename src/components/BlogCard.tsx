import React from "react";
import Link from "next/link";
import { Clock, ArrowUpRight, Calendar } from "lucide-react";
import { BlogPost } from "@/lib/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-[#E5D8C5] hover:border-[#C56B1F]/60 shadow-[0_2px_12px_-4px_rgba(35,26,20,0.06)] hover:shadow-[0_14px_34px_-12px_rgba(35,26,20,0.16)] transition-all duration-300"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3ECE1]">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/55 via-transparent to-transparent" />

        <div className="absolute top-3.5 left-3.5">
          <span className="px-3 py-1 rounded-full bg-[#FAF6F0]/95 backdrop-blur-sm text-[#9B2C25] text-[11px] font-semibold tracking-wide shadow-sm">
            {post.category}
          </span>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] text-[#FAF6F0]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Calendar className="w-3.5 h-3.5 text-[#E7D5AD]" />
            {post.publishedDate}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#1E1611]/70 backdrop-blur-sm text-[#E7D5AD]">
            <Clock className="w-3 h-3" />
            {post.readTime}
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col p-5">
        <p className="font-deva text-xs text-[#9B2C25] mb-1 line-clamp-1">
          {post.hindiTitle}
        </p>

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-[23px] leading-snug font-semibold text-[#231A14] group-hover:text-[#9B2C25] transition-colors line-clamp-2">
            {post.title}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-[#B48A3E] shrink-0 mt-1.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <p className="text-sm text-[#614F42] mt-2.5 line-clamp-2 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-4 border-t border-[#F0E6D8] flex items-center justify-between gap-2 text-xs">
          <span className="text-[#4E3F34] font-medium truncate">By {post.author}</span>
          <span className="text-[#9B2C25] font-semibold shrink-0 group-hover:underline">
            Read Article
          </span>
        </div>
      </div>
    </Link>
  );
}
