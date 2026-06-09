// data-axes.js — 8-axis analytical layer
// Depends on: media.js (window.MEDIA_LIST)
//
// Axis encoding note: scores run 1–10 toward the RIGHT-HAND endpoint of each label.
//   dispersed:  1 = contained,    10 = dispersed/networked
//   disposable: 1 = disposable,   10 = durable       ← label reads Durable→Disposable but high = durable
//   language:   1 = low language, 10 = high language
//   sensory:    1 = low sensory,  10 = high sensory
//   moving:     1 = static,       10 = moving
//   global:     1 = personal,     10 = global
//   interactive:1 = read-only,    10 = interactive
//   longform:   1 = atomic,       10 = long-form
//
// Scores marked [authored] were drafted for this file; all others lifted from media_radar_force_table_v6.html

window.AXES = [
  { key:'dispersed',   label:'Contained → Dispersed',    short:'Dispersed',    color:'#534AB7' },
  { key:'disposable',  label:'Durable → Disposable',     short:'Durable',      color:'#0F6E56' },
  { key:'language',    label:'Low → High language',      short:'Language',     color:'#993C1D' },
  { key:'sensory',     label:'Low → High sensory',       short:'Sensory',      color:'#185FA5' },
  { key:'moving',      label:'Static → Moving',          short:'Moving',       color:'#854F0B' },
  { key:'global',      label:'Personal → Global',        short:'Global',       color:'#993556' },
  { key:'interactive', label:'Read-only → Interactive',  short:'Interactive',  color:'#1D6B8A' },
  { key:'longform',    label:'Atomic → Long-form',       short:'Long-form',    color:'#7B6A00' },
];

