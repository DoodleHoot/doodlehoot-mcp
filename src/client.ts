export const LOCALES = ['en', 'zh', 'ja', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

export const TOPICS = ['all', 'animals', 'nature', 'things', 'silly', 'easy', 'christmas'] as const;
export type Topic = (typeof TOPICS)[number];

export const AGE_BANDS = ['4-6', '7-9', '10-12'] as const;
export type AgeBand = (typeof AGE_BANDS)[number];

export const DEFAULT_ORIGIN = 'https://doodlehoot.com';
const LESSON_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CACHE_TTL_MS = 5 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 15_000;

const CHRISTMAS_IDS = new Set([
  'christmas-tree',
  'red-nose-reindeer',
  'gingerbread-pal',
  'christmas-stocking',
  'scarf-snowman',
  'santa-smile',
  'candy-cane',
  'gingerbread-house',
  'striped-bauble',
  'jingle-bell',
  'gift-sleigh',
  'snow-globe',
]);

export const CATEGORY_LABELS: Record<Locale, Record<'animals' | 'nature' | 'things' | 'silly' | 'christmas', string>> = {
  en: { animals: 'Animals', nature: 'Nature', things: 'Everyday things', silly: 'Silly stuff', christmas: 'Christmas' },
  zh: { animals: '动物简笔画', nature: '自然与植物', things: '日常物品', silly: '奇思妙想', christmas: '圣诞专题' },
  ja: { animals: 'どうぶつ', nature: 'しぜん', things: 'もの', silly: 'おもしろい絵', christmas: 'クリスマス' },
  es: { animals: 'Animales', nature: 'Naturaleza', things: 'Objetos', silly: 'Divertidos', christmas: 'Navidad' },
};

export const AGE_COACHING_TIPS: Record<Locale, Record<AgeBand, { summary: string; tips: string[]; guideSlug: string }>> = {
  en: {
    '4-6': {
      summary: 'Level-1 big shapes with one-stroke-at-a-time pacing for preschool & kindergarten hands.',
      tips: [
        'Place plain paper in front of your child and the screen slightly behind it—no tablet stylus needed.',
        'Watch one blue stroke together, then pause so they can draw on paper at their own pace.',
        'Praise one concrete detail they drew ("Look at those pointy cat ears!") rather than ruler symmetry.',
      ],
      guideSlug: 'first-paper-drawing-ages-4-6',
    },
    '7-9': {
      summary: 'Expressive characters, accessories, and simple overlapping shapes on real paper.',
      tips: [
        'Try drawings with overlap (like a bear in a cup or a cat behind a box) to build spatial confidence.',
        'Invite your child to add a background, speech bubble, or friend on paper after finishing the steps.',
        'Tap Slower or switch to one-stroke mode whenever a curve feels tricky.',
      ],
      guideSlug: 'when-kids-say-mine-looks-different',
    },
    '10-12': {
      summary: 'Lively character templates and multi-part scenes ideal for comics, cards, and sketchbooks.',
      tips: [
        'Speed up demonstration playback to 1.25x or 1.5x for a brisk sketchbook warm-up.',
        'Turn finished characters into a 3-panel comic strip or handmade greeting card.',
        'Experiment with marker shading, ink outlines, or custom accessories after finishing the base drawing.',
      ],
      guideSlug: 'how-to-build-a-daily-10-minute-drawing-habit',
    },
  },
  zh: {
    '4-6': {
      summary: '大轮廓、少步骤的 1 级入门画法，课堂默认逐笔示范，适合幼儿园启蒙。',
      tips: [
        '准备普通白纸和粗铅笔、蜡笔或水彩笔，画纸放面前、屏幕放稍远处。',
        '一起看清每一笔蓝色示范从哪起笔，画完一笔再点下一步，不催进度。',
        '具体夸孩子画出的可爱细节，不要拿孩子的线条去跟示范比对“像不像”。',
      ],
      guideSlug: 'first-paper-drawing-ages-4-6',
    },
    '7-9': {
      summary: '逐步引入前后遮挡、帽子配件与趣味表情，让画面更有故事感。',
      tips: [
        '可以尝试杯中熊、箱子后的小猫等带遮挡关系的趣味课程。',
        '画完主体后，鼓励孩子自己在纸上添画背景、涂色或加一句漫画台词。',
        '遇到复杂弧线可随时点慢放或单笔拆分重看。',
      ],
      guideSlug: 'when-kids-say-mine-looks-different',
    },
    '10-12': {
      summary: '适合做手账插图、贺卡与四格漫画主角的创意造型课，支持加速播放。',
      tips: [
        '可在教学设置里把示范画笔调到 1.25× 或 1.5×，节奏更利落。',
        '把画好的角色延伸成四格小漫画或节日手工贺卡。',
        '完成线稿后自由尝试马克笔上色、阴影和自创配件。',
      ],
      guideSlug: 'how-to-build-a-daily-10-minute-drawing-habit',
    },
  },
  ja: {
    '4-6': {
      summary: '大きな形とひと筆ずつの再生で、はじめてのお絵かきでも安心して紙に描けます。',
      tips: [
        '普通の白い紙と、太めのえんぴつやクレヨンを用意しましょう。',
        '青いお手本を1本見てから紙に描くペースでゆっくり進めましょう。',
        'お手本そっくりかではなく、お子さんらしい線の良さを具体的に褒めましょう。',
      ],
      guideSlug: 'first-paper-drawing-ages-4-6',
    },
    '7-9': {
      summary: '帽子や小物、カップや箱との重なりなどストーリーのある絵を練習できます。',
      tips: [
        '描き終えたら背景や吹き出しを紙に描き足してオリジナル作品にしましょう。',
        '難しいカーブは「ゆっくり」再生で何度でも見直せます。',
        '色鉛筆やマーカーで自由に色を塗って仕上げましょう。',
      ],
      guideSlug: 'when-kids-say-mine-looks-different',
    },
    '10-12': {
      summary: 'ノートや4コマ漫画、手作りカードにすぐ使えるキャラクター＆シーンレッスン。',
      tips: [
        '設定でお手本の再生速度を1.25×〜1.5×に上げるとテンポよく描けます。',
        '完成したキャラを主役にして3コマ・4コマ漫画を描いてみましょう。',
        'ペン入れや影つけ、小物のアレンジにも挑戦してみましょう。',
      ],
      guideSlug: 'how-to-build-a-daily-10-minute-drawing-habit',
    },
  },
  es: {
    '4-6': {
      summary: 'Formas grandes de nivel fácil con demostración trazo a trazo en papel.',
      tips: [
        'Usa papel normal y lápices gruesos o ceras; coloca el papel delante y la pantalla un poco más allá.',
        'Mirad juntos un trazo azul antes de dibujarlo sin prisas.',
        'Celebra un detalle concreto de su dibujo en lugar de buscar simetría perfecta.',
      ],
      guideSlug: 'first-paper-drawing-ages-4-6',
    },
    '7-9': {
      summary: 'Personajes expresivos, accesorios y superposiciones sencillas paso a paso.',
      tips: [
        'Prueba dibujos con profundidad como el oso en la taza o el gato tras la caja.',
        'Anima a añadir un fondo, colores o un bocadillo de cómic al terminar.',
        'Pulsa Más lento cuando un trazo necesite otra mirada.',
      ],
      guideSlug: 'when-kids-say-mine-looks-different',
    },
    '10-12': {
      summary: 'Personajes y escenas ideales para cómics, tarjetas hechas a mano y cuadernos.',
      tips: [
        'Acelera la demostración a 1.25× o 1.5× para un calentamiento ágil.',
        'Convierte el dibujo terminado en una historieta de 3 viñetas.',
        'Añade sombreado, rotulador o accesorios propios sobre el papel.',
      ],
      guideSlug: 'how-to-build-a-daily-10-minute-drawing-habit',
    },
  },
};

export interface RawCatalogueRow {
  id: string;
  version: number;
  title: string;
  level: 1 | 2;
  category: 'animals' | 'nature' | 'things' | 'silly';
  minutes: number;
  stepCount?: number;
  mix?: { base?: string };
  teaching?: {
    skills?: string[];
    takeaway?: string;
    next?: { id: string; invitation: string };
    featured?: boolean;
  };
}

export interface PublicLessonCard {
  id: string;
  version: number;
  title: string;
  level: 1 | 2;
  category: 'animals' | 'nature' | 'things' | 'silly';
  minutes: number;
  stepCount?: number;
  skills: string[];
  christmas: boolean;
  tutorialUrl: string;
  classroomUrl: string;
  worksheetUrl: string;
  previewImageUrl: string;
}

export interface PublicLessonStep {
  stepNumber: number;
  part: string;
  instruction: string;
  strokeCount: number;
  cues: string[];
}

export interface PublicLessonDetail {
  id: string;
  version: number;
  locale: Locale;
  title: string;
  level: 1 | 2;
  category: 'animals' | 'nature' | 'things' | 'silly';
  minutes: number;
  stepCount: number;
  skills: string[];
  takeaway?: string;
  nextLesson?: {
    id: string;
    invitation: string;
    tutorialUrl: string;
  };
  steps: PublicLessonStep[];
  tutorialUrl: string;
  classroomUrl: string;
  worksheetUrl: string;
  previewImageUrl: string;
}

/**
 * Strictly restricts the upstream origin to https://doodlehoot.com or explicit
 * local loopback addresses for offline testing, preventing SSRF.
 */
export function resolveOrigin(rawOrigin?: string): string {
  const candidate = (rawOrigin ?? process.env.DOODLEHOOT_ORIGIN ?? DEFAULT_ORIGIN).trim();
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(`Invalid DOODLEHOOT_ORIGIN URL: ${candidate}`);
  }
  if (parsed.username || parsed.password || (parsed.pathname !== '/' && parsed.pathname !== '')) {
    throw new Error('DOODLEHOOT_ORIGIN must be a bare origin without credentials or path.');
  }
  if (parsed.origin === DEFAULT_ORIGIN) {
    return DEFAULT_ORIGIN;
  }
  const isLoopback =
    parsed.protocol === 'http:' &&
    (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost');
  if (isLoopback) {
    return parsed.origin;
  }
  throw new Error(`Disallowed DOODLEHOOT_ORIGIN "${parsed.origin}". Only ${DEFAULT_ORIGIN} or local loopback is permitted.`);
}

export function isValidLessonId(id: string): boolean {
  return id.length >= 2 && id.length <= 80 && LESSON_ID_PATTERN.test(id) && id !== 'lines';
}

export function onPublicShelf(row: Pick<RawCatalogueRow, 'id' | 'mix'>): boolean {
  return row.id !== 'lines' && !row.mix?.base;
}

function normalizeSearchText(text: string, locale: Locale): string {
  const clean = text.normalize('NFKC').trim().toLocaleLowerCase(locale);
  return locale === 'es' ? clean.normalize('NFD').replace(/[\u0301\u0308]/gu, '') : clean;
}

export interface DoodleHootClientOptions {
  origin?: string;
  fetchImpl?: typeof fetch;
}

export class DoodleHootClient {
  readonly origin: string;
  private readonly fetchImpl: typeof fetch;
  private readonly shelfCache = new Map<Locale, { expiresAt: number; cards: PublicLessonCard[] }>();

  constructor(options: DoodleHootClientOptions = {}) {
    this.origin = resolveOrigin(options.origin);
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  private lessonUrls(locale: Locale, id: string, version: number) {
    const tutorialUrl = `${this.origin}/${locale}/lessons/${id}`;
    return {
      tutorialUrl,
      classroomUrl: `${this.origin}/${locale}/draw/${id}`,
      worksheetUrl: `${tutorialUrl}#worksheet`,
      previewImageUrl: `${this.origin}/v1/lessons/${id}/art?v=${version}`,
    };
  }

  private async getJson<T>(path: string): Promise<T> {
    const response = await this.fetchImpl(`${this.origin}${path}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'doodlehoot-mcp/0.1.0 (+https://github.com/DoodleHoot/doodlehoot-mcp)',
      },
      redirect: 'error',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (response.status === 404) {
      throw new LessonNotFoundError(path);
    }
    if (!response.ok) {
      throw new Error(`DoodleHoot API returned HTTP ${response.status} for ${path}`);
    }
    return (await response.json()) as T;
  }

  async getText(path: string): Promise<string> {
    const response = await this.fetchImpl(`${this.origin}${path}`, {
      method: 'GET',
      headers: {
        Accept: 'text/plain',
        'User-Agent': 'doodlehoot-mcp/0.1.0 (+https://github.com/DoodleHoot/doodlehoot-mcp)',
      },
      redirect: 'error',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new Error(`DoodleHoot returned HTTP ${response.status} for ${path}`);
    }
    return response.text();
  }

  async listShelf(locale: Locale): Promise<PublicLessonCard[]> {
    const now = Date.now();
    const cached = this.shelfCache.get(locale);
    if (cached && cached.expiresAt > now) {
      return cached.cards;
    }

    const payload = await this.getJson<{ lessons?: RawCatalogueRow[] }>(`/v1/lessons?lang=${locale}`);
    const rows = Array.isArray(payload.lessons) ? payload.lessons : [];
    const cards: PublicLessonCard[] = rows.filter(onPublicShelf).map((row) => ({
      id: row.id,
      version: row.version,
      title: row.title,
      level: row.level,
      category: row.category,
      minutes: row.minutes,
      stepCount: row.stepCount,
      skills: row.teaching?.skills ?? [],
      christmas: CHRISTMAS_IDS.has(row.id) && row.version === 1,
      ...this.lessonUrls(locale, row.id, row.version),
    }));

    this.shelfCache.set(locale, { expiresAt: now + CACHE_TTL_MS, cards });
    return cards;
  }

  async searchLessons(params: {
    locale: Locale;
    query?: string;
    topic?: Topic;
    age?: AgeBand | 'all';
    limit?: number;
  }): Promise<{ totalMatched: number; lessons: PublicLessonCard[] }> {
    const { locale, query = '', topic = 'all', age = 'all', limit = 12 } = params;
    let cards = await this.listShelf(locale);

    if (topic !== 'all') {
      if (topic === 'easy') {
        cards = cards.filter((c) => c.level === 1);
      } else if (topic === 'christmas') {
        cards = cards.filter((c) => c.christmas);
      } else {
        cards = cards.filter((c) => c.category === topic);
      }
    }

    if (age !== 'all') {
      if (age === '4-6') {
        cards = cards.filter((c) => c.level === 1).sort((a, b) => a.minutes - b.minutes);
      } else if (age === '7-9') {
        cards = [...cards].sort((a, b) => b.level - a.level || a.minutes - b.minutes);
      } else {
        const advanced = cards.filter((c) => c.level === 2);
        cards = advanced.length >= 4 ? advanced : [...cards].sort((a, b) => b.level - a.level);
      }
    }

    const term = normalizeSearchText(query, locale);
    if (term) {
      const catLabels = CATEGORY_LABELS[locale];
      cards = cards.filter((card) =>
        [
          card.id.replace(/-/g, ' '),
          card.title,
          catLabels[card.category],
          ...card.skills,
          card.christmas ? catLabels.christmas : '',
        ].some((value) => normalizeSearchText(value, locale).includes(term)),
      );
    }

    return {
      totalMatched: cards.length,
      lessons: cards.slice(0, Math.max(1, Math.min(50, limit))),
    };
  }

  async getLesson(id: string, locale: Locale): Promise<PublicLessonDetail> {
    if (!isValidLessonId(id)) {
      throw new LessonNotFoundError(id);
    }

    const payload = await this.getJson<{
      lesson?: {
        id: string;
        version: number;
        title: string;
        level: 1 | 2;
        category: 'animals' | 'nature' | 'things' | 'silly';
        minutes: number;
        mix?: { base?: string };
        steps: Array<{ part: string; say: string; paths?: unknown[]; cues?: string[] }>;
        teaching?: {
          skills?: string[];
          takeaway?: string;
          next?: { id: string; invitation: string };
        };
      };
    }>(`/v1/lessons/${encodeURIComponent(id)}?lang=${locale}`);

    const lesson = payload.lesson;
    if (!lesson || !onPublicShelf(lesson)) {
      throw new LessonNotFoundError(id);
    }

    const urls = this.lessonUrls(locale, lesson.id, lesson.version);
    const steps: PublicLessonStep[] = lesson.steps.map((step, index) => ({
      stepNumber: index + 1,
      part: step.part,
      instruction: step.say,
      strokeCount: Array.isArray(step.paths) ? step.paths.length : 1,
      cues: Array.isArray(step.cues) ? step.cues : [],
    }));

    return {
      id: lesson.id,
      version: lesson.version,
      locale,
      title: lesson.title,
      level: lesson.level,
      category: lesson.category,
      minutes: lesson.minutes,
      stepCount: steps.length,
      skills: lesson.teaching?.skills ?? [],
      takeaway: lesson.teaching?.takeaway,
      nextLesson: lesson.teaching?.next
        ? {
            id: lesson.teaching.next.id,
            invitation: lesson.teaching.next.invitation,
            tutorialUrl: `${this.origin}/${locale}/lessons/${lesson.teaching.next.id}`,
          }
        : undefined,
      steps,
      ...urls,
    };
  }
}

export class LessonNotFoundError extends Error {
  constructor(target: string) {
    super(`Drawing lesson not found: ${target}`);
    this.name = 'LessonNotFoundError';
  }
}
