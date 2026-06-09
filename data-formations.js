// data-formations.js — 16-axis theory layer (Simondon / Sloterdijk / Jenkins)
// Depends on: media.js (window.MEDIA_LIST)
//
// Scores sourced from media_formations_simondon_sloterdijk_jenkins.html
// Mapped to canonical ids from media.js
//
// Axis order (16 total):
//   Simondon (1–6):  ensemble, associated_milieu, adaptive, transductive, persistent, reproducible
//   Sloterdijk (7–11): enclosure, atmospheric, copresence, filtering, collective_dwelling
//   Jenkins (12–16): co_creation, collective_intelligence, remixable, spreadable, convergent
//
// Items in canonical media.js with no formations scores are omitted rather than
// authored — this layer preserves the original analyst's work.
//
// Items present in the formations file but not yet in canonical media.js are
// listed at the bottom as FORMATION_EXTRAS, flagged for potential addition.

window.FORMATION_AXES = [
  // Simondon — technical mediation
  { key:'ensemble',          label:'Bounded artefact → Distributed ensemble',          short:'Ensemble',        family:'Simondon', low:'Bounded artefact or event',              high:'Distributed technical ensemble' },
  { key:'associated_milieu', label:'Externally sustained → Associated milieu',          short:'Assoc. milieu',   family:'Simondon', low:'Conditions supplied externally',          high:'Recursively organises conditions of functioning' },
  { key:'adaptive',          label:'Fixed operation → Adaptive / programmable',         short:'Adaptive',        family:'Simondon', low:'Fixed operation',                         high:'Programmable or adaptive operation' },
  { key:'transductive',      label:'Relay / inscription → Transductive transformation', short:'Transductive',    family:'Simondon', low:'Primarily stores or relays',              high:'Transforms signals, relations, or outputs' },
  { key:'persistent',        label:'Ephemeral → Persistent / retrievable',              short:'Persistent',      family:'Simondon', low:'Ephemeral',                               high:'Persistent and retrievable' },
  { key:'reproducible',      label:'Singular → Reproducible',                           short:'Reproducible',    family:'Simondon', low:'Singular or difficult to reproduce',      high:'Mass or near-infinite reproduction' },
  // Sloterdijk — sphere formation
  { key:'enclosure',         label:'Exposed public surface → Enclosed interior',        short:'Enclosure',       family:'Sloterdijk', low:'Exposed public surface',               high:'Enclosed or intimate interior' },
  { key:'atmospheric',       label:'Thin channel → Atmospheric / immersive',            short:'Atmospheric',     family:'Sloterdijk', low:'Thin or weakly affective channel',      high:'Strongly atmospheric or immersive' },
  { key:'copresence',        label:'Distanced / asynchronous → Co-present / embodied',  short:'Co-presence',     family:'Sloterdijk', low:'Distanced or asynchronous encounter',   high:'Synchronous or embodied co-presence' },
  { key:'filtering',         label:'Open permeability → Selectively filtered',          short:'Filtering',       family:'Sloterdijk', low:'Open and weakly selective boundary',    high:'Strong curatorial, social, or algorithmic membrane' },
  { key:'collective_dwelling',label:'Individual encounter → Collective dwelling',       short:'Dwelling',        family:'Sloterdijk', low:'Primarily individual encounter',        high:'Sustained shared world or collective interior' },
  // Jenkins — participatory circulation
  { key:'co_creation',       label:'Reception → Co-creation',                           short:'Co-create',       family:'Jenkins', low:'Reception-oriented',                       high:'Participants modify or produce content' },
  { key:'collective_intelligence', label:'Centralised knowing → Collective intelligence', short:'Collective intel.', family:'Jenkins', low:'Knowledge remains centralised',       high:'Participants pool knowledge and interpretive labour' },
  { key:'remixable',         label:'Fixed whole → Remixable / modular',                 short:'Remixable',       family:'Jenkins', low:'Fixed whole',                              high:'Modular, appropriable, or recombinable' },
  { key:'spreadable',        label:'Contained circulation → Spreadable',                short:'Spreadable',      family:'Jenkins', low:'Circulation remains contained',            high:'Content readily travels across networks and contexts' },
  { key:'convergent',        label:'Single-medium → Convergent / transmedia',           short:'Convergent',      family:'Jenkins', low:'Single-medium formation',                 high:'Coordinates or absorbs multiple media forms' },
];

// Axis family colour for rendering
window.FORMATION_FAMILY_COLORS = {
  'Simondon':   '#534AB7',
  'Sloterdijk': '#0F6E56',
  'Jenkins':    '#993C1D',
};

