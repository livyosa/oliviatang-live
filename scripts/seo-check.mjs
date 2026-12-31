import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const origin = "https://oliviatang.design";
const entries = [
  ["starlight.html", "/", "Technical Product Designer"],
  ["orbit.html", "/orbit", "Satellite Tracking"],
  ["aba-companion.html", "/aba-companion", "Behavioral Health Software"],
  ["growthmind.html", "/growthmind", "Habit Tracking App"],
];
const read = file => readFileSync(resolve("dist", file), "utf8");
const attr = (html, kind, key) => {
  const values = [...html.matchAll(new RegExp('<meta ' + kind + '="' + key + '" content="([^"]*)"', "g"))];
  assert.equal(values.length, 1, key + " must appear exactly once");
  assert.ok(values[0][1].trim(), key + " cannot be empty");
  return values[0][1];
};
const schema = html => {
  const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(matches.length, 1, "one JSON-LD block");
  return JSON.parse(matches[0][1]);
};
const images = new Set();
for (const [file, path, topic] of entries) {
  test("SEO metadata and schema: " + path, () => {
    const html = read(file);
    const head = html.split("</head>")[0];
    const title = [...head.matchAll(/<title>([^<]*)<\/title>/g)];
    assert.equal(title.length, 1);
    assert.ok(title[0][1].includes(topic));
    const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]*)"/g)];
    assert.equal(canonical.length, 1);
    assert.equal(canonical[0][1], origin + path);
    for (const [kind, key, expected] of [["property","og:title",title[0][1]],["name","twitter:title",title[0][1]],["property","og:url",origin+path]]) {
      assert.equal(attr(head,kind,key), expected);
    }
    const description = attr(head,"name","description");
    assert.equal(attr(head,"property","og:description"), description);
    assert.equal(attr(head,"name","twitter:description"), description);
    assert.match(attr(head,"name","robots"), /index, follow/);
    const image = attr(head,"property","og:image");
    assert.equal(attr(head,"name","twitter:image"),image);
    assert.equal(attr(head,"name","twitter:image:alt"),attr(head,"property","og:image:alt"));
    assert.ok(image.startsWith(origin + "/"));
    assert.ok(existsSync(resolve("dist",new URL(image).pathname.slice(1))), "social image exists");
    assert.ok(!images.has(image), "unique social image");
    images.add(image);
    const data = schema(head);
    if (path === "/") {
      const profile = data["@graph"].find(item => item["@type"] === "ProfilePage");
      assert.equal(profile.mainEntity.name,"Olivia Tang");
      assert.equal(profile.mainEntity.image, origin+"/olivia-portrait.jpg");
      assert.equal(profile.mainEntity.sameAs.length,2);
      assert.ok(existsSync(resolve("dist","olivia-portrait.jpg")));
      assert.match(html, /src="\/olivia-portrait\.jpg" alt="Portrait of Olivia Tang, technical product designer"/);
    } else {
      assert.equal(data["@type"],"CreativeWork");
      assert.equal(data.url,origin+path);
      assert.equal(data.author.name,"Olivia Tang");
      assert.equal(data.image,image);
      if (path === "/orbit") assert.match(data.description,/simulated orbital paths/);
    }
  });
}

test("sitemap contains every canonical page and discoverable portrait", () => {
  const sitemap = read("sitemap.xml");
  const urls = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(urls.sort(),entries.map(e => origin+e[1]).sort());
  assert.match(sitemap, /<image:loc>https:\/\/oliviatang\.design\/olivia-portrait\.jpg<\/image:loc>/);
  assert.match(read("robots.txt"), /Sitemap: https:\/\/oliviatang\.design\/sitemap\.xml/);
});
