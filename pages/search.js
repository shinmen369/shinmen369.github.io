// pages/search.js
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import path from 'path';
import fs from 'fs';

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), 'data', 'searchIndex.json');
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const searchData = JSON.parse(fileContent);

  return {
    props: {
      searchData,
    },
  };
}

export default function SearchPage({ searchData }) {
  const router = useRouter();
  const { q } = router.query;
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!q) return;
    const query = q.toLowerCase();

    const filtered = searchData.filter((item) =>
      item.title.toLowerCase().includes(query)
    );
    setResults(filtered);
  }, [q, searchData]);

  return (
    <div className="bg-white text-gray-900 min-h-screen p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Search Results {q && `for "${q}"`}
      </h1>

      {results.length === 0 && (
        <p className="text-gray-600 text-lg">No results found.</p>
      )}

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 mt-4">
        {results.map((item, i) => (
          <Link
            key={i}
            href={`/${item.type === 'blog' ? 'blog' : 'travel'}/${item.slug}`}
            className="block border rounded-lg overflow-hidden shadow hover:shadow-md transition"
          >
            <div className="relative h-48 w-full">
              <Image
                src={item.thumbnail}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1">{item.title}</h2>
              <p className="text-sm text-gray-500 capitalize">
                {item.type === 'blog' ? 'Blog' : 'Trek'}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
