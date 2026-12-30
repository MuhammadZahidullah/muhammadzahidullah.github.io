// Checks the built site in out/. Run `npm run build` first.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const origin = "https://muhammadzahidullah.github.io";
const pages = {
  "/": "out/index.html",
  "/about/": "out/about/index.html",
  "/skills/": "out/skills/index.html",
  "/projects/": "out/projects/index.html",
  "/contact/": "out/contact/index.html",
  "/projects/hirenear/": "out/projects/hirenear/index.html",
  "/projects/suffah-education/": "out/projects/suffah-education/index.html",
  "/projects/portfolio/": "out/projects/portfolio/index.html",
};
const read = (file) => readFileSync(file, "utf8");
const visibleText = (html) =>
  html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
const all = (html, pattern) => [...html.matchAll(pattern)].map((match) => match[1]);

for (const [path, file] of Object.entries({ ...pages, "/404": "out/404.html" })) {
  test(`${path} has one h1, a title and a description`, () => {
    const html = read(file);
    assert.equal(all(html, /<(h1)[ >]/g).length, 1);
    assert.match(html, /<title>[^<]{10,70}<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]{40,170}"/);
  });

  test(`${path} links and files all resolve`, () => {
    const html = read(file);
    const targets = [
      ...all(html, /<a [^>]*href="([^"]*)"/g),
      ...all(html, /<(?:img|script) [^>]*src="([^"]*)"/g),
    ];
    assert.ok(targets.length > 0);
    for (const target of targets) {
      assert.notEqual(target, "");
      assert.notEqual(target, "#");
      if (/^(https:|mailto:)/.test(target)) continue;
      const [url, id] = target.split("#");
      const targetFile = !url ? file : url.endsWith("/") ? `out${url}index.html` : `out${url}`;
      assert.ok(existsSync(targetFile), `${target} is missing`);
      if (id) assert.ok(read(targetFile).includes(`id="${id}"`), `${target} has no target`);
    }
  });

  test(`${path} describes every image, or marks it as decoration`, () => {
    for (const tag of read(file).match(/<img [^>]*>/g) ?? []) {
      assert.match(tag, tag.includes("/images/art/") ? /alt="/ : /alt="[^"]{10,}"/);
    }
  });
}

test("each page has its own title, canonical address and sharing image", () => {
  const titles = new Set();
  for (const [path, file] of Object.entries(pages)) {
    const html = read(file);
    titles.add(all(html, /<title>([^<]+)/g)[0]);
    assert.equal(all(html, /<link rel="canonical" href="([^"]+)"/g)[0], origin + path);
    const [image] = all(html, /<meta property="og:image" content="([^"]+)"/g);
    assert.ok(image?.startsWith(origin), `${path} has no sharing image`);
    assert.ok(existsSync(`out${new URL(image).pathname}`), `${image} is missing`);
  }
  assert.equal(titles.size, Object.keys(pages).length);
});

test("the sitemap lists every page", () => {
  assert.deepEqual(
    all(read("out/sitemap.xml"), /<loc>([^<]+)/g).sort(),
    Object.keys(pages).map((path) => origin + path).sort(),
  );
});

test("the site links to the right HireNear app, not the other company's", () => {
  const html = read(pages["/projects/hirenear/"]);
  assert.ok(html.includes("details?id=com.hirenear.myapp"));
  assert.ok(!html.includes("com.hirenear.app"));
});

test("HireNear claims only what the live version does", () => {
  const text = visibleText(read(pages["/projects/hirenear/"]));
  assert.doesNotMatch(text, /\b(chat|voice|wallet|downloads?)\b/i);
});

test("no placeholder text or exaggerated wording", () => {
  for (const file of Object.values(pages)) {
    assert.doesNotMatch(
      visibleText(read(file)),
      /lorem|placeholder|coming soon|\bTODO\b|senior|\bexpert|world-class|\d+%/i,
    );
  }
});

test("skills that are still being learned are marked", () => {
  const text = visibleText(read(pages["/skills/"])).replace(/\s+/g, " ");
  for (const skill of ["React and Next.js", "LLM integration", "Cloud computing", "Tailwind CSS"]) {
    assert.ok(text.includes(`${skill} Learning`), `${skill} isn't marked as learning`);
  }
});
