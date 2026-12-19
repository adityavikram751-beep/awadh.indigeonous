"use client";

import React, { useState } from "react";
import { Play, ExternalLink, Radio, Clock } from "lucide-react";
import { sacredVideos, SacredVideo } from "@/data/videos";

export function HomeVideosSection() {
  const [selectedVideo, setSelectedVideo] = useState<SacredVideo>(sacredVideos[0]);

  return (
    <section
      id="videos"
      className="bg-[#1E1611] text-[#FAF6F0] border-y border-[#3A2C23] py-16 sm:py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10 heritage-pattern pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Direct Live Darshan Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/90 text-white text-[11px] font-bold tracking-wider uppercase mb-3">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              Live Darshan &amp; Sacred Videos
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08]">
              Daily Darshan, Aarti &amp; Bhajan Videos
            </h2>
            <p className="text-sm sm:text-base text-[#D9CBB7] mt-3 leading-relaxed">
              Play Hanuman Chalisa, Shri Ram Stuti, Ram Aarti, and Maha Mrityunjaya Mantra
              right here — or tap the live button for official Ayodhya darshan.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="https://www.youtube.com/@DoordarshanNational/streams"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors shadow-lg"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
              </span>
              Live Darshan (Ayodhya)
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
            <a
              href="https://www.youtube.com/results?search_query=saryu+aarti+ayodhya+live"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#E7D5AD]/50 text-[#FAF6F0] hover:bg-[#FAF6F0]/10 text-sm font-semibold transition-colors"
            >
              Saryu Aarti Live
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Embedded Video Player + Responsive Playlist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-video w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-black border border-[#3E3026] shadow-2xl">
              <iframe
                key={selectedVideo.youtubeId}
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?rel=0&modestbranding=1`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#2A2019] border border-[#3E3026] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-deva text-xs text-[#E7D5AD]">{selectedVideo.hindiTitle}</p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF6F0] leading-snug">
                  {selectedVideo.title}
                </h3>
                <p className="text-xs text-[#C9B8A3] mt-0.5 flex flex-wrap items-center gap-2">
                  <span>{selectedVideo.artist}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {selectedVideo.duration}
                  </span>
                </p>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${selectedVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#3A2C23] hover:bg-[#4A392E] text-[#FAF6F0] text-xs font-semibold whitespace-nowrap transition-colors w-fit shrink-0"
              >
                YouTube
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Playlist Queue */}
          <div className="lg:col-span-4 rounded-2xl bg-[#2A2019] border border-[#3E3026] overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[#3E3026] flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E7D5AD]">
                Bhajan &amp; Aarti Playlist
              </p>
              <span className="text-[11px] text-[#C9B8A3]">{sacredVideos.length} videos</span>
            </div>
            <div className="divide-y divide-[#3A2C23] max-h-[340px] lg:max-h-[465px] overflow-y-auto">
              {sacredVideos.map((vid) => {
                const active = vid.id === selectedVideo.id;
                return (
                  <button
                    key={vid.id}
                    onClick={() => setSelectedVideo(vid)}
                    className={`w-full text-left p-3 flex gap-3 transition-colors cursor-pointer ${
                      active ? "bg-[#3D2E23]" : "hover:bg-[#33271E]"
                    }`}
                  >
                    <div className="relative w-20 sm:w-24 aspect-video rounded-lg overflow-hidden shrink-0 border border-[#4A392E]">
                      <img
                        src={vid.thumbnail}
                        alt={vid.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 text-white fill-white" />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-semibold line-clamp-2 leading-snug ${
                          active ? "text-[#E7D5AD]" : "text-[#FAF6F0]"
                        }`}
                      >
                        {vid.title}
                      </p>
                      <p className="text-[11px] text-[#C9B8A3] mt-1">
                        {vid.duration} • {vid.category}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
