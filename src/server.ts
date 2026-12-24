import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import {
  AGE_BANDS,
  AGE_COACHING_TIPS,
  CATEGORY_LABELS,
  DoodleHootClient,
  type DoodleHootClientOptions,
  LessonNotFoundError,
  LOCALES,
  type Locale,
  type PublicLessonCard,
  TOPICS,
} from './client.js';

export const SERVER_NAME = 'doodlehoot-mcp';
export const SERVER_VERSION = '0.1.1';

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true,
} as const;

function levelLabel(level: 1 | 2, locale: Locale): string {
  const table: Record<Locale, Record<1 | 2, string>> = {
    en: { 1: 'Level 1 (Beginner / Ages 4–6+)', 2: 'Level 2 (Intermediate / Ages 7–12)' },
    zh: { 1: '难度 1（零基础入门 / 4–6 岁+）', 2: '难度 2（进阶练习 / 7–12 岁）' },
    ja: { 1: 'レベル1（かんたん入門 / 4〜6歳〜）', 2: 'レベル2（ステップアップ / 7〜12歳）' },
    es: { 1: 'Nivel 1 (Fácil / 4–6+ años)', 2: 'Nivel 2 (Intermedio / 7–12 años)' },
  };
  return table[locale][level];
}

function formatCardLine(card: PublicLessonCard, locale: Locale): string {
  const cat = CATEGORY_LABELS[locale][card.category];
  const stepsPart = card.stepCount ? `${card.stepCount} steps · ` : '';
  const skillsPart = card.skills.length ? ` · Skills: ${card.skills.join(', ')}` : '';
  return [
    `- **${card.title}** (\`${card.id}\`) — ${cat} · ${levelLabel(card.level, locale)} · ${stepsPart}~${card.minutes} min${skillsPart}`,
    `  - Step-by-step tutorial & worksheet preview: ${card.tutorialUrl}`,
    `  - Interactive paper-and-pencil classroom: ${card.classroomUrl}`,
  ].join('\n');
}

