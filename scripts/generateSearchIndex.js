// scripts/generateSearchIndex.js
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const blogDir = path.join(process.cwd(), "blogs");
const trekDir = path.join(process.cwd(), "treks");
const outputFile = path.join(process.cwd(), "data", "searchIndex.json");

function getEntries(dir, type) {
  const files = fs.readdirSync(dir);

  return files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const content = fs.readFileSync(path.join(dir, filename), "utf-8");
    const { data } = matter(content);

    return {
      type,
      title: data.title || slug,
      slug,
      thumbnail: data.thumbnail || "/images/himalayas.jpg",
    };
  });
}

function generateIndex() {
  const blogEntries = getEntries(blogDir, "blog");
  const trekEntries = getEntries(trekDir, "trek");

  const allEntries = [...blogEntries, ...trekEntries];

  fs.writeFileSync(outputFile, JSON.stringify(allEntries, null, 2), "utf-8");

  console.log(`✅ Search index generated at ${outputFile}`);
}

generateIndex();
