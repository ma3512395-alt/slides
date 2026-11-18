(() => {
  const slides = window.SLIDES;
  const esc = value => String(value).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const text = (x, y, value, cls = '', anchor = 'start') =>
    `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${esc(value)}</text>`;
  const lines = (x, y, values, cls = '', step = 39, anchor = 'start') =>
    values.map((value, i) => text(x, y + i * step, value, cls, anchor)).join('');
  const rect = (x, y, w, h, cls = 'node', rx = 14) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}"/>`;
  const group = (content, delay = 0) => `<g class="appear" style="--delay:${delay}ms">${content}</g>`;
  const rule = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" class="rule"/>`;
  const node = (x, y, w, h, label, cls = '', sub = '') => rect(x, y, w, h, `node ${cls}`) +
    text(x + w / 2, y + h / 2 + (sub ? -8 : 10), label, '', 'middle') +
    (sub ? text(x + w / 2, y + h / 2 + 32, sub, 'small', 'middle') : '');
  const doc = (x, y, w, h, label, cls = '') => rect(x, y, w, h, `node ${cls}`, 6) +
    text(x + 24, y + 44, label, 'mono') + rule(x + 24, y + 67, x + w - 24, y + 67);
  const bars = (x, y, widths, cls = '') => widths.map((w, i) => rect(x, y + i * 22, w, 7, `bar ${cls}`, 3)).join('');
  // The head rides the drawing tip, then one pulse travels the finished line to show direction.
  const arrow = (s, path, delay = 0, cls = '') => `<g class="flow">` +
    `<path d="${path}" pathLength="1" class="wire trace ${cls}" style="--delay:${delay}ms"/>` +
    `<path d="${path}" pathLength="1" class="pulse ${cls}" style="--delay:${delay + 700}ms"/>` +
    `<path d="M-10 -6L2 0L-10 6Z" class="head ${cls}" style="offset-path:path('${path}');--delay:${delay}ms"/></g>`;
  const travel = (path, delay = 600) =>
    `<circle r="6" class="mint-dot travel" style="offset-path:path('${path}');--delay:${delay}ms"/>`;
  const code = (x, y, w, h, title, rows, step = 44) => rect(x, y, w, h, 'code-panel', 10) +
    (title ? text(x + 28, y + 46, title, 'mono dim') + rule(x + 28, y + 68, x + w - 28, y + 68) : '') +
    rows.map(([value, cls = ''], i) => text(x + 28, y + (title ? 118 : 60) + i * step, value, `mono ${cls}`)).join('');

  const check = (x, y) => `<path d="M${x - 9} ${y + 1}l6 6 12-13" class="tick"/>`;
  const cross = (x, y) => `<path d="M${x - 7} ${y - 7}l14 14M${x + 7} ${y - 7}l-14 14" class="xmark"/>`;
  const mark = (x, y, ok) => `<circle cx="${x}" cy="${y}" r="20" class="${ok ? 'mark-ok' : 'mark-bad'}"/>` + (ok ? check(x, y) : cross(x, y));
  const avatar = (x, y, initial, tone = 'mint') => `<circle cx="${x}" cy="${y}" r="24" class="av av-${tone}"/>` +
    `<text x="${x}" y="${y + 9}" class="av-text" text-anchor="middle">${initial}</text>`;
  const avatars = (x, y, n, tone) => Array.from({ length: n }, (_, i) =>
    `<circle cx="${x - (n - 1) * 13 + i * 26}" cy="${y}" r="17" class="av av-${tone}"/>`).join('');
  const pin = (x, y) => `<g class="pin"><path d="M${x} ${y - 14}c-12 0-20 9-20 19 0 14 20 30 20 30s20-16 20-30c0-10-8-19-20-19z" transform="translate(0 -42)"/><circle cx="${x}" cy="${y - 37}" r="6" class="pin-dot"/></g>`;
  const toggle = (x, y, on, tone = 'mint') => `<rect x="${x - 32}" y="${y - 16}" width="64" height="32" rx="16" class="tg ${on ? 'tg-' + tone : 'tg-off'}"/>` +
    `<circle cx="${on ? x + 16 : x - 16}" cy="${y}" r="11" class="knob"/>`;
  const cell = (x, y, v) => v === null ? `<path d="M${x - 14} ${y}H${x + 14}" class="dash"/>` :
    v === 'req' ? toggle(x, y, true, 'amber') + `<text x="${x + 44}" y="${y + 8}" class="tiny amber">required</text>` :
    v === 'block' ? toggle(x, y, false) + `<path d="M${x - 36} ${y + 18}L${x + 36} ${y - 18}" class="block-line"/>` + `<text x="${x + 44}" y="${y + 8}" class="tiny red">blocked</text>` :
    toggle(x, y, v === 1);
  const chrome = (x, y, w, h, title) => rect(x, y, w, h, 'win', 12) + rect(x, y, w, 38, 'win-bar', 12) +
    [0, 1, 2].map(i => `<circle cx="${x + 20 + i * 16}" cy="${y + 19}" r="5" class="tl tl-${i}"/>`).join('') +
    text(x + w - 16, y + 27, title, 'tiny', 'end');
  const svg = (s, body, label, cls = 'scene', vb = '0 0 1408 520') =>
    `<svg class="${cls}" viewBox="${vb}" role="img" aria-label="${esc(label)}">${body}</svg>`;
  const kicker = s => s.section && s.id !== 'title' ? `<p class="kicker">${esc(s.section)}</p>` : '';
  const stage = (s, body, label, takeaway = '') =>
    `${kicker(s)}<h2>${esc(s.title)}</h2>${svg(s, body, label)}${takeaway ? `<p class="takeaway">${esc(takeaway)}</p>` : ''}`;

  const scenes = {
    title: s => `<div class="title-copy"><h1>${esc(s.title)}</h1><p class="subtitle">${esc(s.subtitle)}</p><p class="by">Harald Kirschner + Ross Wollman</p></div>` +
      svg(s, `
        ${group(chrome(0, 0, 340, 200, 'VS Code') + rect(0, 38, 40, 162, 'act-bar', 0) +
          rect(58, 62, 262, 46, 'bubble', 10) + text(74, 92, '/pr-description', 'mono-sm mint') +
          mark(76, 152, 1) + text(106, 160, 'Using pr-description', 'tiny'), 900)}
        ${group(rect(364, 0, 340, 200, 'term', 12) + text(388, 44, '$ copilot', 'mono-sm dim') +
          text(388, 96, '> /pr-description', 'mono-sm mint') +
          mark(406, 152, 1) + text(436, 160, 'skill loaded', 'tiny'), 1100)}
        ${group(rect(152, 270, 400, 236, 'win win-good', 16) +
          text(178, 316, 'pr-tools', 'mono mint') + text(526, 316, 'v1.4.0', 'tiny', 'end') + rule(178, 336, 526, 336) +
          [['skills/pr-description', 'chip-mint'], ['mcp.json', 'chip-blue'], ['extensions/triage', 'chip-amber']].map(([label, cls], i) =>
            rect(178, 354 + i * 46, 348, 36, cls, 8) + text(194, 379 + i * 46, label, 'mono-sm')).join(''), 200)}
        ${arrow(s, 'M282 270C282 236 170 240 170 206', 700, 'mint-line') +
          arrow(s, 'M422 270C422 236 534 240 534 206', 850, 'mint-line') +
          arrow(s, 'M352 506V570', 1000, 'mint-line')}
        ${group(chrome(182, 576, 340, 144, 'Copilot App') +
          ['Next', 'Doing', 'Done'].map((c, i) => text(206 + i * 104, 638, c, 'tiny')).join('') +
          [[0, 0], [0, 1], [1, 0], [2, 0], [2, 1]].map(([c, r]) => rect(206 + c * 104, 652 + r * 30, 88, 22, r || c !== 1 ? 'card' : 'chip-amber', 5)).join(''), 1300)}
      `, 'A pr-tools plugin with a skill, MCP configuration, and a canvas, loaded in VS Code and the Copilot CLI and rendered as a triage board in the Copilot App.', 'title-scene', '0 0 704 720'),

    toolkit: s => stage(s, `
      ${group(code(0, 0, 680, 510, 'your repository', [
        ['AGENTS.md', 'blue'], ['.github/instructions/*.md', 'blue'], ['.github/skills/pr-description/', 'mint'],
        ['.github/agents/reviewer.agent.md', 'mint'], ['.github/hooks/', 'mint'], ['.vscode/mcp.json'],
        ['.github/extensions/triage/', 'amber'], ['.github/copilot/settings.json', 'dim']
      ], 48))}
      ${[
        ['What does Copilot know?', 'Instructions, plus Copilot Memory', 'blue', 34, [104, 152]],
        ['How should it work?', 'Skills, custom agents, hooks', 'mint', 138, [200, 248, 296]],
        ['What can it reach?', 'MCP servers and Copilot Connectors', '', 242, [344]],
        ['How do we work with it?', 'Canvases', 'amber', 346, [392]],
        ['How is it shared?', 'Plugins and marketplaces', 'mint', 450, [440]]
      ].map(([q, a, cls, y, rows], i) => group(text(800, y + 20, q, cls) + text(800, y + 58, a, 'small') +
        rows.map(ry => `<path d="M690 ${ry}C740 ${ry} 740 ${y + 10} 786 ${y + 10}" class="wire trace ${cls ? cls + '-line' : ''}" pathLength="1" style="--delay:${300 + i * 260}ms"/>`).join(''), 200 + i * 260)).join('')}
    `, 'An illustrative repository tree where each file answers one question: instructions for what Copilot knows, skills, agents, and hooks for how it works, MCP for reach, a canvas for the interface, and settings for sharing plugins.',
    'Pick the piece that answers your problem. Most teams need only a few.'),

    'one-investment': s => stage(s, `
      ${group(chrome(0, 40, 400, 200, 'VS Code') + rect(0, 78, 48, 162, 'act-bar', 0) +
        text(72, 130, '/pr-description', 'mono-sm mint') + text(72, 172, 'Using skill pr-description', 'tiny'), 100)}
      ${group(chrome(0, 290, 400, 200, 'Copilot App') + rect(0, 328, 90, 162, 'act-bar', 0) +
        text(112, 380, 'Write the PR description', 'tiny') + text(112, 422, 'Using skill pr-description', 'tiny mint'), 250)}
      ${group(rect(520, 150, 370, 220, 'win win-good', 14) + text(548, 240, 'pr-tools@vscode-team', 'mono-sm mint') +
        rect(548, 268, 150, 38, 'chip-mint', 8) + text(562, 294, 'skills/', 'tiny') + rect(712, 268, 150, 38, 'chip-blue', 8) + text(726, 294, 'mcp.json', 'tiny'), 500)}
      ${arrow(s, 'M520 230C470 230 450 150 406 140', 900) + arrow(s, 'M520 300C470 300 450 380 406 390', 1000)}
      ${group(rect(1008, 40, 400, 140, 'term', 12) + text(1030, 82, '$ copilot', 'mono-sm dim') + text(1030, 124, '> /pr-description', 'mono-sm mint') + text(1030, 160, 'Copilot CLI', 'tiny'), 1300)}
      ${group(chrome(1008, 196, 400, 140, 'Cloud session') + text(1030, 288, 'Same repo skills', 'tiny mint'), 1450)}
      ${group(chrome(1008, 352, 400, 140, 'Code review') + text(1030, 440, 'Uses repo skills and MCP', 'tiny mint'), 1600)}
      ${[110, 266, 422].map((y, i) => arrow(s, `M890 260C950 260 950 ${y} 1004 ${y}`, 1300 + i * 150)).join('')}
    `, 'One plugin with skills and MCP configuration, shown in VS Code and the Copilot App on stage, also works in the Copilot CLI, cloud sessions, and code review.',
    'Same skill, same plugin, five places it runs.'),

    guidance: s => stage(s, `
      ${group(code(0, 0, 560, 290, 'AGENTS.md', [['## Build', 'dim'], ['npm run compile'], ['## Test', 'dim'], ['npm run test-unit -- <file>'], ['Never edit generated files.', 'amber']], 34))}
      ${group(code(848, 0, 560, 290, 'skills/pr-description/SKILL.md', [['description: Write a PR', 'mint'], ['  description from the diff.', 'mint'], ['1. Read the diff.'], ['2. Say what changed and why.'], ['3. Only report tests that ran.', 'amber']], 34), 300)}
      ${group(text(704, 110, 'How to work here', 'tiny blue', 'middle') + text(704, 190, 'how to do one job', 'tiny mint', 'middle'), 600)}
      ${['Fix build', 'Add a test', 'Rename API', 'Write PR', 'Refactor', 'Write PR'].map((label, i) => {
        const x = 200 + i * 202;
        return group(rect(x, 354, 186, 44, 'bubble', 10) + text(x + 93, 384, label, 'tiny', 'middle') +
          rect(x, 418, 186, 24, 'seg seg-blue', 5) + (i === 3 || i === 5 ? rect(x, 460, 186, 24, 'seg seg-hot grow', 5) : ''), 900 + i * 160);
      }).join('')}
      ${group(text(0, 437, 'AGENTS.md', 'tiny blue') + text(0, 479, 'pr-description', 'tiny mint'), 900)}
    `, 'AGENTS.md describes the build, tests, and constraints and joins every request. The pr-description skill describes one workflow and joins only the two requests that write a PR.',
    'Instructions ride along on every request. A skill joins when the task matches.'),

    'guidance-locations': s => stage(s, `
      ${group(code(0, 0, 600, 316, 'repository', [
        ['AGENTS.md', 'blue'], ['src/web/AGENTS.md', 'dim'], ['.github/instructions/'], ['  tests.instructions.md', 'mint'], ['tests/test_auth.py', 'amber']
      ], 40))}
      ${group(rect(14, 92, 572, 38, 'hl-mint', 6) + rect(14, 212, 572, 38, 'hl-mint', 6) + rect(14, 252, 572, 38, 'hl', 6), 600)}
      ${group(text(0, 352, 'Editing tests/test_auth.py loads:', 'small'), 800)}
      ${[['AGENTS.md: project-wide', 1], ['tests.instructions.md: applyTo matches', 1], ['src/web/AGENTS.md: another folder', 0]].map(([label, ok], i) =>
        group(mark(18, 392 + i * 44, ok) + text(50, 400 + i * 44, label, 'small'), 1000 + i * 200)).join('')}
      ${group(doc(680, 0, 340, 300, 'Before') + text(708, 140, 'Write good tests.') +
        text(708, 196, 'The model already', 'small') + text(708, 230, 'thinks it does.', 'small') + text(708, 280, 'Nothing changes.', 'small red'), 1400)}
      ${arrow(s, 'M1024 150H1062', 1600)}
      ${group(doc(1068, 0, 340, 300, 'After', 'mint-node') +
        lines(1096, 140, ['Reuse fixtures in', 'tests/conftest.py.', 'Run pytest <file>.', 'Never mock the DB.'], 'small', 40), 1700)}
      ${group(text(680, 380, 'Start with the one convention', 'heading') + text(680, 432, 'the agent keeps missing.', 'heading mint'), 2000)}
    `, 'A repository tree highlights which guidance applies when editing tests/test_auth.py: the root AGENTS.md and the matching tests instructions, but not the web folder AGENTS.md. A before/after shows generic guidance versus guidance that changes a decision.',
    'AGENTS.md works across agents. copilot-instructions.md also works for Copilot.'),

    memory: s => stage(s, `
      ${group(doc(0, 0, 420, 510, 'AGENTS.md, before') +
        [['Never commit secrets.', 1], ['Build: pnpm run build', 0], ['API lives in src/api', 0], ['Validate input with zod.', 1], ['Tests in tests/unit', 0],
         ['Node 22', 0], ['PRs need two approvals.', 1], ['Logger is pino', 0], ['Docs in /docs', 0]].map(([line, req], i) =>
          text(28, 120 + i * 42, line, req ? 'tiny blue' : 'tiny dim')).join(''))}
      ${group(text(28, 494, 'Rules mixed with discoverable facts', 'tiny amber'), 400)}
      ${arrow(s, 'M424 150H496', 800)}
      ${group(doc(500, 0, 400, 236, 'AGENTS.md, after') + lines(528, 120, ['Never commit secrets.', 'Validate input with zod.', 'PRs need two approvals.'], 'tiny blue', 38), 1000)}
      ${group(text(500, 300, 'You own the rules.', '') + text(500, 346, 'Copilot keeps what it learns.', 'mint'), 1300)}
      ${arrow(s, 'M424 300C450 400 900 420 976 300', 1100, 'mint-line')}
      ${[['Build uses pnpm', 'Cites package.json'], ['API lives in src/api', 'Cites src/api/index.ts'], ['Tests in tests/unit', 'Cites vitest.config.ts']].map(([fact, cite], i) =>
        group(rect(980, i * 172, 428, 150, 'card', 12) + text(1006, i * 172 + 50, fact, 'mint') + text(1006, i * 172 + 90, cite, 'tiny') +
          text(1006, i * 172 + 124, 'Expires after 28 unused days', 'tiny dim'), 1500 + i * 200)).join('')}
    `, 'An oversized AGENTS.md mixes three rules with discoverable facts. After, AGENTS.md keeps the rules and Copilot Memory holds the facts as cited memories that expire when unused.',
    'Less manual upkeep. Explicit requirements still belong in maintained guidance.'),

    'skill-anatomy': s => stage(s, `
      ${group(code(0, 0, 800, 510, '.github/skills/pr-description/SKILL.md', [
        ['---', 'dim'], ['name: pr-description', 'mint'], ['description: Write a PR description from', 'mint'],
        ['  the diff. Use when opening a PR.', 'mint'], ['---', 'dim'], ['# PR description'],
        ['1. Read the diff and linked issues.'], ['2. State what changed and why.'],
        ['3. Only report tests you saw run.', 'amber'], ['See the [template](./template.md).', 'blue']
      ], 38))}
      ${group(lines(880, 30, ['pr-description/', '├ SKILL.md', '└ template.md'], 'mono', 36), 400)}
      ${arrow(s, 'M780 210C820 210 830 196 870 196', 900, 'mint-line') + group(text(880, 196, 'Decides when it loads', 'small mint'), 1000)}
      ${arrow(s, 'M640 414C760 414 800 420 870 420', 1600, 'amber-line') + group(text(880, 410, 'The rule your eval checks', 'small amber'), 1700)}
      ${arrow(s, 'M580 452C760 452 800 482 870 482', 1900, 'blue-line') + group(text(880, 490, 'Loaded only when needed', 'small blue'), 2000)}
    `, 'A SKILL.md with annotations: the description decides when Copilot loads the skill, step 3 is the rule an eval checks, and the template link is loaded only when needed. Skills arrive from folders, marketplaces, extensions, and MCP.',
    'Agent Skills is an open format. Write the description for the moment Copilot decides.'),

    'skill-loading': s => stage(s, `
      ${group(        rect(0, 38, 1408, 58, 'bar-frame', 8) +
        rect(4, 42, 176, 50, 'seg seg-blue', 5) + text(16, 75, 'Instructions', 'tiny on-seg') +
        Array.from({ length: 24 }, (_, i) => rect(188 + i * 16, 42, 12, 50, i === 9 ? 'seg seg-hot' : 'seg seg-mint', 3)).join('') +
        rect(576, 42, 180, 50, 'seg seg-dim', 5) + text(588, 75, 'Conversation', 'tiny on-seg'))}
      ${group(text(188, 128, '24 skills: only name + description', 'tiny mint'), 300)}
      ${group(rect(762, 42, 214, 50, 'seg seg-hot grow', 5) + text(774, 75, 'Full SKILL.md', 'tiny on-hot'), 1500)}
      ${group(rect(982, 42, 120, 50, 'seg seg-amber grow', 5) + text(994, 75, 'template', 'tiny on-hot'), 2100)}
      ${group(text(1404, 128, 'Room left for the work', 'tiny', 'end'), 300)}

      ${group(text(0, 196, 'Copilot picks it', 'small') +
        rect(0, 212, 360, 104, 'bubble', 14) + text(22, 254, 'Write the PR description') + text(22, 292, 'for this branch.', '') +
        rect(22, 260, 210, 4, 'match', 2), 600)}
      ${group(text(0, 360, 'or you call it', 'small') +
        rect(0, 376, 360, 64, 'bubble', 14) + text(22, 418, '/pr-description #123', 'mono mint'), 800)}
      ${arrow(s, 'M340 40C420 -6 760 -6 860 38', 1300, 'mint-line')}

      ${group(code(420, 170, 600, 340, 'pr-description/SKILL.md', [
        ['description: Write a PR', 'mint'], ['  description from the diff.', 'mint'],
        ['1. Read the diff and issues.'], ['2. Say what changed and why.'], ['3. Only report tests that ran.', 'amber'],
        ['Use ./template.md', 'blue']
      ], 40), 1200)}

      ${group(doc(1060, 170, 348, 150, 'template.md', 'amber-node'), 1800)}
      ${group(rect(1060, 340, 348, 170, 'term', 10) + text(1084, 382, '$ ./diffstat.sh', 'mono dim') +
        text(1084, 424, '3 files, +48 −12', 'mono mint'), 2300)}
    `, 'A context bar holds instructions, 24 thin skill descriptions, and the conversation. A request or slash command selects one skill, whose full SKILL.md then joins the context, followed by its template when needed; a script runs and only its output returns.',
    'Two dozen skills cost a line each until one is needed. Test the slash command and the automatic match separately.'),

    'skill-build': s => stage(s, `
      ${group(rect(0, 0, 560, 100, 'bubble', 16) + text(24, 42, 'Make a skill from how we just', '') + text(24, 80, 'wrote that PR description.', ''))}
      ${group(text(0, 140, 'Copilot', 'tiny mint') + rect(0, 152, 560, 104, 'bubble bubble-agent', 16) +
        text(24, 194, 'Drafted 3 variants from this', '') + text(24, 232, 'session and 2 merged PRs.', ''), 500)}
      ${[['Variant A', 'Long', 9, [1, 1, 0], ''], ['Variant B', 'Focused', 5, [1, 1, 1], 'win-good'], ['Variant C', 'Too thin', 2, [1, 0, 0], '']].map(([label, sub, n, marks, cls], i) => {
        const x = 640 + i * 260;
        return group(rect(x, 0, 240, 290, `win ${cls}`, 12) + text(x + 20, 42, label, cls ? 'mint' : '') + text(x + 20, 76, sub, 'tiny') +
          Array.from({ length: n }, (_, k) => rect(x + 20, 100 + k * 18, 200 - (k % 3) * 34, 8, cls ? 'bar mint-bar' : 'bar', 3)).join('') +
          marks.map((ok, k) => mark(x + 60 + k * 60, 330, ok)).join(''), 1100 + i * 250);
      }).join('')}
      ${group('', 1900)}
      ${group(text(640, 450, 'Keep B. Then trim what', 'heading amber') + text(640, 498, "doesn't change behavior.", 'heading amber'), 2100)}
    `, 'Illustrative: a user asks Copilot to turn a session into a skill; Copilot drafts three variants from the session and merged PRs. Run against the same three cases, the focused variant B passes all three and is kept, then trimmed.',
    'Picking the best variant by eye works once. Evals make the comparison repeatable.'),

    'skill-value': s => stage(s, `
      ${group(rect(0, 0, 430, 510, 'card', 14) + text(28, 50, 'Built across models', 'mint') +
        ['Case 1', 'Case 2', 'Case 3'].map((c, j) => text(220 + j * 76, 104, c, 'tiny', 'middle')).join('') +
        [['Small', [1, 1, 0]], ['Mid', [1, 1, 1]], ['Frontier', [1, 1, 1]]].map(([m, r], i) =>
          rule(28, 136 + i * 92, 402, 136 + i * 92) + text(28, 190 + i * 92, m) + r.map((ok, j) => mark(220 + j * 76, 182 + i * 92, ok)).join('')).join('') +
        text(28, 470, 'Fix Small before you ship', 'small amber'))}
      ${group(rule(520, 450, 1408, 450) + rule(520, 450, 520, 40) +
        `<text x="490" y="250" class="small" text-anchor="middle" transform="rotate(-90 490 250)">Quality</text>` +
        `<path d="M520 170H1408" class="bar-line"/>` + text(540, 204, 'Eval bar', 'tiny amber'), 300)}
      ${[[640, 'New model'], [920, 'Harness update'], [1200, 'Repo refactor']].map(([x, label], i) =>
        group(`<path d="M${x} 450V60" class="event"/>` + text(x, 488, label, 'small', 'middle'), 700 + i * 500)).join('')}
      <path d="M540 120H640L690 250L740 250L770 120H920L960 220L1010 220L1040 120H1200L1240 280L1290 280L1320 120H1400" pathLength="1" class="quality trace" style="--delay:900ms"/>
      ${[[715, 'v1.1'], [985, 'v1.2'], [1265, 'v1.3']].map(([x, v], i) =>
        group(mark(x, i === 2 ? 320 : 290, 0) + text(x + 34, i === 2 ? 340 : 310, 'eval fails', 'tiny red') +
          text(x + 60, 110, v, 'mono-sm mint', 'middle'), 1400 + i * 500)).join('')}
    `, 'Left: a skill checked on three cases across small, mid, and frontier models before shipping, with one failing case on the small model. Right: quality over time drops below the eval bar after a new model, a harness update, and a repo refactor; each time the eval catches it and a new version restores quality.',
    'Treat a skill like code: test it on every model you use, and rerun its evals whenever anything around it changes.'),

    'eval-anatomy': s => stage(s, `
      ${group(code(0, 0, 520, 510, 'evals/pr-description', [
        ['task: Describe this PR', 'blue'], ['cases:'], ['  - normal-pr'], ['  - tests-not-run'], ['expect:', 'amber'],
        ['  - no invented test results', 'amber'], ['  - names what changed', 'amber'], ['  - judge: clear for a reviewer', 'amber'], ['config: same model and skills', 'mint']
      ], 42))}
      ${group(rect(566, 0, 842, 506, 'shot-frame', 12) + `<image href="assets/evals-results.png" x="570" y="4" width="834" height="497" preserveAspectRatio="xMidYMid slice"/>`, 500)}
    `, 'An eval definition for the PR-description skill beside the GitHub Copilot Evals view in VS Code, showing project evals, skills with their evals, and a passing result.',
    'Write expected behavior once. Every change to the skill runs against it.'),


    'plugin-map': s => stage(s, `
      ${group(node(0, 90, 320, 130, 'Agent Skills', 'mint-node', 'Method + resources') +
        node(0, 270, 320, 130, 'MCP', 'blue-node', 'Context + tools'))}
      ${group(rect(420, 30, 550, 420, 'boundary mint-line', 18) +
        text(452, 84, 'Agent Plugin', 'heading mint') +
        text(452, 128, 'Versioned, one install', 'small') +
        node(452, 164, 486, 76, 'skills/ + mcp.json', 'mint-node') +
        text(452, 302, 'Client-specific additions', 'amber') +
        lines(452, 346, ['Agents · hooks · canvases', 'Only where the client supports them'], 'small', 40), 400)}
      ${arrow(s, 'M320 155C365 155 370 196 416 196', 600) +
        arrow(s, 'M320 335C365 335 370 218 416 218', 800)}
      ${arrow(s, 'M970 210H1056', 1100)}
      ${group(text(1080, 156, 'Marketplace', 'heading blue') +
        lines(1080, 224, ['Discover', 'Install', 'Update'], '', 60), 1300)}
    `, 'Agent Skills and MCP are open building-block standards inside an Agent Plugin with an identity, version, and maintainer. A marketplace and compatible clients provide discovery, installation, and updates. Client-specific agents, hooks, and canvases are optional additions.',
    'A skill folder has no version or update path. The plugin adds both.'),

    'plugin-anatomy': s => stage(s, `
      ${group(code(0, 0, 640, 510, 'pr-tools/', [
        ['plugin.json', 'blue'], ['skills/', 'mint'], ['  pr-description/SKILL.md', 'mint'], ['mcp.json', 'mint'],
        ['com.github.copilot/', 'amber'], ['  agents/reviewer.agent.md', 'amber'], ['  hooks/pre-tool.json', 'amber'], ['  lsp.json', 'amber']
      ], 46))}
      ${group(code(700, 0, 708, 200, 'plugin.json', [['{ "$schema": ".../agent-plugins/1.0.0/…",', 'dim'], ['  "name": "pr-tools", "version": "1.4.0" }']], 44), 400)}
      ${group(rect(700, 230, 330, 280, 'node mint-node') + text(726, 278, 'Portable core', 'mint') +
        lines(726, 324, ['skills/ and mcp.json', 'Read by other agent', 'harnesses too'], 'tiny', 34) +
        ['Copilot', 'Claude', 'Codex'].map((h, i) => rect(726 + i * 96, 446, 86, 38, 'chip-mint', 8) + text(769 + i * 96, 472, h, 'tiny', 'middle')).join(''), 800)}
      ${group(rect(1060, 230, 348, 280, 'node amber-node') + text(1086, 278, 'Copilot extras', 'amber') +
        lines(1086, 324, ['com.github.copilot/', 'Agents, hooks, rules,', 'commands, LSP'], 'tiny', 34) +
        rect(1086, 446, 120, 38, 'chip-amber', 8) + text(1146, 472, 'Copilot', 'tiny', 'middle'), 1100)}
    `, 'An Agent Plugins v1 tree: plugin.json with schema, name, and version; a portable core of skills and mcp.json that other harnesses read; and Copilot extras namespaced under com.github.copilot.',
    'Skills and MCP configs move with you to other harnesses. Copilot extras stay in their own folder.'),

    marketplace: s => stage(s, `
      ${group(text(0, 94, 'preview', 'mono amber') + text(0, 274, 'GA', 'mono mint') +
        `<path d="M150 86H860" class="lane"/><path d="M150 266H860" class="lane"/>`)}
      ${[[250, 266, 'v1.3.0'], [460, 266, 'v1.4.0'], [460, 86, 'v1.4.0'], [680, 86, 'v1.5.0']].map(([x, y, tag], i) =>
        group(`<circle cx="${x}" cy="${y}" r="11" class="commit"/>` + text(x, y > 200 ? y + 46 : y - 26, tag, 'mono small', 'middle'), 200 + i * 220)).join('')}
      ${group(pin(460, 266) + text(496, 236, 'GA pins ref v1.4.0', 'tiny mint'), 1300)}
      ${group(avatars(780, 128, 3, 'amber') + text(780, 182, 'Pilot Team', 'tiny amber'), 1600)}
      ${group(avatars(740, 316, 5, 'mint') + text(740, 362, 'Everyone else', 'tiny', 'middle'), 1700)}
      ${group(`<circle cx="680" cy="86" r="18" class="regress"/>` + text(706, 24, 'Regression found', 'tiny red'), 1900)}
      ${arrow(s, 'M668 112C620 170 520 170 474 112', 2200, 'amber-line')}
      ${group(text(600, 188, 'Roll back: repoint the pin', 'tiny amber', 'middle'), 2400)}

      ${group(rect(0, 384, 860, 116, 'boundary') + text(28, 432, 'pr-description@vscode-team', 'mono mint'), 2600)}

      ${group(code(920, 0, 488, 500, 'marketplace.json', [
        ['{ "name": "vscode-team",'], [' "plugins": [{'], ['  "name": "pr-description",'],
        ['  "source": {'], ['   "source": "github",'], ['   "repo": "corp/pr-tools",'], ['   "ref": "v1.4.0"', 'amber'], ['  }}]}']
      ], 44), 400)}
      ${group(rect(932, 356, 464, 40, 'hl', 6), 1300)}
    `, 'Two release lanes: preview carries v1.5.0 to a pilot Team while GA stays pinned to v1.4.0 for everyone else. A regression in v1.5.0 is rolled back by repointing the pin, which marketplace.json records as ref v1.4.0.',
    'Treat plugins like releases: pinned, staged, reversible.'),

    'organize-plugins': s => stage(s, `
      ${group(text(0, 32, 'Per-practice marketplaces', 'blue') +
        text(490, 32, 'A central catalog', 'mint') +
        text(980, 32, 'Several per person', 'amber'))}
      ${group(rect(0, 116, 674, 340, 'boundary amber-line', 16) +
        text(26, 160, 'One approved marketplace', 'mint') +
        node(30, 230, 288, 70, 'Shared catalog', 'mint-node') +
        node(356, 230, 288, 70, 'Teams + pilots') +
        text(36, 380, 'Teams propose changes by PR', 'small'), 400)}
      ${arrow(s, 'M318 265H352', 700) +
        arrow(s, 'M500 300V322H174V304', 1000, 'mint-line')}
      ${group(rect(734, 116, 674, 340, 'boundary amber-line', 16) +
        text(760, 160, 'Shared core + team additions', 'mint') +
        node(764, 230, 288, 70, 'Required core', 'mint-node') +
        node(1090, 230, 288, 70, 'Team catalog', 'blue-node') +
        text(770, 380, 'Teams add their own catalogs', 'small'), 900)}
    `, 'Three discovery structures remain available: practice marketplaces, a central catalog, or several per person. Two governance choices sit within enterprise policy: one approved marketplace with reviewed team contributions, or a required shared core with permitted team catalogs and local additions.',
    'Put the shared core under review. Let teams run their experiments next to it.'),

    maintainer: s => stage(s, `
      ${group(chrome(0, 0, 1408, 510, 'Pull request #128') +
        text(24, 80, 'pr-description: never claim tests that did not run', '') +
        rule(24, 136, 1384, 136) +
        text(24, 176, 'Failure', 'small amber') + text(170, 176, 'tests-not-run claimed "All tests pass"', 'small') +
        text(24, 214, 'Change', 'small mint') + text(170, 214, '+1 rule in SKILL.md, +1 eval case', 'small') +
        text(24, 252, 'Evidence', 'small blue') + text(170, 252, 'Same cases: 1 of 2 → 2 of 2', 'small') + rule(24, 276, 1384, 276))}
      ${[['Model-free checks', 'Schema, structure', 1, 'Every PR'], ['Behavioral evals', '2 of 2 cases', 1, 'Approved run'], ['Maintainer review', 'Waiting', null, 'Human decision']].map(([label, sub, ok, tag], i) =>
        group((ok === null ? `<circle cx="44" cy="${324 + i * 60}" r="16" class="pending"/>` : mark(44, 324 + i * 60, ok)) +
          text(80, 332 + i * 60, label, 'small') + text(520, 332 + i * 60, sub, 'small') + text(1384, 332 + i * 60, tag, 'small', 'end'), 800 + i * 300)).join('')}
    `, 'Illustrative marketplace pull request that states a failure, a one-rule skill change with a new eval case, and evidence on the same cases; model-free checks and approved evals pass while a maintainer review is pending.',
    'Review the failing case and the rerun first. The PR description is only a claim.'),

    'rollout-layers': s => stage(s, `
      ${[['Available', 'blue', 'In a marketplace', 'Marketplace maintainers', 'install'],
         ['Default', 'mint', 'Repository or Team', 'Repo and Team owners', 'on'],
         ['Required or blocked', 'amber', 'Enterprise policy', 'Enterprise admins', 'req']].map(([label, cls, how, who, st], i) => {
        const y = i * 116;
        return group(rect(0, y, 1408, 100, 'card', 12) + text(28, y + 44, label, `heading ${cls}`) + text(28, y + 80, how, 'tiny') +
          text(620, y + 44, who) +
          (st === 'install' ? rect(1236, y + 30, 140, 42, 'chip-blue', 10) + text(1306, y + 58, 'Install', 'tiny', 'middle') :
           st === 'on' ? toggle(1306, y + 51, true) + text(1250, y + 58, 'opt out ok', 'tiny', 'end') :
           toggle(1306, y + 51, true, 'amber') + `<path d="M1218 ${y + 44}v-6a8 8 0 0 1 16 0v6" class="lock-arc"/>` + rect(1214, y + 44, 24, 20, 'lock-body', 4)), i * 350);
      }).join('')}
      ${group(text(0, 392, 'Pilot first', 'small amber'), 1200)}
      ${[['Preview marketplace', 2], ['One pilot Team', 4], ['Wider defaults', 7], ['Required, if needed', 10]].map(([label, n], i) =>
        group(rect(i * 362, 410, 320, 96, 'card', 12) + text(i * 362 + 20, 448, label, 'small') + avatars(i * 362 + 37 + (n - 1) * 13, 478, n, i === 3 ? 'amber' : 'mint'), 1300 + i * 200) +
        (i < 3 ? arrow(s, `M${i * 362 + 320} 458H${i * 362 + 358}`, 1400 + i * 200) : '')).join('')}
    `, 'Three rollout decisions with their control and owner: an Install button for available, an opt-out toggle for default, and a locked toggle for required. A pilot path widens the audience from preview to one Team to wider defaults to required.',
    'A default can be turned off; a requirement cannot. Pilot with one Team before you require anything.'),

    'repo-defaults': s => stage(s, `
      ${group(code(0, 0, 720, 360, '.github/copilot/settings.json', [
        ['{'], ['  "extraKnownMarketplaces": {'], ['    "vscode-team": { "source": … }', 'blue'], ['  },'],
        ['  "enabledPlugins": {'], ['    "pr-tools@vscode-team": true', 'mint'], ['  }'], ['}']
      ], 30))}
      ${group(chrome(800, 0, 608, 200, 'VS Code · new contributor') + text(824, 84, 'Opened vscode-team/app', 'tiny') +
        text(824, 124, 'pr-tools', 'small') + toggle(1360, 116, true) + text(824, 160, 'Recommended by this repository', 'tiny mint'), 600)}
      ${group(rect(800, 230, 608, 110, 'term', 12) + text(824, 272, 'cloud agent · issue #42', 'mono-sm dim') + text(824, 314, 'loaded pr-tools from settings', 'mono-sm mint'), 1000)}
      ${group(text(0, 420, 'Follows the code', 'heading blue'), 1400)}
      ${group(text(800, 420, 'Still a default', 'heading'), 1700)}
    `, 'A repository settings file names a marketplace and enables pr-tools. A new contributor sees it turned on and labeled as recommended by the repository, and the cloud agent loads it from the same file.',
    'Clone the repo, get the setup. The cloud agent reads the same file.'),

    'team-mechanics': s => stage(s, `
      ${group(chrome(0, 0, 720, 510, 'github.com · vscode-org / teams / editor') +
        ['Members', 'Repositories', 'Customize Copilot'].map((t, i) => text(24 + i * 180, 82, t, i === 2 ? 'tiny mint' : 'tiny')).join('') +
        rect(384, 94, 182, 4, 'match', 2) + rule(24, 104, 696, 104) +
        text(24, 150, 'Marketplaces', 'tiny dim') + rect(24, 166, 672, 50, 'card', 8) + text(44, 198, 'vscode-team', 'mono-sm') + text(676, 198, 'Available', 'tiny', 'end') +
        text(24, 262, 'Plugins on for direct members', 'tiny dim') +
        [['pr-tools', true], ['triage-canvas', true], ['perf-helper', false]].map(([n, on], i) =>
          text(44, 312 + i * 56, n, 'mono-sm') + toggle(650, 304 + i * 56, on)).join(''))}
      ${group(avatars(860, 80, 4, 'mint') + text(940, 88, 'Direct members', 'small'), 700)}
      ${group(avatars(860, 150, 2, 'blue') + text(940, 158, 'Child Team: not inherited', 'small') + `<path d="M828 170L892 130" class="block-line"/>`, 900)}
      ${group(avatar(836, 230, 'M', 'amber') + text(880, 238, 'In 2 Teams: gets the union', 'small'), 1100)}
      ${group(rect(800, 290, 608, 220, 'node mint-node', 12) + text(828, 336, 'Follows the person', 'mint') +
        lines(828, 390, ['VS Code, CLI, App', 'With or without a repo'], 'small', 40), 1400)}
    `, 'Illustrative Team page with a Customize Copilot tab listing a marketplace and plugin toggles. Direct members receive the plugins; child Teams do not inherit them; someone in two Teams gets the union. Defaults follow the person, with or without a repository.',
    'Repository defaults follow the code. Team defaults follow the person.'),

    'two-teams': s => stage(s, `
      ${[['Repository', 'blue', 'Repo maintainers', 'settings.json', ['Defaults for the code', 'Contributors can override']],
         ['Organization Team', 'mint', 'Org or Team maintainers', 'Customize Copilot tab', ['Defaults for the people', 'Members can opt out']],
         ['Enterprise team', 'amber', 'Admins, or a curator team', '.github-private', ['Policy over the baseline', 'Server-managed only']]].map(([label, cls, who, where, body], i) => {
        const x = i * 482;
        return group(rect(x, 0, 444, 510, 'card', 14) + text(x + 26, 50, label, `heading ${cls}`) +
          avatar(x + 50, 118, who[0], cls) + text(x + 88, 112, who, 'small') +
          rect(x + 26, 176, 392, 44, `chip-${cls}`, 8) + text(x + 40, 205, where, 'mono-sm') +
          lines(x + 26, 280, body, '', 48), i * 400);
      }).join('')}
    `, 'Three owners side by side: repository maintainers set defaults for code in a settings file; org or Team maintainers set defaults for people on the Team page; enterprise admins or a curator team set policy through .github-private.',
    'Org Teams set defaults. Enterprise teams set policy.'),

    'enterprise-enforce': s => stage(s, `
      ${group(code(0, 0, 720, 510, 'managed-settings.json', [
        ['"extraKnownMarketplaces": { "corp": … },', 'blue'], ['"strictKnownMarketplaces": [ … ],', 'blue'],
        ['"enabledPlugins": {'], ['  "security-review@corp": true,', 'mint'], ['  "unvetted-tool@public": false', 'red'], ['},'],
        ['"strictPluginOnlyCustomization":', 'amber'], ['  ["mcp", "extensions"]', 'amber']
      ], 46))}
      ${group(rect(780, 0, 628, 240, 'code-panel', 12) + text(804, 44, 'Plugins', 'tiny dim') +
        text(804, 92, 'security-review', 'mono-sm') + text(804, 120, 'Required · cannot uninstall', 'tiny amber') + toggle(1360, 96, true, 'amber') +
        text(804, 176, 'unvetted-tool', 'mono-sm dim') + text(804, 204, 'Blocked by policy', 'tiny red') + toggle(1360, 180, false) + `<path d="M1324 198L1396 162" class="block-line"/>`, 600)}
      ${group(rect(780, 270, 628, 240, 'code-panel', 12) + text(804, 312, 'MCP servers', 'tiny dim') +
        mark(820, 352, 1) + text(852, 360, 'ado · from plugin pr-tools', 'mono-sm') +
        mark(820, 410, 0) + text(852, 418, 'my-server · .vscode/mcp.json', 'mono-sm dim') +
        text(804, 480, 'New: plugin-only', 'small amber'), 1200)}
    `, 'Managed settings approve sources, require security-review, block unvetted-tool, and restrict MCP and canvas extensions to plugins. The client shows the required plugin locked on, the blocked plugin off, a plugin MCP server allowed, and a standalone mcp.json server refused.',
    'Plugin-only decides the form; strictKnownMarketplaces decides the source. Use both.'),

    'policy-delivery': s => stage(s, `
      ${[['Server-managed', '.github-private', 'about an hour', 'mint-node'], ['Device management', 'MDM profiles', 'per device', ''], ['Managed files', 'On disk', 'per device', '']].map(([label, sub, t, cls], i) =>
        group(rect(0, i * 140, 400, 112, `node ${cls}`, 12) + text(24, i * 140 + 46, label) + text(24, i * 140 + 84, sub, 'tiny') + text(376, i * 140 + 84, t, 'tiny', 'end'), i * 250) +
        arrow(s, `M400 ${56 + i * 140}C470 ${56 + i * 140} 460 ${180 + i * 20} 526 ${180 + i * 20}`, 400 + i * 250)).join('')}
      ${group(rect(530, 100, 380, 200, 'node blue-node', 12) + text(556, 146, 'Every client', 'blue') + text(556, 190, 'VS Code · CLI · App', 'small'), 1200)}
      ${group(rect(970, 0, 438, 510, 'term', 12) + text(994, 44, 'Plugin not there yet?', 'small amber') +
        [['New session started?', 1], ['Policy: about an hour', 1], ['Team default: about a day', 1], ['Signed in, right account?', 1], ['Can it reach the repo?', 0]].map(([l, ok], i) =>
          mark(1008, 104 + i * 70, ok) + text(1040, 112 + i * 70, l, 'tiny')).join('') , 1500)}
    `, 'Policy reaches VS Code, the CLI, and the App through server-managed settings, device management, or managed files, at the next session. A checklist diagnoses a missing plugin, ending at repository reach blocked off VPN.',
    'Most missing plugins are timing or access.'),

    'manage-plugins': s => stage(s, `
      ${group(chrome(0, 0, 900, 510, 'Agent Plugins') + rect(24, 56, 852, 50, 'search', 10) + text(48, 89, 'Search vscode-team, corp, awesome-copilot', 'tiny') +
        [['pr-tools', 'vscode-team · v1.4.0', 'Team default', 'mint', 'on'], ['security-review', 'corp · v2.1.0', 'Required', 'amber', 'req'],
         ['triage-canvas', 'vscode-team · v0.9.2', 'Install', 'blue', 'btn'], ['azure-devops', 'awesome-copilot', 'Install', 'blue', 'btn']].map(([n, src, badge, cls, st], i) => {
          const y = 128 + i * 92;
          return rect(24, y, 852, 78, 'card', 10) + rect(44, y + 18, 42, 42, `chip-${cls}`, 10) + text(104, y + 36, n, 'small') + text(104, y + 64, src, 'tiny') +
            (st === 'btn' ? rect(740, y + 20, 116, 38, 'chip-blue', 8) + text(798, y + 46, 'Install', 'tiny', 'middle') :
             text(700, y + 46, badge, `tiny ${cls}`, 'end') + toggle(810, y + 39, true, st === 'req' ? 'amber' : 'mint'));
        }).join(''))}
      ${group(text(980, 60, 'Browse', 'heading blue'), 700)}
      ${group(text(980, 190, 'Inspect', 'heading mint'), 1000)}
      ${group(text(980, 320, 'Managed', 'heading amber'), 1300)}
    `, 'Illustrative plugin browser searching three marketplaces: a Team default turned on, a required plugin locked on, and two plugins ready to install.',
    'Find it, inspect it, know who turned it on.'),

    reuse: s => stage(s, `
      ${group(rect(484, 150, 440, 220, 'win win-good', 16) + text(512, 240, 'pr-tools@vscode-team', 'mono-sm mint') +
        ['skills', 'mcp.json', 'agents', 'hooks'].map((c, i) => rect(512 + i * 98, 268, 88, 36, i < 2 ? 'chip-mint' : 'chip-blue', 8) + text(556 + i * 98, 292, c, 'tiny', 'middle')).join('') +
        text(512, 344, 'Agent Skills · MCP · Agent Plugins', 'tiny'))}
      ${[['VS Code', 0, 0, 'chrome'], ['Copilot App', 0, 190, 'chrome'], ['Copilot CLI', 0, 380, 'term'], ['Cloud sessions', 1060, 0, 'chrome'], ['Code review', 1060, 190, 'chrome'], ['Other harnesses', 1060, 380, 'card']].map(([label, x, y, kind], i) => {
        const body = kind === 'term' ? rect(x, y, 348, 130, 'term', 12) + text(x + 20, y + 44, '$ copilot', 'mono-sm dim') + text(x + 20, y + 94, label, 'small') :
          kind === 'card' ? rect(x, y, 348, 130, 'card', 12) + text(x + 20, y + 52, label, 'small') + text(x + 20, y + 92, 'Skills + MCP', 'tiny') :
          chrome(x, y, 348, 130, '') + text(x + 20, y + 92, label, 'small');
        const path = x === 0 ? `M484 260C420 260 420 ${y + 65} 352 ${y + 65}` : `M924 260C990 260 990 ${y + 65} 1056 ${y + 65}`;
        return arrow(s, path, 500 + i * 200) + group(body, 600 + i * 200);
      }).join('')}
      ${group(text(704, 440, 'Canvases: VS Code and the App', 'tiny amber', 'middle'), 1900)}
    `, 'The pr-tools plugin built in the talk reaches VS Code, the Copilot App, the CLI, cloud sessions, code review, and other harnesses that read open formats. Canvases are limited to VS Code and the App; credentials do not roam.',
    'Skills and MCP load wherever Copilot runs. Canvases need VS Code or the App.'),

    automations: s => stage(s, `
      ${[['Local', 'blue', 'Your machine, cron', 'You', 'You', 'Stops', 'Local MCP'], ['Cloud: personal', 'mint', 'GitHub, schedule/events', 'You', 'You', 'Stops', 'Repo cloud config'], ['Cloud: shared', 'mint', 'GitHub, schedule/events', 'Copilot', 'Organization', 'Keeps running', '+ PR approval']].map(([label, cls, where, as, bill, leaves, setup], k) => {
        const x = k * 482;
        return group(rect(x, 60, 444, 440, 'card', 14) + text(x + 24, 106, label, `heading ${cls}`) + text(x + 24, 146, where, 'small') +
          [['Runs as', as], ['Billed to', bill], ['Creator leaves', leaves]].map(([k2, v], i) =>
            rule(x + 24, 180 + i * 78, x + 420, 180 + i * 78) + text(x + 24, 222 + i * 78, k2, 'small') + text(x + 420, 222 + i * 78, v, '', 'end')).join('') +
          (k === 2 ? avatar(x + 400, 104, 'C', 'mint') : avatar(x + 400, 104, 'Y', cls === 'blue' ? 'blue' : 'mint')), 300 + k * 350);
      }).join('')}
    `, 'Weekly triage automated three ways: locally on your machine, as a personal cloud automation, or as a shared cloud automation that runs as Copilot, bills the organization, keeps running when the creator leaves, and needs PR approval.',
    'A personal automation stops when you leave. A shared one keeps running, billed to the org.'),

    connectors: s => stage(s, `
      ${group(chrome(0, 0, 560, 360, 'Copilot App · Customize') + text(24, 80, 'MCP · GitHub verified', 'tiny dim') +
        [['Slack', 'Connected', 1], ['Work IQ', 'Connected', 1], ['Sentry', 'Connect', 0], ['Atlassian Rovo', 'Connect', 0]].map(([n, st, on], i) => {
          const y = 104 + i * 62;
          return rect(24, y, 512, 50, 'card', 8) + text(44, y + 33, n, 'small') +
            (on ? mark(500, y + 25, 1) : rect(430, y + 8, 92, 34, 'chip-blue', 8) + text(476, y + 31, st, 'tiny', 'middle'));
        }).join(''))}
      ${group(text(0, 420, 'No config file. No token to manage.', 'small mint'), 500)}
      ${group(chrome(620, 0, 788, 360, 'Chat') + rect(644, 60, 740, 50, 'bubble', 10) + text(662, 92, 'Why does refresh fail for the EU tenant?', 'tiny') +
        [['slack', 'token refresh EU', '#api-design: 15 min expiry', 'blue'], ['sentry', 'AUTH-482', '1,204 events since Tue', 'blue'], ['repo', 'auth/refresh.ts', 'hardcoded to 5 min', 'mint']].map(([tool, call, out, cls], i) => {
          const y = 140 + i * 66;
          return rect(644, y, 740, 54, 'term', 8) + text(664, y + 34, tool, `mono-sm ${cls}`) + text(780, y + 34, call, 'mono-sm dim') + text(1364, y + 34, out, 'tiny', 'end');
        }).join(''), 900)}
    `, 'The Copilot App Customize view shows Slack and Work IQ connected and Sentry and Atlassian Rovo ready to connect. In chat, one question pulls a Slack thread, a Sentry issue, and repository code without naming the services.',
    'Copilot uses a connected service when the task needs it, even if you never name it.'),

    'canvas-anatomy': s => stage(s, `
      ${group(rect(0, 0, 420, 340, 'term', 12) + text(24, 44, 'Agent loop', 'small blue') + rule(24, 64, 396, 64) +
        lines(24, 112, ['→ canvas.show(findings)', '← user: Fix #56', '→ edit src/proto.ts', '→ canvas.resolve(#56)'], 'mono-sm', 52))}
      ${group(chrome(494, 0, 420, 340, 'Security canvas') +
        [['#57 Type confusion', 'Critical', 'red'], ['#56 Prototype pollution', 'Fixed', 'mint'], ['#54 Regex injection', 'High', 'amber']].map(([t, sev, cls], i) =>
          rect(514, 58 + i * 90, 380, 74, 'card', 8) + text(532, 90 + i * 90, t, 'tiny') + text(532, 118 + i * 90, sev, `tiny ${cls}`) +
          (i === 1 ? '' : rect(722, 96 + i * 90, 64, 30, 'chip-mint', 8) + text(754, 117 + i * 90, 'Fix', 'tiny', 'middle') +
            rect(794, 96 + i * 90, 88, 30, 'chip-blue', 8) + text(838, 117 + i * 90, 'Explain', 'tiny', 'middle'))).join(''), 300)}
      ${group(rect(988, 0, 420, 340, 'card', 12) + avatar(1036, 60, 'Y', 'blue') + text(1076, 70, 'You', 'heading blue') +
        lines(1012, 160, ['Click Fix or Explain', 'Steer without typing'], 'small', 52), 500)}
      ${arrow(s, 'M420 120H490', 900, 'blue-line') + arrow(s, 'M494 250H424', 1300, 'mint-line') + arrow(s, 'M988 170H918', 1100, 'blue-line')}
      ${[['Shared surface', 'One artifact for both'], ['Two-way', 'Agent updates, you steer'], ['Agent-callable', 'Canvas actions are tools']].map(([h, a], i) =>
        group(rect(i * 482, 380, 444, 130, 'node mint-node', 12) + text(i * 482 + 24, 428, h, 'mint') + text(i * 482 + 24, 472, a, 'small'), 1600 + i * 200)).join('')}
    `, 'A canvas sits between the agent loop and the person. The agent calls canvas tools to show findings and resolve them; the person clicks Fix or Explain, which hands work back to the agent. Shared surface, two-way, agent-callable.',
    'Build one with /create-canvas. It runs in VS Code and the Copilot App.'),


    'canvas-products': s => stage(s, `
      <image href="assets/github-security-canvas.png" x="0" y="12" width="1030" height="463" preserveAspectRatio="xMidYMin meet"/>
      ${group(text(1080, 50, 'GitHub Security', 'mint') +
        text(1080, 112, 'You', 'heading blue') +
        lines(1080, 156, ['Inspect a finding', 'Choose Explain / Fix'], 'small', 38), 300)}
      ${group(text(1080, 270, 'Copilot', 'heading mint') +
        lines(1080, 314, ['Explains or works', 'on the selected finding'], 'small', 38), 700)}
    `, 'Official GitHub Security canvas screenshot. A person inspects a finding and chooses Explain or Fix; Copilot works on the selected finding in the current session. Teams can build their own workflow interfaces using the same extension model.',
    'Teams can ship the same kind of interface for their own workflow, inside a plugin.'),

    metrics: s => stage(s, `
      ${group(text(0, 24, 'Usage metrics', 'small blue') + code(0, 40, 660, 270, '', [
        ['totals_by_skill', 'mint'], ['totals_by_custom_agent'], ['totals_by_mcp'], ['totals_by_slash_cmd'], ['totals_by_plugin', 'mint']
      ], 40))}
      ${group(text(0, 344, 'Top 25 per list · CLI, App, IDEs', 'small'), 400)}
      ${group(text(748, 24, 'OpenTelemetry', 'small amber') + rect(748, 40, 660, 270, 'term', 10) +
        [['invoke_agent', 0, 600, 'blue'], ['chat gpt-6.1', 30, 220, ''], ['execute_tool skill', 260, 120, 'mint'], ['execute_tool git_diff', 390, 90, ''], ['chat gpt-6.1', 490, 140, '']].map(([n, x, w, cls], i) =>
          rect(772 + x, 66 + i * 46, w, 30, cls ? `seg seg-${cls === 'mint' ? 'hot' : 'blue'}` : 'seg seg-dim', 5) + (w > 300 ? text(782 + x, 88 + i * 46, n, 'tiny on-seg') : text(x + w > 430 ? 762 + x : 782 + x + w, 88 + i * 46, n, cls === 'mint' ? 'tiny mint' : 'tiny', x + w > 430 ? 'end' : 'start'))).join(''), 800)}
      ${group(text(748, 344, 'Full traces, your own endpoint', 'small'), 1200)}
    `, 'Named metrics cover skills, agents, MCP, slash commands, and plugins across supported CLI, App, SDK and ACP clients, with the top 25 entries and a trailing other. OpenTelemetry adds agent traces exported to an organization-controlled endpoint. Usage shows adoption, not quality.',
    'Usage shows what teams adopt. Pair it with evals to see what works.'),

    'feedback-loop': s => stage(s, `
      ${group(rect(0, 0, 1408, 510, 'boundary mint-line', 18) +
        text(704, 242, 'The shared repository', 'heading mint', 'middle'))}
      ${[['Use', 'Team work and feedback', 32, 30, 'blue-node'],
         ['Propose', 'Dreaming or a teammate', 528, 30, 'mint-node'],
         ['Evaluate', 'Same cases, changed skill', 1024, 30, 'blue-node'],
         ['Review', 'Maintainer decides', 1024, 350, 'amber-node'],
         ['Release', 'Versioned plugin update', 528, 350, 'mint-node'],
         ['Use again', 'Learn from the next task', 32, 350, 'blue-node']].map(([label, sub, x, y, cls], i) =>
        group(node(x, y, 352, 128, label, cls, sub), 300 + i * 250)).join('')}
      ${arrow(s, 'M384 94H524', 500) + arrow(s, 'M880 94H1020', 800) +
        arrow(s, 'M1200 158V346', 1100) + arrow(s, 'M1024 414H884', 1400) +
        arrow(s, 'M528 414H388', 1700) + arrow(s, 'M208 350V162', 2000, 'direction')}
    `, 'A proposed operating loop around a shared repository: use the workflow, propose a change through Dreaming or human feedback, evaluate on the same cases, let a maintainer review, release a versioned plugin, and learn from use again. This is not an automatic product integration.',
    'Every change runs the same cases and passes the same reviewer before it ships.'),

    'dreaming-lesson': s => stage(s, `
      ${[['Mon', 'Ran pnpm test', 'Script not found'], ['Wed', 'Ran pnpm test', 'Corrected to test:unit'], ['Fri', 'Ran pnpm test', 'Corrected again']].map(([d, a, b], i) =>
        group(rect(0, 44 + i * 112, 520, 96, 'term', 10) + text(20, 84 + i * 112, d, 'mono-sm dim') + text(90, 84 + i * 112, a, 'mono-sm red') + text(90, 118 + i * 112, b, 'tiny'), 200 + i * 250)).join('')}
      ${arrow(s, 'M520 200C580 200 580 200 636 200', 1100)}
      ${group(rect(640, 120, 200, 160, 'node blue-node', 14) + text(740, 190, 'Dreaming', 'blue', 'middle'), 1200)}
      ${arrow(s, 'M840 200H896', 1500)}
      ${group(chrome(900, 0, 508, 400, 'Pull request · copilot') + text(924, 80, 'AGENTS.md: correct test command', 'tiny') +
        rect(924, 110, 460, 44, 'code-remove', 4) + text(940, 140, '- Run pnpm test', 'mono-sm line-remove') +
        rect(924, 162, 460, 44, 'code-add', 4) + text(940, 192, '+ Run pnpm run test:unit', 'mono-sm line-add') +
        text(924, 258, 'Evidence: 3 sessions, 3 corrections', 'tiny') + rect(924, 296, 140, 44, 'chip-mint', 8) + text(994, 324, 'Review', 'tiny', 'middle'), 1700)}
    `, 'Illustrative: three sessions in one week run the obsolete pnpm test and get corrected. Dreaming notices the repeated correction and opens a pull request changing AGENTS.md to the right command, with evidence, for the team to review.',
    'Copilot Dreaming turns lessons from eligible work into proposed improvements.'),

    'dreaming-system': s => stage(s, `
      ${group([['Agent sessions', 'blue'], ['Repository context', ''], ['Review feedback', 'amber']].map(([l, c], i) =>
        rect(0, 44 + i * 110, 320, 90, 'card', 12) + text(24, 98 + i * 110, l, c)).join(''))}
      ${[0, 1, 2].map(i => arrow(s, `M320 ${89 + i * 110}C380 ${89 + i * 110} 380 200 436 200`, 300 + i * 120)).join('')}
      ${group(`<circle cx="560" cy="200" r="120" class="dream"/>` + `<circle cx="560" cy="200" r="80" class="dream dream-2"/>` +
        text(560, 194, 'Copilot', 'blue', 'middle') + text(560, 230, 'Dreaming', 'blue', 'middle'), 700)}
      ${[['Memories', 'Maintained automatically', 'mint', 'Build uses pnpm · cites package.json'], ['Skills + instructions', 'Proposed through PRs', 'amber', 'PR: AGENTS.md test command'], ['Review guidance', 'Informs future reviews', 'mint', 'Flag unchecked error returns']].map(([l, s2, c, ex], i) =>
        arrow(s, `M680 200C740 200 740 ${66 + i * 140} 796 ${66 + i * 140}`, 1100 + i * 250) +
        group(rect(800, i * 140, 608, 124, 'card', 12) + text(824, 46 + i * 140, l, c) + text(1384, 46 + i * 140, s2, 'tiny', 'end') + text(824, 92 + i * 140, ex, 'mono-sm dim'), 1200 + i * 250)).join('')}
    `, 'Dreaming takes agent sessions, repository context, and review feedback, and produces automatically maintained memories, proposed skill and instruction PRs, and guidance for future code reviews, each with an example.',
    'Dreaming edits memories, instructions, and review guidance. The model stays the same.'),

    close: s => stage(s, `
      ${[['Repo ready', 'AGENTS.md', 'blue'], ['Skill', 'SKILL.md', 'mint'], ['Eval', '2 of 2 pass', 'mint'], ['Plugin', 'plugin.json', 'mint'],
         ['Marketplace', 'marketplace.json', 'blue'], ['Roll out', 'Team + policy', 'blue'], ['Every client', 'CLI · App · IDE', 'blue'], ['Keep learning', 'Dreaming PR', 'amber']].map(([label, art, cls], i) => {
        const x = 88 + i * 176;
        return group(`<circle cx="${x}" cy="120" r="22" class="stop stop-${cls}"/>` + `<circle cx="${x}" cy="120" r="8" class="stop-core stop-${cls}"/>` +
          text(x, 70, label, `step ${cls}`, 'middle') + text(x, 178, art, 'mono-xs', 'middle'), i * 240) +
          (i < 7 ? arrow(s, `M${x + 26} 120H${x + 150}`, 120 + i * 240, cls === 'amber' ? 'amber-line' : `${cls}-line`) : '');
      }).join('')}
      ${group(rule(0, 250, 1408, 250), 1900)}
      ${group(text(0, 336, 'Pick one correction you keep repeating.', 'big mint') +
        text(0, 404, 'Make it a skill. Compare it with evals. Share it in a plugin.', 'heading'), 2100)}
    `, 'The path the talk walked, as eight stops with the artifact each produces: AGENTS.md, SKILL.md, a passing eval, plugin.json, marketplace.json, Team and policy rollout, every client, and a Dreaming PR. Then the call to action.',
    'Name an owner. Usage tells them where to look; evals tell them whether it works.')
  };

  const ARTIFACTS = { 1: ['AGENTS.md', 'SKILL.md', 'scripts/diffstat.sh'],
    2: ['evals/pr-description/', 'cases/tests-not-run', 'runs/compare'], 3: ['plugin.json', 'marketplace.json', 'plugins/pr-tools/'],
    4: ['.github/copilot/settings.json', 'managed-settings.json', 'teams/platform.json'], 5: ['mcp.json', 'extensions/triage/', 'canvas.ts'],
    6: ['usage-report.json', 'agent-traces.jsonl', 'AGENTS.md (proposed)'] };
  const shown = slides.filter(x => !x.hidden);
  const SECTIONS = slides.filter(x => x.divider).map(x => x.title);
  const wrap = (value, max) => String(value).split(' ').reduce((out, word) => {
    const last = out[out.length - 1];
    if (last && (last + ' ' + word).length <= max) out[out.length - 1] = last + ' ' + word; else out.push(word);
    return out;
  }, []);
  const fileCard = (x, y, w, name, cls, delay) => group(rect(x, y, w, 84, `code-panel ${cls}`, 12) +
    `<path d="M${x + 28} ${y + 22}h16l10 10v30h-26z" class="file-glyph ${cls}"/>` +
    text(x + 72, y + 52, name, `mono ${cls ? 'mint' : 'dim'}`), delay);
  const divider = s => `<div class="divider-layout"><div class="divider-copy">
    <p class="divider-num">${String(s.divider).padStart(2, '0')}</p>
    <h2>${esc(s.title)}</h2><p class="divider-sub">${esc(s.subtitle)}</p></div>` +
    svg(s, (ARTIFACTS[s.divider] || []).map((name, i) => fileCard(i * 36, 40 + i * 112, 560 - i * 36, name, i ? '' : 'file-lead', 250 + i * 180)).join(''),
      `Files this section produces: ${(ARTIFACTS[s.divider] || []).join(', ')}`, 'divider-files', '0 0 560 400') + `</div>` +
    `<ol class="agenda">${SECTIONS.map((name, i) => `<li class="${i + 1 === s.divider ? 'now' : i + 1 < s.divider ? 'done' : ''}">${esc(name)}</li>`).join('')}</ol>`;
  const demo = s => `${kicker(s)}<div class="demo-placeholder">
      <p class="demo-label"><span class="live-dot"></span>Live demo</p><h2>${esc(s.title)}</h2></div>`;
  const NEXT = [
    { day: 'Thu', time: '11:25 AM', title: 'Keep GitHub Copilot agent sessions moving wherever you work', room: 'Moscone South · The Hub, Lightning Talk 2', code: 'LTG1199', top: true },
    { day: 'Fri', time: '11:30 AM', title: 'Hand off the task or take the keyboard in VS Code', room: 'Moscone West · Level 2, Room 2001', code: 'BRK274', top: true },
    { day: 'Thu', time: '1:30 PM', title: 'Getting the most out of GitHub Copilot and Azure DevOps', room: 'West · Room 2006', code: 'BRK292' },
    { day: 'Thu', time: '2:15 PM', title: 'Turn a team conversation into a pull request', room: 'South · Hub Theater C', code: 'THR867' },
    { day: 'Thu', time: '2:45 PM', title: 'Govern once, use everywhere: Microsoft Plugin Registry', room: 'West · Room 2014', code: 'BRK221' },
    { day: 'Fri', time: '9:00 AM', title: 'Beyond the browser: build a mobile app with GitHub Copilot', room: 'West · L3 Theater A', code: 'THR869' }
  ];
  const thanks = s => `<div class="thanks">
    <div class="thanks-left">
      <h2>${esc(s.title)}</h2>
      <p class="thanks-names">Harald Kirschner <span>·</span> Ross Wollman</p>
      <p class="thanks-evals"><span>Try GitHub Copilot Evals</span>aka.ms/evals</p>
      <ul class="thanks-social">
        <li><span>Web</span>code.visualstudio.com</li>
        <li><span>X</span>@code</li>
        <li><span>YouTube</span>@code</li>
        <li><span>Bluesky</span>@vscode.dev</li>
      </ul>
    </div>
    <div class="thanks-right">
      <p class="thanks-label">Up next at Ignite</p>
      ${NEXT.filter(n => n.top).map(n => `<div class="next-top">
        <p class="next-when">${n.day} ${n.time}</p><p class="next-title">${esc(n.title)}</p>
        <p class="next-room">${esc(n.room)} <span>${n.code}</span></p></div>`).join('')}
      <ul class="next-list">${NEXT.filter(n => !n.top).map(n => `<li><b>${n.day} ${n.time}</b><span class="next-t">${esc(n.title)}</span><span class="next-r">${esc(n.room)}</span></li>`).join('')}</ul>
    </div>
    <div class="blobby" aria-hidden="true"><div class="blobby-bounce"><i class="blobby-hop"></i><i class="blobby-love"></i></div></div>
  </div>`;
  const frame = s => {
    const render = s.id === 'thanks' ? thanks : s.demo ? demo : s.divider ? divider : scenes[s.id];
    if (!render) throw new Error(`Missing diagram for "${s.id}".`);
    return `<div class="frame-wrap"><div class="frame"><div class="frame-inner">${render(s)}</div></div></div>`;
  };
  const notesTool = list => {
    const body = document.body;
    const store = (key, fallback) => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } };
    const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
    const toggle = (button, cls, key, fallback, invert) => {
      if (!button) return;
      const apply = on => {
        button.setAttribute('aria-pressed', String(on));
        body.classList.toggle(cls, invert ? !on : on);
      };
      apply(store(key, fallback) === 'true');
      button.addEventListener('click', () => {
        const anchor = current();
        const on = button.getAttribute('aria-pressed') !== 'true';
        apply(on);
        save(key, String(on));
        anchor?.scrollIntoView({ block: 'start' });
        update();
      });
    };
    const items = () => [...list.querySelectorAll('.speaker-slide')].filter(el => el.offsetParent !== null);
    const offset = () => (document.querySelector('.notes-bar')?.offsetHeight || 0) + 12;
    const current = () => {
      const all = items();
      let best = all[0];
      for (const el of all) if (el.getBoundingClientRect().top - offset() <= 4) best = el;
      return best;
    };
    const label = document.getElementById('notes-current');
    const count = document.getElementById('notes-count');
    const update = () => {
      const all = items(), el = current();
      if (!el) return;
      const i = all.indexOf(el);
      count.textContent = `${i + 1} / ${all.length}`;
      label.textContent = `${el.querySelector('.note-section').textContent.replace(/^\d+/, '').split(' · ')[0]} · ${el.querySelector('h2').textContent.replace(/\n/g, ' ')}`;
    };
    const go = step => {
      const all = items(), i = all.indexOf(current());
      const target = all[Math.max(0, Math.min(all.length - 1, i + step))];
      window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - offset() + 4, behavior: 'smooth' });
      history.replaceState(null, '', `#${target.id}`);
    };
    const cut = document.getElementById('toggle-cut');
    if (cut && list.querySelector('.is-cut')) cut.hidden = false;
    toggle(document.getElementById('toggle-previews'), 'no-previews', 'notes-previews', String(!matchMedia('(max-width: 600px)').matches), true);
    toggle(cut, 'show-cut', 'notes-cut', 'false', false);
    document.getElementById('notes-prev').addEventListener('click', () => go(-1));
    document.getElementById('notes-next').addEventListener('click', () => go(1));
    document.addEventListener('keydown', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.target.closest?.('input,textarea,select')) return;
      if (['ArrowRight', 'ArrowDown', 'j', 'PageDown'].includes(event.key)) go(1);
      else if (['ArrowLeft', 'ArrowUp', 'k', 'PageUp'].includes(event.key)) go(-1);
      else return;
      event.preventDefault();
    });
    addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    addEventListener('resize', update);
    update();
  };
  const notesRoot = document.getElementById('speaker-notes');
  const root = document.getElementById('slides');
  if (!Array.isArray(slides) || !slides.length) throw new Error('No slide content was loaded.');
  if (notesRoot) {
    let n = 0;
    notesRoot.innerHTML = slides.map(s => `<article class="speaker-slide${s.hidden ? ' is-cut' : ''}" id="${s.id}">
      <p class="note-section">${s.hidden ? '' : `<span class="note-num">${++n}</span>`}${esc(s.section)}${s.hidden ? ' · Hidden' : ''}${s.demo ? ' · Demo placeholder' : ''}${s.optional ? ' · Optional candidate' : ''}</p>
      <h2><a href="index.html#${s.id}">${esc(s.title)}</a></h2>
      ${frame(s)}<div class="speaker-copy">${s.notes.length ? `<ul class="points">${s.notes.map(note => `<li>${esc(note)}</li>`).join('')}</ul>` : ''}
        ${s.know.length ? `<aside class="careful"><h3>Careful</h3><ul>${s.know.map(note => `<li>${esc(note)}</li>`).join('')}</ul></aside>` : ''}
        ${s.sources.length ? `<details class="sources"><summary>Sources</summary><ul>${s.sources.map(key => {
          const source = SOURCES[key];
          if (!source) throw new Error(`Unknown source "${key}".`);
          return `<li><a href="${esc(source[1])}">${esc(source[0])}</a></li>`;
        }).join('')}</ul></details>` : ''}</div></article>`).join('');
    notesTool(notesRoot);
  } else if (root) {
    root.innerHTML = shown.map(s => `<section class="slide" id="${s.id}" aria-label="${esc(s.title.replace(/\n/g, ' '))}">${frame(s)}</section>`).join('');
  } else {
    throw new Error('Missing presentation container.');
  }

  const sizing = new ResizeObserver(entries => {
    for (const entry of entries) entry.target.style.setProperty('--scale', entry.contentRect.width / 1600);
  });
  document.querySelectorAll('.frame-wrap').forEach(el => sizing.observe(el));
  if (!root) return;

  const pages = [...root.querySelectorAll('.slide')];
  const currentIndex = () => pages.reduce((best, el, i) =>
    Math.abs(el.getBoundingClientRect().top) < Math.abs(pages[best].getBoundingClientRect().top) ? i : best, 0);
  const goTo = index => {
    const page = pages[Math.max(0, Math.min(pages.length - 1, index))];
    page.scrollIntoView({ behavior: 'instant', block: 'start' });
    history.replaceState(null, '', `#${page.id}`);
  };
  const interactive = target => target instanceof Element &&
    target.closest('a,button,input,textarea,select,[role="button"],[contenteditable]:not([contenteditable="false"])');
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || interactive(event.target)) return;
    const current = currentIndex();
    let next;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(event.key)) next = current + (event.shiftKey && event.key === ' ' ? -1 : 1);
    else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) next = current - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = pages.length - 1;
    else if (event.key.toLowerCase() === 'r') {
      pages[current].classList.remove('visible');
      requestAnimationFrame(() => requestAnimationFrame(() => pages[current].classList.add('visible')));
      return;
    } else return;
    event.preventDefault();
    goTo(next);
  });
  root.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey ||
      event.shiftKey || interactive(event.target) || window.getSelection()?.toString()) return;
    goTo(currentIndex() + 1);
  });
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('visible', entry.isIntersecting);
    const page = pages[currentIndex()];
    if (Math.abs(page.getBoundingClientRect().top) < innerHeight / 2) history.replaceState(null, '', `#${page.id}`);
  }, { threshold: .55 });
  pages.forEach(page => visibility.observe(page));
  const followHash = () => {
    const index = pages.findIndex(page => `#${page.id}` === location.hash);
    if (index >= 0) goTo(index);
  };
  window.addEventListener('hashchange', followHash);
  followHash();
})();
