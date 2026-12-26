import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = file => fs.readFileSync(file, 'utf8');
const games = JSON.parse(read('src/data/games.json'));

test('the game room is built in both languages, reachable from the landing, with its media', () => {
  for (const [lang, page, home] of [['es', '/juegos/', 'dist/index.html'], ['en', '/en/games/', 'dist/en/index.html']]) {
    const html = read(`dist${page}index.html`);
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.ok(read(home).includes(`href="${page}"`), `${home} should link to ${page}`);
    assert.ok(!html.includes('undefined'), `${page} has a missing field`);
    for (const game of games) assert.ok(html.includes(game[lang].play) && html.includes(`href="${game.playUrl}"`));
    for (const [, src] of html.matchAll(/(?:src|poster|content)="(?:https:\/\/brunomoya\.com)?(\/images-webp\/[^"]+)"/g))
      assert.ok(fs.statSync(`dist${src}`).size > 0, src);
  }
});
