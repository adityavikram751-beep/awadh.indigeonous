import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin, Users, CheckCircle2 } from "lucide-react";
import { events, getEventBySlug } from "@/data/events";
import { EventDetailClient } from "@/components/EventDetailClient";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event Not Found — Awadh" };
  return {
    title: `${event.title} — Awadh Events`,
    description: event.summary,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  return (
    <div className="bg-[#FAF6F0]">
      <section className="relative min-h-[48vh] flex items-end bg-[#1E1611] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/92 via-[#1E1611]/48 to-[#1E1611]/25" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E7D5AD] hover:text-white mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            All Events
          </Link>
          <span className="block w-fit px-3 py-1 rounded-full bg-[#9B2C25] text-white text-xs font-semibold mb-3">
            {event.category}
          </span>
          <p className="font-deva text-base text-[#E7D5AD] mb-1">
            {event.hindiTitle}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FAF6F0] max-w-3xl leading-tight">
            {event.title}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#F3ECE1] border border-[#E5D8C5]">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#9B2C25] mt-1 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#766253] font-semibold">Date</p>
                  <p className="text-sm font-semibold text-[#231A14]">{event.displayDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C56B1F] mt-1 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#766253] font-semibold">Time</p>
                  <p className="text-sm font-semibold text-[#231A14]">{event.timeRange}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9B2C25] mt-1 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#766253] font-semibold">Venue</p>
                  <p className="text-sm font-semibold text-[#231A14]">{event.venue}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-[#B48A3E] mt-1 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#766253] font-semibold">Organizer</p>
                  <p className="text-sm font-semibold text-[#231A14]">{event.organizer}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#231A14] mb-4">
                About This Gathering
              </h2>
              <div className="space-y-4 text-[15.5px] text-[#4E3F34] leading-relaxed">
                {event.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#231A14] mb-5">
                Programme Schedule
              </h2>
              <div className="rounded-2xl bg-white border border-[#E5D8C5] divide-y divide-[#F0E6D8]">
                {event.schedule.map((item, i) => (
                  <div key={i} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <span className="text-xs font-semibold text-[#9B2C25] bg-[#F6E7D4] px-3 py-1 rounded-full w-fit shrink-0">
                      {item.time}
                    </span>
                    <span className="text-sm sm:text-[15px] text-[#231A14] font-medium">
                      {item.activity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#231A14] mb-4">
                Event Highlights
              </h2>
              <ul className="space-y-2.5">
                {event.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#4E3F34]">
                    <CheckCircle2 className="w-4 h-4 text-[#2F523A] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <EventDetailClient event={event} />
          </aside>
        </div>
      </section>
    </div>
  );
}
