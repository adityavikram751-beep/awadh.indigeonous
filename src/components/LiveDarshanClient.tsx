"use client";

import React, { useState, useMemo } from "react";
import { Play, ExternalLink, Radio, Clock, Flame } from "lucide-react";
import { liveChannels, sacredVideos, videoCategories, SacredVideo } from "@/data/videos";

export function LiveDarshanClient() {
  const [selectedVideo, setSelectedVideo] = useState<SacredVideo>(sacredVideos[0]);
  const [category, setCategory] = useState<string>("All");

  const filteredVideos = useMemo(() => {
    if (category === "All") return sacredVideos;
    return sacredVideos.filter((v) => v.category === category);
  }, [category]);

  return (
    <div className="space-y-16">
      {/* MAIN THEATER VIDEO PLAYER */}
      <div id="video-player" className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-[#1E1611] border border-[#E5D8C5] shadow-xl">
            <iframe
              key={selectedVideo.youtubeId}
              src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?rel=0&modestbranding=1`}
              title={selectedVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5D8C5] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-[#F6E7D4] text-[#9B2C25] font-semibold">
                  {selectedVideo.category}
                </span>
                <span className="text-[#766253]">{selectedVideo.artist}</span>
                <span className="text-[#DFD2BE]">•</span>
                <span className="inline-flex items-center gap-1 text-[#766253]">
                  <Clock className="w-3.5 h-3.5" /> {selectedVideo.duration}
                </span>
              </div>
              <p className="font-deva text-sm text-[#9B2C25]">{selectedVideo.hindiTitle}</p>
              <h2 className="font-serif text-3xl font-semibold text-[#231A14]">
                {selectedVideo.title}
              </h2>
              <p className="text-sm text-[#614F42] leading-relaxed max-w-2xl">
                {selectedVideo.description}
              </p>
            </div>

            <a
              href={`https://www.youtube.com/watch?v=${selectedVideo.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#231A14] hover:bg-[#3A2C23] text-[#FAF6F0] text-xs font-semibold whitespace-nowrap transition-colors shrink-0"
            >
              Open on YouTube
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Playlist Queue Sidebar */}
        <aside className="lg:col-span-4 rounded-2xl bg-white border border-[#E5D8C5] overflow-hidden">
          <div className="bg-[#231A14] text-[#FAF6F0] px-5 py-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#E7D5AD] font-semibold">
                Devotional Playlist
              </p>
              <h3 className="font-serif text-2xl font-semibold leading-tight">
                Select Video
              </h3>
            </div>
            <Flame className="w-5 h-5 text-[#E7D5AD]" />
          </div>

          <div className="divide-y divide-[#F0E6D8] max-h-[520px] overflow-y-auto">
            {sacredVideos.map((vid) => {
              const active = vid.id === selectedVideo.id;
              return (
                <button
                  key={vid.id}
                  onClick={() => setSelectedVideo(vid)}
                  className={`w-full text-left p-3.5 flex gap-3 transition-colors cursor-pointer ${
                    active ? "bg-[#F6E7D4]/70" : "hover:bg-[#FAF6F0]"
                  }`}
                >
                  <div className="relative w-24 aspect-video rounded-lg overflow-hidden shrink-0 bg-[#F3ECE1] border border-[#E5D8C5]">
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#1E1611]/35 flex items-center justify-center">
                      <Play className="w-4 h-4 text-white fill-white" />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs font-semibold line-clamp-2 leading-snug ${
                        active ? "text-[#9B2C25]" : "text-[#231A14]"
                      }`}
                    >
                      {vid.title}
                    </p>
                    <p className="text-[11px] text-[#766253] mt-1">{vid.duration} • {vid.category}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* OFFICIAL LIVE DARSHAN CHANNELS */}
      <section>
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
            <Radio className="w-4 h-4 text-red-600 animate-pulse" />
            Official Live Broadcasts
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14]">
            Direct Live Darshan Links
          </h2>
          <p className="text-sm text-[#614F42] mt-2 max-w-2xl">
            Live temple stream URLs rotate daily on YouTube. Use these official verified links to
            watch Shri Ram Lalla Aarti and Saryu Ghat live without interruption.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {liveChannels.map((ch) => (
            <a
              key={ch.id}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-[#E5D8C5] hover:border-[#9B2C25]/60 shadow-[0_2px_12px_-4px_rgba(35,26,20,0.06)] hover:shadow-[0_14px_34px_-12px_rgba(35,26,20,0.16)] transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1E1611]">
                <img
                  src={ch.image}
                  alt={ch.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/70 via-[#1E1611]/20 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  {ch.badge}
                </span>
                <div className="absolute bottom-3 left-3 right-3 text-xs font-deva text-[#E7D5AD]">
                  {ch.hindiTitle}
                </div>
              </div>
              <div className="flex-1 flex flex-col p-4">
                <h3 className="font-serif text-xl font-semibold text-[#231A14] group-hover:text-[#9B2C25] transition-colors leading-snug">
                  {ch.title}
                </h3>
                <p className="text-xs text-[#614F42] mt-2 leading-relaxed line-clamp-2">
                  {ch.subtitle}
                </p>
                <p className="text-[11px] text-[#766253] mt-3 pt-3 border-t border-[#F0E6D8]">
                  {ch.timingNote}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B2C25]">
                  Watch Live <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* VIDEO LIBRARY GRID */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-1">
              भजन एवं आरती संग्रह • Video Library
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14]">
              Browse All Devotional Videos
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {videoCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#231A14] text-[#FAF6F0] border-[#231A14]"
                    : "bg-white text-[#4E3F34] border-[#E5D8C5] hover:border-[#B48A3E]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((vid) => {
            const active = vid.id === selectedVideo.id;
            return (
              <button
                key={vid.id}
                onClick={() => {
                  setSelectedVideo(vid);
                  document.getElementById("video-player")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group text-left flex flex-col rounded-2xl overflow-hidden bg-white border transition-all duration-300 cursor-pointer ${
                  active
                    ? "border-[#9B2C25] ring-1 ring-[#9B2C25] shadow-md"
                    : "border-[#E5D8C5] hover:border-[#C56B1F]/60 hover:shadow-lg"
                }`}
              >
                <div className="relative aspect-video overflow-hidden bg-[#1E1611]">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1E1611]/30 group-hover:bg-[#1E1611]/45 transition-colors flex items-center justify-center">
                    <div className="w-13 h-13 rounded-full bg-[#9B2C25]/92 text-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#1E1611]/85 text-[#FAF6F0] text-[11px] font-medium">
                    {vid.duration}
                  </span>
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#FAF6F0]/95 text-[#9B2C25] text-[10px] font-semibold">
                    {vid.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="font-deva text-xs text-[#9B2C25] mb-1">{vid.hindiTitle}</p>
                  <h3 className="font-serif text-xl font-semibold text-[#231A14] group-hover:text-[#9B2C25] transition-colors leading-snug">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-[#766253] mt-1.5">{vid.artist}</p>
                  <p className="text-xs text-[#614F42] mt-2 line-clamp-2 leading-relaxed">
                    {vid.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
