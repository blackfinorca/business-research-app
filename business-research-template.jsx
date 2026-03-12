import { useState, useMemo } from "react";

/*══════════════════════════════════════════════════════════════════════════════
DEEP RESEARCH ARCHITECTURE v3.2 — COMPREHENSION-FIRST + OPERATIONS DEPTH

CHANGES FROM v3.1:

- NEW SEC07B: Footprint & Operations Model (sites, operating philosophy, SEA presence)
- NEW SEC07C: How Manufacturing Works (ELI10 for top 3 product families, quality gates, supply chain)
- EXPANDED SEC04: AI & Digital in Operations (today's reality + stated ambitions)
- EXPANDED SEC11: LinkedIn Intelligence Framework (Talent = Tasks principle)
- NEW chapter: THE OPERATIONS (dedicated to footprint, manufacturing, and ops model)
- NEW comprehension gates for SEC07B and SEC07C
- NEW Source Registry Framework: mandatory appendix requiring all reports to include a complete, categorised, numbered list of every source consulted with live URLs
══════════════════════════════════════════════════════════════════════════════*/

const C = {
bg: "#F7F6F3", panel: "#FFFFFF", card: "#FFFFFF", cardHover: "#F3F2EF",
border: "#E7E5E0", borderActive: "#D6D2CA", text: "#37352F",
muted: "#787774", dim: "#9B9A97", white: "#191919",
ai: "#2563EB", user: "#7C3AED", doc: "#C77D1A", web: "#15803D",
verify: "#D9485F", cyan: "#0891B2", purple: "#8B5CF6",
lime: "#65A30D", orange: "#EA580C", gold: "#CA8A04",
// NEW — writing-layer color
write: "#2563EB",
};

/*══════════════════════════════════════════════════════════════════════════════
LAYER 1: WRITING PHILOSOPHY
This is the MOST IMPORTANT part of the architecture.
Every section must follow these rules BEFORE any verification check runs.
══════════════════════════════════════════════════════════════════════════════*/
const writingPhilosophy = {
id: "WPH",
name: "Writing & Comprehension Philosophy",
coreMandate: "Write for a smart generalist who knows nothing about this company or industry. They should never have to Google a term while reading.",
principles: [
{
id: "WP01",
name: "Explain Before You Measure",
rule: "Before presenting ANY metric, explain what the thing IS in plain language. Never lead with a number — lead with understanding.",
examples: {
fail: "Micron's HBM3E revenue reached ~$2B in Q4 FY2025, implying an ~$8B annualized run rate. HBM TAM is projected to reach $100B by 2028.",
pass: "Most people think of memory chips as a commodity — interchangeable parts inside your laptop. But a new type of memory called High Bandwidth Memory has changed that. HBM stacks dozens of memory chips vertically and connects them with microscopic wires punched through silicon, delivering 10x the speed of normal memory. This is the critical bottleneck for AI: without HBM, AI chips from Nvidia cannot function. Micron's HBM business has grown to roughly $8B in annual revenue — and the total market for this technology is expected to hit $100B by 2028.",
},
severity: "CRITICAL",
},
{
id: "WP02",
name: "One Idea Per Paragraph",
rule: "Each paragraph should carry exactly one idea. If you need a second idea, start a new paragraph. Dense paragraphs packed with multiple claims create cognitive overload.",
examples: {
fail: "FY2025 revenue was $37.4B (+49% YoY) with gross margins expanding 17pp to 41%. Q1 FY2026 reached $13.64B with 56.8% gross margin. Non-GAAP EPS of $4.78 represented 167% growth. Operating cash flow reached $8.41B and FCF hit $3.9B.",
pass: "Micron's revenue in fiscal 2025 reached a record $37.4 billion — nearly 50% higher than the year before. That kind of growth is almost unheard of for a company this large.\n\nProfitability improved just as dramatically. Gross margins expanded from 24% to 41%, meaning Micron kept 41 cents of every dollar of revenue after manufacturing costs.\n\nThe momentum has only accelerated. In the most recent quarter (Q1 FY2026), Micron posted $13.64 billion in revenue — another record — with margins climbing to 57%.",
},
severity: "CRITICAL",
},
{
id: "WP03",
name: "Analogies Over Acronyms",
rule: "When introducing an industry-specific concept, ALWAYS provide a real-world analogy or comparison before (or instead of) the technical term. If you must use an acronym, define it on first use AND explain why it matters.",
examples: {
fail: "Micron operates across DRAM, NAND, and NOR product categories. DRAM represented 77% of FY2025 revenue. The company serves CMBU, CDBU, MCBU, and AEBU segments.",
pass: "Micron makes two main types of memory chips. The first, called DRAM, is the working memory of a computer — think of it as a desk where your computer spreads out the files it's actively using. It's fast but temporary: turn off the power and everything disappears. This is Micron's core business, generating over three-quarters of its revenue.\n\nThe second type, called NAND flash, is permanent storage — the filing cabinet. It's slower than DRAM but keeps data even when the power goes off. This is what's inside the solid-state drives in your laptop and the data centers that power the internet.",
},
severity: "CRITICAL",
},
{
id: "WP04",
name: "Narrative Arc, Not Data Dump",
rule: "The document must tell a STORY with a beginning (the world before), middle (what changed), and end (where this company sits now and where it's going). Sections must flow into each other — not feel like independent Wikipedia articles stitched together.",
examples: {
fail: "Section 1: Company Overview. Section 2: Financial Snapshot. Section 3: Market Trends. Section 4: Competitive Landscape. [each section stands alone]",
pass: "The document opens by explaining what the company does in terms anyone can understand → then explains WHY that matters right now (the AI revolution has made memory chips the bottleneck) → then shows HOW MUCH the company has grown because of this shift → then asks WHO ELSE is competing for this opportunity → then reveals what the company is DOING to win → and finally asks WHAT COULD GO WRONG.",
},
severity: "CRITICAL",
},
{
id: "WP05",
name: "Progressive Disclosure",
rule: "Introduce complexity gradually. Start each section at a level a bright 16-year-old could follow, then layer in sophistication. The reader should feel like they're learning, never like they're drowning.",
examples: {
fail: "Micron's 1-beta DRAM and G8/G9 NAND nodes are ramping in high volume with 1-gamma DRAM pilot production using EUV lithography on track for CY2025 volume production.",
pass: "Every few years, chip manufacturers figure out how to make their circuits smaller, which means they can pack more memory into the same physical space — like going from a single-story house to a high-rise apartment building. Micron is currently one generation ahead of its roadmap (called '1-beta'), and is already testing the next generation ('1-gamma') which uses a cutting-edge manufacturing technique called extreme ultraviolet lithography — essentially using light with wavelengths so tiny they can carve features smaller than a virus.",
},
severity: "HIGH",
},
{
id: "WP06",
name: "Human Stakes Over Financial Abstractions",
rule: "Whenever possible, connect business metrics to real-world human impact. 'Revenue grew 49%' means nothing emotionally. 'Every time someone asks ChatGPT a question, Micron's chips are doing the remembering' creates understanding.",
examples: {
fail: "The global HBM TAM is projected to reach $100B by 2028, representing a ~40% CAGR from $35B in 2025.",
pass: "Every time someone uses ChatGPT, generates an AI image, or asks a self-driving car to navigate — the AI chip doing the thinking needs memory chips doing the remembering. That demand is so intense that the market for this specialized memory is expected to nearly triple in three years, from $35 billion today to $100 billion by 2028.",
},
severity: "HIGH",
},
{
id: "WP07",
name: "White Space Is A Feature",
rule: "Short paragraphs, breathing room between ideas, and deliberate pacing are not wasted space — they are comprehension tools. A 15-page document the reader finishes is worth more than a 30-page document they abandon at page 6.",
examples: {
fail: "[Dense wall of text with 8+ sentences per paragraph, data-packed sentences averaging 30+ words]",
pass: "[Paragraphs of 2-4 sentences. Key numbers in their own callout boxes. Transition sentences that tell the reader what's coming next and why it matters.]",
},
severity: "HIGH",
},
{
id: "WP08",
name: "The Dinner Test",
rule: "Every section should pass this test: 'Could I explain this to a smart friend over dinner without them losing interest or getting confused?' If not, rewrite it.",
examples: {
fail: "The company operates through CMBU, CDBU, MCBU, and AEBU segments serving data center, PC, graphics, networking, automotive, industrial, and consumer embedded markets.",
pass: "Micron organizes itself around the places its chips end up: cloud data centers (the big one), laptops and phones, and cars and industrial machines. The cloud business alone — selling memory to the companies that run AI — now accounts for nearly 40% of all revenue.",
},
severity: "CRITICAL",
},
],
};

/*══════════════════════════════════════════════════════════════════════════════
LAYER 2: COMPREHENSION GATES
Before moving from one section to the next, the reader must be able to
answer these questions. If the writing doesn't enable this, rewrite.
══════════════════════════════════════════════════════════════════════════════*/
const comprehensionGates = [
{
afterSection: "SEC01",
readerShouldBeAbleTo: [
"Explain in one sentence what this company does",
"Name the industry it operates in",
"Understand WHY we are researching it right now",
],
},
{
afterSection: "SEC02",
readerShouldBeAbleTo: [
"Explain the core problem or need this company addresses — in their own words",
"Understand why this problem matters (who cares, how much, why now)",
"See why this is a BUSINESS opportunity, not just a technical curiosity",
],
},
{
afterSection: "SEC03",
readerShouldBeAbleTo: [
"State the company's approximate revenue and whether it's growing or shrinking",
"Understand if the company is profitable and the trajectory",
"Have a sense of scale — how big is this company relative to things they know",
],
},
{
afterSection: "SEC04",
readerShouldBeAbleTo: [
"Name 3-5 industry trends reshaping this market",
"For each trend, know whether this company is ahead, in-line, or behind",
"Understand which trends create the biggest opportunity or risk",
],
},
{
afterSection: "SEC05",
readerShouldBeAbleTo: [
"Name the 2-3 main competitors and how they differ",
"Understand what makes THIS company hard to compete with",
"Grasp the market structure — is it a monopoly, oligopoly, or fragmented?",
],
},
{
afterSection: "SEC06",
readerShouldBeAbleTo: [
"Describe what the company actually sells — in plain language",
"Understand how the product creates ongoing revenue (not just one-time sales)",
"See the connection between products and the trends/opportunities from earlier sections",
],
},
{
afterSection: "SEC07",
readerShouldBeAbleTo: [
"Understand who buys from this company and why",
"Know whether revenue is concentrated or diversified across customers",
"Understand how the product reaches the end customer",
],
},
{
afterSection: "SEC07B",
readerShouldBeAbleTo: [
"Draw a rough map of where this company operates and what each site does",
"Explain the operating model in plain language — mass production or custom? Vertically integrated or assembled?",
"Identify whether the company has a Southeast Asia presence and what role it plays",
],
},
{
afterSection: "SEC07C",
readerShouldBeAbleTo: [
"For the top 3 product families: explain at a basic level what goes in, what happens, and what comes out",
"Name the critical quality gates in the manufacturing process",
"Identify the 2-3 biggest supply chain sensitivities or vulnerabilities",
],
},
{
afterSection: "SEC08",
readerShouldBeAbleTo: [
"Know who runs the company and whether that's a strength or concern",
"Have a sense of the company's culture and workforce",
],
},
{
afterSection: "SEC09",
readerShouldBeAbleTo: [
"Articulate the company's 3-5 strategic priorities",
"Understand why this company will keep growing (or won't)",
"See the revenue sustainability logic",
],
},
{
afterSection: "SEC10",
readerShouldBeAbleTo: [
"Name the top 3 risks to this company",
"Understand which risks are within the company's control and which aren't",
],
},
{
afterSection: "SEC11",
readerShouldBeAbleTo: [
"Identify where our firm could help this company",
"Connect our capabilities to their needs",
],
},
];

