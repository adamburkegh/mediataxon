// data-milieus.js — milieu graph layer
// Depends on: media.js (window.MEDIA_LIST)
//
// MILIEUS: node definitions for the 34 milieu nodes, grouped by type
// MILIEU_CONNECTIONS: milieu memberships per medium, keyed by medium id
//
// Connections marked [authored] were drafted for this file;
// all others lifted from media_milieu_explorer_v2.html

window.MILIEU_COLORS = {
  physical:          '#2E6FBA',
  biological:        '#1F9160',
  social:            '#B56A1A',
  political_economy: '#A83838',
  semiotic:          '#6B4BAA',
};

window.MILIEU_TYPE_ORDER = [
  'physical', 'biological', 'social', 'political_economy', 'semiotic'
];

window.MILIEUS = [
  // physical (8)
  { id:'lithic',              name:'Lithic',              type:'physical' },
  { id:'chemical',            name:'Chemical',            type:'physical' },
  { id:'optical',             name:'Optical',             type:'physical' },
  { id:'acoustic',            name:'Acoustic',            type:'physical' },
  { id:'electromagnetic',     name:'Electromagnetic',     type:'physical' },
  { id:'digital_signal',      name:'Digital signal',      type:'physical' },
  { id:'haptic',              name:'Haptic',              type:'physical' },
  { id:'mechanical',          name:'Mechanical',          type:'physical' },
  // biological (4)
  { id:'visual_perception',   name:'Visual perception',   type:'biological' },
  { id:'auditory_perception', name:'Auditory perception', type:'biological' },
  { id:'memory',              name:'Human memory',        type:'biological' },
  { id:'embodied_action',     name:'Embodied action',     type:'biological' },
  // social (10)
  { id:'nomadic',             name:'Nomadic',             type:'social' },
  { id:'agrarian',            name:'Agrarian',            type:'social' },
  { id:'religious',           name:'Religious',           type:'social' },
  { id:'early_modern_urban',  name:'Early modern urban',  type:'social' },
  { id:'industrial_mass',     name:'Industrial mass',     type:'social' },
  { id:'digital_networked',   name:'Digital networked',   type:'social' },
  { id:'fine_art_world',      name:'Fine art world',      type:'social' },
  { id:'scientific',          name:'Scientific',          type:'social' },
  { id:'domestic',            name:'Domestic',            type:'social' },
  { id:'military',            name:'Military',            type:'social' },
  // political_economy (7)
  { id:'commons',             name:'Commons',             type:'political_economy' },
  { id:'feudal_tributary',    name:'Feudal / tributary',  type:'political_economy' },
  { id:'market_economy',      name:'Market economy',      type:'political_economy' },
  { id:'command_economy',     name:'Command economy',     type:'political_economy' },
  { id:'public_institution',  name:'Public institution',  type:'political_economy' },
  { id:'extractive',          name:'Extractive',          type:'political_economy' },
  { id:'inclusive',           name:'Inclusive',           type:'political_economy' },
  // semiotic (5)
  { id:'indexical',           name:'Indexical',           type:'semiotic' },
  { id:'iconic',              name:'Iconic',              type:'semiotic' },
  { id:'symbolic',            name:'Symbolic',            type:'semiotic' },
  { id:'grammatical',         name:'Grammatical',         type:'semiotic' },
  { id:'numerical',           name:'Numerical',           type:'semiotic' },
];

