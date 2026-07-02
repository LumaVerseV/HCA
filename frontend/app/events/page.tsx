import SectionHeader from '@/components/SectionHeader';
import { events } from '@/lib/schoolData';

export default function EventsPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="School events and posters"
        title="Upcoming events, meetings, and poster slots"
        description="This page is ready for event posters now and can later connect to admin uploads."
      />

      <div className="grid gap-6">
        {events.map((event) => (
          <article key={event.id} className="grid overflow-hidden rounded-lg border border-emerald-100 bg-white shadow-sm md:grid-cols-[240px_1fr]">
            <div className="flex min-h-48 flex-col justify-between bg-emerald-50 p-6">
              <span className="w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">{event.category}</span>
              <div>
                <p className="text-3xl font-bold text-primary-dark">{event.date.slice(8, 10)}</p>
                <p className="text-sm font-semibold text-gray-700">{event.date}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-950">{event.title}</h2>
                  <p className="mt-2 text-sm text-gray-600">{event.time} at {event.location}</p>
                </div>
                <span className="rounded-md bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600">{event.poster}</span>
              </div>
              <p className="mt-4 leading-7 text-gray-700">{event.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