export function createDoodleHootServer(options: DoodleHootClientOptions = {}): McpServer {
  const client = new DoodleHootClient(options);

  const server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  server.registerTool(
    'search_drawing_lessons',
    {
      title: 'Search Kids Step-by-Step Drawing Lessons',
      description:
        'Search free step-by-step drawing lessons on paper for kids ages 4-12 on DoodleHoot (updated weekly) across English (en), Simplified Chinese (zh), Japanese (ja), and Spanish (es). Filter by keyword, topic, or age group.',
      inputSchema: {
        query: z
          .string()
          .max(80)
          .optional()
          .describe('Optional keyword such as "cat", "rocket", "flower", "圣诞", "ねこ", or a skill like "curves".'),
        topic: z
          .enum(TOPICS)
          .default('all')
          .describe('Filter by drawing topic: all, animals, nature, things, silly, easy (3-5 min level 1), or christmas.'),
        age: z
          .enum(['all', ...AGE_BANDS])
          .default('all')
          .describe('Target child age band: all, 4-6, 7-9, or 10-12.'),
        lang: z
          .enum(LOCALES)
          .default('en')
          .describe('Lesson language: en (English), zh (Simplified Chinese), ja (Japanese), or es (Spanish).'),
        limit: z
          .number()
          .int()
          .min(1)
          .max(50)
          .default(12)
          .describe('Maximum number of lessons to return (1-50, default 12).'),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ query, topic = 'all', age = 'all', lang = 'en', limit = 12 }) => {
      const { totalMatched, lessons } = await client.searchLessons({
        locale: lang,
        query,
        topic,
        age,
        limit,
      });

      const hubUrl =
        topic !== 'all'
          ? `${client.origin}/${lang}/lessons/topic/${topic}`
          : age !== 'all'
            ? `${client.origin}/${lang}/lessons/age/${age}`
            : `${client.origin}/${lang}/lessons`;

      if (lessons.length === 0) {
        return {
          content: [
            {
              type: 'text',
              text: [
                `No drawing lessons matched your filters (query: "${query ?? ''}", topic: ${topic}, age: ${age}, lang: ${lang}).`,
                `Try a broader keyword or browse the full free library at ${client.origin}/${lang}/lessons`,
              ].join('\n'),
            },
          ],
        };
      }

      const lines = [
        `Found **${totalMatched}** free paper-and-pencil drawing lessons on DoodleHoot (showing ${lessons.length}, language: \`${lang}\`):`,
        '',
        ...lessons.map((card) => formatCardLine(card, lang)),
        '',
        `Browse this collection online: ${hubUrl}`,
        `Printable step-by-step worksheets overview: ${client.origin}/${lang}/worksheets`,
        `Tip: Call \`get_drawing_lesson\` with any lesson \`id\` (e.g. \`${lessons[0]!.id}\`) to read every step's spoken instruction.`,
      ];

      return {
        content: [{ type: 'text', text: lines.join('\n') }],
      };
    },
  );

  server.registerTool(
    'get_drawing_lesson',
    {
      title: 'Get Step-by-Step Drawing Lesson Instructions',
      description:
        'Retrieve the full step-by-step spoken teaching guide, materials, practiced skills, stroke counts, and printable worksheet preview link for a specific DoodleHoot drawing lesson ID in en, zh, ja, or es.',
      inputSchema: {
        id: z
          .string()
          .min(2)
          .max(80)
          .describe('Lesson slug ID from search_drawing_lessons, such as "cat-face" or "rocket".'),
        lang: z
          .enum(LOCALES)
          .default('en')
          .describe('Lesson language: en (English), zh (Simplified Chinese), ja (Japanese), or es (Spanish).'),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ id, lang = 'en' }) => {
      try {
        const lesson = await client.getLesson(id.trim().toLowerCase(), lang);
        const stepLines = lesson.steps.map((s) => {
          const strokeNote = s.strokeCount === 1 ? '1 stroke' : `${s.strokeCount} strokes`;
          const cueNote = s.cues.length ? `\n   - Pen cues: ${s.cues.join(' ')}` : '';
          return `${s.stepNumber}. **${s.part}** (${strokeNote}): ${s.instruction}${cueNote}`;
        });

        const lines = [
          `# ${lesson.title} (\`${lesson.id}\`)`,
          '',
          `- **Level**: ${levelLabel(lesson.level, lang)}`,
          `- **Category**: ${CATEGORY_LABELS[lang][lesson.category]}`,
          `- **Steps**: ${lesson.stepCount} steps (~${lesson.minutes} min on paper)`,
          `- **Supplies**: Plain paper and a pencil, crayon, or washable marker (no stylus needed)`,
          ...(lesson.skills.length ? [`- **Skills practiced**: ${lesson.skills.join(', ')}`] : []),
          `- **Visual step-by-step tutorial**: ${lesson.tutorialUrl}`,
          `- **Interactive blue-stroke classroom (free, no login)**: ${lesson.classroomUrl}`,
          `- **Worksheet preview**: ${lesson.worksheetUrl}`,
          `- **Finished artwork preview**: ${lesson.previewImageUrl}`,
          '',
          '## Step-by-Step Spoken Guide',
          ...stepLines,
          ...(lesson.takeaway ? ['', `**Lesson takeaway**: ${lesson.takeaway}`] : []),
          ...(lesson.nextLesson
            ? [
                '',
                `**Try next**: ${lesson.nextLesson.invitation} (\`${lesson.nextLesson.id}\` → ${lesson.nextLesson.tutorialUrl})`,
              ]
            : []),
        ];

        return {
          content: [{ type: 'text', text: lines.join('\n') }],
        };
      } catch (error) {
        if (error instanceof LessonNotFoundError) {
          return {
            isError: true,
            content: [
              {
                type: 'text',
                text: `Lesson "${id}" was not found. Use \`search_drawing_lessons\` first to find a valid lesson ID, or browse ${client.origin}/${lang}/lessons.`,
              },
            ],
          };
        }
        throw error;
      }
    },
  );

  server.registerTool(
    'recommend_drawing_activity',
    {
      title: 'Recommend a 10-Minute Kids Paper Drawing Activity',
      description:
        'Plan an age-appropriate 10-minute paper-and-pencil drawing activity for a child (ages 4-6, 7-9, or 10-12) with a warm-up starter lesson, a main drawing, parent coaching tips, and guide links.',
      inputSchema: {
        age: z.enum(AGE_BANDS).describe('Child age band: "4-6", "7-9", or "10-12".'),
        interest: z
          .string()
          .max(60)
          .optional()
          .describe('Optional theme or interest such as "animals", "space", "cats", or "christmas".'),
        lang: z
          .enum(LOCALES)
          .default('en')
          .describe('Language: en (English), zh (Simplified Chinese), ja (Japanese), or es (Spanish).'),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ age, interest, lang = 'en' }) => {
      const starters = await client.searchLessons({ locale: lang, topic: 'easy', age: '4-6', limit: 6 });
      const interestMatches = interest
        ? await client.searchLessons({ locale: lang, query: interest, age, limit: 6 })
        : { totalMatched: 0, lessons: [] };
      const ageMatches =
        interestMatches.lessons.length > 0
          ? interestMatches
          : await client.searchLessons({ locale: lang, age, limit: 6 });

      const starter = starters.lessons[0];
      const main = ageMatches.lessons.find((c) => c.id !== starter?.id) ?? ageMatches.lessons[0] ?? starter;
      const coaching = AGE_COACHING_TIPS[lang][age];
      const guideUrl = `${client.origin}/${lang}/guides/${coaching.guideSlug}`;
      const ageHubUrl = `${client.origin}/${lang}/lessons/age/${age}`;

      const lines = [
        `# 10-Minute Paper Drawing Plan (Ages ${age})`,
        '',
        coaching.summary,
        ...(interest && interestMatches.lessons.length === 0
          ? [
              '',
              `_Note: No exact match for "${interest}" in the current shelf—picked an age-matched favorite instead. Parents can also create custom "${interest}" lessons in Family Studio at ${client.origin}/${lang}._`,
            ]
          : []),
        '',
        '## 1. Quick Warm-Up Drawing (3–4 min)',
        starter ? formatCardLine(starter, lang) : `- Browse starter drawings: ${ageHubUrl}`,
        '',
        '## 2. Main Feature Drawing (5–6 min)',
        main ? formatCardLine(main, lang) : `- Browse age ${age} drawings: ${ageHubUrl}`,
        '',
        '## Parent & Teacher Coaching Tips',
        ...coaching.tips.map((tip) => `- ${tip}`),
        '',
        '## Helpful Resources',
        `- Curated lessons for ages ${age}: ${ageHubUrl}`,
        `- Recommended parent guide: ${guideUrl}`,
        `- Printable practice sheets (A4 & US Letter): ${client.origin}/${lang}/worksheets`,
      ];

      return {
        content: [{ type: 'text', text: lines.join('\n') }],
      };
    },
  );

  server.registerResource(
    'doodlehoot-overview',
    'doodlehoot://overview',
    {
      title: 'DoodleHoot Overview & Full Lesson Index (llms.txt)',
      description:
        'Overview of DoodleHoot paper-and-pencil kids drawing lessons, supported languages (en/zh/ja/es), child privacy commitments, and key public pages.',
      mimeType: 'text/plain',
    },
    async (uri) => {
      const text = await client.getText('/llms.txt');
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'text/plain',
            text,
          },
        ],
      };
    },
  );

  server.registerPrompt(
    'plan_kids_drawing_session',
    {
      title: 'Plan a Screen-Light Paper Drawing Session for Kids',
      description: 'Generate a calm, step-by-step paper-and-pencil drawing activity for a child aged 4-12.',
      argsSchema: {
        age: z.enum(AGE_BANDS).describe('Child age band: 4-6, 7-9, or 10-12.'),
        interest: z.string().optional().describe('Child favorite subject (e.g., cats, rockets, flowers).'),
        lang: z.enum(LOCALES).default('en').describe('Preferred language: en, zh, ja, or es.'),
      },
    },
    ({ age, interest, lang = 'en' }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Please plan a fun 10-minute paper-and-pencil drawing activity for a child aged ${age}${interest ? ` who loves "${interest}"` : ''} in language "${lang}". First call recommend_drawing_activity, then call get_drawing_lesson for the main drawing so I have the step-by-step spoken prompts and the direct DoodleHoot tutorial link.`,
          },
        },
      ],
    }),
  );

  return server;
}
