import SectionHeader from '@/components/SectionHeader';
import { announcements } from '@/lib/schoolData';

export default function AnnouncementsPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Online announcements"
        title="School notices for parents and learners"
        description="Announcements can later be managed from the admin dashboard and sent through SMS or WhatsApp."
      />

      <div className="grid gap-5">
        {announcements.map((announcement) => (
          <article key={announcement.id} className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-primary-dark">{announcement.audience}</p>
                <h2 className="mt-1 text-xl font-bold text-gray-950">{announcement.title}</h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-primary-dark">{announcement.date}</span>
            </div>
            <p className="mt-4 leading-7 text-gray-600">{announcement.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