/*══════════════════════════════════════════════════════════════════════════════
LAYER 3: VERIFICATION QUALITY FRAMEWORK
These checks run AFTER the writing is clear and comprehensible.
Inspired by high-quality research outputs — NOT specific to any one company.

KEY CHANGE FROM v3: Verification now SUPPORTS readability rather than
competing with it. The "Specificity Test" now says "be specific WHERE IT
HELPS UNDERSTANDING" rather than "every claim needs a number."
══════════════════════════════════════════════════════════════════════════════*/
const verificationFramework = {
id: "VQF",
name: "Verification Quality Framework",
description: "Accuracy and rigor checks that run AFTER the Writing Philosophy is satisfied. A perfectly verified but unreadable document still fails.",
checks: [
{
id: "VQ01",
name: "Grounded Specificity",
rule: "Key claims should include specific numbers, names, or dates — BUT only where the specificity HELPS the reader understand. Don't spray numbers for the sake of rigor.",
examples: {
fail: "Revenue was $37,378M (+48.85% YoY) | TTM $42,312M | Q1 FY26 $13,640M (+56.6% YoY, +20.5% QoQ)",
pass: "Revenue nearly doubled in two years, reaching a record $37.4 billion in fiscal 2025. The most recent quarter came in even stronger at $13.6 billion.",
},
severity: "HIGH",
},
{
id: "VQ02",
name: "Recency",
rule: "Financial data must reflect the most recent fiscal year and quarter. But present it in context, not as a data ticker.",
examples: {
fail: "FY2022: $30.8B, FY2023: $15.5B, FY2024: $25.1B, FY2025: $37.4B",
pass: "The company's revenue history tells a dramatic story: a brutal $15.5 billion trough in FY2023 — when memory prices collapsed industry-wide — followed by an extraordinary recovery to $37.4 billion in FY2025, nearly doubling in two years.",
},
severity: "HIGH",
},
{
id: "VQ03",
name: "So-What Test",
rule: "Every data point must answer 'so what?' — why should the reader care about this number?",
examples: {
fail: "Gross margins expanded 17 percentage points to 41%.",
pass: "Gross margins jumped from 24% to 41% — meaning Micron went from keeping 24 cents of every revenue dollar to keeping 41 cents. That swing represents billions in additional profit flowing directly to the bottom line.",
},
severity: "CRITICAL",
},
{
id: "VQ04",
name: "Competitive Context",
rule: "Company metrics should be compared to competitors or industry benchmarks — but make the comparison intuitive, not just side-by-side numbers.",
examples: {
fail: "Micron: 25% DRAM share. Samsung: 34%. SK Hynix: 36%.",
pass: "The memory chip market is controlled by just three companies — Samsung, SK Hynix, and Micron — who together make roughly 95% of all DRAM on Earth. Micron is the smallest of the three, but it's the only one based in the United States, which gives it a unique strategic position in an era of technology nationalism.",
},
severity: "HIGH",
},
{
id: "VQ05",
name: "Source Confidence",
rule: "Key claims should be traceable to specific sources (10-K, earnings call, industry report). But don't clutter the prose with source citations — use a sources section at the end.",
examples: {
fail: "Per the Q1 FY2026 10-Q filed 12/18/2025, revenue from one customer was 17% and 13% of total revenue (primarily CMBU).",
pass: "One customer — almost certainly Nvidia, given the segment breakdown — now accounts for 17% of all revenue, up from 13% a year ago. That's both a vote of confidence in Micron's technology and a concentration risk worth watching.",
},
severity: "HIGH",
},
{
id: "VQ06",
name: "Narrative Thread",
rule: "Each section must connect to the overall thesis. No orphan sections. Transition sentences should explicitly link what the reader just learned to what comes next.",
examples: {
fail: "[Section ends] ... [New section starts with completely new topic]",
pass: "Now that we understand what Micron makes and why AI has made it essential, the natural question is: how much money is this actually generating? The financial picture is remarkable.",
},
severity: "CRITICAL",
},
{
id: "VQ07",
name: "Revenue Layers",
rule: "Show how a single customer relationship generates multiple revenue streams over time — not just the initial sale.",
examples: {
fail: "The company sells memory chips to data centers.",
pass: "A single hyperscaler relationship generates revenue at multiple layers: the initial chip sale, then ongoing supply contracts as their infrastructure scales, premium pricing for cutting-edge products like HBM that competitors can't yet supply, and technology co-development partnerships that deepen switching costs.",
},
severity: "MEDIUM",
},
{
id: "VQ08",
name: "Key Insight Lead",
rule: "Every section opens with a plain-language takeaway that gives the reader the punchline BEFORE the supporting detail.",
examples: {
fail: "[Section starts with background or history]",
pass: "The short version: Micron is one of only three companies on Earth that can make the memory chips that AI needs — and it's the only one based in America. That fact alone shapes everything that follows.",
},
severity: "CRITICAL",
},
{
id: "VQ09",
name: "Quantified Moats",
rule: "Competitive advantages should be supported by evidence — but explained in terms of what they MEAN, not just what they measure.",
examples: {
fail: "Speed Queen = #1 NPS in category | >200K connected machines | 115+ year brand heritage",
pass: "The company's advantage is hard to replicate for a simple reason: it has 8 million machines already installed in laundromats, hotels, and hospitals around the world. Every one of those machines will eventually need parts, service, and replacement — and the company that made the original machine has an enormous advantage in winning that follow-on business.",
},
severity: "HIGH",
},
{
id: "VQ10",
name: "Forward Anchor",
rule: "Backward-looking metrics should be paired with where the company is headed — giving the reader a sense of trajectory, not just a snapshot.",
examples: {
fail: "FY2025 revenue was $37.4B.",
pass: "FY2025 revenue hit $37.4 billion, but the trajectory tells a bigger story: Q2 FY2026 guidance of $18.7 billion implies an annualized run rate above $70 billion — nearly doubling again within a year.",
},
severity: "MEDIUM",
},
],
};