window.AXES_SCORES = {

  // ── Visual / inscriptive ──────────────────────────────────────────────────

  cave_painting:      // [authored]
    { dispersed:1, disposable:10, language:1, sensory:6, moving:1, global:1,  interactive:2, longform:1 },

  stele:
    { dispersed:1, disposable:10, language:6, sensory:2, moving:1, global:6,  interactive:1, longform:2 },

  statues:
    { dispersed:1, disposable:10, language:1, sensory:6, moving:1, global:5,  interactive:1, longform:1 },

  canvas_painting:    // lifted from 'Paintings'
    { dispersed:1, disposable:10, language:1, sensory:6, moving:1, global:4,  interactive:1, longform:1 },

  stained_glass:      // [authored]
    { dispersed:1, disposable:9,  language:3, sensory:7, moving:1, global:2,  interactive:1, longform:5 },

  maps:               // [authored]
    { dispersed:3, disposable:6,  language:4, sensory:5, moving:1, global:7,  interactive:1, longform:2 },

  photography:
    { dispersed:3, disposable:7,  language:2, sensory:6, moving:1, global:5,  interactive:1, longform:1 },

  // ── Textual / print lineage ───────────────────────────────────────────────

  scrolls:
    { dispersed:1, disposable:9,  language:8, sensory:2, moving:1, global:3,  interactive:1, longform:7 },

  scribed_codex:      // [authored]
    { dispersed:1, disposable:9,  language:9, sensory:3, moving:1, global:2,  interactive:1, longform:9 },

  woodblock_print:    // [authored]
    { dispersed:4, disposable:6,  language:6, sensory:4, moving:1, global:4,  interactive:1, longform:4 },

  moveable_type_book: // [authored]
    { dispersed:3, disposable:8,  language:9, sensory:2, moving:1, global:4,  interactive:1, longform:8 },

  printed_book:       // [authored] derived from 'Novel' scores, reframed for the physical form
    { dispersed:2, disposable:9,  language:9, sensory:3, moving:1, global:5,  interactive:1, longform:9 },

  newspaper:
    { dispersed:4, disposable:2,  language:7, sensory:3, moving:1, global:8,  interactive:2, longform:4 },

  print_magazines:
    { dispersed:4, disposable:4,  language:6, sensory:5, moving:2, global:7,  interactive:1, longform:4 },

  comic_graphic:
    { dispersed:2, disposable:7,  language:6, sensory:5, moving:1, global:4,  interactive:1, longform:6 },

  // ── Live / performed ─────────────────────────────────────────────────────

  live_theatre:
    { dispersed:3, disposable:6,  language:7, sensory:7, moving:7, global:5,  interactive:3, longform:6 },

  live_concert:
    { dispersed:3, disposable:5,  language:2, sensory:9, moving:7, global:7,  interactive:2, longform:5 },

  exhibition:
    { dispersed:3, disposable:6,  language:3, sensory:6, moving:2, global:6,  interactive:4, longform:4 },

  live_broadcast:
    { dispersed:7, disposable:1,  language:5, sensory:7, moving:9, global:9,  interactive:1, longform:5 },

  // ── Recorded moving image ─────────────────────────────────────────────────

  feature_film:
    { dispersed:3, disposable:7,  language:5, sensory:8, moving:9, global:6,  interactive:1, longform:6 },

  tv_series:
    { dispersed:5, disposable:4,  language:6, sensory:7, moving:8, global:7,  interactive:2, longform:8 },

  videotapes:
    { dispersed:1, disposable:7,  language:4, sensory:7, moving:9, global:3,  interactive:1, longform:6 },

  // ── Audio ─────────────────────────────────────────────────────────────────

  radio:
    { dispersed:7, disposable:1,  language:6, sensory:4, moving:1, global:8,  interactive:1, longform:7 },

  music_album:
    { dispersed:4, disposable:7,  language:2, sensory:6, moving:1, global:5,  interactive:1, longform:5 },

  podcast:
    { dispersed:6, disposable:3,  language:8, sensory:4, moving:1, global:6,  interactive:2, longform:6 },

  // ── Interactive ───────────────────────────────────────────────────────────

  tabletop_game:
    { dispersed:3, disposable:6,  language:5, sensory:4, moving:3, global:3,  interactive:9, longform:5 },

  playing_cards:      // [authored]
    { dispersed:3, disposable:5,  language:3, sensory:4, moving:1, global:7,  interactive:9, longform:2 },

  video_game:
    { dispersed:4, disposable:5,  language:5, sensory:7, moving:8, global:5,  interactive:9, longform:8 },

  // ── Signal / networked ────────────────────────────────────────────────────

  telegraph:          // [authored]
    { dispersed:6, disposable:2,  language:7, sensory:2, moving:1, global:8,  interactive:5, longform:1 },

  sms:
    { dispersed:2, disposable:1,  language:7, sensory:2, moving:1, global:2,  interactive:8, longform:1 },

  blog_web:
    { dispersed:5, disposable:2,  language:7, sensory:3, moving:1, global:7,  interactive:3, longform:3 },

  social_media:
    { dispersed:8, disposable:1,  language:5, sensory:4, moving:4, global:9,  interactive:7, longform:1 },

  image_memes:
    { dispersed:9, disposable:1,  language:5, sensory:5, moving:2, global:10, interactive:4, longform:1 },

  tiktok:
    { dispersed:9, disposable:1,  language:3, sensory:7, moving:9, global:10, interactive:6, longform:1 },

  // ── Added from formations analysis ───────────────────────────────────────

  epistolary:         // [authored]
    { dispersed:2, disposable:7,  language:9, sensory:2, moving:1, global:3,  interactive:6, longform:6 },

  poster_billboard:   // [authored]
    { dispersed:6, disposable:3,  language:4, sensory:5, moving:1, global:5,  interactive:1, longform:1 },

  telephone:          // [authored]
    { dispersed:3, disposable:1,  language:8, sensory:5, moving:1, global:7,  interactive:10, longform:4 },

  email:              // [authored]
    { dispersed:5, disposable:4,  language:9, sensory:2, moving:1, global:8,  interactive:6, longform:5 },

  forum:              // [authored]
    { dispersed:7, disposable:5,  language:8, sensory:3, moving:1, global:8,  interactive:8, longform:7 },

  wiki:               // [authored]
    { dispersed:7, disposable:7,  language:9, sensory:2, moving:1, global:9,  interactive:8, longform:8 },

  streaming_platform: // [authored]
    { dispersed:8, disposable:4,  language:5, sensory:8, moving:9, global:9,  interactive:3, longform:6 },

  tabletop_rpg:       // [authored]
    { dispersed:2, disposable:6,  language:8, sensory:5, moving:2, global:3,  interactive:10, longform:9 },

  livestream_chat:    // [authored]
    { dispersed:9, disposable:2,  language:6, sensory:7, moving:8, global:9,  interactive:7, longform:7 },

  mmo:                // [authored]
    { dispersed:8, disposable:5,  language:5, sensory:8, moving:8, global:8,  interactive:10, longform:10 },

  ar_vr:              // [authored]
    { dispersed:4, disposable:5,  language:4, sensory:10, moving:7, global:5,  interactive:9, longform:5 },

  generative_ai:      // [authored]
    { dispersed:8, disposable:2,  language:10, sensory:3, moving:1, global:9,  interactive:10, longform:5 },

};
