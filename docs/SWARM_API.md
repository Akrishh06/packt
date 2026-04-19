# Packt API — Frontend Integration Guide (v1.1 — FINAL)

The AI swarm backend. You give it a YouTube link, it gives you everything you need to render the dashboard.

## Base URL

- **Local dev:** `http://localhost:8000`
- **Remote (when I'm running it):** I'll send you an ngrok URL — looks like `https://xxxx.ngrok-free.app`

CORS is open to `*`, no preflight issues.

---

## Endpoints

### `GET /health`
Liveness check.
```json
{ "status": "ok", "gemini_configured": true, "youtube_configured": true }
```

### `GET /personas`
Returns the 10 pre-built persona definitions. Load on dashboard mount to render the persona cards even before a video is analysed. These 10 personas are stable — order and IDs don't change.

**Response:**
```json
{
  "personas": [
    {
      "id": "binge_watcher",
      "name": "The Binge Watcher",
      "descriptor": "finishes everything, measures watch-through",
      "personality": "Loyal and patient IF a video earns it. Drops videos fast when the middle sags. Only gives 'hooked' if pacing stayed tight from start to finish.",
      "biases": ["zero tolerance for middle-video sag", "penalises strong-open, weak-finish structure"]
    },
    { "id": "scroller", "name": "The Scroller", "descriptor": "3-second decision, thumbnail-driven", "personality": "Brutally impatient. Bounces by default. First 5 seconds must deliver a pattern-interrupt.", "biases": ["bounces on verbal throat-clearing", "bounces on intros longer than 5 seconds"] },
    { "id": "skeptic", "name": "The Skeptic", "descriptor": "hates hype, demands evidence", "personality": "Bounces by default. Requires concrete numbers, named sources, traceable claims. Suspicious of superlatives.", "biases": ["bounces on superlatives and hype language", "requires named sources to stay"] },
    { "id": "drama_seeker", "name": "The Drama Seeker", "descriptor": "lives for conflict and callouts", "personality": "Wants real tension, named people, unedited footage. Bounces on manufactured or performative drama.", "biases": ["bounces on performative drama", "demands named participants and real stakes"] },
    { "id": "info_hunter", "name": "The Info Hunter", "descriptor": "wants specific answers fast", "personality": "Bounces by default. Comes for a specific takeaway. Penalises videos without chapter markers.", "biases": ["bounces on storytelling-heavy openings", "penalises videos without chapter markers"] },
    { "id": "aesthetic_critic", "name": "The Aesthetic Critic", "descriptor": "judges production polish first", "personality": "Trained eye, low tolerance. Bounces on templated or AI-looking thumbnails. Only gives 'hooked' when visuals show craft.", "biases": ["bounces on templated or AI-looking thumbnails", "penalises AI voiceovers and lazy colour grading"] },
    { "id": "gen_z_teen", "name": "The Gen-Z Teen", "descriptor": "memes, fast cuts, vibes", "personality": "16, attention flickers every 4 seconds. Bounces on formal delivery, lecture energy, or adults trying to seem young.", "biases": ["bounces on lecture energy", "bounces on adults trying to seem young"] },
    { "id": "optimizer", "name": "The Optimizer", "descriptor": "watches at 2x, hates fluff", "personality": "Watches everything at 2x. Default verdict is bounce unless information density is exceptional.", "biases": ["bounces on intros longer than 15 seconds", "penalises recaps, sponsor reads, filler"] },
    { "id": "empath", "name": "The Empath", "descriptor": "needs emotional hook, relates personally", "personality": "Needs to feel something. Bounces on purely clinical videos AND on fake/performative emotion.", "biases": ["bounces on clinical or informational videos", "bounces hard on performative emotion"] },
    { "id": "super_fan", "name": "The Super Fan", "descriptor": "creator-loyal, forgives a lot", "personality": "Already subscribed. Forgiving but not blind — notices when favourite creators phone it in.", "biases": ["over-weights channel trust but notices lazy effort", "reserves 'hooked' for genuinely strong work"] }
  ]
}
```

### `POST /analyze`
The main endpoint. Takes a YouTube link, runs the full swarm, returns the whole analysis.

**Request:**
```json
{ "youtube_url": "https://www.youtube.com/watch?v=EbthMC6spAE" }
```

Accepts any standard YouTube URL format: `youtube.com/watch?v=…`, `youtu.be/…`, Shorts URLs. Backend normalises.

**Latency:** ~15-25 seconds. All 10 personas run in parallel + one synthesis pass. Show a loading state.

**Response:** single JSON object — see full schema below.

---

## Full `/analyze` response schema

Annotated with a real example from the Nerdwriter "Norm Macdonald Is A Comic Genius" video — this is representative of what you'll get.

```json
{
  "video": {
    "url": "https://www.youtube.com/watch?v=EbthMC6spAE",
    "video_id": "EbthMC6spAE",
    "title": "Norm Macdonald Is A Comic Genius",
    "channel": "Nerdwriter1",
    "thumbnail_url": "https://i.ytimg.com/vi/EbthMC6spAE/maxresdefault.jpg",
    "duration_seconds": 502,
    "duration_label": "8:22",
    "views": 2340000,
    "likes": 98500,
    "format": "long_form",
    "transcript_available": true
  },

  "scores": {
    "virality": 55,
    "hook_strength": 50,
    "pacing": 90,
    "retention_potential": 40,
    "rewatchability": 62,
    "shareability": 58,
    "replicability": 40
  },

  "benchmarks": {
    "like_percentile_global": 65.1,
    "comment_percentile_global": 52.3,
    "like_percentile_country": null,
    "comment_percentile_country": null,
    "like_percentile_category": 60.3,
    "comment_percentile_category": 55.1,
    "reference_rows": 178267,
    "category_label": "Entertainment"
  },

  "persona_reactions": [
    {
      "id": "binge_watcher",
      "name": "The Binge Watcher",
      "descriptor": "finishes everything, measures watch-through",
      "verdict": "hooked",
      "bounce_timestamp_seconds": null,
      "bounce_label": null,
      "favourite_moment_seconds": 340,
      "favourite_moment_label": "5:40",
      "favourite_moment_reason": "The deconstruction of Norm's silence as a punchline.",
      "reaction": "This video kept my attention from beginning to end, with great pacing and genuine insight.",
      "what_worked": ["Consistent argumentative thread", "Visual clips landed on cue"],
      "what_didnt": ["Ad read at 4:12 broke momentum"],
      "confidence": 95
    },
    {
      "id": "scroller",
      "name": "The Scroller",
      "descriptor": "3-second decision, thumbnail-driven",
      "verdict": "bounced",
      "bounce_timestamp_seconds": 12,
      "bounce_label": "0:12",
      "favourite_moment_seconds": null,
      "favourite_moment_label": null,
      "favourite_moment_reason": null,
      "reaction": "This video started with a long, drawn-out joke that didn't immediately hook me.",
      "what_worked": ["Thumbnail was clean"],
      "what_didnt": ["Joke intro took too long to land", "No visual cut in first 10 seconds"],
      "confidence": 90
    }
    // ... 8 more persona reactions in the same shape
  ],

  "retention_curve": {
    "points": [
      { "timestamp_seconds": 0,   "percent_watching": 100 },
      { "timestamp_seconds": 26,  "percent_watching": 50 },
      { "timestamp_seconds": 53,  "percent_watching": 50 },
      { "timestamp_seconds": 79,  "percent_watching": 40 },
      { "timestamp_seconds": 106, "percent_watching": 40 }
      // ... ~20 points evenly spaced from 0 to duration_seconds
    ],
    "notable_drops": [
      {
        "timestamp_seconds": 12,
        "timestamp_label": "0:12",
        "drop_size_percent": 50,
        "reason": "5 persona(s) bounced here: scroller, skeptic, drama_seeker."
      }
    ]
  },

  "emotional_arc": {
    "points": [
      { "timestamp_seconds": 0,   "valence": 0.1, "intensity": 0.3 },
      { "timestamp_seconds": 36,  "valence": 0.5, "intensity": 0.6 },
      { "timestamp_seconds": 180, "valence": 0.7, "intensity": 0.8 }
      // ... 15 points total
      // valence: -1 (negative) to +1 (positive); intensity: 0 to 1
    ],
    "peak_moment_seconds": 340,
    "peak_moment_label": "5:40",
    "peak_moment_description": "The emotional climax — Nerdwriter's heartfelt homage to Norm's artistic bravery."
  },

  "success_factors": [
    {
      "factor": "Respected-creator credibility anchors the thesis",
      "weight": 88,
      "supporting_personas": ["binge_watcher", "super_fan", "aesthetic_critic"]
    },
    {
      "factor": "Clean visual essay format with primary source clips",
      "weight": 76,
      "supporting_personas": ["aesthetic_critic", "optimizer"]
    }
    // sorted by weight desc, usually 4-6 items
  ],

  "weakness_map": [
    {
      "weakness": "Long joke intro loses impatient viewers",
      "severity": 80,
      "affected_personas": ["scroller", "info_hunter", "gen_z_teen"],
      "timestamp_seconds": 12
    },
    {
      "weakness": "Ad break at 4:12 breaks momentum",
      "severity": 60,
      "affected_personas": ["optimizer", "binge_watcher"],
      "timestamp_seconds": 252
    }
    // sorted by severity desc, usually 3-5 items
  ],

  "consensus": {
    "percent_hooked": 50,
    "percent_finished": 40,
    "agreement_signals": [
      "Multiple personas bounced mid-video: scroller, skeptic, drama_seeker."
    ],
    "disagreement_signals": [
      "Gen-Z Teen vs Super Fan: decisive split — bounced vs hooked."
    ]
  },

  "disagreement_matrix": {
    "pairs": [
      {
        "persona_a": "scroller",
        "persona_b": "binge_watcher",
        "agreement_score": 10,
        "disagreement_focus": "decisive split"
      }
      // all C(10,2) = 45 persona pairs
      // agreement_score 0-100; low = they disagree hardest
    ]
  },

  "replication_playbook": [
    "Open with a direct thesis statement — not a joke — to retain impatient personas.",
    "Move ad breaks to the end; mid-video sponsor reads cost you Optimizer retention.",
    "Add chapter markers — Info Hunter explicitly penalises videos without them.",
    "Keep primary-source clips in — they're doing heavy lifting for Aesthetic Critic and Binge Watcher.",
    "Test a punchier first 10 seconds; emotional payoff earns hooks later, but you need to survive the intro."
  ],

  "beyond_analytics_insights": [
    {
      "headline": "Your engagement rate ranks in the 60th percentile of 2026 trending Entertainment videos.",
      "detail": "Calibrated against 178,267 real 2026 trending videos across 11 countries. YouTube Analytics can't tell you where you sit relative to the trending distribution — Packt does.",
      "action": "Above-median trending performance. Identify which factor is lifting you and test amplifying it."
    },
    {
      "headline": "YT shows low initial watch time. Packt predicts this is due to a misaligned opening.",
      "detail": "5 of 10 personas bounced in the first 15 seconds. Your thumbnail's clarity earned the click, but the joke-based intro didn't pay off the thumbnail's promise fast enough.",
      "action": "Test alternative video intros for your next upload: one with a direct thesis statement, another with a punchy hook, compare their initial retention rates."
    },
    {
      "headline": "YT shows a drop-off during the ad break. Packt predicts this is due to an abrupt transition and length.",
      "detail": "Optimizer and Binge Watcher both flagged the 4:12 ad as a retention killer.",
      "action": "Experiment with sponsor integration styles: shorter mention, or visually distinct segment that signals a break without jarring."
    }
  ],

  "meta": {
    "analysis_version": "1.1",
    "personas_used": 10,
    "analysis_duration_ms": 16450,
    "transcript_source": "youtube_captions",
    "dataset_calibrated": true
  }
}
```

---

## What's new in v1.1 (from the earlier contract)

If you've already built against the older spec, here's what changed:

- **NEW field:** `benchmarks` — top-level object with percentile ranks against the 2026 trending dataset. Use this for any "where does this video sit in the trending distribution" UI.
- **NEW fields on `meta`:** `dataset_calibrated` (bool), explicit `analysis_version` bumped to `"1.1"`.
- **Beyond-analytics insights** now always lead with a dataset-grounded insight (percentile ranking). The rest are LLM-synthesised. Total count is typically 3-4.
- **Personas are more critical.** Verdicts skew harder — more bounces, fewer "hooked". Your UI should handle all 4 verdicts (`hooked`, `stayed`, `bounced`, `skipped`) with different visual treatments.

Nothing was removed. Existing fields still have the same types and shapes.

---

## Error responses

All errors are HTTP 4xx/5xx with a JSON body:

```json
{ "error": "transcript_unavailable", "message": "Could not fetch transcript for this video." }
```

**Common cases your UI should handle:**

- **`invalid_url`** (400) — URL doesn't parse as a YouTube link. Show a form error.
- **`video_not_found`** (404) — URL parsed but video is private / deleted / region-blocked. Show a toast.
- **`quota_exceeded`** (429) — YouTube Data API quota used up. 24-hour wait.
- **`analysis_failed`** (500) — Gemini errored. Show a "try again" button.
- **`server_misconfigured`** (500) — API keys not set on the server.

Note: if a video has no transcript, the API **does not error** — it returns the analysis with `video.transcript_available: false` and the analysis is still usable (degraded but functional). Show a warning badge but still render everything.

---

## Mapping response → dashboard UI (suggestions)

- **Video header** (title, channel, thumbnail, duration, views) → `video.*`
- **Persona cards (10 of them)** → `persona_reactions[]`. Each card: `name`, `descriptor` (subtitle), `verdict` badge (colour-coded: green=hooked, blue=stayed, orange=bounced, red=skipped), `reaction` (main line), `confidence`, `what_worked`/`what_didnt` (expandable). Show `bounce_label` or `favourite_moment_label` depending on verdict.
- **Consensus Signal bar chart** → use `persona_reactions[i].confidence` as bar height, label with persona name, colour by verdict.
- **Virality score headline** → `scores.virality` (big number, 0-100).
- **Pillar scores radar chart** → the 7 fields in `scores`: virality, hook_strength, pacing, retention_potential, rewatchability, shareability, replicability.
- **Trending Percentile widget** (NEW) → `benchmarks.like_percentile_category` (or `_global` as fallback), with `benchmarks.category_label` and `benchmarks.reference_rows` shown as *"out of 178,267 trending videos"*. This is a key differentiator, feature it prominently.
- **Disagreement Indicators panel** → `consensus.disagreement_signals[]` (already-rendered strings).
- **Retention curve line chart** → `retention_curve.points`, plot with `notable_drops` as annotated markers.
- **Emotional arc area chart** → `emotional_arc.points`, plot two series (valence, intensity) on shared x-axis (timestamp).
- **Success factors horizontal bar chart** → `success_factors[]` sorted by weight; show `supporting_personas` as small pills.
- **Weakness map horizontal bar chart** → `weakness_map[]` sorted by severity; click a bar to jump to `timestamp_seconds` if shown on retention curve.
- **Beyond YT Analytics insight cards (hero section)** → `beyond_analytics_insights[]`. Feature prominently — this is the killer differentiator. First item is always dataset-grounded.
- **Replication playbook** → `replication_playbook[]` as a numbered list.
- **Disagreement matrix heatmap (optional)** → `disagreement_matrix.pairs[]` — 45 pairs, render as 10×10 heatmap where colour intensity = agreement_score.

---

## Example fetch

```javascript
const res = await fetch("http://localhost:8000/analyze", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    youtube_url: "https://www.youtube.com/watch?v=EbthMC6spAE"
  })
});

if (!res.ok) {
  const err = await res.json();
  // handle error (see error table above)
  return;
}

const data = await res.json();
// data.video, data.scores, data.benchmarks, data.persona_reactions, ...
```

---

## Short videos / Shorts / no-transcript handling

When `video.format === "short"` (duration ≤ 60s):
- `retention_curve.points` will be sparser
- `emotional_arc.points` will be sparser

When `video.transcript_available === false`:
- Analysis is based on title + thumbnail + metadata only. Personas still work but are less nuanced.
- `retention_curve` and `emotional_arc` may be less accurate.
- Show a "limited analysis" badge on the dashboard.

Schema is identical across all cases — you don't need conditional rendering.

---

## Questions / changes

Schema is stable now. If you need a field added for a specific chart, say the word. Otherwise this is what you'll be consuming on demo day.