/*══════════════════════════════════════════════════════════════════════════════
LAYER 4: DOCUMENT SECTIONS
Each section has:

- writingGuidance: HOW to write this section (tone, approach, pacing)
- comprehensionGate: what the reader should understand after reading
- subSections with research questions and topics
- hardlineDocs: minimum source documents
- verificationChecks: which VQ checks apply
══════════════════════════════════════════════════════════════════════════════*/
const docSections = [
{
id: "SEC01",
title: "What This Company Does",
chapter: "THE STORY",
emoji: "🏷️",
purpose: "In 60 seconds, the reader should know: what does this company do, how big is it, and why are we looking at it right now?",
writingGuidance: {
tone: "Confident, clear, conversational. Like a well-prepared colleague briefing you before a meeting.",
approach: "Open with a single sentence that explains the company to someone who has never heard of it. NO jargon in the first paragraph. Build outward from there.",
pacing: "Company identity in 2-3 sentences → one-paragraph thesis → headline metrics in a visual callout box → engagement context.",
avoid: "Do NOT lead with stock ticker, GICS classification, or legal entity name. Lead with what they DO.",
},
subSections: [
{
name: "The One-Sentence Explanation",
topicsAddressed: ["What the company does in plain language", "Industry it operates in", "Why it matters"],
questions: [
{ q: "How would you explain what this company does to a smart friend who has never heard of it?", source: "Synthesis — not a single source", fallback: "Company 'About' page + 10-K Item 1" },
{ q: "What is the company's founding story and how old is it?", source: "Company website / Wikipedia", fallback: "10-K" },
{ q: "What is the simplest way to describe the industry they operate in?", source: "Synthesis", fallback: "Industry overview reports" },
],
},
{
name: "Scale & Identity",
topicsAddressed: ["Revenue scale", "Employee count", "HQ & geography", "Market cap", "CEO", "Key brands"],
questions: [
{ q: "What is the most recent annual revenue and is it growing or shrinking?", source: "10-K / earnings release", fallback: "Yahoo Finance" },
{ q: "How many people work here and where are they?", source: "10-K Human Capital section", fallback: "LinkedIn" },
{ q: "Who runs the company and what's their background — in one sentence?", source: "Proxy statement", fallback: "LinkedIn / company bio" },
{ q: "What brands does the consumer know this company by (if any)?", source: "Company website", fallback: "Product marketing" },
],
},
{
name: "Why Now?",
topicsAddressed: ["Engagement context", "Catalyst or inflection point", "Audience for this document"],
questions: [
{ q: "What is happening RIGHT NOW that makes this company worth researching?", source: "Recent press releases + earnings", fallback: "News search" },
{ q: "What is the engagement context — pre-sales, due diligence, active project?", source: "USER INPUT REQUIRED", cantWebSearch: true },
{ q: "Who will read this document and what do they need to walk away knowing?", source: "USER INPUT REQUIRED", cantWebSearch: true },
],
},
],
hardlineDocs: [
{ doc: "Most recent annual report or 10-K", why: "Foundation for all company data", critical: true },
{ doc: "Any prior engagement materials involving this company", why: "Ensures continuity", critical: false },
],
verificationChecks: ["VQ01", "VQ08"],
},
{
id: "SEC02",
title: "The Problem Worth Solving",
chapter: "THE STORY",
emoji: "🔬",
purpose: "Educate the reader on the PROBLEM or NEED this company addresses. This is the section that makes consulting research valuable — anyone can pull financials, but explaining WHY the industry exists requires real understanding.",
writingGuidance: {
tone: "Educational, patient, curious. Like a documentary narrator explaining something fascinating.",
approach: "Start with the human need or real-world problem. Use analogies. Build from simple to complex. If the company makes semiconductor memory, DON'T start with 'DRAM is a volatile semiconductor device' — start with 'Every time you open an app on your phone, a memory chip is doing the work.'",
pacing: "Real-world hook (1 paragraph) → What the problem/need IS in plain language (2-3 paragraphs) → Why it's getting bigger or more urgent (1-2 paragraphs) → How big the market is (1 paragraph, with context).",
avoid: "Do NOT start with market size or TAM. Do NOT use unexplained acronyms. Do NOT assume the reader knows the industry.",
},
topicAdaptive: true,
topicBranches: [
{ industry: "Healthcare / MedTech", questionThemes: ["The human condition being treated", "Why it matters to patients", "How treatment works today", "What's still broken"] },
{ industry: "Industrial / Manufacturing", questionThemes: ["The operational need", "Who depends on this and why", "What happens without it", "Why demand is steady or growing"] },
{ industry: "Semiconductor / Deep Tech", questionThemes: ["What the technology does in plain English", "What depends on it in daily life", "Why demand is changing", "Why it's hard to make"] },
{ industry: "Consumer / Retail", questionThemes: ["The human desire or need", "Who buys this and why", "How buying behavior is changing", "What makes this market interesting"] },
{ industry: "Energy / Resources", questionThemes: ["What energy source this involves", "Why the world needs it", "What's changing about demand", "The transition question"] },
],
subSections: [
{
name: "The Human Hook",
topicsAddressed: ["Real-world problem or need", "Why it matters to actual people or organizations", "The 'aha moment' that makes the reader care"],
questions: [
{ q: "What real-world activity or human need does this company ultimately serve?", source: "Synthesis from company mission + industry context", fallback: "Company website" },
{ q: "What happens in the real world if this product or service didn't exist?", source: "Industry education materials", fallback: "10-K Item 1" },
{ q: "What's an analogy that makes this instantly understandable?", source: "Creative synthesis", fallback: "Industry explainers" },
],
},
{
name: "Why It's Growing",
topicsAddressed: ["Demand drivers", "Structural tailwinds", "Market size in context", "Why now — what changed"],
questions: [
{ q: "What is driving demand for this product/service — and is that driver getting stronger or weaker?", source: "Industry reports + 10-K", fallback: "Market research (Gartner, McKinsey)" },
{ q: "How big is the market — expressed in a way that creates intuition, not just a number?", source: "Market research databases", fallback: "Company IR materials" },
{ q: "What recent event or trend has made this market more important than it was 5 years ago?", source: "News + earnings calls + industry analysis", fallback: "Google Scholar" },
{ q: "What are the current solutions and what are their limitations?", source: "Industry landscape reviews", fallback: "Company competitive positioning" },
],
},
],
hardlineDocs: [
{ doc: "Company 10-K (Item 1 — Business Description)", why: "The company's own explanation of what it does", critical: true },
{ doc: "Industry overview or market report", why: "Context for market size and growth", critical: false },
],
verificationChecks: ["VQ03", "VQ06", "VQ08"],
},
{
id: "SEC03",
title: "The Money: How Big and How Fast",
chapter: "THE NUMBERS",
emoji: "📊",
purpose: "Give the reader an intuitive sense of the company's financial scale, trajectory, and health. NOT a financial model — a narrative about money.",
writingGuidance: {
tone: "Clear, contextual, narrative. Treat numbers as characters in a story, not data points in a spreadsheet.",
approach: "Lead with the TRAJECTORY (growing/shrinking/recovering) before the absolute numbers. Compare to things the reader knows ('roughly the size of...', 'that's like adding a Fortune 500 company's worth of revenue in one year'). Use ONE clean data table for reference — the prose should tell the story.",
pacing: "Revenue story arc (1-2 paragraphs) → Profitability narrative (1 paragraph) → Most recent quarter as proof point (1 paragraph) → Reference table for detail → Where the money comes from — segments explained (2 paragraphs) → Balance sheet health in plain language (1 paragraph).",
avoid: "Do NOT present more than one table. Do NOT pack multiple financial metrics into a single sentence. Do NOT use financial jargon without immediate explanation (e.g. 'EBITDA' should be explained or avoided entirely).",
},
subSections: [
{
name: "The Revenue Story",
topicsAddressed: ["Revenue trend (3-5 years)", "Growth rate in context", "Most recent quarter", "Revenue by segment — explained", "Revenue by geography"],
questions: [
{ q: "What is the 3-5 year revenue trend, and what's the STORY behind those numbers?", source: "10-K Income Statement", fallback: "Yahoo Finance" },
{ q: "What is the most recent quarterly revenue and what does it signal about momentum?", source: "Latest earnings release", fallback: "10-Q" },
{ q: "Where does the revenue come from — by business line, explained in plain language?", source: "10-K Segment Reporting", fallback: "Investor presentation" },
{ q: "Where does the revenue come from geographically?", source: "10-K Geographic Revenue note", fallback: "Annual report" },
],
},
{
name: "Profitability & Health",
topicsAddressed: ["Gross margin trend — explained", "Net income trajectory", "Cash position", "Capital intensity", "Key metric unique to this company"],
questions: [
{ q: "Is the company profitable, and is profitability improving or declining?", source: "10-K + earnings release", fallback: "Yahoo Finance" },
{ q: "How cash-rich or cash-constrained is the company?", source: "Balance sheet", fallback: "Earnings call CFO commentary" },
{ q: "How capital-intensive is this business — does it need to spend heavily to grow?", source: "Cash flow statement", fallback: "Earnings press release" },
{ q: "What is the one operational metric that best captures this company's momentum?", source: "Company KPIs / Earnings call", fallback: "Investor presentation" },
],
},
],
hardlineDocs: [
{ doc: "Most recent 10-K AND most recent 10-Q or earnings release", why: "Both annual and quarterly data must be current", critical: true },
{ doc: "Analyst reports if available", why: "Forward estimates and peer context", critical: false },
],
verificationChecks: ["VQ01", "VQ02", "VQ03", "VQ10"],
},
{
id: "SEC04",
title: "The Winds of Change: Industry Trends",
chapter: "THE LANDSCAPE",
emoji: "📈",
purpose: "What forces are reshaping this industry? And crucially: is this company sailing WITH or AGAINST those winds?",
writingGuidance: {
tone: "Forward-looking, analytical, clear. Like a strategy partner explaining what's shifting in the world.",
approach: "For each trend, follow this pattern: name it in plain English → explain what's changing → quantify how fast → show what THIS company is doing about it → verdict (leading, keeping pace, or behind). Use the 'Old World → New World' framing to make each trend intuitive.",
pacing: "Trend overview (1 paragraph naming all 5-7 trends) → Each trend gets its own mini-section (2-3 paragraphs each) → Summary verdict table.",
avoid: "Do NOT just list trends without connecting to the company. Do NOT present trends as abstract forces — always ground them in specific company actions.",
},
subSections: [
{
name: "Trend Identification & Explanation",
topicsAddressed: ["5-7 macro trends reshaping the industry", "Old way vs new way for each", "Quantified evidence where helpful", "Recent accelerants"],
questions: [
{ q: "What are the 5-7 forces most significantly reshaping this industry right now?", source: "Industry reports (Gartner, McKinsey, BCG)", fallback: "Google Scholar" },
{ q: "For each trend: what was the old way, and what is the new way? (simple framing)", source: "Industry analysis + company positioning", fallback: "Analyst reports" },
{ q: "What recent events have accelerated these trends?", source: "News + regulatory announcements", fallback: "Industry newsletters" },
],
},
{
name: "Company Position vs Each Trend",
topicsAddressed: ["Leading / Keeping Pace / Behind for each", "Specific evidence of positioning", "Biggest opportunity and risk trends"],
questions: [
{ q: "For each trend: what specific actions has this company taken to position itself?", source: "Press releases + earnings call + 8-K filings", fallback: "News search" },
{ q: "Where is the company LEADING, and what evidence proves it?", source: "Cross-reference capabilities with trend requirements", fallback: "Analyst commentary" },
{ q: "Where is the company BEHIND, and what's the risk if they don't catch up?", source: "Competitive analysis", fallback: "Analyst risk commentary" },
],
},
{
name: "AI & Digital Ambitions in Operations",
topicsAddressed: ["AI in operations TODAY — concrete examples with maturity signals", "AI ambitions — stated goals and target outcomes", "Digital twin / Industry 4.0 / smart manufacturing initiatives", "Data and analytics infrastructure maturity", "Gap between ambition and current state"],
questions: [
{ q: "What concrete examples exist of AI being used in this company's OPERATIONS today (not products — operations)? Think: predictive maintenance, demand forecasting, quality inspection, supply chain optimization, digital twins.", source: "Earnings call operations commentary + press releases + company technology pages", fallback: "News search + industry reports" },
{ q: "What is the maturity level of AI adoption in operations? (Early pilot / scaling / embedded) What signals tell us this? (If not disclosed, say so.)", source: "Sustainability/ESG reports + analyst commentary + conference presentations", fallback: "LinkedIn job descriptions for AI/data roles" },
{ q: "What has the company STATED it wants to achieve with AI/digital in operations? Are there specific goals, timelines, or investment commitments?", source: "Investor Day / Strategy Day + CEO/CTO commentary + annual report", fallback: "Press releases + news search" },
{ q: "What enabling infrastructure is in place — cloud platform, data lakes, MES systems, ERP modernization, IoT sensor networks?", source: "LinkedIn job descriptions + technology partner announcements + conference talks", fallback: "Industry analysis" },
{ q: "What is the GAP between stated AI ambitions and apparent current capabilities? Where would external help accelerate progress?", source: "Synthesis of ambitions vs evidence of current state", fallback: "Cross-reference with hiring data from SEC11" },
],
},
],
hardlineDocs: [
{ doc: "Industry reports from Gartner, McKinsey, BCG, or equivalent", why: "Best trend analysis is behind paywalls", critical: true },
{ doc: "Company Investor Day or Strategy Day presentation", why: "How the company frames its own positioning", critical: false },
],
verificationChecks: ["VQ03", "VQ04", "VQ06", "VQ08"],
},
{
id: "SEC05",
title: "The Competition: Who Else Plays Here",
chapter: "THE LANDSCAPE",
emoji: "⚔️",
purpose: "Who are the main competitors, how do they differ, and what makes THIS company hard to replace?",
writingGuidance: {
tone: "Analytical, fair, insightful. Give competitors credit where due — the reader will trust you more.",
approach: "Open with market structure (monopoly / oligopoly / fragmented — explain which). Then profile each major competitor in 1-2 paragraphs, focusing on their PERSONALITY (what makes them different), not just their revenue. Close with this company's defensibility — what would a competitor need to replicate to take their position?",
pacing: "Market structure overview (1 paragraph) → Competitor profiles (1-2 paragraphs each, 3-5 competitors) → This company's moats explained in plain language (2-3 paragraphs).",
avoid: "Do NOT present a competitor table with 15 columns. Do NOT reduce competitors to revenue numbers. Give them a narrative identity.",
},
subSections: [
{
name: "Market Structure & Competitor Profiles",
topicsAddressed: ["Market concentration", "Top 3-5 competitors with narrative profiles", "Each competitor's personality and weakness"],
questions: [
{ q: "Is this market controlled by a few giants or fragmented across many players?", source: "Market share reports", fallback: "Analyst estimates" },
{ q: "Who are the top 3-5 competitors and what is DISTINCTIVE about each one?", source: "Competitor 10-K filings + analyst reports", fallback: "Industry analysis" },
{ q: "What is each competitor's biggest strength and biggest vulnerability?", source: "Analyst reports + competitive intelligence", fallback: "G2/Gartner peer reviews" },
],
},
{
name: "Why This Company Is Hard to Replace",
topicsAddressed: ["Competitive moats — explained, not just listed", "Switching costs", "Network effects or scale advantages", "Brand or technology differentiation"],
questions: [
{ q: "If a competitor wanted to take this company's market position, what would they need to build or acquire?", source: "Competitive analysis synthesis", fallback: "10-K competitive advantage section" },
{ q: "What keeps customers from switching to a competitor?", source: "Industry analysis + contract structure", fallback: "Earnings call retention commentary" },
{ q: "What quantified evidence supports these competitive advantages?", source: "Company metrics + third-party data", fallback: "Analyst reports" },
],
},
],
hardlineDocs: [
{ doc: "Competitor annual reports or 10-K filings (top 2-3)", why: "Definitive comparison data", critical: true },
{ doc: "Industry market share reports", why: "Authoritative share data", critical: false },
],
verificationChecks: ["VQ04", "VQ08", "VQ09"],
},
{
id: "SEC06",
title: "What They Sell and How They Make Money",
chapter: "THE BUSINESS",
emoji: "🔧",
purpose: "Explain the product portfolio and revenue model in terms the reader can visualize. Connect products back to the problem from Section 2.",
writingGuidance: {
tone: "Concrete, visual, practical. Help the reader SEE the products and FEEL the business model.",
approach: "Start by connecting back to the problem: 'We said earlier that [problem] — here's how [company] actually solves it.' Explain products in categories the reader can visualize. Then show the revenue model: how does a single customer generate money over time? Use the razor-and-blade analogy if applicable.",
pacing: "Connection to problem (1 paragraph) → Product categories explained simply (2-3 paragraphs) → Revenue model: how money flows from customers to the company over time (2 paragraphs) → Digital/software layer if relevant (1-2 paragraphs).",
avoid: "Do NOT list every product SKU. Do NOT use internal product codes without explanation. Focus on categories and the LOGIC of the portfolio.",
},
subSections: [
{
name: "Products & Services — Explained",
topicsAddressed: ["Product categories in plain language", "What each category does and who uses it", "Flagship products", "Pricing model", "Recent launches"],
questions: [
{ q: "What are the 3-5 major product categories, explained for a non-expert?", source: "Company products page + 10-K", fallback: "Investor presentation" },
{ q: "What is the company's most important product right now and why?", source: "Earnings call CEO commentary", fallback: "Revenue concentration data" },
{ q: "How are products priced — one-time purchase, subscription, or something else?", source: "Product pricing / 10-K", fallback: "Earnings call pricing commentary" },
],
},
{
name: "The Revenue Engine",
topicsAddressed: ["How a customer relationship generates revenue over time", "Recurring revenue %", "Replacement/upgrade cycles", "Cross-sell / upsell dynamics", "Digital ecosystem if relevant"],
questions: [
{ q: "After the first sale, how does this company keep earning money from the same customer?", source: "Revenue segment analysis", fallback: "Earnings call commentary" },
{ q: "What % of revenue is recurring vs one-time?", source: "10-K revenue breakdown", fallback: "Segment data" },
{ q: "Is there a software/digital layer that creates stickiness or switching costs?", source: "Company platform pages", fallback: "Earnings call tech commentary" },
],
},
],
hardlineDocs: [
{ doc: "Company investor presentation (product section)", why: "Best visual overview of portfolio", critical: true },
{ doc: "Product catalogs or spec sheets if relevant", why: "Detail beyond what's public", critical: false },
],
verificationChecks: ["VQ03", "VQ06", "VQ07", "VQ08"],
},
{
id: "SEC07",
title: "Who Buys and Why",
chapter: "THE BUSINESS",
emoji: "👥",
purpose: "Who are this company's customers, how concentrated is the customer base, and what drives their purchasing decisions?",
writingGuidance: {
tone: "Practical, ground-level. Help the reader picture the actual buyer and how the sale happens.",
approach: "Paint a portrait of the typical customer — not a demographic profile, but a PERSON with a need. Then show concentration risk, sales cycle, and channel strategy.",
pacing: "Customer portrait (1-2 paragraphs) → Customer concentration and key accounts (1 paragraph) → Sales cycle and decision process (1 paragraph) → Channel and distribution (1-2 paragraphs).",
avoid: "Do NOT present customers as abstract market segments. Make them real. Do NOT bury concentration risk — surface it clearly.",
},
subSections: [
{
name: "Customer Portrait & Concentration",
topicsAddressed: ["Primary buyers and what drives their decisions", "Customer concentration risk", "Key accounts and relationships", "Sales cycle length", "Channel strategy (direct vs distributor vs retail)"],
questions: [
{ q: "Who is the typical buyer and what drives their purchasing decision?", source: "10-K customer discussion", fallback: "Industry buying process studies" },
{ q: "Is revenue concentrated in a few big customers, or spread across many?", source: "10-K customer concentration disclosure", fallback: "Revenue segment analysis" },
{ q: "How long does it take to win a new customer, and what does the sales cycle look like?", source: "Earnings call pipeline commentary", fallback: "Industry benchmarks" },
{ q: "How do products reach end customers — direct, distributors, retail, or a mix?", source: "10-K distribution discussion", fallback: "Channel partner pages" },
],
},
],
hardlineDocs: [
{ doc: "10-K (Customer discussion, revenue concentration)", why: "Definitive customer data", critical: true },
],
verificationChecks: ["VQ05", "VQ06", "VQ08"],
},
{
id: "SEC07B",
title: "Footprint & How the Company Operates",
chapter: "THE OPERATIONS",
emoji: "🏭",
purpose: "Give the reader a mental map of WHERE this company operates and HOW it actually works. Not a list of addresses — a picture of the operating philosophy.",
writingGuidance: {
tone: "Clear, spatial, visual. Help the reader see the global map and understand the operating logic.",
approach: "Start with a 'world map' view: which countries, what function each site performs (R&D vs manufacturing vs assembly vs service). Then explain the OPERATING PHILOSOPHY in plain language: is this high-volume mass production or low-volume custom work? How does testing and qualification work? Use analogies to make the ops model intuitive.",
pacing: "Global footprint overview — map in words (1-2 paragraphs) → Each major site: what it does and why it's there (1 paragraph each, 3-5 sites) → Southeast Asia presence specifically (1 paragraph) → Operating model philosophy in plain language (2-3 paragraphs) → Testing/qualification approach (1 paragraph).",
avoid: "Do NOT just list addresses. Every site must have a WHY — why is this function HERE? Do NOT use manufacturing jargon without explanation. 'High-mix low-volume' needs to be translated: 'many different products in smaller batches, like a restaurant kitchen vs a factory assembly line.'",
},
subSections: [
{
name: "Global Footprint: Where and Why",
topicsAddressed: ["Sites/countries mapped to function (R&D, manufacturing, assembly, service, HQ)", "Southeast Asia presence and role", "Why each location was chosen", "Recent expansions or contractions", "Contract manufacturing vs in-house"],
questions: [
{ q: "What is the company's global site map? For each major location: where is it, what does it do (R&D, manufacturing, assembly, service), and how many people work there?", source: "10-K Item 2 (Properties) + company website", fallback: "Annual report + news search" },
{ q: "Does the company have a presence in Southeast Asia? If so, what functions are performed there and why?", source: "10-K + press releases + company website", fallback: "News search for facility announcements" },
{ q: "Which locations have been recently expanded, added, or closed — and what does that signal about strategic direction?", source: "Press releases + 8-K filings + news", fallback: "LinkedIn location analysis" },
{ q: "What is done in-house vs outsourced to contract manufacturers? Who are the key manufacturing partners?", source: "10-K supply chain discussion", fallback: "Industry analysis" },
],
},
{
name: "Operating Model Philosophy",
topicsAddressed: ["High-mix/low-volume vs mass production", "Customization level", "Vertical integration level", "Testing/qualification/quality gates", "Capital intensity"],
questions: [
{ q: "In simple terms, how does this company operate? Is it mass production (millions of identical units) or more like custom/batch manufacturing (many variants, smaller runs)?", source: "10-K manufacturing discussion + earnings call", fallback: "Industry analysis" },
{ q: "How vertically integrated is the company — does it control the whole process or assemble from components made by others?", source: "10-K Items 1 and 2", fallback: "Industry standard value chain" },
{ q: "How does the company test and qualify its products before shipping? Are there regulatory approvals required?", source: "10-K quality/regulatory discussion", fallback: "Industry certification requirements" },
{ q: "How capital-intensive is the manufacturing operation? What does a typical factory investment look like?", source: "Cash flow statement + CapEx discussion", fallback: "Earnings call commentary" },
],
},
],
hardlineDocs: [
{ doc: "10-K (Items 1 and 2 — Business Description and Properties)", why: "Definitive site and operations data", critical: true },
{ doc: "Company facility/manufacturing pages on website", why: "Visual context for operations", critical: false },
],
verificationChecks: ["VQ01", "VQ03", "VQ06", "VQ08"],
},
{
id: "SEC07C",
title: "How Manufacturing Actually Works",
chapter: "THE OPERATIONS",
emoji: "⚙️",
purpose: "For the top 3 product families or service lines, explain what goes in, what happens, and what comes out. This is where consulting value lives — you can't identify operational improvement opportunities if you don't understand how the thing is made.",
writingGuidance: {
tone: "Educational, concrete, patient. This is the section where the reader learns HOW things work, not just WHAT the company sells.",
approach: "For each of the top 3 product families (by revenue or strategic importance): start with the 'explain like I'm 10' version (raw ingredients → process → finished product). Then layer in complexity: key manufacturing steps, integration and testing, quality gates, and supply chain sensitivities. Use the metaphor of cooking a meal: ingredients (raw materials), recipe (the process), taste test (quality gates), plating (final assembly), delivery.",
pacing: "Product family #1 ELI10 (1 paragraph) → Detailed flow: steps → integration → quality → delivery (2-3 paragraphs) → Supply chain sensitivities (1 paragraph) → REPEAT for product families #2 and #3.",
avoid: "Do NOT assume the reader knows manufacturing terminology. 'Die bonding', 'wire bonding', 'wafer fab' — all need explanation. Do NOT skip quality gates — they reveal where things can go wrong and where consultants can help. Do NOT present a generic value chain — be SPECIFIC to this company's actual process.",
},
subSections: [
{
name: "Product Family Deep Dives (Top 3)",
topicsAddressed: ["ELI10: what goes in → what happens → what comes out", "Key manufacturing steps/modules", "Integration and test procedures", "Quality gates and yield management", "Supply chain sensitivities by category"],
questions: [
{ q: "What are the top 3 product families or service lines by revenue or strategic importance?", source: "10-K segment data + earnings call", fallback: "Investor presentation" },
{ q: "For each: explain at a 10-year-old level — what raw materials go in, what happens to them, and what comes out?", source: "Manufacturing process descriptions + industry education", fallback: "Company YouTube / factory tour videos" },
{ q: "For each: what are the key manufacturing steps, in order? Where does integration happen? Where does testing happen?", source: "Technical publications + patent filings + industry process descriptions", fallback: "Supplier presentations + company process pages" },
{ q: "For each: what are the critical quality gates — the checkpoints where a product gets rejected or approved? What are typical yield rates?", source: "Quality management disclosures + industry benchmarks", fallback: "Earnings call quality commentary" },
{ q: "For each: what are the supply chain sensitivities? Which input materials or components are hard to source, single-sourced, geographically concentrated, or subject to price volatility?", source: "10-K Risk Factors + supply chain analysis", fallback: "Industry supply chain reports" },
],
},
{
name: "Cross-Cutting Manufacturing Themes",
topicsAddressed: ["Shared manufacturing challenges across product families", "Automation level", "Lean/Six Sigma/other operational methodologies", "Environmental and sustainability considerations in manufacturing"],
questions: [
{ q: "Are there manufacturing challenges or bottlenecks common across multiple product families?", source: "Earnings call operations commentary", fallback: "Industry analysis" },
{ q: "How automated is the manufacturing process? What is the human-to-machine balance?", source: "Company sustainability/ESG report", fallback: "Factory tour descriptions + news" },
{ q: "Does the company follow specific operational methodologies (Lean, Six Sigma, TPS, etc.)? What is the maturity level?", source: "Company operations pages + job descriptions", fallback: "Industry benchmarks" },
],
},
],
hardlineDocs: [
{ doc: "10-K (Manufacturing discussion in Item 1)", why: "Foundational process description", critical: true },
{ doc: "Company manufacturing/operations pages or videos", why: "Visual context for how things are made", critical: true },
{ doc: "Industry process flow documentation", why: "Fills gaps where company doesn't disclose details", critical: false },
],
verificationChecks: ["VQ01", "VQ03", "VQ05", "VQ06", "VQ08"],
},
{
id: "SEC08",
title: "Who Runs the Show",
chapter: "THE PEOPLE",
emoji: "👔",
purpose: "Is this company well-led? What's the culture like? People run companies — not strategies.",
writingGuidance: {
tone: "Warm, human, evaluative. These are people, not org chart boxes.",
approach: "Lead with the CEO as a character — their background tells you a lot about the company's DNA. Then briefly cover the team, board, and culture. Use Glassdoor and hiring signals as culture proxy data, but don't over-rely on them.",
pacing: "CEO profile as a person (1-2 paragraphs) → Management team character (1 paragraph) → Board quality signals (1 paragraph) → Culture and employee sentiment (1-2 paragraphs).",
avoid: "Do NOT list every C-suite executive. Focus on the CEO and 2-3 key leaders that tell a story about where the company is headed.",
},
subSections: [
{
name: "The Leader",
topicsAddressed: ["CEO background and leadership style", "Tenure and track record", "Key strategic decisions they've made", "Management reputation"],
questions: [
{ q: "Who is the CEO and what's their story — in human terms, not a resume?", source: "Proxy statement / LinkedIn / Wikipedia", fallback: "Company bio page" },
{ q: "What are the 2-3 biggest decisions this CEO has made, and how did they turn out?", source: "News + earnings call history", fallback: "Analyst commentary" },
{ q: "How does the market/industry view this leader?", source: "Awards, analyst commentary, industry reputation", fallback: "Glassdoor CEO approval" },
],
},
{
name: "Culture & Workforce",
topicsAddressed: ["Employee count and growth", "Employee sentiment (Glassdoor)", "Culture signals", "Diversity and governance"],
questions: [
{ q: "How many people work here and is the workforce growing or shrinking?", source: "10-K Human Capital", fallback: "LinkedIn Insights" },
{ q: "What do employees say about working here?", source: "Glassdoor", fallback: "Indeed / Blind" },
{ q: "Are there any notable culture signals — good or bad?", source: "News + awards + controversy search", fallback: "Company values page" },
],
},
],
hardlineDocs: [
{ doc: "Proxy statement (DEF 14A)", why: "Board, compensation, governance", critical: true },
],
verificationChecks: ["VQ05", "VQ08"],
},
{
id: "SEC09",
title: "The Plan: Where They're Going",
chapter: "THE FUTURE",
emoji: "🎯",
purpose: "What is the company trying to do over the next 3-5 years, and why should we believe they can do it? Will this company keep growing — and why?",
writingGuidance: {
tone: "Forward-looking, confident but honest. Present the strategy clearly, then stress-test it.",
approach: "Present 4-6 strategic priorities as a coherent PLAN, not a disconnected list. Show what they're doing for each, how they'll measure success, and whether it's working. Then make the revenue sustainability argument: why will customers keep paying?",
pacing: "The overall thesis: where is this company trying to go (1 paragraph) → Each priority as a mini-story (1-2 paragraphs each) → The revenue sustainability argument: why this company keeps growing (2-3 paragraphs).",
avoid: "Do NOT present priorities as a numbered list with no narrative. Do NOT assume the reader sees the connections between priorities — spell them out.",
},
subSections: [
{
name: "Strategic Priorities",
topicsAddressed: ["4-6 stated priorities", "Actions taken for each", "Evidence it's working", "Long-term vision"],
questions: [
{ q: "What are the company's stated strategic priorities and are they coherent?", source: "Investor Day / Annual Report", fallback: "Earnings call CEO commentary" },
{ q: "For each priority: what specific actions have been taken in the last 12-24 months?", source: "Press releases + 8-K filings", fallback: "News search" },
{ q: "What is the 3-5 year vision and how will they measure progress?", source: "Investor Day long-range targets", fallback: "CEO letter" },
],
},
{
name: "Why Growth Continues",
topicsAddressed: ["Revenue sustainability logic", "Customer lifecycle", "Market penetration", "Adjacent opportunities", "Structural demand drivers"],
questions: [
{ q: "Why should we believe this company will keep growing? What are the structural reasons?", source: "10-K + earnings call + industry analysis", fallback: "Analyst forward estimates" },
{ q: "How much of the total addressable market has the company penetrated?", source: "TAM data vs company revenue", fallback: "Company IR materials" },
{ q: "What adjacent markets could the company expand into?", source: "10-K growth strategy", fallback: "Investor Day" },
],
},
],
hardlineDocs: [
{ doc: "Company Investor Day or Strategy Day presentation", why: "Most detailed strategy articulation", critical: true },
{ doc: "Earnings call transcripts (last 2-4 quarters)", why: "Real-time strategy execution commentary", critical: true },
],
verificationChecks: ["VQ03", "VQ06", "VQ07", "VQ08", "VQ10"],
},
{
id: "SEC10",
title: "What Could Go Wrong",
chapter: "THE RISKS",
emoji: "⚠️",
purpose: "Honest assessment of the biggest risks. Credibility comes from acknowledging what could break the thesis.",
writingGuidance: {
tone: "Sober, balanced, specific. Not alarmist — but not dismissive either. The reader should leave feeling informed, not scared.",
approach: "Prioritize ruthlessly: present the 5-7 MOST IMPORTANT risks, not every risk factor from the 10-K. For each risk, explain: what is it, how likely is it, how severe would the impact be, and is it within or outside the company's control?",
pacing: "Opening framing: every company has risks, here are the ones that matter most (1 paragraph) → Each risk as a mini-narrative (1-2 paragraphs) → Summary: what's the overall risk profile? (1 paragraph).",
avoid: "Do NOT copy-paste from 10-K risk factors. Do NOT present 15 risks with equal weight — prioritize. Do NOT present risks without severity/likelihood framing.",
},
subSections: [
{
name: "The Risks That Matter Most",
topicsAddressed: ["Top 5-7 risks, prioritized", "Competitive threats", "Regulatory / geopolitical risks", "Operational risks", "Financial risks", "Technology disruption risk"],
questions: [
{ q: "What are the 5-7 risks that could most significantly damage this company's performance?", source: "10-K Item 1A + synthesis", fallback: "Analyst risk commentary" },
{ q: "For each risk: how likely is it and how severe would the impact be?", source: "Analyst reports + management commentary", fallback: "Industry risk analysis" },
{ q: "Which risks are within the company's control (mitigatable) and which are external (uncontrollable)?", source: "Synthesis", fallback: "Management risk discussion in earnings call" },
{ q: "Are there any risks the market is significantly underestimating?", source: "Contrarian analysis", fallback: "User insight" },
],
},
],
hardlineDocs: [
{ doc: "10-K Item 1A (Risk Factors)", why: "Definitive risk disclosure", critical: true },
],
verificationChecks: ["VQ03", "VQ04", "VQ05"],
},
{
id: "SEC11",
title: "Where We Can Help",
chapter: "THE OPPORTUNITY",
emoji: "🔍",
purpose: "Connect this research to action: what are the engagement opportunities for our firm?",
writingGuidance: {
tone: "Commercial, strategic, connecting. This is where research becomes actionable.",
approach: "Use hiring signals and capability gaps to identify where our firm's services align with the company's needs. Be specific about the connection between their pain points and our capabilities.",
pacing: "Hiring signal analysis (1-2 paragraphs) → Capability gaps visible from the outside (1-2 paragraphs) → Specific engagement opportunity mapping (2-3 paragraphs).",
avoid: "Do NOT make this a sales pitch. Present it as logical alignment between their needs and our capabilities. Do NOT speculate without evidence — use hiring data and strategic priorities as anchors.",
},
subSections: [
{
name: "LinkedIn Intelligence: Talent = Tasks",
topicsAddressed: ["Current open roles by function and seniority", "Role clusters that reveal undisclosed priorities", "Talent = tasks: what the company is building NOW", "Geographic distribution of hiring (where is investment flowing?)", "Skills being sought vs skills already present"],
questions: [
{ q: "What roles is the company actively hiring for RIGHT NOW on LinkedIn and its careers page? Group them into clusters (e.g. 'robotics', 'supply chain', 'data science', 'go-to-market').", source: "LinkedIn Jobs + Company Careers Page", fallback: "Indeed / Glassdoor" },
{ q: "For each hiring cluster: what does this tell us about TASKS the company is performing or intending to perform? (Talent = Tasks principle: if they're hiring 15 ML engineers, they're building an ML capability.)", source: "Synthesis from LinkedIn role descriptions", fallback: "Cross-reference with press releases" },
{ q: "What seniority levels are being hired? (Lots of senior/director hires = new capability being built from scratch; lots of junior hires = scaling an existing capability.)", source: "LinkedIn Jobs seniority analysis", fallback: "Careers page" },
{ q: "WHERE are they hiring? Which cities/countries are getting new roles? This reveals where investment is flowing geographically.", source: "LinkedIn Jobs location filter", fallback: "Careers page" },
{ q: "What skills and technologies appear repeatedly in job descriptions? (e.g. specific cloud platforms, programming languages, regulatory expertise, certifications)", source: "LinkedIn job description text analysis", fallback: "Indeed" },
{ q: "Are there roles that suggest PAIN POINTS rather than growth? (e.g. 'turnaround', 'remediation', 'compliance', 'cost optimization' in descriptions)", source: "LinkedIn job description language analysis", fallback: "Glassdoor reviews" },
],
},
{
name: "Capability Gaps & Engagement Mapping",
topicsAddressed: ["Gaps between stated strategy and apparent capabilities", "Alignment with our firm's services", "Quick-win identification", "Multi-year engagement potential"],
questions: [
{ q: "Where are the visible gaps between what the company SAYS it wants to do (from strategy section) and what it appears to HAVE the talent to do (from LinkedIn analysis)?", source: "Cross-reference SEC09 strategy priorities with LinkedIn hiring clusters", fallback: "User input on firm capabilities" },
{ q: "Which of our firm's service lines align most naturally with the company's hiring patterns and capability gaps?", source: "Synthesis from all prior sections + our capability catalog", fallback: "User strategy input" },
{ q: "What would a compelling first engagement look like — one that addresses an active pain point visible in the hiring data?", source: "Synthesis", fallback: "User strategy input" },
],
},
],
hardlineDocs: [
{ doc: "LinkedIn Jobs page for the company (LIVE — must be checked at time of research)", why: "Primary source for current hiring intelligence", critical: true },
{ doc: "Company careers page", why: "May contain roles not posted on LinkedIn", critical: true },
{ doc: "Our firm's capability or service catalog", why: "Maps our offerings to their needs", critical: true },
],
verificationChecks: ["VQ06", "VQ08"],
},
];

