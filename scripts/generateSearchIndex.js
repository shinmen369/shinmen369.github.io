// scripts/generateSearchIndex.js
// Builds data/searchIndex.json from the blogs/ and treks/ collections.
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const blogDir = path.join(process.cwd(), "blogs");
const trekDir = path.join(process.cwd(), "treks");
const outputFile = path.join(process.cwd(), "data", "searchIndex.json");

function getEntries(dir, type) {
  return fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file))
    .map((filename) => {
      const slug = filename.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
      const { data, content } = matter(raw);

      const plain = content
        .replace(/<[^>]+>/g, " ")
        .replace(/[#*`>_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      return {
        type,
        title: data.title || slug,
        slug,
        thumbnail: data.thumbnail || "/images/himalayas.jpg",
        excerpt: (data.excerpt || plain.slice(0, 160)).slice(0, 200),
        date: data.date || "",
        category: data.category || data.region || "",
        keywords: [
          data.title,
          data.excerpt,
          data.region,
          data.category,
          plain.slice(0, 400),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
      };
    });
}

function generateIndex() {
  const allEntries = [...getEntries(blogDir, "blog"), ...getEntries(trekDir, "trek")];
  fs.writeFileSync(outputFile, JSON.stringify(allEntries, null, 2), "utf-8");
  console.log(`Search index generated: ${allEntries.length} entries -> ${outputFile}`);
}

generateIndex();
