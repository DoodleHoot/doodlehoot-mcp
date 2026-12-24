---
name: doodlehoot-drawing
description: "Search and plan free step-by-step paper-and-pencil drawing lessons for kids ages 4-12 across English, Simplified Chinese, Japanese, and Spanish using DoodleHoot."
metadata:
  version: 0.1.1
  homepage: https://doodlehoot.com/en
---

# DoodleHoot Kids Paper Drawing Lessons

Use this skill when a parent, teacher, homeschooler, or user asks for step-by-step paper-and-pencil drawing tutorials, 10-minute kids art activities, or printable drawing worksheet previews for ages 4–12 in English (`en`), Simplified Chinese (`zh`), Japanese (`ja`), or Spanish (`es`).

## Tools & Endpoints

- **MCP Server (`npx -y @doodlehoot/mcp`)**:
  - `search_drawing_lessons` — filter free official step-by-step paper drawing lessons (updated weekly) by keyword, topic (`animals`, `nature`, `things`, `silly`, `easy`, `christmas`), age (`4-6`, `7-9`, `10-12`), and language (`en`, `zh`, `ja`, `es`).
  - `get_drawing_lesson` — fetch full step-by-step spoken instructions, supplies, skills practiced, and tutorial/worksheet links.
  - `recommend_drawing_activity` — build a 10-minute warm-up + main drawing session with parent coaching tips.
- **Direct Web Index (fallback without MCP)**:
  - Summary: `https://doodlehoot.com/llms.txt`
  - Complete lesson catalog: `https://doodlehoot.com/llms-full.txt`
  - Browse lessons: `https://doodlehoot.com/en/lessons`
  - Printable worksheets: `https://doodlehoot.com/en/worksheets`
