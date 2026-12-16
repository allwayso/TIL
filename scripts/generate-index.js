const fs = require("fs");
const path = require("path");
const { readMetadata } = require("./note-metadata.mjs");

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if ([ ".git", "node_modules", ".firecrawl", ".astro", "dist" ].includes(entry.name)) continue;
      results.push(...walk(full));
    } else if (entry.name.endsWith(".md") && entry.name !== "README.md") {
      results.push(full);
    }
  }
  return results;
}

const mdFiles = walk(".");

const entries = mdFiles.map((filePath) => {
  const content = fs.readFileSync(filePath, "utf-8");
  const { data, body, date } = readMetadata(content, filePath);
  const title = data.title?.trim() || body.match(/^#\s+(.+)/m)?.[1] || path.basename(filePath, ".md");

  const relPath = filePath.replace(/^\.\//, "").replace(/\\/g, "/");
  // The profile embeds these titles in a Markdown table.
  return { title: title.replaceAll("|", "&#124;"), path: relPath, date };
});

// Show articles before their supporting transcripts on the same day.
const isTranscript = entry => path.basename(entry.path).startsWith("[transcript]");
entries.sort((a, b) => b.date.localeCompare(a.date) ||
  isTranscript(a) - isTranscript(b) || a.path.localeCompare(b.path));

fs.writeFileSync("index.json", JSON.stringify(entries, null, 2) + "\n");
console.log(`Generated index.json with ${entries.length} entries`);
