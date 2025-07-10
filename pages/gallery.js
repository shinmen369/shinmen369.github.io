// pages/gallery.js
import Image from 'next/image';
import path from 'path';
import fs from 'fs';

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), 'data', 'gallery.json');
  const jsonData = fs.readFileSync(filePath, 'utf-8');
  const images = JSON.parse(jsonData);

  return {
    props: {
      images
    }
  };
}

export default function Gallery({ images }) {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Photo Gallery</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map(({ filename, description }, idx) => (
          <div key={idx} className="relative w-full h-64 group overflow-hidden rounded shadow-lg">
            <Image
              src={`/images/gallery/${filename}`}
              alt={description}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute bottom-0 bg-black/50 text-white text-sm p-2 w-full text-center">
              {description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
