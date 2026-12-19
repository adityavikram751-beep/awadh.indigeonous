import { TempleEvent } from "./types";

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function discountPercent(price: number, mrp: number): number {
  if (mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function downloadEventICS(event: TempleEvent): void {
  const dateCompact = event.dateISO.replace(/-/g, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Awadh Hindigenous//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.slug}@awadh.hindigenous.com`,
    `DTSTAMP:${dateCompact}T090000Z`,
    `DTSTART;VALUE=DATE:${dateCompact}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.summary.replace(/\n/g, " ")}`,
    `LOCATION:${event.venue}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.slug}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
