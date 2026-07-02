type FeatureListProps = {
  items: string[];
};

export default function FeatureList({ items }: FeatureListProps) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm text-gray-700">
          <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
