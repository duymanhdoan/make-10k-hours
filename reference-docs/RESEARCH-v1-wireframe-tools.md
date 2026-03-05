# RESEARCH-v1-make10000hours-wireframe-tools

> **Version:** 1.0 | **Date:** 2026-03-04 | **Author:** Wind Agent | **Status:** Completed

---

## Key Findings

| # | Finding | Detail | Evidence | Confidence |
|---|---------|--------|----------|------------|
| 1 | **WireMD is best fit** | Markdown-native wireframes, free OSS, VS Code extension | wiremd.dev | HIGH |
| 2 | **Google Stitch is free** | AI generates production-quality UI from text prompts | Google Labs beta | HIGH |
| 3 | **Wyreframe converts ASCII** | Directly converts existing ASCII wireframes to HTML | github.com/wickedev/wyreframe | HIGH |
| 4 | **16 tools evaluated** | 4 categories: Code-to-wireframe, ASCII converters, AI generators, Sketch-to-code | Web research | HIGH |
| 5 | **3-tier recommendation** | WireMD + Stitch + Wyreframe as Tier 1 for BRD markdown workflow | Cross-tool analysis | HIGH |

---

## Table of Contents

1. [Recommendation Summary](#1-recommendation-summary)
2. [Category 1: Markdown/Code-to-Wireframe Tools](#2-category-1-markdowncode-to-wireframe-tools)
3. [Category 2: ASCII Wireframe Converters](#3-category-2-ascii-wireframe-converters)
4. [Category 3: AI Text-to-Wireframe Generators](#4-category-3-ai-text-to-wireframe-generators)
5. [Category 4: Drawing/Sketch-to-Code Tools](#5-category-4-drawingsketch-to-code-tools)
6. [Workflow Recommendation](#6-workflow-recommendation)

---

## 1. Recommendation Summary

```
+==============================================================================+
|                    WIREFRAME TOOL RECOMMENDATION                             |
+==============================================================================+

YOUR BRD WORKFLOW:
  ┌──────────────────┐      ┌──────────────────┐      ┌──────────────────┐
  │ BRD Markdown     │      │ Visual Wireframe │      │ Production UI    │
  │ (ASCII mockups)  │─────>│ (interactive)    │─────>│ (shadcn/ui code) │
  └──────────────────┘      └──────────────────┘      └──────────────────┘
        You have this             Use these:               Vibe code this

  Option A: WireMD     (Markdown → HTML wireframe, free, VS Code)
  Option B: Stitch     (Text → AI visual mockup, free, high quality)
  Option C: Wyreframe  (ASCII art → HTML prototype, free, direct conversion)
```

### Tier Ranking

| Tier | Tool | How It Works | Cost | Best For |
|------|------|-------------|------|----------|
| **1** | **WireMD** | Markdown syntax → HTML/React/Tailwind wireframes | Free (OSS) | BRDs already in Markdown |
| **1** | **Google Stitch** | Text prompt → production-quality UI mockups | Free (beta) | Quick visual mockups |
| **1** | **Wyreframe** | ASCII art → working HTML with transitions | Free (OSS) | Converting existing ASCII wireframes |
| **2** | **Figma AI / Make** | Text prompt → full Figma designs | Free tier / $15/mo | Professional design handoff |
| **2** | **Visily** | AI text-to-design, drag-and-drop | Free tier / $11/mo | Non-designers |
| **2** | **Wireweave** | DSL inside markdown code blocks | Free | Embedding wireframes in docs |
| **3** | **AsciiKit** | MCP server for Claude Code | Free tier / $49/qtr | Claude Code integration |
| **3** | **TypMo** | Markdown-like syntax, 60+ components | Free / $39.99 | Dedicated wireframe syntax |

---

## 2. Category 1: Markdown/Code-to-Wireframe Tools

### 2.1 WireMD

- **URL**: https://wiremd.dev/
- **GitHub**: https://github.com/akonan/wiremd
- **How it works**: Write wireframes using standard Markdown with extended syntax for UI components. Buttons are `[Click me]`, inputs are `[_____]{type:email}`, navigation bars are `[[ Logo | Home | About | [Sign In] ]]`, layouts use `.grid-N` syntax. Valid Markdown that degrades gracefully.
- **Input**: `.md` files with WireMD syntax extensions
- **Output**: HTML, JSON, React (JSX/TSX), Tailwind CSS. Vue and Svelte planned.
- **Can read existing markdown?**: Yes -- parses standard Markdown. Add WireMD component syntax to get wireframe output.
- **Pricing**: Free and open source (MIT License)
- **CLI**: `npm install -g wiremd` then `wiremd wireframe.md --watch --serve 3000`
- **Integrations**: VS Code extension with live preview, Obsidian plugin, Figma import plugin
- **Quality**: 7 visual styles (sketch, clean, wireframe, tailwind, material, brutal, none). 41 components. Parse time under 100ms.
- **Relevance**: HIGH -- BRD files are already Markdown, add component syntax for instant wireframes

### 2.2 Wireweave

- **URL**: https://wireweave.org/
- **GitHub**: https://github.com/wireweave/vscode-extension
- **How it works**: Purpose-built DSL for wireframes with semantic UI components (cards, forms, tables, navigation). Optimized for AI-assisted workflows.
- **Input**: `.wf` or `.wireframe` files, or code blocks inside Markdown
- **Output**: HTML, SVG, or AST for custom integrations
- **Can read existing markdown?**: Embedded inside Markdown using fenced code blocks with `wireframe` language identifier
- **Pricing**: Open source
- **Integrations**: VS Code extension with syntax highlighting and live preview (Cmd/Ctrl+K V), visual drag-and-drop editor, playground
- **Relevance**: MEDIUM -- embed wireframe blocks inside existing BRD markdown files

### 2.3 TypMo

- **URL**: https://www.producthunt.com/products/typmo
- **How it works**: "Markdown for wireframes" -- simple text syntax using design vocabulary. Write UI in text or generate from prompts/sketches. Image-to-AI feature (photo of whiteboard becomes wireframe).
- **Input**: TypMo's own text syntax (markdown-inspired)
- **Output**: Implementation specs for AI coding tools
- **Pricing**: Free-forever plan available; paid plans start at $39.99
- **Components**: 60+ components with zero learning curve
- **Features**: Real-time syntax rendering, multi-screen flow creation, AI-assisted brainstorming, "Clarity Layer"
- **Relevance**: MEDIUM -- syntax is not standard Markdown, requires rewriting

---

## 3. Category 2: ASCII Wireframe Converters

### 3.1 Wyreframe

- **URL**: https://github.com/wickedev/wyreframe
- **Playground**: https://wyreframe.studio/
- **How it works**: JavaScript/TypeScript library that parses ASCII art wireframes and converts to working HTML/UI. `+---+` creates boxes, `[ Text ]` creates buttons, `#id` creates input fields. Scene management for multi-screen prototypes with transitions.
- **Input**: ASCII art wireframe text
- **Output**: DOM elements (HTML), CSS transitions for scenes
- **Can read existing markdown?**: Not directly, but can extract ASCII wireframes from markdown
- **Pricing**: Free and open source (GPL-3.0)
- **Features**: Auto-correction of formatting issues, responsive device preview (mobile/tablet/desktop), TypeScript and ReScript support
- **Relevance**: HIGH -- BRD files already contain ASCII wireframes, converts directly to HTML

### 3.2 AsciiKit

- **URL**: https://asciikit.com/
- **How it works**: MCP server for Claude Code that transforms Claude into a UX designer. 92 ASCII wireframe patterns with psychology-informed design frameworks.
- **Input**: Natural language conversation with Claude Code
- **Output**: ASCII wireframes with markdown specs
- **Pricing**: Free tier (10 designs); Quarterly $49; Annual $149
- **Installation**: `npm install -g asciikit-mcp` (2-minute setup)
- **Features**: 5 workflows (quick design, flow mapping, exploration, app spec, build spec), accessibility standards
- **Relevance**: MEDIUM-HIGH -- works within Claude Code, generates ASCII matching BRD format

### 3.3 ASCIIFlow

- **URL**: https://asciiflow.com/
- **How it works**: Browser-based infinite canvas for creating/editing ASCII diagrams. Drag-and-draw interface.
- **Input**: Visual drawing on canvas (outputs ASCII text)
- **Output**: ASCII text, HTML
- **Pricing**: Free
- **Features**: Save to Google Drive, resize, freeform draw, export
- **Relevance**: LOW -- for creating ASCII art, not converting to visual mockups

---

## 4. Category 3: AI Text-to-Wireframe Generators

### 4.1 Google Stitch (formerly Galileo AI)

- **URL**: Available through Google Labs
- **How it works**: Google's AI UI design tool powered by Gemini. Accepts text descriptions, hand-drawn wireframes, or screenshots. Two modes: Standard (Gemini 2.5 Flash) and Experimental (Gemini 2.5 Pro).
- **Input**: Text prompts, uploaded images/sketches/screenshots
- **Output**: Interactive UI designs, HTML/CSS code, Figma export (one-click)
- **Pricing**: Completely free (Google Labs beta)
- **Features**: Light/dark theme toggle, color scheme customization, multi-screen prototypes, Figma integration
- **Quality**: Very high -- Gemini-powered, production-ready designs
- **Relevance**: HIGH -- paste BRD descriptions directly as prompts for free UI mockups

### 4.2 Figma AI / Figma Make

- **URL**: https://www.figma.com/solutions/ai-wireframe-generator/
- **How it works**: Figma's built-in AI generates wireframes and interactive prototypes from natural language. Figma Make (Jan 2026) generates complete interactive experiences.
- **Input**: Text prompts in natural language
- **Output**: Native Figma designs (fully editable), interactive prototypes
- **Pricing**: Free tier available; Professional $15/editor/month
- **Quality**: Industry-leading, native Figma ecosystem
- **Relevance**: HIGH -- paste BRD descriptions as prompts

### 4.3 Visily

- **URL**: https://www.visily.ai/
- **How it works**: AI-powered UI design with Text-to-Design, Screenshot-to-Wireframe, and drag-and-drop. Supports lo-fi and hi-fi.
- **Input**: Text prompts, screenshots, drag-and-drop
- **Output**: Editable UI designs, exportable assets
- **Pricing**: Free Starter (forever); Pro $11/user/month
- **Features**: 100+ templates, real-time collaboration, shared libraries, fidelity control
- **Relevance**: MEDIUM-HIGH -- good for non-designers

### 4.4 Uizard Autodesigner

- **URL**: https://uizard.io/
- **How it works**: Text-to-wireframe plus sketch-to-digital conversion. Autodesigner 2.0 with ChatGPT-style conversation.
- **Input**: Text descriptions, hand-drawn sketches, screenshots
- **Output**: Editable designs, interactive prototypes
- **Pricing**: Free plan (Autodesigner 1.5); Pro $12/user/month
- **Relevance**: MEDIUM

### 4.5 UX Pilot

- **URL**: https://uxpilot.ai/
- **How it works**: AI wireframing with text prompts, heatmap predictions, design review, source code generation.
- **Input**: Text prompts
- **Output**: Wireframes, hi-fi designs, source code, Figma export
- **Pricing**: Free (7 screens, 45 credits); Standard $14/month; Team $31/month/user
- **Features**: Predictive heatmaps, UX heuristic analysis, Figma plugin
- **Relevance**: MEDIUM

### 4.6 Banani

- **URL**: https://www.banani.co/
- **How it works**: Text-to-wireframe with AI, copy-paste to Figma
- **Input**: Text descriptions
- **Output**: Editable wireframes, Figma-compatible
- **Pricing**: Free credits available
- **Relevance**: MEDIUM

### 4.7 Miro AI Wireframe Generator

- **URL**: https://miro.com/ai/wireframe/
- **How it works**: Text-to-wireframe on Miro's collaborative whiteboard. Screenshot-to-wireframe conversion.
- **Input**: Text descriptions, screenshots, board elements
- **Output**: Editable wireframes on Miro board
- **Pricing**: Pro $11/user/month; Prototyping is paid add-on
- **Relevance**: MEDIUM -- good if team uses Miro

---

## 5. Category 4: Drawing/Sketch-to-Code Tools

### 5.1 tldraw "Make Real"

- **URL**: https://makereal.tldraw.com/
- **How it works**: Draw wireframe on canvas, click "Make Real" to generate working HTML/CSS/JS. Uses GPT-4 Vision.
- **Input**: Freehand drawings with text annotations
- **Output**: HTML, Tailwind CSS, JavaScript
- **Pricing**: Free (open source); requires OpenAI API key
- **Relevance**: LOW-MEDIUM -- requires drawing, not text input

### 5.2 Excalidraw (VS Code Extension)

- **URL**: https://marketplace.visualstudio.com/items?itemName=pomdtr.excalidraw-editor
- **How it works**: Freehand drawing inside VS Code. Creates `.excalidraw.png` or `.excalidraw.svg` with embedded editable source.
- **Input**: Visual drawing in VS Code
- **Output**: PNG, SVG (with embedded source)
- **Pricing**: Free
- **Relevance**: LOW-MEDIUM -- manual drawing alongside markdown docs

### 5.3 Eraser.io

- **URL**: https://www.eraser.io/
- **How it works**: AI co-pilot for technical design with diagram-as-code. Natural language to diagram code. Wireframe components included.
- **Input**: Natural language prompts, diagram code
- **Output**: PNG, SVG, PDF, Markdown
- **Pricing**: Free (3 files, 5 AI credits/month); Starter $10/user/month
- **Features**: GitHub integration for README diagrams, rough wireframe styling
- **Relevance**: MEDIUM

---

## 6. Workflow Recommendation

### For Make10000 Hours BRD Repository

```
RECOMMENDED WORKFLOW:

  Step 1: ASCII Wireframes (DONE)
  ┌────────────────────────────────────────────────────────┐
  │  UI-v1-make10000hours-mvp-screens.md                   │
  │  7 screen mockups in ASCII format                      │
  │  Located: technical-docs/                              │
  └──────────────────────────┬─────────────────────────────┘
                             │
                             ▼
  Step 2: Visual Mockups (CHOOSE ONE)
  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
  │ A: WireMD        │  │ B: Google Stitch │  │ C: Wyreframe     │
  │                  │  │                  │  │                  │
  │ Add component    │  │ Paste screen     │  │ Feed ASCII art   │
  │ syntax to .md    │  │ descriptions     │  │ from BRD files   │
  │ files            │  │ as AI prompts    │  │ directly         │
  │                  │  │                  │  │                  │
  │ Cost: Free       │  │ Cost: Free       │  │ Cost: Free       │
  │ Best: Integrated │  │ Best: Quality    │  │ Best: Direct     │
  └──────────────────┘  └──────────────────┘  └──────────────────┘
                             │
                             ▼
  Step 3: Production UI (Vibe Coding)
  ┌────────────────────────────────────────────────────────┐
  │  Claude + shadcn/ui + Next.js                          │
  │  Use visual mockups as reference for vibe coding       │
  └────────────────────────────────────────────────────────┘
```

### Quick Start Commands

```bash
# Option A: WireMD (Markdown → wireframe)
npm install -g wiremd
wiremd technical-docs/UI-v1-make10000hours-mvp-screens.md --watch --serve 3000

# Option B: Google Stitch
# Visit Google Labs → Stitch → paste screen descriptions from UI-v1 doc

# Option C: Wyreframe
# Visit https://wyreframe.studio/ → paste ASCII wireframes from UI-v1 doc
```

---

## Comparison Matrix

```
+==============================================================================+
|                    TOOL COMPARISON MATRIX                                     |
+==============================================================================+

┌──────────────┬────────┬────────────┬──────────┬────────────┬────────────────┐
│ Tool         │ Cost   │ Input      │ Output   │ VS Code    │ Relevance      │
├──────────────┼────────┼────────────┼──────────┼────────────┼────────────────┤
│ WireMD       │ Free   │ Markdown   │ HTML/JSX │ Extension  │ ★★★★★ Tier 1  │
│ Stitch       │ Free   │ Text/Image │ HTML/Fig │ No         │ ★★★★★ Tier 1  │
│ Wyreframe    │ Free   │ ASCII art  │ HTML/DOM │ No         │ ★★★★★ Tier 1  │
│ Figma AI     │ $15/mo │ Text       │ Figma    │ No         │ ★★★★☆ Tier 2  │
│ Visily       │ Free+  │ Text       │ Design   │ No         │ ★★★★☆ Tier 2  │
│ Wireweave    │ Free   │ DSL        │ HTML/SVG │ Extension  │ ★★★☆☆ Tier 2  │
│ AsciiKit     │ $49/q  │ NL+Claude  │ ASCII    │ MCP Server │ ★★★☆☆ Tier 3  │
│ TypMo        │ $39.99 │ Custom DSL │ Specs    │ No         │ ★★☆☆☆ Tier 3  │
│ Uizard       │ $12/mo │ Text/Sketch│ Design   │ No         │ ★★☆☆☆ Tier 3  │
│ tldraw       │ Free   │ Drawing    │ HTML/CSS │ No         │ ★☆☆☆☆ Tier 3  │
└──────────────┴────────┴────────────┴──────────┴────────────┴────────────────┘

IMPACT vs EFFORT:

                         HIGH QUALITY
                              ▲
                              │
    HIGH    ┌─────────────────┼─────────────────┐    LOW
    EFFORT  │  Figma AI       │  Stitch ★       │    EFFORT
            │  (learn Figma)  │  (paste text)   │
            │  Uizard         │  WireMD         │
            │                 │  (add syntax)   │
            ├─────────────────┼─────────────────┤
            │  TypMo          │  Wyreframe      │
            │  (new syntax)   │  (paste ASCII)  │
            └─────────────────┴─────────────────┘
                              │
                              ▼
                         LOW QUALITY

RECOMMENDATION: Start with Stitch (Quick Win) + WireMD (Integrated)
```

---

## Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale comparison | Completed |
| v1 | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | MVP vibe coding stack | Current |
| v1 | UI-v1-make10000hours-mvp-screens.md | MVP UI design & screens | Current |
| v1 | RESEARCH-v1-make10000hours-wireframe-tools.md | Wireframe tool research | Current |