/*══════════════════════════════════════════════════════════════════════════════
CHAPTER COLORS
══════════════════════════════════════════════════════════════════════════════*/
const chapters = [
{ name: "THE STORY", color: "#3DAEF2" },
{ name: "THE NUMBERS", color: "#34D399" },
{ name: "THE LANDSCAPE", color: "#F59E0B" },
{ name: "THE BUSINESS", color: "#C084FC" },
{ name: "THE OPERATIONS", color: "#EF4444" },
{ name: "THE PEOPLE", color: "#A371F7" },
{ name: "THE FUTURE", color: "#FB923C" },
{ name: "THE RISKS", color: "#F87171" },
{ name: "THE OPPORTUNITY", color: "#4ADE80" },
];

const getChapterColor = (n) => (chapters.find((c) => c.name === n) || {}).color || C.muted;

/*══════════════════════════════════════════════════════════════════════════════
SOURCE REGISTRY FRAMEWORK

Every research report produced using this architecture MUST include a
complete, categorised appendix of all sources consulted. This is not
optional — it is a quality gate. The researcher compiles this list as
research proceeds and appends it as the final section of the delivered
Word document.

WHY: Consulting credibility depends on provenance. A partner walking
into a meeting must be able to answer "where did you get that number?"
for any claim in the document. The source registry makes every fact
auditable without cluttering the narrative with footnotes.
══════════════════════════════════════════════════════════════════════════════*/
const sourceRegistryFramework = {
id: "SREG",
name: "Source Registry — Mandatory Appendix",
mandate: "Every report MUST end with a complete, numbered list of all sources consulted during research, grouped by category, with live URLs. This appendix is generated as research proceeds — the researcher logs each source at the time it is consulted, not retroactively.",

categories: [
{
id: "CAT-01",
name: "Company Official / Investor Relations",
description: "Primary sources direct from the subject company: annual reports, quarterly earnings filings, earnings call transcripts, proxy statements, investor presentations, SEC filings (10-K, 10-Q, DEF 14A, 8-K), executive bios, sustainability/ESG reports, technology pages, company website.",
expectedSources: "5-20 per report depending on company disclosure depth.",
},
{
id: "CAT-02",
name: "Careers / Hiring Intelligence",
description: "Job postings and career pages that feed the LinkedIn Intelligence (Talent = Tasks) analysis in SEC11. Includes: company careers portal, LinkedIn Jobs, Indeed, Glassdoor, internship and apprenticeship programme pages, university recruiting pages.",
expectedSources: "5-15 per report. Critical for SEC11.",
},
{
id: "CAT-03",
name: "Financial Data & Aggregators",
description: "Third-party financial data sources: MacroTrends, Stock Analysis, CompaniesMarketCap, PitchBook, Bloomberg, S&P Capital IQ, FactSet, or equivalent. Used for historical revenue, net income, employee count, margin trends, and peer comparisons.",
expectedSources: "3-10 per report.",
},
{
id: "CAT-04",
name: "News & Earnings Coverage",
description: "Journalist reporting on earnings, strategy announcements, leadership changes, product launches, and company events. Includes: major business press (Reuters, Bloomberg, FT, WSJ), industry trade publications (Manufacturing Dive, Tom's Hardware, The Verge, etc.), and regional media.",
expectedSources: "5-15 per report.",
},
{
id: "CAT-05",
name: "Industry Analysis & Deep Dives",
description: "Substantive analytical pieces: industry newsletters (Substacks, analyst blogs), research firm publications (Gartner, McKinsey, BCG, Deloitte), deep-dive explainers, and expert commentary. Higher signal-to-noise than news.",
expectedSources: "5-15 per report.",
},
{
id: "CAT-06",
name: "Competitor & Market Data",
description: "Sources about competitors, market share, market sizing, and industry structure: competitor annual reports, market share reports (TrendForce, Counterpoint, IDC, Gartner), competitive intelligence, and peer benchmarking data.",
expectedSources: "3-10 per report.",
},
{
id: "CAT-07",
name: "Manufacturing / Operations / Technology",
description: "Sources that explain HOW the company makes things: manufacturing process descriptions, factory tour reports, patent filings, equipment supplier publications (e.g. ASML, Applied Materials), industry process documentation, and technical conference proceedings. Critical for SEC07B and SEC07C.",
expectedSources: "3-10 per report. May be thin for non-manufacturing companies.",
},
{
id: "CAT-08",
name: "Geopolitical / Regulatory / Risk",
description: "Sources on geopolitical risk, regulatory environment, trade policy, sanctions, and macroeconomic context: academic papers, think tank reports, government publications, legal analysis, and risk consultancy research.",
expectedSources: "3-10 per report depending on geopolitical exposure.",
},
{
id: "CAT-09",
name: "Company Profiles & Aggregators",
description: "General company profile databases: ZoomInfo, Owler, Crunchbase, LeadIQ, LinkedIn Company Page, Wikipedia. Useful for cross-referencing employee counts, funding history, competitor lists, and basic facts.",
expectedSources: "2-5 per report.",
},
],

formatting: {
instruction: "Present as the final section of the Word document, titled 'Source Registry'. Number sources sequentially (1, 2, 3...). For each source include: sequential number, source title, URL (as a clickable hyperlink if the document format supports it), source type (e.g. Annual Report, Job Posting, News Article), and publication date where known.",
example: "1. [Company] 2024 Annual Report — [https://investor](https://investor/).[company].com/annual-report — Annual Report\n2. MacroTrends — [Company] Revenue 2012-2025 — https://www.macrotrends.net/... — Financial Data\n3. Manufacturing Dive — \"[Headline]\" (Jan 16, 2026) — https://www.manufacturingdive.com/... — News",
grouping: "Group sources under category headings matching the categories above. Only include categories that have sources — do not show empty categories.",
},

qualityChecks: [
{ check: "Every claim in the document can be traced to at least one source in the registry", severity: "CRITICAL" },
{ check: "Total source count is 30+ for a comprehensive report (signals sufficient research depth)", severity: "WARNING if below 30" },
{ check: "At least 3 categories have sources (prevents over-reliance on a single source type)", severity: "WARNING if below 3" },
{ check: "Company official sources (CAT-01) represent at least 15% of total sources", severity: "WARNING — primary sources should anchor the research" },
{ check: "Hiring/careers sources (CAT-02) are present if SEC11 LinkedIn Intelligence was written", severity: "CRITICAL — cannot write Talent = Tasks without hiring data" },
{ check: "Manufacturing/operations sources (CAT-07) are present if SEC07B/SEC07C were written", severity: "CRITICAL — cannot write operations sections without process sources" },
{ check: "No source is cited that was not actually consulted (no padding)", severity: "CRITICAL — integrity requirement" },
],
};

