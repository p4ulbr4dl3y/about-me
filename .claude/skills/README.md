# Skills

Local skills available to AI agents working in this repository.

| Skill | Upstream | Version | Installed |
|-------|----------|---------|-----------|
| [`ui-ux-pro-max`](./ui-ux-pro-max/SKILL.md) | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 2.15.0 (commit `c5bf3c9`) | 2026-12-29 |

## ui-ux-pro-max

Vendored copy of the upstream skill (MIT — see `ui-ux-pro-max/LICENSE`). Design
intelligence backed by a local CSV database, no network calls:

- 80 searchable styles (51 active), 194 product palettes + reasoning profiles
- 74 font pairings, 141 UX guidelines, 105 curated icons
- 20 GSAP motion presets, 25 chart types, 23 tech stacks (`react` covers this repo)

Requires only Python 3 (standard library).

```bash
# from .claude/skills/ui-ux-pro-max
python3 scripts/search.py "<query>" --domain <domain>   # style|color|typography|ux|chart|landing|product|icons|gsap|react
python3 scripts/search.py "<query>" --stack react
python3 scripts/search.py "<product type> <keywords>" --design-system -p "Project"
```

### Updating

Replaced wholesale by re-copying `.claude/skills/ui-ux-pro-max` from upstream:

```bash
git clone --depth 1 https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git /tmp/uipro
rm -rf .claude/skills/ui-ux-pro-max
cp -a /tmp/uipro/.claude/skills/ui-ux-pro-max .claude/skills/
cp /tmp/uipro/LICENSE .claude/skills/ui-ux-pro-max/LICENSE
```

Sibling skills from the same upstream plugin (`brand`, `design`, `design-system`,
`ui-styling`, `slides`, `banner-design`) are intentionally not vendored — add
them the same way if a task needs them.