// ─────────────────────────────────────────────────────────────────────────────
// SCORES — keyed by canonical media id
// Each value is an object with all 16 axis keys
// ─────────────────────────────────────────────────────────────────────────────

window.FORMATION_SCORES = {

  // ── Visual / inscriptive ──────────────────────────────────────────────────

  cave_painting:
    { ensemble:1, associated_milieu:1, adaptive:1, transductive:2, persistent:10, reproducible:1,
      enclosure:6, atmospheric:8, copresence:3, filtering:4, collective_dwelling:5,
      co_creation:1, collective_intelligence:2, remixable:2, spreadable:1, convergent:2 },

  stele:
    { ensemble:1, associated_milieu:1, adaptive:1, transductive:2, persistent:10, reproducible:1,
      enclosure:1, atmospheric:5, copresence:2, filtering:1, collective_dwelling:5,
      co_creation:1, collective_intelligence:2, remixable:1, spreadable:1, convergent:2 },

  // 'Manuscript culture' in formations covers both scrolls and scribed_codex;
  // same scores used for both — the two forms are distinguished by their milieu connections
  scrolls:
    { ensemble:1, associated_milieu:1, adaptive:1, transductive:2, persistent:8, reproducible:2,
      enclosure:5, atmospheric:4, copresence:1, filtering:4, collective_dwelling:3,
      co_creation:1, collective_intelligence:2, remixable:2, spreadable:2, convergent:2 },

  scribed_codex:
    { ensemble:1, associated_milieu:1, adaptive:1, transductive:2, persistent:8, reproducible:2,
      enclosure:5, atmospheric:4, copresence:1, filtering:4, collective_dwelling:3,
      co_creation:1, collective_intelligence:2, remixable:2, spreadable:2, convergent:2 },

  epistolary:
    { ensemble:2, associated_milieu:2, adaptive:1, transductive:2, persistent:7, reproducible:2,
      enclosure:9, atmospheric:5, copresence:2, filtering:9, collective_dwelling:2,
      co_creation:3, collective_intelligence:3, remixable:2, spreadable:2, convergent:2 },

  poster_billboard:
    { ensemble:3, associated_milieu:2, adaptive:1, transductive:3, persistent:4, reproducible:6,
      enclosure:1, atmospheric:4, copresence:1, filtering:1, collective_dwelling:4,
      co_creation:1, collective_intelligence:1, remixable:4, spreadable:6, convergent:4 },

  photography:
    { ensemble:3, associated_milieu:2, adaptive:1, transductive:6, persistent:8, reproducible:8,
      enclosure:2, atmospheric:5, copresence:1, filtering:2, collective_dwelling:4,
      co_creation:1, collective_intelligence:2, remixable:6, spreadable:9, convergent:4 },

  // ── Textual / print lineage ───────────────────────────────────────────────

  // 'Printed book culture' scores used for printed_book
  // 'Novel-reading public' is a slightly different framing of the same form:
  //   [2,1,1,2,9,8,7,8,1,3,5,1,2,2,7,3] — available if needed
  printed_book:
    { ensemble:2, associated_milieu:1, adaptive:1, transductive:3, persistent:9, reproducible:8,
      enclosure:6, atmospheric:5, copresence:1, filtering:3, collective_dwelling:4,
      co_creation:1, collective_intelligence:2, remixable:2, spreadable:7, convergent:2 },

  newspaper:
    { ensemble:4, associated_milieu:2, adaptive:1, transductive:3, persistent:4, reproducible:8,
      enclosure:2, atmospheric:3, copresence:1, filtering:4, collective_dwelling:6,
      co_creation:2, collective_intelligence:3, remixable:4, spreadable:8, convergent:4 },

  print_magazines:
    { ensemble:4, associated_milieu:2, adaptive:1, transductive:3, persistent:5, reproducible:8,
      enclosure:3, atmospheric:4, copresence:1, filtering:4, collective_dwelling:5,
      co_creation:1, collective_intelligence:3, remixable:5, spreadable:8, convergent:5 },

  comic_graphic:
    { ensemble:3, associated_milieu:2, adaptive:1, transductive:3, persistent:8, reproducible:8,
      enclosure:5, atmospheric:6, copresence:1, filtering:3, collective_dwelling:5,
      co_creation:1, collective_intelligence:3, remixable:5, spreadable:8, convergent:5 },

  // ── Live / performed ─────────────────────────────────────────────────────

  live_theatre:
    { ensemble:2, associated_milieu:2, adaptive:1, transductive:6, persistent:3, reproducible:1,
      enclosure:8, atmospheric:10, copresence:10, filtering:7, collective_dwelling:8,
      co_creation:3, collective_intelligence:4, remixable:2, spreadable:2, convergent:6 },

  live_concert:
    { ensemble:2, associated_milieu:2, adaptive:1, transductive:6, persistent:2, reproducible:1,
      enclosure:6, atmospheric:10, copresence:10, filtering:5, collective_dwelling:8,
      co_creation:4, collective_intelligence:4, remixable:3, spreadable:2, convergent:5 },

  exhibition:
    { ensemble:2, associated_milieu:2, adaptive:1, transductive:5, persistent:6, reproducible:3,
      enclosure:7, atmospheric:9, copresence:5, filtering:7, collective_dwelling:7,
      co_creation:4, collective_intelligence:4, remixable:4, spreadable:3, convergent:7 },

  live_broadcast:
    { ensemble:8, associated_milieu:3, adaptive:1, transductive:9, persistent:2, reproducible:6,
      enclosure:4, atmospheric:8, copresence:7, filtering:4, collective_dwelling:8,
      co_creation:1, collective_intelligence:2, remixable:2, spreadable:7, convergent:7 },

  // ── Recorded moving image ─────────────────────────────────────────────────

  feature_film:
    { ensemble:3, associated_milieu:2, adaptive:1, transductive:8, persistent:8, reproducible:8,
      enclosure:9, atmospheric:10, copresence:5, filtering:8, collective_dwelling:7,
      co_creation:1, collective_intelligence:2, remixable:3, spreadable:8, convergent:7 },

  tv_series:
    { ensemble:7, associated_milieu:3, adaptive:1, transductive:8, persistent:5, reproducible:8,
      enclosure:7, atmospheric:8, copresence:3, filtering:6, collective_dwelling:7,
      co_creation:1, collective_intelligence:3, remixable:4, spreadable:8, convergent:7 },

  videotapes:
    { ensemble:2, associated_milieu:1, adaptive:1, transductive:7, persistent:7, reproducible:7,
      enclosure:8, atmospheric:8, copresence:1, filtering:5, collective_dwelling:3,
      co_creation:1, collective_intelligence:1, remixable:2, spreadable:7, convergent:5 },

  // ── Audio ─────────────────────────────────────────────────────────────────

  radio:
    { ensemble:8, associated_milieu:3, adaptive:1, transductive:8, persistent:2, reproducible:6,
      enclosure:3, atmospheric:7, copresence:6, filtering:4, collective_dwelling:7,
      co_creation:1, collective_intelligence:2, remixable:2, spreadable:7, convergent:4 },

  music_album:
    { ensemble:3, associated_milieu:2, adaptive:1, transductive:7, persistent:8, reproducible:9,
      enclosure:6, atmospheric:8, copresence:1, filtering:3, collective_dwelling:5,
      co_creation:1, collective_intelligence:2, remixable:5, spreadable:8, convergent:4 },

  podcast:
    { ensemble:6, associated_milieu:4, adaptive:3, transductive:7, persistent:6, reproducible:10,
      enclosure:6, atmospheric:6, copresence:2, filtering:6, collective_dwelling:6,
      co_creation:3, collective_intelligence:4, remixable:5, spreadable:8, convergent:6 },

  // ── Interactive ───────────────────────────────────────────────────────────

  // 'Single-player video game' scores used for video_game
  video_game:
    { ensemble:5, associated_milieu:7, adaptive:7, transductive:10, persistent:6, reproducible:9,
      enclosure:8, atmospheric:9, copresence:4, filtering:7, collective_dwelling:5,
      co_creation:9, collective_intelligence:5, remixable:8, spreadable:8, convergent:9 },

  // ── Signal / networked ────────────────────────────────────────────────────

  telephone:
    { ensemble:4, associated_milieu:3, adaptive:1, transductive:9, persistent:1, reproducible:1,
      enclosure:9, atmospheric:5, copresence:9, filtering:9, collective_dwelling:2,
      co_creation:5, collective_intelligence:4, remixable:1, spreadable:1, convergent:3 },

  sms:
    { ensemble:5, associated_milieu:4, adaptive:2, transductive:7, persistent:4, reproducible:9,
      enclosure:9, atmospheric:2, copresence:3, filtering:9, collective_dwelling:3,
      co_creation:6, collective_intelligence:5, remixable:3, spreadable:7, convergent:4 },

  email:
    { ensemble:6, associated_milieu:4, adaptive:2, transductive:7, persistent:6, reproducible:10,
      enclosure:8, atmospheric:3, copresence:2, filtering:8, collective_dwelling:4,
      co_creation:4, collective_intelligence:5, remixable:5, spreadable:8, convergent:6 },

  blog_web:
    { ensemble:7, associated_milieu:5, adaptive:4, transductive:7, persistent:5, reproducible:10,
      enclosure:3, atmospheric:4, copresence:2, filtering:4, collective_dwelling:5,
      co_creation:4, collective_intelligence:5, remixable:7, spreadable:8, convergent:7 },

  wiki:
    { ensemble:8, associated_milieu:6, adaptive:5, transductive:8, persistent:7, reproducible:10,
      enclosure:3, atmospheric:3, copresence:3, filtering:5, collective_dwelling:8,
      co_creation:9, collective_intelligence:10, remixable:9, spreadable:8, convergent:7 },

  forum:
    { ensemble:8, associated_milieu:6, adaptive:5, transductive:8, persistent:5, reproducible:9,
      enclosure:7, atmospheric:4, copresence:4, filtering:8, collective_dwelling:9,
      co_creation:8, collective_intelligence:9, remixable:7, spreadable:8, convergent:7 },

  social_media:
    { ensemble:10, associated_milieu:9, adaptive:8, transductive:9, persistent:4, reproducible:10,
      enclosure:5, atmospheric:6, copresence:4, filtering:10, collective_dwelling:8,
      co_creation:9, collective_intelligence:8, remixable:9, spreadable:10, convergent:10 },

  image_memes:
    { ensemble:10, associated_milieu:7, adaptive:5, transductive:7, persistent:3, reproducible:10,
      enclosure:2, atmospheric:4, copresence:2, filtering:7, collective_dwelling:7,
      co_creation:7, collective_intelligence:6, remixable:10, spreadable:10, convergent:7 },

  tiktok:
    { ensemble:10, associated_milieu:9, adaptive:9, transductive:9, persistent:3, reproducible:10,
      enclosure:3, atmospheric:8, copresence:3, filtering:10, collective_dwelling:7,
      co_creation:8, collective_intelligence:7, remixable:9, spreadable:10, convergent:10 },

  streaming_platform:
    { ensemble:9, associated_milieu:8, adaptive:8, transductive:9, persistent:6, reproducible:10,
      enclosure:6, atmospheric:8, copresence:3, filtering:10, collective_dwelling:7,
      co_creation:5, collective_intelligence:6, remixable:7, spreadable:9, convergent:10 },

  tabletop_rpg:
    { ensemble:2, associated_milieu:3, adaptive:1, transductive:7, persistent:6, reproducible:2,
      enclosure:9, atmospheric:9, copresence:10, filtering:8, collective_dwelling:9,
      co_creation:10, collective_intelligence:8, remixable:7, spreadable:4, convergent:7 },

  livestream_chat:
    { ensemble:9, associated_milieu:8, adaptive:8, transductive:9, persistent:2, reproducible:10,
      enclosure:5, atmospheric:9, copresence:9, filtering:9, collective_dwelling:9,
      co_creation:8, collective_intelligence:8, remixable:8, spreadable:9, convergent:10 },

  mmo:
    { ensemble:9, associated_milieu:9, adaptive:8, transductive:10, persistent:5, reproducible:10,
      enclosure:8, atmospheric:10, copresence:9, filtering:9, collective_dwelling:10,
      co_creation:10, collective_intelligence:10, remixable:8, spreadable:8, convergent:10 },

  ar_vr:
    { ensemble:7, associated_milieu:8, adaptive:8, transductive:10, persistent:4, reproducible:8,
      enclosure:9, atmospheric:10, copresence:8, filtering:7, collective_dwelling:7,
      co_creation:8, collective_intelligence:6, remixable:8, spreadable:7, convergent:10 },

  generative_ai:
    { ensemble:9, associated_milieu:10, adaptive:10, transductive:10, persistent:5, reproducible:10,
      enclosure:9, atmospheric:6, copresence:5, filtering:10, collective_dwelling:3,
      co_creation:10, collective_intelligence:7, remixable:10, spreadable:9, convergent:10 },

};