/*══════════════════════════════════════════════════════════════════════════════
RENDERING
══════════════════════════════════════════════════════════════════════════════*/

function WritingPrinciple({ p }) {
return (
<div style={{ padding: "12px 16px", borderRadius: 8, marginBottom: 6, background: `${C.write}06`, border: `1px solid ${C.write}18` }}>
<div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
<span style={{ fontFamily: "monospace", fontSize: 9, fontWeight: 700, color: C.write, padding: "2px 6px", borderRadius: 3, background: `${C.write}15` }}>{p.id}</span>
<span style={{ fontSize: 12, fontWeight: 600, color: C.white }}>{p.name}</span>
<span style={{ fontSize: 8, fontWeight: 700, marginLeft: "auto", padding: "2px 6px", borderRadius: 3,
background: p.severity === "CRITICAL" ? `${C.verify}20` : `${C.orange}20`,
color: p.severity === "CRITICAL" ? C.verify : C.orange }}>{p.severity}</span>
</div>
<div style={{ fontSize: 11, color: C.text, marginBottom: 10, lineHeight: 1.6 }}>{p.rule}</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
<div style={{ padding: "8px 12px", borderRadius: 6, background: `${C.verify}08`, border: `1px solid ${C.verify}12` }}>
<div style={{ fontSize: 8, fontWeight: 700, color: C.verify, letterSpacing: 1, marginBottom: 4 }}>✗ INDIGESTIBLE</div>
<div style={{ fontSize: 10, color: C.muted, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{p.examples.fail}</div>
</div>
<div style={{ padding: "8px 12px", borderRadius: 6, background: `${C.web}06`, border: `1px solid ${C.web}12` }}>
<div style={{ fontSize: 8, fontWeight: 700, color: C.web, letterSpacing: 1, marginBottom: 4 }}>✓ DIGESTIBLE</div>
<div style={{ fontSize: 10, color: C.text, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{p.examples.pass}</div>
</div>
</div>
</div>
);
}

function VQCheck({ check }) {
return (
<div style={{ padding: "10px 14px", borderRadius: 6, marginBottom: 4, background: `${C.verify}06`, border: `1px solid ${C.verify}15` }}>
<div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
<span style={{ fontFamily: "monospace", fontSize: 9, fontWeight: 700, color: C.verify, padding: "1px 6px", borderRadius: 3, background: `${C.verify}12` }}>{check.id}</span>
<span style={{ fontSize: 11, fontWeight: 600, color: C.white }}>{check.name}</span>
<span style={{ fontSize: 8, fontWeight: 700, marginLeft: "auto", padding: "1px 6px", borderRadius: 3,
background: check.severity === "CRITICAL" ? `${C.verify}18` : check.severity === "HIGH" ? `${C.orange}18` : `${C.gold}18`,
color: check.severity === "CRITICAL" ? C.verify : check.severity === "HIGH" ? C.orange : C.gold }}>{check.severity}</span>
</div>
<div style={{ fontSize: 10.5, color: C.text, marginBottom: 8, lineHeight: 1.5 }}>{check.rule}</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
<div style={{ padding: "6px 10px", borderRadius: 4, background: `${C.verify}08`, border: `1px solid ${C.verify}10` }}>
<div style={{ fontSize: 8, fontWeight: 700, color: C.verify, letterSpacing: 1, marginBottom: 3 }}>✗ FAIL</div>
<div style={{ fontSize: 9.5, color: C.muted, lineHeight: 1.4 }}>{check.examples.fail}</div>
</div>
<div style={{ padding: "6px 10px", borderRadius: 4, background: `${C.web}06`, border: `1px solid ${C.web}10` }}>
<div style={{ fontSize: 8, fontWeight: 700, color: C.web, letterSpacing: 1, marginBottom: 3 }}>✓ PASS</div>
<div style={{ fontSize: 9.5, color: C.text, lineHeight: 1.4 }}>{check.examples.pass}</div>
</div>
</div>
</div>
);
}

function ComprehensionGate({ gate }) {
return (
<div style={{ padding: "10px 14px", borderRadius: 6, marginBottom: 4, background: `${C.cyan}06`, border: `1px solid ${C.cyan}15` }}>
<div style={{ fontSize: 9, fontWeight: 700, color: C.cyan, letterSpacing: 1.2, marginBottom: 6 }}>AFTER {gate.afterSection} — READER SHOULD BE ABLE TO:</div>
{gate.readerShouldBeAbleTo.map((item, i) => (
<div key={i} style={{ fontSize: 10.5, color: C.text, lineHeight: 1.6, paddingLeft: 12, borderLeft: `2px solid ${C.cyan}25`, marginBottom: 4 }}>
{item}
</div>
))}
</div>
);
}

function SectionDetail({ section }) {
const sc = getChapterColor(section.chapter);
const wg = section.writingGuidance;
const applicableChecks = section.verificationChecks
  .map((id) => verificationFramework.checks.find((c) => c.id === id))
  .filter(Boolean);
const gate = comprehensionGates.find((g) => g.afterSection === section.id);
const totalQ = section.subSections.reduce((s, sub) => s + sub.questions.length, 0);
const userQ = section.subSections.reduce((s, sub) => s + sub.questions.filter(q => q.cantWebSearch).length, 0);

return (
<div style={{ padding: "16px 20px", marginBottom: 3, background: C.panel, border: `1px solid ${C.border}`, borderTop: `2px solid ${sc}30`, borderRadius: "0 0 8px 8px" }}>
{/* Purpose */}
<div style={{ padding: "10px 14px", borderRadius: 6, marginBottom: 14, background: `${sc}08`, border: `1px solid ${sc}20` }}>
<div style={{ fontSize: 9, fontWeight: 700, color: sc, letterSpacing: 1.2, marginBottom: 4 }}>PURPOSE</div>
<div style={{ fontSize: 11.5, color: C.text, lineHeight: 1.6 }}>{section.purpose}</div>
</div>

  {/* WRITING GUIDANCE — the new star */}
  <div style={{ padding: "12px 16px", borderRadius: 8, marginBottom: 14, background: `${C.write}06`, border: `1px solid ${C.write}20` }}>
    <div style={{ fontSize: 10, fontWeight: 700, color: C.write, letterSpacing: 1.5, marginBottom: 10 }}>✍️ WRITING GUIDANCE</div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
      <div>
        <div style={{ fontSize: 8, fontWeight: 700, color: C.write, letterSpacing: 1, marginBottom: 3 }}>TONE</div>
        <div style={{ fontSize: 10.5, color: C.text, lineHeight: 1.5 }}>{wg.tone}</div>
      </div>
      <div>
        <div style={{ fontSize: 8, fontWeight: 700, color: C.write, letterSpacing: 1, marginBottom: 3 }}>APPROACH</div>
        <div style={{ fontSize: 10.5, color: C.text, lineHeight: 1.5 }}>{wg.approach}</div>
      </div>
    </div>
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 8, fontWeight: 700, color: C.write, letterSpacing: 1, marginBottom: 3 }}>PACING</div>
      <div style={{ fontSize: 10.5, color: C.text, lineHeight: 1.5 }}>{wg.pacing}</div>
    </div>
    <div style={{ padding: "6px 10px", borderRadius: 4, background: `${C.verify}08`, border: `1px solid ${C.verify}12` }}>
      <div style={{ fontSize: 8, fontWeight: 700, color: C.verify, letterSpacing: 1, marginBottom: 3 }}>⚠️ AVOID</div>
      <div style={{ fontSize: 10.5, color: C.muted, lineHeight: 1.5 }}>{wg.avoid}</div>
    </div>
  </div>

  {/* Stats row */}
  <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
    {[
      { label: "AI Research Qs", value: totalQ - userQ, color: C.ai },
      { label: "User-Input Qs", value: userQ, color: C.user },
      { label: "Required Docs", value: section.hardlineDocs.length, color: C.doc },
      { label: "Quality Checks", value: applicableChecks.length, color: C.verify },
      { label: "Sub-Sections", value: section.subSections.length, color: C.cyan },
    ].map((s, i) => (
      <div key={i} style={{ padding: "6px 12px", borderRadius: 6, background: `${s.color}06`, border: `1px solid ${s.color}12`, textAlign: "center", flex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 300, color: s.color }}>{s.value}</div>
        <div style={{ fontSize: 8, color: s.color }}>{s.label}</div>
      </div>
    ))}
  </div>

  {/* Topic Adaptive */}
  {section.topicAdaptive && section.topicBranches && (
    <div style={{ padding: "10px 14px", borderRadius: 6, marginBottom: 14, background: `${C.purple}06`, border: `1px solid ${C.purple}18` }}>
      <div style={{ fontSize: 9, fontWeight: 700, color: C.purple, letterSpacing: 1.2, marginBottom: 6 }}>⚡ TOPIC-ADAPTIVE — Questions adapt to company's industry</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {section.topicBranches.map((b, i) => (
          <span key={i} style={{ fontSize: 9, padding: "3px 10px", borderRadius: 10, background: `${C.purple}10`, color: C.purple, border: `1px solid ${C.purple}20` }}>
            {b.industry}
          </span>
        ))}
      </div>
    </div>
  )}

  {/* Sub-Sections */}
  <div style={{ fontSize: 9, fontWeight: 700, color: C.cyan, letterSpacing: 1.5, marginBottom: 8, textTransform: "uppercase" }}>Research Questions</div>
  {section.subSections.map((sub, si) => (
    <div key={si} style={{ padding: "10px 14px", borderRadius: 6, marginBottom: 6, background: C.card, border: `1px solid ${C.border}`, borderLeft: `3px solid ${sc}35` }}>
      <div style={{ fontSize: 11.5, fontWeight: 700, color: C.white, marginBottom: 6 }}>{sub.name}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginBottom: 8 }}>
        {sub.topicsAddressed.map((t, i) => (
          <span key={i} style={{ fontSize: 9, padding: "2px 7px", borderRadius: 10, background: `${C.cyan}08`, color: C.cyan, border: `1px solid ${C.cyan}15` }}>{t}</span>
        ))}
      </div>
      {sub.questions.map((q, qi) => (
        <div key={qi} style={{ padding: "5px 10px", marginBottom: 3, borderRadius: 4, background: q.cantWebSearch ? `${C.user}06` : `${C.ai}04`, border: `1px solid ${q.cantWebSearch ? C.user + "12" : C.ai + "08"}`, display: "flex", gap: 8, alignItems: "flex-start" }}>
          <span style={{ fontSize: 8, fontWeight: 700, marginTop: 2, flexShrink: 0, color: q.cantWebSearch ? C.user : C.ai }}>{q.cantWebSearch ? "🙋" : "🤖"}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10.5, color: C.text, lineHeight: 1.4 }}>{q.q}</div>
            {q.source && !q.cantWebSearch && (
              <div style={{ fontSize: 9, color: C.dim, marginTop: 2 }}><span style={{ color: C.web }}>↑ </span>{q.source}{q.fallback && <span> → {q.fallback}</span>}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  ))}

  {/* Hardline Docs */}
  <div style={{ fontSize: 9, fontWeight: 700, color: C.doc, letterSpacing: 1.5, marginBottom: 6, marginTop: 14, textTransform: "uppercase" }}>Required Documents</div>
  {section.hardlineDocs.map((d, i) => (
    <div key={i} style={{ padding: "6px 10px", marginBottom: 3, borderRadius: 4, background: d.critical ? `${C.doc}08` : `${C.doc}04`, border: `1px solid ${d.critical ? C.doc + "18" : C.doc + "08"}`, display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 9, color: d.critical ? C.verify : C.muted }}>{d.critical ? "🔴" : "🟡"}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 10.5, color: C.white }}>{d.doc}</div>
        <div style={{ fontSize: 9, color: C.dim }}>{d.why}</div>
      </div>
    </div>
  ))}

  {/* Comprehension Gate */}
  {gate && (
    <div style={{ marginTop: 14 }}>
      <div style={{ fontSize: 9, fontWeight: 700, color: C.cyan, letterSpacing: 1.5, marginBottom: 6, textTransform: "uppercase" }}>Comprehension Gate</div>
      <ComprehensionGate gate={gate} />
    </div>
  )}

  {/* Verification Checks */}
  <div style={{ fontSize: 9, fontWeight: 700, color: C.verify, letterSpacing: 1.5, marginBottom: 6, marginTop: 14, textTransform: "uppercase" }}>Verification Checks</div>
  {applicableChecks.map((c, i) => (
    <div key={i} style={{ padding: "5px 10px", marginBottom: 2, borderRadius: 4, background: `${C.verify}04`, border: `1px solid ${C.verify}10`, display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontFamily: "monospace", fontSize: 8, color: C.verify, fontWeight: 700 }}>{c.id}</span>
      <span style={{ fontSize: 10, color: C.text }}>{c.name}</span>
      <span style={{ fontSize: 8, marginLeft: "auto", color: c.severity === "CRITICAL" ? C.verify : c.severity === "HIGH" ? C.orange : C.gold, fontWeight: 700 }}>{c.severity}</span>
    </div>
  ))}
