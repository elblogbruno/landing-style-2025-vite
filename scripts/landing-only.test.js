import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = file => fs.readFileSync(file, 'utf8');

test('the sitemap lists the landing, the GlassPlay article and the game room in both languages', () => {
  const urls = [...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.deepEqual(urls, ['/', '/en/', '/blog/glassplay/', '/en/blog/glassplay/', '/juegos/', '/en/games/'].map(route => 'https://brunomoya.com' + route));
});

test('retired HTML pages stay absent while landing schemas remain personal', () => {
  for (const route of ['projects', 'resume', 'experience', 'en/projects', 'en/resume', 'en/experience']) {
    assert.equal(fs.existsSync(`dist/${route}`), false, `${route} must not be published`);
  }
  for (const file of ['dist/index.html', 'dist/en/index.html']) {
    const html = read(file);
    assert.doesNotMatch(html, /href="(?:\/en)?\/(?:projects|resume|experience)\//);
    assert.match(html, /type="text\/markdown"/);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
      .flatMap(([, json]) => JSON.parse(json));
    assert.deepEqual(schemas.map(schema => schema['@type']), ['Person']);
    assert.equal(schemas[0].url, 'https://brunomoya.com/');
  }
});

test('retired routes redirect without capturing legacy version folders', () => {
  const htaccess = read('.htaccess');
  assert.ok(htaccess.includes('RewriteRule ^(en/)?projects/glassear-studio(?:/.*)?$ https://glassear.com/studio/ [R=301,L]'));
  const rules = [...htaccess.matchAll(/^\s*RewriteRule (\S+) (\S+) \[([^\]]+)\]/gm)]
    .filter(([, , , flags]) => flags.includes('R=301') && flags.includes('L') && flags.includes('NE'));
  for (const version of ['old', 'v1', 'v2', 'v3', 'v4', 'v5']) {
    for (const [, pattern] of rules) assert.equal(new RegExp(pattern).test(`${version}/`), false);
  }
  assert.doesNotMatch(htaccess, /MD_TOKENS|MD_HREF/);
});

test('GlassPlay project cards link to the matching built article', () => {
  for (const [lang, prefix, alternate] of [['es', '', '/en'], ['en', '/en', '']]) {
    const projects = JSON.parse(read(`src/locales/${lang}/translation.json`)).projects.items;
    const project = projects.find(item => item.title === 'GlassPlay');
    assert.ok(project);
    assert.equal(project.demoUrl, `${prefix}/blog/glassplay/`);
    const article = read(`dist${project.demoUrl}index.html`);
    assert.ok(article.includes(`<html lang="${lang}">`));
    assert.ok(article.includes(`href="${alternate}/blog/glassplay/"`));
    assert.ok(article.includes(`src="${project.imageUrl}"`));
    assert.ok(fs.existsSync(`dist${project.imageUrl}`));
    assert.match(article, /<h2>Unity[\s\S]+<h2>Frontend[\s\S]+<h2>Backend[\s\S]+pgvector[\s\S]+RAG/);
  }
});
