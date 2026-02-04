import Image from "next/image";

export default function UseCaseCard({
  title,
  description,
  image,
  tags,
}) {
  return (
    <div className="group cursor-pointer bg-white border border-gray-200 rounded-2xl p-6 flex flex-col
             transition-all duration-300 ease-in-out
             hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl
             hover:ring-2 hover:ring-blue-400/40">



      {/* Image */}
      <div className="relative w-full h-42 object-contain transition-transform duration-300 group-hover:scale-105">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain"
          priority
        />
      </div>

      {/* Title */}
      <h3 className="mt-6 text-xl font-semibold text-gray-900">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-gray-600 text-sm leading-relaxed">
        {description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-6">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-4 py-1 text-sm bg-blue-50 text-blue-600 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Learn more */}
    <a href="#"
    className="mt-6 text-blue-600 font-medium opacity-0 translate-y-2
             group-hover:opacity-100 group-hover:translate-y-0
             transition-all duration-300"
    >
        Learn More →
      </a>
    </div>
  );
}