// ─────────────────────────────────────────────────────────────────────────────
// FORMATION_META — formations-specific tags and descriptive metadata
// tag: the analytical category used in the formations view (distinct from media.js tag)
// modality / granularity / temporality: sourced from the original formations analysis
// ─────────────────────────────────────────────────────────────────────────────

window.FORMATION_META = {
  cave_painting:      { tag:'inscriptive formation',        modality:'visual-spatial',           granularity:'atomic / short unit',   temporality:'asynchronous / on-demand' },
  stele:              { tag:'inscriptive formation',        modality:'visual-textual',            granularity:'atomic / short unit',   temporality:'asynchronous / on-demand' },
  scrolls:            { tag:'bounded textual formation',    modality:'textual',                   granularity:'extended / long-form',  temporality:'asynchronous / on-demand' },
  scribed_codex:      { tag:'bounded textual formation',    modality:'textual',                   granularity:'extended / long-form',  temporality:'asynchronous / on-demand' },
  epistolary:         { tag:'reciprocal correspondence',    modality:'textual',                   granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  poster_billboard:   { tag:'reproducible image circulation', modality:'visual-textual',          granularity:'atomic / short unit',   temporality:'asynchronous / on-demand' },
  photography:        { tag:'reproducible image circulation', modality:'visual',                  granularity:'atomic / short unit',   temporality:'asynchronous / on-demand' },
  printed_book:       { tag:'bounded textual formation',    modality:'textual',                   granularity:'extended / long-form',  temporality:'asynchronous / on-demand' },
  newspaper:          { tag:'reproducible public press',    modality:'textual-visual',            granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  print_magazines:    { tag:'reproducible public press',    modality:'textual-visual',            granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  comic_graphic:      { tag:'reproducible public press',    modality:'visual-textual',            granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  live_theatre:       { tag:'live co-presence',             modality:'embodied-audiovisual',      granularity:'mixed / serial',        temporality:'synchronous / live'        },
  live_concert:       { tag:'live co-presence',             modality:'embodied-aural',            granularity:'mixed / serial',        temporality:'synchronous / live'        },
  exhibition:         { tag:'curated spatial sphere',       modality:'spatial-multimodal',        granularity:'mixed / serial',        temporality:'hybrid / serial'           },
  live_broadcast:     { tag:'broadcast formation',          modality:'audiovisual',               granularity:'mixed / serial',        temporality:'synchronous / live'        },
  feature_film:       { tag:'curated spatial sphere',       modality:'audiovisual',               granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  tv_series:          { tag:'broadcast formation',          modality:'audiovisual',               granularity:'extended / long-form',  temporality:'hybrid / serial'           },
  videotapes:         { tag:'recorded media',               modality:'audiovisual',               granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  radio:              { tag:'broadcast formation',          modality:'aural',                     granularity:'mixed / serial',        temporality:'synchronous / live'        },
  music_album:        { tag:'recorded media',               modality:'aural',                     granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  podcast:            { tag:'networked recorded media',     modality:'aural-linguistic',          granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  telephone:          { tag:'reciprocal telecommunication', modality:'aural-linguistic',          granularity:'atomic / short unit',   temporality:'synchronous / live'        },
  sms:                { tag:'reciprocal telecommunication', modality:'textual',                   granularity:'atomic / short unit',   temporality:'asynchronous / on-demand' },
  email:              { tag:'reciprocal correspondence',    modality:'textual',                   granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  blog_web:           { tag:'networked publishing',         modality:'textual-multimodal',        granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  wiki:               { tag:'networked knowledge commons',  modality:'textual-multimodal',        granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  forum:              { tag:'networked community',          modality:'textual',                   granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  social_media:       { tag:'algorithmic platform',         modality:'multimodal',                granularity:'atomic / short unit',   temporality:'asynchronous / on-demand' },
  image_memes:        { tag:'algorithmic circulation',      modality:'visual-textual',            granularity:'atomic / short unit',   temporality:'asynchronous / on-demand' },
  tiktok:             { tag:'algorithmic platform',         modality:'audiovisual',               granularity:'atomic / short unit',   temporality:'asynchronous / on-demand' },
  streaming_platform: { tag:'algorithmic platform',         modality:'audiovisual-multimodal',    granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
  video_game:         { tag:'ludic world',                  modality:'computational-multimodal',  granularity:'extended / long-form',  temporality:'asynchronous / on-demand' },
  livestream_chat:    { tag:'live platform',                modality:'audiovisual-textual',       granularity:'mixed / serial',        temporality:'synchronous / live'        },
  tabletop_rpg:       { tag:'ludic world',                  modality:'embodied-linguistic',       granularity:'extended / long-form',  temporality:'synchronous / live'        },
  mmo:                { tag:'ludic world',                  modality:'computational-multimodal',  granularity:'extended / long-form',  temporality:'synchronous / live'        },
  ar_vr:              { tag:'immersive world',              modality:'immersive-multimodal',      granularity:'mixed / serial',        temporality:'hybrid / serial'           },
  generative_ai:      { tag:'generative interface',         modality:'computational-linguistic',  granularity:'mixed / serial',        temporality:'asynchronous / on-demand' },
};
