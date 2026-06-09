// media.js — canonical media list
// Stable facts only: id, name, year, yearNote, tag, rationale
// Axis scores live in data-axes.js; milieu connections in data-milieus.js

window.MEDIA_LIST = [

  // ── Visual / inscriptive ──────────────────────────────────────────────────
  { id:'cave_painting',
    name:'Cave painting',        year:-40000, tag:'visual',
    yearNote:'Upper Palaeolithic; Sulawesi sites ~45,000 BCE; Lascaux ~17,000 BCE',
    rationale:'Site-fixed pigment on rock; ritual or territorial marking in enclosed spaces' },

  { id:'stele',
    name:'Stele',                year:-3200,  tag:'artefact',
    yearNote:'Early dynastic Egypt/Mesopotamia ~3200 BCE',
    rationale:'Maximum durability (stone), terse — inscriptions are declarative, not discursive' },

  { id:'statues',
    name:'Statues',              year:-2500,  tag:'visual',
    yearNote:'Great Sphinx of Giza ~2500 BCE; dated to monumental public sculpture rather than earlier Palaeolithic figurines (Venus of Hohle Fels ~35,000 BCE), which represent a distinct intimate/ritual formation',
    rationale:'Three-dimensional singular object; public monuments gain wide geographic reach historically' },

  { id:'canvas_painting',
    name:'Canvas painting',      year:1420,   tag:'visual',
    yearNote:'Oil on canvas develops in Flanders and Italy from ~1420; earlier panel paintings predate canvas',
    rationale:'Singular durable object; no language; atomic — the canvas is the unit' },

  { id:'stained_glass',
    name:'Stained glass',        year:1000,   tag:'visual',
    yearNote:'Coloured glass windows in European churches from ~1000 CE; earlier examples in Roman villas',
    rationale:'Fixed in architecture; combines light, colour and narrative imagery; site-specific enclosure' },

  { id:'maps',
    name:'Maps',                 year:-600,   tag:'visual',
    yearNote:'Babylonian world map ~600 BCE; earlier Çatalhöyük plan ~6200 BCE',
    rationale:'Portable or fixed spatial representation; instrumental rather than expressive' },

  { id:'photography',
    name:'Photography',          year:1839,   tag:'visual',
    yearNote:"Daguerre's public announcement 1839; Niépce earlier but unpublished",
    rationale:'Durable, minimal language, visually rich, static — single image is the unit' },

  // ── Textual / print lineage ───────────────────────────────────────────────
  { id:'scrolls',
    name:'Scrolls',              year:-3000,  tag:'artefact',
    yearNote:'Egyptian papyrus scrolls ~3000 BCE',
    rationale:'Highly contained artefact, extremely durable, used for extended texts' },

  { id:'scribed_codex',
    name:'Scribed codex',        year:400,    tag:'artefact',
    yearNote:'Bound manuscript codex replaces scroll in Late Antiquity; monastic production from ~400 CE',
    rationale:'Scriptorium production; each copy a unique hand-made object; custodial sphere of monastery or court' },

  { id:'woodblock_print',
    name:'Woodblock print',      year:700,    tag:'artefact',
    yearNote:'Chinese woodblock printing from ~700 CE; Diamond Sutra 868 CE is earliest dated printed book',
    rationale:'Reproducible but labour-intensive; combines text and image; religious and commercial distribution' },

  { id:'moveable_type_book',
    name:'Moveable type book',   year:1040,   tag:'artefact',
    yearNote:"Bi Sheng's clay type ~1040 CE; Gutenberg metal type ~1455 CE",
    rationale:'Industrial reproduction of text; transforms distribution from monastic to market; precursor to all print forms' },

  { id:'printed_book',
    name:'Printed book',         year:1455,   tag:'text',
    yearNote:'Gutenberg Bible c.1455; consolidates the bound codex form with mechanical reproduction',
    rationale:'Contained, durable object; maximally linguistic; extended solitary reading; domestic and market contexts' },

  { id:'newspaper',
    name:'Newspaper',            year:1605,   tag:'text',
    yearNote:'Relation aller Fürnemmen, Strasbourg 1605',
    rationale:'Physically distributed, disposable by design, explicit public address' },

  { id:'print_magazines',
    name:'Print magazines',      year:1663,   tag:'text',
    yearNote:'Erbauliche Monaths-Unterredungen, Germany 1663',
    rationale:'Physically distributed, moderate durability, text and image, broad address' },

  { id:'comic_graphic',
    name:'Comic / graphic',      year:1837,   tag:'text',
    yearNote:"Töpffer's picture stories 1837; newspaper strips follow 1890s",
    rationale:'Contained object, durable, language and image combined, static' },

  // ── Live / performed ─────────────────────────────────────────────────────
  { id:'live_theatre',
    name:'Live theatre',         year:-534,   tag:'live',
    yearNote:'Festival of Dionysus, Athens ~534 BCE',
    rationale:'Contained venue, text-driven but embodied, high multimodal sensory' },

  { id:'live_concert',
    name:'Live concert',         year:-600,   tag:'live',
    yearNote:'Organised musical performance; ancient Greece/China',
    rationale:'Contained venue, ephemeral by nature, overwhelming sensory' },

  { id:'exhibition',
    name:'Exhibition',           year:1667,   tag:'live',
    yearNote:'Paris Salon 1667; public exhibitions of art',
    rationale:'Contained venue, rich visual/spatial, some interactivity (participation)' },

  { id:'live_broadcast',
    name:'Live broadcast',       year:1936,   tag:'video',
    yearNote:'BBC television; radio live broadcast earlier (1920)',
    rationale:'Maximally dispersed in the moment, completely disposable, no interactivity' },

  // ── Recorded moving image ─────────────────────────────────────────────────
  { id:'feature_film',
    name:'Feature film',         year:1895,   tag:'video',
    yearNote:"Lumière brothers' first public screening",
    rationale:'Contained screening, high audiovisual load, maximally moving' },

  { id:'tv_series',
    name:'TV series',            year:1936,   tag:'video',
    yearNote:'BBC begins regular TV broadcasts; serial drama follows shortly after',
    rationale:'Broadcast dispersal, long-form across seasons by design' },

  { id:'videotapes',
    name:'Videotapes',           year:1956,   tag:'artefact',
    yearNote:'First VTR (Ampex) 1956; VHS home format 1976',
    rationale:'Physical artefact, moderately durable, audiovisual, personal distribution' },

  // ── Audio ─────────────────────────────────────────────────────────────────
  { id:'radio',
    name:'Radio',                year:1920,   tag:'audio',
    yearNote:'KDKA Pittsburgh first commercial broadcast 1920',
    rationale:'Broadcast dispersal, completely disposable, continuous long-form stream' },

  { id:'music_album',
    name:'Music album',          year:1948,   tag:'audio',
    yearNote:'LP vinyl format, Columbia Records 1948',
    rationale:'Durable object, low language (mostly), rich auditory, mid-range reach' },

  { id:'podcast',
    name:'Podcast',              year:2004,   tag:'audio',
    yearNote:'Term coined and RSS audio established 2004',
    rationale:'Distributed via feeds, highly linguistic, long-form episodes common' },

  // ── Interactive ───────────────────────────────────────────────────────────
  { id:'tabletop_game',
    name:'Tabletop game',        year:-3000,  tag:'interactive',
    yearNote:'Board games in Mesopotamia ~3000 BCE; chess ~600 CE',
    rationale:'Physical and contained, highly interactive, personal/social context' },

  { id:'playing_cards',
    name:'Playing cards',        year:868,    tag:'interactive',
    yearNote:'Tang dynasty China ~868 CE; spreads to Europe via Islamic world ~1370',
    rationale:'Portable physical artefact; rule-governed social play; spreads widely through trade' },

  { id:'video_game',
    name:'Video game',           year:1972,   tag:'interactive',
    yearNote:'Pong / Atari 1972; earlier academic games exist',
    rationale:'Contained platform, maximal interactivity, extended engagement expected' },

  // ── Signal / networked ────────────────────────────────────────────────────
  { id:'telegraph',
    name:'Telegraph',            year:1837,   tag:'text',
    yearNote:'Cooke and Wheatstone patent 1837; Morse commercial service 1844',
    rationale:'First electrical long-distance text transmission; point-to-point, operator-mediated, atomic messages' },

  { id:'sms',
    name:'SMS',                  year:1992,   tag:'digital',
    yearNote:'First SMS sent December 1992',
    rationale:'Purely linguistic, highly personal (1-to-1), highly interactive, atomic' },

  { id:'blog_web',
    name:'Blog / web',           year:1994,   tag:'text',
    yearNote:'First blogs appear ~1994; web itself 1991',
    rationale:'Networked, ephemeral (link rot), modest interactivity via comments' },

  { id:'social_media',
    name:'Social media',         year:2004,   tag:'digital',
    yearNote:'Facebook 2004; MySpace 2003; Friendster 2002 — using 2004',
    rationale:'Dispersed network, disposable, global reach, high interactivity, atomic' },

  { id:'image_memes',
    name:'Image macro memes',    year:2005,   tag:'digital',
    yearNote:'LOLcats / image macro format emerges ~2005',
    rationale:'Maximally viral, disposable, mixed text/image, atomic by definition' },

  { id:'tiktok',
    name:'TikTok',               year:2016,   tag:'digital',
    yearNote:'TikTok (Douyin) launched 2016; international 2017',
    rationale:'Algorithmic dispersal, disposable, global virality, atomic clips' },

  // ── Added from formations analysis ───────────────────────────────────────
  { id:'epistolary',
    name:'Epistolary correspondence', year:-2400, tag:'text',
    yearNote:'Ancient epistolary traditions; dates approximate',
    rationale:'Technically simple medium creating a strongly enclosed and selectively filtered relation between correspondents' },

  { id:'poster_billboard',
    name:'Poster / billboard',   year:1790,   tag:'visual',
    yearNote:'Modern lithographic/poster culture expands in the nineteenth century',
    rationale:'Public display medium; exposed, brief, and weakly reciprocal; visual-textual form can circulate through reproduction' },

  { id:'telephone',
    name:'Telephone',            year:1876,   tag:'audio',
    yearNote:'Bell telephone patent and early demonstrations 1876',
    rationale:'Intimate, selectively bounded mediated co-presence through strong technical transduction; synchronous and dyadic' },

  { id:'email',
    name:'Email',                year:1971,   tag:'digital',
    yearNote:'Early networked email systems develop around 1971',
    rationale:'Selective address with easy copying and forwarding; private communication form with unusual capacity for wider circulation' },

  { id:'forum',
    name:'Forum / message board', year:1978,  tag:'digital',
    yearNote:'BBS culture begins late 1970s; web forums follow',
    rationale:'Durable, selectively bounded community whose shared archive supports collective interpretation and many-to-many participation' },

  { id:'wiki',
    name:'Wiki',                 year:1995,   tag:'digital',
    yearNote:'WikiWikiWeb launched 1995',
    rationale:'Persistent knowledge commons in which technical infrastructure, collective intelligence, and co-creation are tightly coupled' },

  { id:'streaming_platform',
    name:'Streaming platform',   year:2005,   tag:'digital',
    yearNote:'YouTube launched 2005; streaming ecosystems expand thereafter',
    rationale:'On-demand audiovisual access at scale; combines subscription, algorithmic discovery, and networked creator economy' },

  { id:'tabletop_rpg',
    name:'Tabletop RPG',         year:1974,   tag:'interactive',
    yearNote:'Dungeons & Dragons as modern tabletop RPG landmark; wargame precursors go back further',
    rationale:'Enclosed, embodied, co-created ludic world whose continuity depends on participant interpretation rather than technical automation; shares origins with tabletop_game but drifted into distinct formation' },

  { id:'livestream_chat',
    name:'Livestream with chat', year:2011,   tag:'digital',
    yearNote:'Modern game/social livestreaming expands in the 2010s; Twitch founded 2011',
    rationale:'Synchronous platform sphere in which broadcast performance, audience commentary, and algorithmic circulation occur together' },

  { id:'mmo',
    name:'MMO',                  year:1997,   tag:'interactive',
    yearNote:'Ultima Online / EverQuest era used as MMO landmark',
    rationale:'Persistent technical and social world in which associated milieu, collective dwelling, co-creation, and collective intelligence converge' },

  { id:'ar_vr',
    name:'AR / VR',              year:2012,   tag:'interactive',
    yearNote:'Modern consumer VR/AR wave around 2012 onward; older systems precede it',
    rationale:'Spatial and affective interior constructed through programmable, transductive, and convergent systems; foregrounds embodied presence' },

  { id:'generative_ai',
    name:'Generative AI dialogue', year:2022, tag:'digital',
    yearNote:'Public diffusion of large language model chat interfaces in 2022',
    rationale:'Highly adaptive and transductive interface that co-produces language within a strongly filtered technical milieu; limited collective dwelling' },

];
