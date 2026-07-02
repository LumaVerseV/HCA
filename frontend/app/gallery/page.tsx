import SectionHeader from '@/components/SectionHeader';
import { galleryItems } from '@/lib/schoolData';

export default function GalleryPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Gallery"
        title="A clean place for school photos and event highlights"
        description="These placeholders give the gallery structure now; real images can be dropped in later through the admin dashboard."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-lg border border-emerald-100 bg-white shadow-sm">
            <div className={`flex aspect-[4/3] items-center justify-center ${item.color}`}>
              <span className="rounded-md bg-white/80 px-4 py-2 text-sm font-semibold text-primary-dark">{item.category}</span>
            </div>
            <div className="p-5">
              <h2 className="font-bold text-gray-950">{item.title}</h2>
              <p className="mt-2 text-sm text-gray-600">Image upload slot for {item.category.toLowerCase()}.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

