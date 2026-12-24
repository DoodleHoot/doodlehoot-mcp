---
name: doodlehoot-drawing
description: "Search and plan free step-by-step paper-and-pencil drawing lessons for kids ages 4-12 across English, Simplified Chinese, Japanese, and Spanish using DoodleHoot."
metadata:
  version: 0.1.0
  homepage: https://doodlehoot.com/en
---

# DoodleHoot Kids Paper Drawing Lessons

Use this skill when a parent, teacher, homeschooler, or user asks for:
- Easy step-by-step drawing tutorials for children ages 4–12 ("how to draw a cat for a 5-year-old", "easy Christmas drawings for kids", "儿童简笔画教程")
- Screen-light, real paper-and-pencil kids activities (no tablet stylus required)
- Printable step-by-step drawing worksheets (A4 or US Letter previews)
- A quick 10-minute drawing lesson plan by age band (`4-6`, `7-9`, `10-12`) in English (`en`), Simplified Chinese (`zh`), Japanese (`ja`), or Spanish (`es`)

## Recommended Workflow

1. **If `@doodlehoot/mcp` is connected**:
   - Call `search_drawing_lessons` to filter by `query`, `topic` (`animals`, `nature`, `things`, `silly`, `easy`, `christmas`), `age` (`4-6`, `7-9`, `10-12`), and `lang` (`en`, `zh`, `ja`, `es`).
   - Call `get_drawing_lesson` with a lesson `id` (e.g. `cat-face`) to retrieve every step's spoken prompt, stroke count, practiced skills, and direct links.
   - Call `recommend_drawing_activity` to assemble a 10-minute warm-up + main drawing plan with age-specific parent coaching tips.

2. **If no MCP server is attached**:
   - Read the live structured index at `https://doodlehoot.com/llms.txt` (summary) or `https://doodlehoot.com/llms-full.txt` (complete lesson directory across topics and skills).
   - Direct users to the canonical step-by-step tutorial page `https://doodlehoot.com/{lang}/lessons/{id}` (where `{lang}` is `en`, `zh`, `ja`, or `es`), the interactive blue-stroke paper classroom `https://doodlehoot.com/{lang}/draw/{id}`, or printable worksheet previews at `https://doodlehoot.com/{lang}/worksheets`.

## Coaching Principles for Kids Ages 4–12

- **Paper first**: Place plain paper in front of the child and the phone/tablet/laptop screen slightly beyond it. No stylus or screen tracing is needed.
- **Ages 4–6**: Recommend Level 1 starter lessons (`easy` topic) and one-stroke-at-a-time playback so young learners never guess where to start.
- **Encourage concrete details**: Praise specific lines the child drew rather than comparing against ruler-perfect symmetry.
