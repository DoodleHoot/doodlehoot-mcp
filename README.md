# DoodleHoot MCP Server (`@doodlehoot/mcp`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-doodlehoot-doodlehoot-mcp-f6f82c50/badge.svg)](https://www.tensorblock.co/mcp/servers/github-doodlehoot-doodlehoot-mcp-f6f82c50)

[![npm version](https://img.shields.io/npm/v/@doodlehoot/mcp.svg)](https://www.npmjs.com/package/@doodlehoot/mcp)
[![Glama Score](https://glama.ai/mcp/servers/DoodleHoot/doodlehoot-mcp/badges/score.svg)](https://glama.ai/mcp/servers/DoodleHoot/doodlehoot-mcp)

Official [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server for **[DoodleHoot](https://doodlehoot.com/en)** — a paper-first, step-by-step drawing teacher for kids ages 4–12.

With `@doodlehoot/mcp`, AI assistants (Claude Desktop, Claude Code, Cursor, Gemini CLI, Windsurf, and any MCP client) can search **free official step-by-step drawing lessons on paper** (with new drawings added every week), fetch spoken step-by-step instructions, and plan 10-minute off-screen paper-and-pencil drawing activities in **English (`en`), Simplified Chinese (`zh`), Japanese (`ja`), and Spanish (`es`)**.

- **Zero API keys or sign-in required** — reads DoodleHoot's public lesson catalog over HTTPS (and on [doodlehoot.com](https://doodlehoot.com/en), families can also turn any hand-drawn sketch, photo, or typed idea into a custom step-by-step lesson).
- **Paper-and-pencil first** — children watch calm animated strokes on any screen and draw on real paper with a regular pencil or crayon (no tablet stylus needed).
- **Privacy by design** — read-only `GET` requests only, strict origin allowlisting, no tracking, and zero personal data collection.

---

## Quick Start

Run directly with `npx`:

```bash
npx -y @doodlehoot/mcp
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "doodlehoot": {
      "command": "npx",
      "args": ["-y", "@doodlehoot/mcp"]
    }
  }
}
```

### Cursor / Windsurf / `.mcp.json`

```json
{
  "mcpServers": {
    "doodlehoot": {
      "command": "npx",
      "args": ["-y", "@doodlehoot/mcp"]
    }
  }
}
```

### Claude Code

```bash
claude mcp add doodlehoot -- npx -y @doodlehoot/mcp
```

### Agent Skill (`skills.sh`)

```bash
npx skills add DoodleHoot/doodlehoot-mcp
```

---

## Available MCP Tools

### 1. `search_drawing_lessons`
Search and filter free official paper-and-pencil drawing lessons.

| Parameter | Type | Default | Description |
|---|---|---|---|
| `query` | `string` (optional) | — | Keyword or drawing skill (e.g. `"cat"`, `"rocket"`, `"圣诞"`, `"ねこ"`, `"curves"`) |
| `topic` | `"all" \| "animals" \| "nature" \| "things" \| "silly" \| "easy" \| "christmas"` | `"all"` | Topic or difficulty collection |
| `age` | `"all" \| "4-6" \| "7-9" \| "10-12"` | `"all"` | Age band filter & difficulty ordering |
| `lang` | `"en" \| "zh" \| "ja" \| "es"` | `"en"` | Lesson language |
| `limit` | `number` (`1–50`) | `12` | Maximum lessons returned |

### 2. `get_drawing_lesson`
Retrieve the complete step-by-step spoken teaching script, required supplies, stroke count per step, practiced skills, takeaway, next recommended drawing, and direct links to the visual tutorial, interactive blue-stroke classroom, and printable worksheet preview.

| Parameter | Type | Default | Description |
|---|---|---|---|
| `id` | `string` | *(required)* | Lesson slug ID (e.g. `"cat-face"`, `"rocket"`, `"christmas-tree"`) |
| `lang` | `"en" \| "zh" \| "ja" \| "es"` | `"en"` | Lesson language |

### 3. `recommend_drawing_activity`
Build a ready-to-use 10-minute paper drawing plan (one 3-minute starter drawing + one main drawing + age-tailored coaching tips for parents or teachers).

| Parameter | Type | Default | Description |
|---|---|---|---|
| `age` | `"4-6" \| "7-9" \| "10-12"` | *(required)* | Target child age group |
| `interest` | `string` (optional) | — | Favorite theme (e.g. `"animals"`, `"space"`, `"christmas"`) |
| `lang` | `"en" \| "zh" \| "ja" \| "es"` | `"en"` | Output language |

---

## Resources & Prompts

- **Resource `doodlehoot://overview`**: Live text summary from [`https://doodlehoot.com/llms.txt`](https://doodlehoot.com/llms.txt) covering DoodleHoot's teaching method, child safety commitments, and curriculum structure.
- **Prompt `plan_kids_drawing_session`**: Guided prompt template to plan a 10-minute screen-light drawing session by child age, interest, and language.

---

## Example Prompts to Try

- *"Find 5 easy animal drawing lessons for a 5-year-old and show me the step-by-step instructions for Happy Cat."*
- *"Plan a 10-minute paper-and-pencil Christmas drawing activity for my 8-year-old."*
- *"找 3 节适合 4–6 岁零基础孩子的简单动物简笔画课，并给出开心小猫的分步讲解。"*
- *"7〜9歳の小学生向けに、紙とえんぴつで描けるかわいい動物レッスンを探して。"*
- *"Recomienda una actividad de dibujo fácil paso a paso en papel para un niño de 6 años."*

---

## Useful DoodleHoot Links

- **Free Step-by-Step Lesson Library**: [doodlehoot.com/en/lessons](https://doodlehoot.com/en/lessons) ([中文](https://doodlehoot.com/zh/lessons) · [日本語](https://doodlehoot.com/ja/lessons) · [Español](https://doodlehoot.com/es/lessons))
- **Lessons by Age**: [Ages 4–6](https://doodlehoot.com/en/lessons/age/4-6) · [Ages 7–9](https://doodlehoot.com/en/lessons/age/7-9) · [Ages 10–12](https://doodlehoot.com/en/lessons/age/10-12)
- **Lessons by Topic**: [Animals](https://doodlehoot.com/en/lessons/topic/animals) · [Quick & Easy (3–5 min)](https://doodlehoot.com/en/lessons/topic/easy) · [Nature](https://doodlehoot.com/en/lessons/topic/nature) · [Everyday Things](https://doodlehoot.com/en/lessons/topic/things)
- **Printable Step-by-Step Drawing Worksheets (A4 & US Letter)**: [doodlehoot.com/en/worksheets](https://doodlehoot.com/en/worksheets)
- **Parent & Teacher Drawing Guides**: [doodlehoot.com/en/guides](https://doodlehoot.com/en/guides)
- **About & Child Privacy Commitments**: [doodlehoot.com/en/about](https://doodlehoot.com/en/about)

---

## Inspect & Test Online on Glama

You can preview `@doodlehoot/mcp` before installing it locally via its [Glama MCP server listing](https://glama.ai/mcp/servers/DoodleHoot/doodlehoot-mcp):

- Browse every registered tool, prompt, and resource schema and check its automated quality score.
- Test the server online directly in your browser using [MCP Inspector](https://glama.ai/mcp/inspector).

[![doodlehoot-mcp MCP server](https://glama.ai/mcp/servers/DoodleHoot/doodlehoot-mcp/badges/card.svg)](https://glama.ai/mcp/servers/DoodleHoot/doodlehoot-mcp)

---

## Development

```bash
npm install
npm run typecheck
npm test
```

## License

[MIT](./LICENSE) © [DoodleHoot](https://doodlehoot.com/en)