window.MILIEU_CONNECTIONS = {

  // ── Visual / inscriptive ──────────────────────────────────────────────────

  cave_painting: [
    'lithic', 'chemical',
    'visual_perception', 'memory',
    'nomadic', 'commons', 'fine_art_world', 'market_economy',
    'iconic', 'indexical',
  ],

  stele: [
    'lithic',
    'visual_perception',
    'feudal_tributary', 'religious', 'military',
    'symbolic', 'grammatical',
  ],

  statues: [              // [authored]
    'lithic', 'chemical',
    'visual_perception', 'embodied_action',
    'religious', 'feudal_tributary', 'fine_art_world', 'military', 'market_economy', 'command_economy',
    'iconic', 'symbolic', 
  ],

  canvas_painting: [      // [authored]
    'chemical', 'optical',
    'visual_perception', 'memory',
    'fine_art_world', 'market_economy', 'domestic',
    'iconic', 'indexical', 'symbolic',
  ],

  stained_glass: [
    'optical', 'chemical',
    'visual_perception',
    'religious', 'feudal_tributary',
    'iconic', 'symbolic',
  ],

  maps: [
    'optical',
    'visual_perception', 'memory',
    'military', 'extractive', 'market_economy',
    'iconic', 'symbolic',
  ],

  photography: [
    'chemical', 'optical',
    'visual_perception', 'memory',
    'fine_art_world', 'scientific', 'extractive', 'market_economy',
    'indexical', 'iconic',
  ],

  // ── Textual / print lineage ───────────────────────────────────────────────

  scrolls: [
    'chemical', 'haptic',
    'visual_perception', 'memory',
    'religious', 'feudal_tributary',
    'symbolic', 'grammatical',
  ],

  scribed_codex: [
    'chemical', 'haptic',
    'visual_perception', 'memory',
    'religious', 'feudal_tributary',
    'symbolic', 'grammatical',
  ],

  woodblock_print: [
    'chemical', 'mechanical',
    'visual_perception', 'memory',
    'religious', 'market_economy',
    'symbolic', 'iconic',
  ],

  moveable_type_book: [
    'mechanical', 'chemical',
    'visual_perception', 'memory',
    'market_economy', 'early_modern_urban', 'religious', 'command_economy',
    'symbolic', 'grammatical',
  ],

  printed_book: [         // [authored] — merges novel + short_story connections, drops early_modern_urban bias
    'mechanical', 'chemical',
    'visual_perception', 'memory',
    'market_economy', 'early_modern_urban', 'domestic',
    'symbolic', 'grammatical',
  ],

  newspaper: [
    'mechanical', 'chemical',
    'visual_perception',
    'market_economy', 'early_modern_urban', 'extractive', 'command_economy',
    'symbolic', 'grammatical', 'iconic',
  ],

  print_magazines: [
    'mechanical', 'chemical',
    'visual_perception',
    'market_economy', 'industrial_mass', 'domestic',
    'symbolic', 'iconic',
  ],

  comic_graphic: [
    'visual_perception', 'memory',
    'market_economy', 'industrial_mass', 'domestic',
    'iconic', 'symbolic',
  ],

  // ── Live / performed ─────────────────────────────────────────────────────

  live_theatre: [
    'acoustic',
    'visual_perception', 'auditory_perception', 'embodied_action',
    'early_modern_urban', 'religious', 'market_economy',
    'symbolic', 'iconic',
  ],

  live_concert: [
    'acoustic',
    'auditory_perception', 'embodied_action',
    'nomadic', 'market_economy', 'commons',
    'iconic',
  ],

  exhibition: [
    'optical',
    'visual_perception', 'embodied_action',
    'fine_art_world', 'market_economy', 'public_institution',
    'iconic', 'indexical',
  ],

  live_broadcast: [
    'electromagnetic',
    'visual_perception', 'auditory_perception',
    'domestic', 'market_economy', 'command_economy', 'military',
    'iconic', 'indexical',
  ],

  // ── Recorded moving image ─────────────────────────────────────────────────

  feature_film: [
    'optical', 'chemical',
    'visual_perception', 'auditory_perception', 'memory',
    'market_economy', 'industrial_mass',
    'iconic', 'indexical', 'symbolic',
  ],

  tv_series: [
    'electromagnetic',
    'visual_perception', 'auditory_perception', 'memory',
    'domestic', 'market_economy', 'public_institution', 'command_economy', 'industrial_mass',
    'iconic', 'indexical', 'symbolic',
  ],

  videotapes: [
    'electromagnetic', 'chemical', 'optical',
    'visual_perception', 'auditory_perception', 'memory',
    'domestic', 'market_economy',
    'iconic', 'indexical',
  ],

  // ── Audio ─────────────────────────────────────────────────────────────────

  radio: [
    'electromagnetic',
    'auditory_perception', 'memory',
    'public_institution', 'market_economy', 'command_economy', 'military', 'domestic',
    'symbolic', 'grammatical',
  ],

  music_album: [
    'acoustic', 'chemical',
    'auditory_perception', 'memory',
    'market_economy', 'domestic',
    'iconic',
  ],

  podcast: [
    'digital_signal', 'electromagnetic',
    'auditory_perception', 'memory',
    'digital_networked', 'market_economy', 'domestic',
    'symbolic', 'grammatical',
  ],

  // ── Interactive ───────────────────────────────────────────────────────────

  tabletop_game: [
    'haptic', 'embodied_action', 'memory',
    'nomadic', 'commons', 'domestic',
    'symbolic', 'numerical',
  ],

  playing_cards: [
    'haptic', 'embodied_action',
    'visual_perception',
    'domestic', 'market_economy', 'commons',
    'symbolic', 'numerical',
  ],

  video_game: [
    'digital_signal', 'electromagnetic',
    'visual_perception', 'auditory_perception', 'embodied_action', 'memory',
    'domestic', 'market_economy',
    'iconic', 'symbolic', 'numerical',
  ],

  // ── Signal / networked ────────────────────────────────────────────────────

  telegraph: [
    'electromagnetic',
    'market_economy', 'military', 'extractive', 'industrial_mass',
    'symbolic', 'numerical',
  ],

  sms: [
    'electromagnetic', 'digital_signal',
    'visual_perception', 'memory',
    'domestic', 'market_economy',
    'symbolic', 'grammatical',
  ],

  blog_web: [
    'digital_signal',
    'visual_perception', 'memory',
    'early_modern_urban', 'market_economy', 'commons',
    'symbolic', 'grammatical',
  ],

  social_media: [
    'digital_signal',
    'visual_perception', 'auditory_perception', 'memory',
    'digital_networked', 'market_economy', 'extractive', 'command_economy',
    'iconic', 'symbolic', 'grammatical',
  ],

  image_memes: [
    'digital_signal',
    'visual_perception', 'memory',
    'digital_networked', 'market_economy', 'commons',
    'iconic', 'symbolic',
  ],

  tiktok: [
    'digital_signal', 'electromagnetic',
    'visual_perception', 'auditory_perception', 'embodied_action', 'memory',
    'digital_networked', 'market_economy', 'extractive',
    'iconic', 'indexical', 'symbolic',
  ],

  // ── Added from formations analysis ───────────────────────────────────────

  epistolary: [       // [authored]
    'chemical', 'haptic',
    'visual_perception', 'memory',
    'religious', 'feudal_tributary', 'early_modern_urban', 'domestic', 'market_economy',
    'symbolic', 'grammatical',
  ],

  poster_billboard: [ // [authored]
    'chemical', 'optical', 'mechanical',
    'visual_perception',
    'early_modern_urban', 'industrial_mass', 'market_economy', 'command_economy',
    'iconic', 'symbolic',
  ],

  telephone: [        // [authored]
    'electromagnetic', 'acoustic',
    'auditory_perception', 'memory',
    'domestic', 'industrial_mass', 'military', 'market_economy', 'public_institution',
    'symbolic', 'grammatical',
  ],

  email: [            // [authored]
    'digital_signal', 'electromagnetic',
    'visual_perception', 'memory',
    'scientific', 'digital_networked', 'domestic', 'market_economy',
    'symbolic', 'grammatical',
  ],

  forum: [            // [authored]
    'digital_signal',
    'visual_perception', 'memory',
    'digital_networked', 'commons', 'domestic', 'market_economy',
    'symbolic', 'grammatical',
  ],

  wiki: [             // [authored]
    'digital_signal',
    'visual_perception', 'memory',
    'digital_networked', 'commons', 'scientific', 'public_institution', 'inclusive',
    'symbolic', 'grammatical',
  ],

  streaming_platform: [ // [authored]
    'digital_signal', 'electromagnetic',
    'visual_perception', 'auditory_perception', 'memory',
    'digital_networked', 'domestic', 'market_economy', 'extractive',
    'iconic', 'indexical', 'symbolic',
  ],

  tabletop_rpg: [     // [authored]
    'haptic', 'acoustic',
    'auditory_perception', 'memory', 'embodied_action',
    'domestic', 'commons', 'market_economy',
    'symbolic', 'grammatical', 'numerical',
  ],

  livestream_chat: [  // [authored]
    'digital_signal', 'electromagnetic',
    'visual_perception', 'auditory_perception',
    'digital_networked', 'market_economy', 'domestic', 'extractive', 'commons',
    'iconic', 'symbolic', 'grammatical',
  ],

  mmo: [              // [authored]
    'digital_signal', 'electromagnetic',
    'visual_perception', 'auditory_perception', 'memory', 'embodied_action',
    'digital_networked', 'domestic', 'market_economy', 'extractive', 'commons',
    'iconic', 'symbolic', 'numerical',
  ],

  ar_vr: [            // [authored]
    'digital_signal', 'optical', 'haptic',
    'visual_perception', 'auditory_perception', 'embodied_action',
    'domestic', 'market_economy', 'scientific',
    'iconic', 'indexical', 'symbolic',
  ],

  generative_ai: [    // [authored]
    'digital_signal', 'electromagnetic',
    'visual_perception', 'memory',
    'digital_networked', 'market_economy', 'scientific', 'domestic',
    'symbolic', 'grammatical',
  ],

};
