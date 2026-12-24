import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createDoodleHootServer, DoodleHootClient, resolveOrigin, SERVER_VERSION } from '../index.js';

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

function createMockFetch(): typeof fetch {
  const sampleCatalogue = {
    locale: 'en',
    lessons: [
      {
        id: 'cat-face',
        version: 1,
        title: 'Happy Cat',
        level: 1,
        category: 'animals',
        minutes: 4,
        stepCount: 7,
        teaching: {
          skills: ['Big round face', 'Pointy triangle ears'],
          takeaway: 'Start with a big circle and add two ears.',
          next: { id: 'fish', invitation: 'Draw a little fish for your cat!' },
        },
      },
      {
        id: 'christmas-tree',
        version: 1,
        title: 'Christmas Tree',
        level: 1,
        category: 'nature',
        minutes: 5,
        stepCount: 6,
        teaching: {
          skills: ['Layered zigzags', 'Star topper'],
        },
      },
      {
        id: 'bear-in-cup',
        version: 2,
        title: 'Bear in a Cup',
        level: 2,
        category: 'silly',
        minutes: 6,
        stepCount: 9,
        teaching: {
          skills: ['Overlapping shapes', 'Cozy mug handle'],
        },
      },
      {
        id: 'lines',
        version: 1,
        title: 'Warm-up Lines',
        level: 1,
        category: 'things',
        minutes: 2,
      },
      {
        id: 'cat-sleepy-hat',
        version: 1,
        title: 'Sleepy Cat with Hat',
        level: 1,
        category: 'animals',
        minutes: 5,
        mix: { base: 'cat-face' },
      },
    ],
  };

  const sampleLesson = {
    locale: 'en',
    lesson: {
      id: 'cat-face',
      version: 1,
      title: 'Happy Cat',
      level: 1,
      category: 'animals',
      minutes: 4,
      teaching: {
        skills: ['Big round face', 'Pointy triangle ears'],
        takeaway: 'Start with a big circle and add two ears.',
        next: { id: 'fish', invitation: 'Draw a little fish for your cat!' },
      },
      steps: [
        {
          part: 'Head',
          say: 'Draw a big round circle in the middle of your paper.',
          paths: ['M 50 20 C 80 20 80 80 50 80 Z'],
          cues: ['Start near the top and curve all the way around.'],
        },
        {
          part: 'Ears',
          say: 'Add two pointy ears on top of the head.',
          paths: ['M 30 25 L 22 10 L 40 18', 'M 70 25 L 78 10 L 60 18'],
        },
      ],
    },
  };

  return (async (input: string | URL | Request) => {
    const url = new URL(typeof input === 'string' ? input : input instanceof URL ? input.href : input.url);
    if (url.pathname === '/v1/lessons') {
      return new Response(JSON.stringify(sampleCatalogue), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    if (url.pathname === '/v1/lessons/cat-face') {
      return new Response(JSON.stringify(sampleLesson), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    if (url.pathname === '/llms.txt') {
      return new Response('# DoodleHoot\n\n> Paper-first drawing lessons for kids ages 4-12.\n', {
        status: 200,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }
    return new Response(JSON.stringify({ error: 'LESSON_NOT_FOUND' }), {
      status: 404,
      headers: { 'content-type': 'application/json' },
    });
  }) as typeof fetch;
}

test('resolveOrigin allows https://doodlehoot.com and local loopback while blocking SSRF origins', () => {
  assert.equal(resolveOrigin('https://doodlehoot.com'), 'https://doodlehoot.com');
  assert.equal(resolveOrigin('http://127.0.0.1:4270'), 'http://127.0.0.1:4270');
  assert.equal(resolveOrigin('http://localhost:4271'), 'http://localhost:4271');
  assert.throws(() => resolveOrigin('https://evil.example.com'), /Disallowed DOODLEHOOT_ORIGIN/);
  assert.throws(() => resolveOrigin('https://doodlehoot.com/subpath'), /bare origin/);
});

test('DoodleHootClient filters non-shelf items and never exposes raw SVG paths', async () => {
  const client = new DoodleHootClient({ fetchImpl: createMockFetch() });
  const shelf = await client.listShelf('en');
  assert.deepEqual(
    shelf.map((c) => c.id),
    ['cat-face', 'christmas-tree', 'bear-in-cup'],
  );

  const christmas = await client.searchLessons({ locale: 'en', topic: 'christmas' });
  assert.equal(christmas.totalMatched, 1);
  assert.equal(christmas.lessons[0]?.id, 'christmas-tree');

  const age46 = await client.searchLessons({ locale: 'en', age: '4-6' });
  assert.deepEqual(
    age46.lessons.map((c) => c.id),
    ['cat-face', 'christmas-tree'],
  );

  const detail = await client.getLesson('cat-face', 'en');
  assert.equal(detail.title, 'Happy Cat');
  assert.equal(detail.stepCount, 2);
  assert.equal(detail.steps[1]?.strokeCount, 2);
  assert.equal('paths' in (detail.steps[0] as unknown as Record<string, unknown>), false);
  assert.equal(detail.tutorialUrl, 'https://doodlehoot.com/en/lessons/cat-face');
});

test('MCP server tools, resources, and prompts work end-to-end over InMemoryTransport', async () => {
  const server = createDoodleHootServer({ fetchImpl: createMockFetch() });
  const client = new Client({ name: 'test-client', version: '1.0.0' });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

  await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);

  const { tools } = await client.listTools();
  assert.deepEqual(
    tools.map((t) => t.name).sort(),
    ['get_drawing_lesson', 'recommend_drawing_activity', 'search_drawing_lessons'],
  );

  const searchResult = await client.callTool({
    name: 'search_drawing_lessons',
    arguments: { query: 'cat', lang: 'en' },
  });
  const searchText = (searchResult.content as Array<{ type: string; text: string }>)[0]?.text ?? '';
  assert.match(searchText, /Happy Cat/);
  assert.match(searchText, /https:\/\/doodlehoot\.com\/en\/lessons\/cat-face/);

  const detailResult = await client.callTool({
    name: 'get_drawing_lesson',
    arguments: { id: 'cat-face', lang: 'en' },
  });
  const detailText = (detailResult.content as Array<{ type: string; text: string }>)[0]?.text ?? '';
  assert.match(detailText, /Draw a big round circle/);
  assert.doesNotMatch(detailText, /M 50 20/);

  const planResult = await client.callTool({
    name: 'recommend_drawing_activity',
    arguments: { age: '4-6', interest: 'cat', lang: 'en' },
  });
  const planText = (planResult.content as Array<{ type: string; text: string }>)[0]?.text ?? '';
  assert.match(planText, /10-Minute Paper Drawing Plan/);
  assert.match(planText, /first-paper-drawing-ages-4-6/);

  const { resources } = await client.listResources();
  assert.equal(resources[0]?.uri, 'doodlehoot://overview');
  const readRes = await client.readResource({ uri: 'doodlehoot://overview' });
  assert.match((readRes.contents[0] as { text: string }).text, /Paper-first drawing lessons/);

  const { prompts } = await client.listPrompts();
  assert.equal(prompts[0]?.name, 'plan_kids_drawing_session');

  await client.close();
  await server.close();
});

test('Registry manifest files are valid and share consistent version and length limits', async () => {
  const pkg = JSON.parse(await readFile(resolve(ROOT_DIR, 'package.json'), 'utf8'));
  const serverJson = JSON.parse(await readFile(resolve(ROOT_DIR, 'server.json'), 'utf8'));
  const glamaJson = JSON.parse(await readFile(resolve(ROOT_DIR, 'glama.json'), 'utf8'));
  const geminiJson = JSON.parse(await readFile(resolve(ROOT_DIR, 'gemini-extension.json'), 'utf8'));
  const claudePlugin = JSON.parse(await readFile(resolve(ROOT_DIR, '.claude-plugin/plugin.json'), 'utf8'));
  const cursorPlugin = JSON.parse(await readFile(resolve(ROOT_DIR, '.cursor-plugin/plugin.json'), 'utf8'));

  assert.equal(pkg.name, '@doodlehoot/mcp');
  assert.equal(pkg.publishConfig?.access, 'public');
  assert.equal(serverJson.packages[0].identifier, '@doodlehoot/mcp');
  assert.equal(pkg.version, SERVER_VERSION);
  assert.equal(serverJson.version, SERVER_VERSION);
  assert.equal(serverJson.packages[0].version, SERVER_VERSION);
  assert.equal(geminiJson.version, SERVER_VERSION);
  assert.equal(claudePlugin.version, SERVER_VERSION);
  assert.equal(cursorPlugin.version, SERVER_VERSION);

  assert.equal(pkg.mcpName, serverJson.name);
  assert.ok(serverJson.description.length >= 1 && serverJson.description.length <= 100);
  assert.equal(serverJson.websiteUrl, 'https://doodlehoot.com/en');
  assert.ok(Array.isArray(glamaJson.maintainers) && glamaJson.maintainers.includes('JaronHoot'));
});