</div>
);
}

/*══════════════════════════════════════════════════════════════════════════════
MAIN APP
══════════════════════════════════════════════════════════════════════════════*/
export default function DeepResearchArchitectureV32() {
const [view, setView] = useState("architecture");
const [expandedSection, setExpandedSection] = useState(null);

const stats = useMemo(() => {
let totalAi = 0, totalUser = 0, totalDocs = 0, criticalDocs = 0, totalSubs = 0;
docSections.forEach(sec => {
sec.subSections.forEach(sub => {
sub.questions.forEach(q => { if (q.cantWebSearch) totalUser++; else totalAi++; });
totalSubs++;
});
sec.hardlineDocs.forEach(d => { totalDocs++; if (d.critical) criticalDocs++; });
});
return { totalAi, totalUser, totalDocs, criticalDocs, totalSubs };
}, []);

const views = [
{ id: "architecture", label: "📄 Sections", desc: "Document sections with writing guidance" },
{ id: "writing", label: "✍️ Writing Philosophy", desc: "How to write for comprehension" },
{ id: "gates", label: "🧠 Comprehension Gates", desc: "What the reader should understand" },
{ id: "verification", label: "✓ Verification", desc: "Accuracy and rigor checks" },
{ id: "flow", label: "🔄 Process", desc: "Research → Write → Verify → Build" },
{ id: "stats", label: "📊 Stats", desc: "Architecture statistics" },
];

return (
<div style={{ fontFamily: "'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif", background: C.bg, color: C.text, minHeight: "100vh", padding: "24px 28px" }}>
{/* Header */}
<div style={{ marginBottom: 24 }}>
<div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
<div style={{ width: 8, height: 8, borderRadius: "50%", background: C.write, boxShadow: `0 0 12px ${C.write}60` }} />
<h1 style={{ fontSize: 22, fontWeight: 300, color: C.white, margin: 0 }}>
Deep Research Architecture <span style={{ color: C.write, fontWeight: 600 }}>v3.2</span>
</h1>
<span style={{ fontSize: 9, fontWeight: 700, padding: "2px 8px", borderRadius: 3, background: `${C.write}15`, color: C.write, letterSpacing: 1 }}>COMPREHENSION-FIRST + OPS DEPTH</span>
</div>
<div style={{ fontSize: 11, color: C.muted, marginLeft: 20, lineHeight: 1.6 }}>
Write for understanding first. Verify for accuracy second. The reader should never have to Google a term.
</div>
</div>

  {/* Navigation */}
  <div style={{ display: "flex", gap: 3, marginBottom: 20, flexWrap: "wrap" }}>
    {views.map(v => (
      <button key={v.id} onClick={() => setView(v.id)} style={{
        padding: "5px 14px", borderRadius: 6, border: "none", cursor: "pointer",
        fontSize: 10.5, fontWeight: view === v.id ? 700 : 400,
        background: view === v.id ? `${C.write}15` : C.panel,
        color: view === v.id ? C.write : C.muted, transition: "all 0.12s",
      }}>{v.label}</button>
    ))}
  </div>

  {/* ARCHITECTURE VIEW */}
  {view === "architecture" && docSections.map(section => {
    const sc = getChapterColor(section.chapter);
    const isExp = expandedSection === section.id;
    const totalQ = section.subSections.reduce((s, sub) => s + sub.questions.length, 0);

    return (
      <div key={section.id}>
        <div onClick={() => setExpandedSection(isExp ? null : section.id)} style={{
          display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", marginBottom: 3,
          borderRadius: isExp ? "8px 8px 0 0" : 8, cursor: "pointer",
          background: isExp ? C.cardHover : C.card, border: `1px solid ${isExp ? sc + "40" : C.border}`,
          borderLeft: `4px solid ${sc}`, transition: "all 0.12s",
        }}>
          <span style={{ fontSize: 17, width: 22, textAlign: "center" }}>{section.emoji}</span>
          <span style={{ fontFamily: "monospace", fontSize: 9, color: sc, fontWeight: 700, width: 40 }}>{section.id}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: C.white, display: "flex", alignItems: "center", gap: 6 }}>
              {section.title}
              {section.topicAdaptive && <span style={{ fontSize: 7, padding: "1px 5px", borderRadius: 3, background: `${C.purple}18`, color: C.purple, fontWeight: 700 }}>ADAPTIVE</span>}
            </div>
            <div style={{ fontSize: 9, color: C.dim, marginTop: 1 }}>{section.chapter}</div>
          </div>
          <div style={{ display: "flex", gap: 6, fontSize: 9, fontFamily: "monospace" }}>
            <span style={{ color: C.write }}>✍️</span>
            <span style={{ color: C.ai }}>{totalQ}Q</span>
            <span style={{ color: C.doc }}>{section.hardlineDocs.length}📄</span>
            <span style={{ color: C.verify }}>{section.verificationChecks.length}✓</span>
          </div>
          <span style={{ color: C.dim, fontSize: 11, transform: isExp ? "rotate(90deg)" : "rotate(0)", transition: "transform 0.12s" }}>▶</span>
        </div>
        {isExp && <SectionDetail section={section} />}
      </div>
    );
  })}

  {/* WRITING PHILOSOPHY VIEW */}
  {view === "writing" && (
    <div>
      <div style={{ padding: "16px 20px", borderRadius: 8, marginBottom: 16, background: `${C.write}06`, border: `1px solid ${C.write}18` }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.write, marginBottom: 6 }}>{writingPhilosophy.name}</div>
        <div style={{ fontSize: 12, color: C.white, lineHeight: 1.6, marginBottom: 8 }}>{writingPhilosophy.coreMandate}</div>
        <div style={{ fontSize: 10.5, color: C.muted, lineHeight: 1.6 }}>
          These principles run BEFORE any verification check. A perfectly verified but incomprehensible document still fails. Writing philosophy is Layer 1 — everything else depends on it.
        </div>
      </div>
      {writingPhilosophy.principles.map((p, i) => <WritingPrinciple key={i} p={p} />)}
    </div>
  )}

  {/* COMPREHENSION GATES VIEW */}
  {view === "gates" && (
    <div>
      <div style={{ padding: "16px 20px", borderRadius: 8, marginBottom: 16, background: `${C.cyan}06`, border: `1px solid ${C.cyan}18` }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.cyan, marginBottom: 6 }}>Comprehension Gates</div>
        <div style={{ fontSize: 11, color: C.text, lineHeight: 1.6 }}>
          After reading each section, the reader should be able to answer these questions WITHOUT referring back. If the writing doesn't enable this, the section needs to be rewritten — regardless of how accurate the data is.
        </div>
      </div>
      {comprehensionGates.map((g, i) => {
        const sec = docSections.find(s => s.id === g.afterSection);
        const sc = sec ? getChapterColor(sec.chapter) : C.muted;
        return (
          <div key={i} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: sc, marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
              <span>{sec?.emoji}</span> After: {sec?.title}
            </div>
            <ComprehensionGate gate={g} />
          </div>
        );
      })}
    </div>
  )}

  {/* VERIFICATION VIEW */}
  {view === "verification" && (
    <div>
      <div style={{ padding: "16px 20px", borderRadius: 8, marginBottom: 16, background: `${C.verify}06`, border: `1px solid ${C.verify}15` }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.verify, marginBottom: 6 }}>{verificationFramework.name}</div>
        <div style={{ fontSize: 11, color: C.text, lineHeight: 1.6 }}>{verificationFramework.description}</div>
      </div>
      {verificationFramework.checks.map((c, i) => <VQCheck key={i} check={c} />)}
    </div>
  )}

  {/* FLOW VIEW */}
  {view === "flow" && (
    <div>
      <div style={{ fontSize: 11, color: C.write, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Execution Order: Write First, Verify Second</div>

      {/* Layer hierarchy */}
      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        {[
          { layer: "LAYER 1", title: "Writing Philosophy", desc: "HOW to communicate. Tone, pacing, analogies, progressive disclosure. This is checked FIRST.", color: C.write, icon: "✍️" },
          { layer: "LAYER 2", title: "Comprehension Gates", desc: "Does the reader UNDERSTAND? Can they explain back what they just read?", color: C.cyan, icon: "🧠" },
          { layer: "LAYER 3", title: "Verification Quality", desc: "Is the content ACCURATE? Are claims sourced, specific, and forward-anchored?", color: C.verify, icon: "✓" },
          { layer: "LAYER 4", title: "Research Questions", desc: "WHAT to find. The specific questions that generate the content.", color: C.ai, icon: "🤖" },
          { layer: "LAYER 5", title: "Document Sources", desc: "WHERE to find it. Hardline documents required per section.", color: C.doc, icon: "📄" },
        ].map((l, i) => (
          <div key={i} style={{ flex: 1, padding: "14px 12px", borderRadius: 8, background: `${l.color}06`, border: `1px solid ${l.color}18`, textAlign: "center" }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{l.icon}</div>
            <div style={{ fontSize: 8, fontWeight: 700, color: l.color, letterSpacing: 1, marginBottom: 4 }}>{l.layer}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.white, marginBottom: 4 }}>{l.title}</div>
            <div style={{ fontSize: 9, color: C.muted, lineHeight: 1.4 }}>{l.desc}</div>
          </div>
        ))}
      </div>

      {/* Process flow */}
      <div style={{ fontSize: 11, color: C.write, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Process Per Section</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        {[
          { step: "1. Research", items: ["Execute AI research questions", "Collect user-input answers", "Gather hardline documents", "Synthesize raw material"], color: C.ai },
          { step: "2. Write", items: ["Apply Writing Philosophy principles", "Use progressive disclosure", "Lead with analogies, not acronyms", "One idea per paragraph", "Pass the Dinner Test"], color: C.write },
          { step: "3. Gate-Check", items: ["Run Comprehension Gates", "Can a generalist reader explain this back?", "If not → rewrite (return to step 2)"], color: C.cyan },
          { step: "4. Verify", items: ["Run VQ checks", "Grounded specificity", "Source confidence", "Narrative thread", "If fails → revise and re-gate"], color: C.verify },
        ].map((p, i) => (
          <div key={i} style={{ padding: "12px 14px", borderRadius: 6, background: C.card, border: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: p.color, marginBottom: 8, letterSpacing: 0.5 }}>{p.step}</div>
            {p.items.map((item, ii) => (
              <div key={ii} style={{ fontSize: 10, color: C.text, lineHeight: 1.6, paddingLeft: 10, borderLeft: `2px solid ${p.color}25`, marginBottom: 3 }}>{item}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )}

  {/* STATS VIEW */}
  {view === "stats" && (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Writing Principles", value: writingPhilosophy.principles.length, color: C.write },
          { label: "Comprehension Gates", value: comprehensionGates.length, color: C.cyan },
          { label: "Verification Checks", value: verificationFramework.checks.length, color: C.verify },
          { label: "AI Research Questions", value: stats.totalAi, color: C.ai },
          { label: "Document Sections", value: docSections.length, color: C.gold },
        ].map((s, i) => (
          <div key={i} style={{ padding: "18px 14px", borderRadius: 8, background: C.panel, border: `1px solid ${C.border}`, textAlign: "center" }}>
            <div style={{ fontSize: 30, fontWeight: 200, color: s.color, fontFamily: "Georgia, serif" }}>{s.value}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.white, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10, color: C.cyan, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Section Breakdown</div>
      {docSections.map(sec => {
        const sc = getChapterColor(sec.chapter);
        const tq = sec.subSections.reduce((s, sub) => s + sub.questions.length, 0);
        return (
          <div key={sec.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 6, background: C.panel, border: `1px solid ${C.border}`, marginBottom: 3, borderLeft: `3px solid ${sc}` }}>
            <span style={{ fontFamily: "monospace", fontSize: 9, color: sc, fontWeight: 700, width: 36 }}>{sec.id}</span>
            <span style={{ fontSize: 11, color: C.text, flex: 1 }}>{sec.title}</span>
            <span style={{ fontSize: 9, color: C.dim }}>{sec.chapter}</span>
            <span style={{ fontSize: 9, fontFamily: "monospace", color: C.ai }}>{tq}Q</span>
            <span style={{ fontSize: 9, fontFamily: "monospace", color: C.doc }}>{sec.hardlineDocs.length}📄</span>
            <span style={{ fontSize: 9, fontFamily: "monospace", color: C.verify }}>{sec.verificationChecks.length}✓</span>
          </div>
        );
      })}

      {/* Design Principles */}
      <div style={{ marginTop: 20, padding: "16px 20px", borderRadius: 8, background: `${C.write}04`, border: `1px solid ${C.write}12`, fontSize: 11.5, color: C.muted, lineHeight: 1.8 }}>
        <strong style={{ color: C.write }}>v3.1 Design Philosophy:</strong><br/>
        <strong style={{ color: C.lime }}>1. Comprehension Before Verification:</strong> A readable document with minor data gaps beats a perfectly sourced document nobody finishes reading.<br/>
        <strong style={{ color: C.lime }}>2. Explain Before You Measure:</strong> Never present a number without first explaining what the thing IS. No acronym without an analogy.<br/>
        <strong style={{ color: C.lime }}>3. One Idea Per Paragraph:</strong> Dense paragraphs packed with multiple claims create cognitive overload. Separate them.<br/>
        <strong style={{ color: C.lime }}>4. The Dinner Test:</strong> Every section must pass: "Could I explain this over dinner without my friend losing interest?"<br/>
        <strong style={{ color: C.lime }}>5. Progressive Disclosure:</strong> Start simple, layer complexity. A bright 16-year-old should follow the opening; a domain expert should find depth.<br/>
        <strong style={{ color: C.lime }}>6. Narrative Arc:</strong> The document tells a story, not a data dump. Sections flow into each other with transition sentences.<br/>
        <strong style={{ color: C.lime }}>7. White Space Is A Feature:</strong> A 15-page document the reader finishes beats a 30-page document abandoned at page 6.<br/>
        <strong style={{ color: C.lime }}>8. Company-Agnostic Framework:</strong> This architecture works for any company in any industry — verification is inspired by quality outputs, not locked to one example.
      </div>
    </div>
  )}
</div>
);
}
