import {
  BrandTimelineEntry,
  CultureItem,
  GlobalLocation,
  RacingMilestone,
  RedBullEvent,
  TVStory,
} from '../types/brand';

export const RACING_MILESTONES: RacingMilestone[] = [
  {
    year: '2005',
    title: 'Milton Keynes Entry into Formula 1',
    detail:
      'Red Bull acquired the Jaguar Racing Formula 1 team in late 2004 and debuted as Red Bull Racing at the 2005 Australian Grand Prix, scoring double points.',
    category: 'Founding',
  },
  {
    year: '2009',
    title: 'First Grand Prix Victory — Shanghai',
    detail:
      'Sebastian Vettel and Mark Webber delivered a historic 1–2 finish at the rain-soaked 2009 Chinese Grand Prix, powered by Adrian Newey’s RB5 chassis.',
    category: 'Engineering',
  },
  {
    year: '2010–2013',
    title: 'Four Consecutive Doubles',
    detail:
      'Red Bull Racing swept four straight Drivers’ and Constructors’ World Championships (RB6 through RB9) with Sebastian Vettel.',
    category: 'Championship',
  },
  {
    year: '2021',
    title: 'Drivers’ Crown Reclaimed',
    detail:
      'Max Verstappen captured his maiden Formula 1 World Drivers’ Championship in the RB16B following a season-long battle.',
    category: 'Championship',
  },
  {
    year: '2022–2023',
    title: 'Ground-Effect Era Dominance',
    detail:
      'With the RB18 and RB19, Oracle Red Bull Racing secured consecutive Constructors’ titles, winning 21 of 22 Grands Prix in 2023—the highest single-season win percentage in F1 history.',
    category: 'Engineering',
  },
  {
    year: '2024',
    title: 'Fourth Consecutive Drivers’ Title',
    detail:
      'Max Verstappen clinched his fourth consecutive Formula 1 World Drivers’ Championship in Las Vegas during the 2024 campaign.',
    category: 'Championship',
  },
];

export const RACING_ENGINEERING_SPECS = [
  { label: 'Chassis Architecture', value: 'Carbon-Fiber Composite Monocoque' },
  { label: 'Headquarters', value: 'Milton Keynes, United Kingdom' },
  { label: 'Constructors’ Titles (through 2024)', value: '6 (2010, 2011, 2012, 2013, 2022, 2023)' },
  { label: 'Drivers’ Titles (through 2024)', value: '8 (Vettel ×4, Verstappen ×4)' },
  { label: 'Aerodynamic Principle', value: 'Ground-Effect Venturi Tunnels + Active DRS' },
  { label: 'Minimum Car Weight (2024 Regs)', value: '798 kg (incl. driver, excl. fuel)' },
];

export const RED_BULL_EVENTS: RedBullEvent[] = [
  {
    id: 'red-bull-rampage',
    slug: 'red-bull-rampage',
    title: 'Red Bull Rampage',
    category: 'Action & MTB',
    status: 'Annual Signature Event',
    summary:
      'Invited freeride mountain bikers and their two-person dig crews sculpt raw lines down near-vertical sandstone ridges in Virgin, Utah.',
    originNote: 'First held in 2001 near Zion National Park.',
    verifiedLocations: ['Virgin, Utah, USA'],
    historicalHighlights: [
      '2001 inaugural edition won by Wade Simmons',
      '2024 introduced the first-ever Women’s category alongside Men’s competition',
      'Brandon Semenuk holds the all-time record with 5 victories',
    ],
    relatedAthletes: ['Brandon Semenuk'],
    imageUrl: '/src/assets/images/sports_action_showcase_1795710488884.jpg',
    officialUrl: 'https://www.redbull.com/int-en/event-series/red-bull-rampage',
  },
  {
    id: 'red-bull-cliff-diving',
    slug: 'red-bull-cliff-diving',
    title: 'Red Bull Cliff Diving World Series',
    category: 'Water',
    status: 'Recurring Global Series',
    summary:
      'Elite high divers leap from natural rock ledges, historic bridges, and harbor platforms up to 27 meters (men) and 21 meters (women), reaching speeds near 85 km/h.',
    originNote: 'Established as an international championship series in 2009.',
    verifiedLocations: ['Polignano a Mare, Italy', 'Mostar, Bosnia & Herzegovina', 'Boston, USA', 'Oslo, Norway'],
    historicalHighlights: [
      'Iconic stops include Stari Most bridge in Mostar and coastal cliffs of Polignano a Mare',
      'Rhiannan Iffland has dominated the women’s division with 8 World Series titles through 2024',
      'Gary Hunt holds 10 men’s World Series titles',
    ],
    relatedAthletes: ['Rhiannan Iffland'],
    imageUrl: '/src/assets/images/cliff_diving_ocean_1795710490036.jpg',
    officialUrl: 'https://www.redbull.com/int-en/event-series/red-bull-cliff-diving',
  },
  {
    id: 'red-bull-bc-one',
    slug: 'red-bull-bc-one',
    title: 'Red Bull BC One',
    category: 'Culture & Music',
    status: 'Recurring Global Series',
    summary:
      'The world’s premier one-on-one breaking competition, uniting regional cypher champions from over 30 countries onto a single knockout stage.',
    originNote: 'Inaugural World Final held in Biel, Switzerland in 2004.',
    verifiedLocations: ['Biel (2004)', 'São Paulo (2006)', 'Seoul (2013)', 'Paris (2023)', 'Rio de Janeiro (2024)'],
    historicalHighlights: [
      '16-B-Boy and 16-B-Girl knockout World Final format',
      'Celebrated 20th anniversary World Final at Roland-Garros in Paris (2023)',
      'Helped elevate breaking to Olympic debut status in 2024',
    ],
    relatedAthletes: ['Hong 10 (Kim Hong-yul)'],
    imageUrl: '/src/assets/images/urban_culture_music_1795710490424.jpg',
    officialUrl: 'https://www.redbull.com/int-en/event-series/bc-one',
  },
  {
    id: 'red-bull-flugtag',
    slug: 'red-bull-flugtag',
    title: 'Red Bull Flugtag',
    category: 'Gravity & Fun',
    status: 'Recurring Global Series',
    summary:
      'Teams design, build, and pilot homemade, human-powered flying contraptions off a 6-to-9-meter ramp into open water—judged on distance, creativity, and showmanship.',
    originNote: 'Launched in Vienna, Austria in 1992 ("Flugtag" means "Flight Day" in German).',
    verifiedLocations: ['Vienna', 'London', 'Chicago', 'San Francisco', 'Tokyo', 'Cape Town'],
    historicalHighlights: [
      'Over 150 Flugtag events staged worldwide since 1992',
      '2013 Long Beach flight by "The Chicken Whisperers" reached 78.6 meters (258 ft)',
      'Combines grassroots engineering humor with waterfront spectator festivals',
    ],
    relatedAthletes: [],
    imageUrl: '/src/assets/images/cliff_diving_ocean_1795710490036.jpg',
    officialUrl: 'https://www.redbull.com/int-en/event-series/red-bull-flugtag',
  },
  {
    id: 'red-bull-soapbox-race',
    slug: 'red-bull-soapbox-race',
    title: 'Red Bull Soapbox Race',
    category: 'Gravity & Fun',
    status: 'Recurring Global Series',
    summary:
      'Amateur engineers race motorless, gravity-powered custom vehicles down steep urban courses featuring chicanes, ramps, and theatrical team themes.',
    originNote: 'First staged in Brussels, Belgium in 2000.',
    verifiedLocations: ['Brussels', 'London (Alexandra Palace)', 'Los Angeles', 'Zagreb', 'Melbourne'],
    historicalHighlights: [
      'More than 100 international editions held since 2000',
      'Strict engineering rule: zero motors, powered purely by gravity and courage',
    ],
    relatedAthletes: [],
    imageUrl: '/src/assets/images/motorsports_racing_track_1795710490485.jpg',
    officialUrl: 'https://www.redbull.com/int-en/event-series/red-bull-soapbox-race',
  },
  {
    id: 'red-bull-batalla',
    slug: 'red-bull-batalla',
    title: 'Red Bull Batalla',
    category: 'Culture & Music',
    status: 'Recurring Global Series',
    summary:
      'The largest Spanish-language freestyle rap improvisation tournament globally, spotlighting lyricists across Spain and Latin America.',
    originNote: 'Founded in 2005 with its first international final in Puerto Rico.',
    verifiedLocations: ['Madrid', 'Mexico City', 'Buenos Aires', 'Bogotá', 'Santiago'],
    historicalHighlights: [
      'Launched careers of leading Spanish-language MCs including Aczino, Chuty, and Wos',
      'Aczino became the first three-time International Champion (2017, 2021, 2022)',
    ],
    relatedAthletes: [],
    imageUrl: '/src/assets/images/urban_culture_music_1795710490424.jpg',
    officialUrl: 'https://www.redbull.com/int-en/event-series/batalla',
  },
  {
    id: 'red-bull-air-race',
    slug: 'red-bull-air-race-archive',
    title: 'Red Bull Air Race World Championship',
    category: 'Air & Flight',
    status: 'Historical Archive (2003–2019)',
    summary:
      'High-speed aerobatic motorsport series where master pilots navigated low-altitude slalom tracks defined by 25-meter inflatable Air Gates under up to 12G lateral loads.',
    originNote: 'Operated from 2003 through the 2019 finale in Chiba, Japan.',
    verifiedLocations: ['Budapest', 'Abu Dhabi', 'Ascot', 'Indianapolis', 'Chiba'],
    historicalHighlights: [
      '94 races completed across 14 seasons between 2003 and 2019',
      'Paul Bonhomme (3 titles) and Kirby Chambliss (2 titles) among its defining champions',
    ],
    relatedAthletes: [],
    imageUrl: '/src/assets/images/sports_action_showcase_1795710488884.jpg',
    officialUrl: 'https://www.redbull.com/int-en/tags/air-race',
  },
];

export const CULTURE_AND_GAMING: CultureItem[] = [
  {
    id: 'red-bull-music',
    slug: 'red-bull-music',
    domain: 'Music',
    title: 'Red Bull Music & SoundClash',
    kicker: 'Music Initiatives · Live Stages',
    summary:
      'Supporting independent sound systems, live artist collaborations, and genre-crossing concert formats like Red Bull SoundClash and Studio sessions.',
    editorialBody:
      'Since the late 1990s, Red Bull’s music programs have built spaces for experimental sound design, electronic music production, and live cross-genre duels where two bands perform on opposing stages inside one crowd.',
    highlights: [
      'Red Bull SoundClash opposing-stage live battle format',
      'Red Bull 64 Bars global lyricist and producer studio series',
      'Red Bull Music Academy legacy archive (1998–2019) documenting electronic and hip-hop pioneers',
    ],
    imageUrl: '/src/assets/images/urban_culture_music_1795710490424.jpg',
    officialUrl: 'https://www.redbull.com/int-en/music',
  },
  {
    id: 'red-bull-street-culture',
    slug: 'street-culture-photography',
    domain: 'Culture',
    title: 'Red Bull Illume & Street Culture',
    kicker: 'Photography · Dance · Design',
    summary:
      'From Red Bull Illume—the world’s premier adventure and action sports photography contest—to Dance Your Style street dance battles.',
    editorialBody:
      'Red Bull Illume celebrates the photographers hanging from cliff faces and wading into heavy surf to capture human motion in single frames, touring illuminated outdoor gallery exhibitions worldwide.',
    highlights: [
      'Red Bull Illume Image Quest (founded 2007)',
      'Red Bull Dance Your Style global all-styles street dance tournament',
      'Hangar-7 Art & Aviation architectural exhibitions in Salzburg',
    ],
    imageUrl: '/src/assets/images/brand_heritage_alpine_1795710490876.jpg',
    officialUrl: 'https://www.redbullillume.com/',
  },
  {
    id: 'red-bull-kumite',
    slug: 'red-bull-kumite',
    domain: 'Gaming',
    title: 'Red Bull Kumite',
    kicker: 'Esports · Fighting Games',
    summary:
      'An invitation-only fighting game spectacle held inside a signature steel-mesh cage, pairing Street Fighter legends with Last Chance Qualifier challengers.',
    editorialBody:
      'First staged in Paris in 2015, Red Bull Kumite redefined fighting game tournament presentation with theatrical lighting, single-stage focus, and intense first-to-five exhibition sets.',
    highlights: [
      'Signature octagonal cage arena debuted in Paris (2015)',
      'Staged in Paris, Nagoya, London, Las Vegas, Pretoria, and New York',
      'Features 16-player Top 16 brackets with community Last Chance Qualifiers',
    ],
    imageUrl: '/src/assets/images/urban_culture_music_1795710490424.jpg',
    officialUrl: 'https://www.redbull.com/int-en/event-series/red-bull-kumite',
  },
  {
    id: 'red-bull-home-ground',
    slug: 'red-bull-home-ground',
    domain: 'Gaming',
    title: 'Red Bull Home Ground & Campus Clutch',
    kicker: 'Esports · Tactical Shooters & Collegiate',
    summary:
      'International off-season invitational tournaments for top tactical esports rosters alongside grassroots university competition platforms.',
    editorialBody:
      'Red Bull Home Ground brings premier international Valorant teams together in arenas from London and Tokyo to Berlin, featuring unique map-selection rules ("Home Ground" picks) that reward tactical preparation.',
    highlights: [
      'Red Bull Home Ground international arena invitationals (London, Manchester, Tokyo, Berlin)',
      'Red Bull Solo Q 1v1 amateur League of Legends pathway',
      'Performance camp collaborations with Red Bull Athlete Performance Center',
    ],
    imageUrl: '/src/assets/images/motorsports_racing_track_1795710490485.jpg',
    officialUrl: 'https://www.redbull.com/int-en/gaming',
  },
];

export const RED_BULL_TV_STORIES: TVStory[] = [
  {
    id: 'stratos-doc',
    slug: 'space-jump-red-bull-stratos',
    category: 'Documentary',
    title: 'Space Jump: Inside Red Bull Stratos',
    duration: '52 min Feature',
    releaseYear: '2012 Archive',
    synopsis:
      'Five years of aerospace engineering, pressurized suit testing, and stratospheric meteorology culminating in Felix Baumgartner’s 38.9 km freefall above New Mexico.',
    editorialNotes:
      'Filmed with capsule-mounted cinema cameras and telemetry tracking teams led by Joe Kittinger and Art Thompson.',
    featuredSubjects: ['Felix Baumgartner', 'Joe Kittinger'],
    imageUrl: '/src/assets/images/sports_action_showcase_1795710488884.jpg',
    officialUrl: 'https://www.redbull.com/int-en/films/red-bull-stratos',
  },
  {
    id: 'rb-racing-aero',
    slug: 'anatomy-of-downforce',
    category: 'Motorsports',
    title: 'Anatomy of Downforce: Milton Keynes Wind Tunnel to Grid',
    duration: '38 min Series',
    releaseYear: '2023–2024',
    synopsis:
      'How carbon-fiber layup engineers, CFD aerodynamicists, and pit-wall strategists build and refine a championship-winning Grand Prix car across a 24-race calendar.',
    editorialNotes:
      'Documents composite manufacturing, wind-tunnel correlation, and sub-2-second pit stop choreography.',
    featuredSubjects: ['Oracle Red Bull Racing', 'Max Verstappen'],
    imageUrl: '/src/assets/images/motorsports_racing_track_1795710490485.jpg',
    officialUrl: 'https://www.redbull.com/int-en/tags/formula-1',
  },
  {
    id: 'cliff-diving-edge',
    slug: 'twenty-seven-meters',
    category: 'Adventure',
    title: '27 Meters: Three Seconds Between Rock and Water',
    duration: '44 min Documentary',
    releaseYear: '2024',
    synopsis:
      'Inside the mental preparation and mid-air physics of high divers launching off coastal limestone cliffs in Polignano a Mare and the historic bridge at Mostar.',
    editorialNotes:
      'Captures 1000fps slow-motion entry mechanics where water impact exerts up to 10G deceleration.',
    featuredSubjects: ['Rhiannan Iffland', 'Red Bull Cliff Diving'],
    imageUrl: '/src/assets/images/cliff_diving_ocean_1795710490036.jpg',
    officialUrl: 'https://www.redbull.com/int-en/shows/red-bull-cliff-diving',
  },
  {
    id: 'bc-one-cypher',
    slug: 'art-of-the-cypher',
    category: 'Culture',
    title: 'Art of the Cypher: Twenty Years of Breaking',
    duration: '46 min Documentary',
    releaseYear: '2023',
    synopsis:
      'Tracing Red Bull BC One from its 2004 debut in Biel to the grand Roland-Garros stage in Paris through the footwork, music, and rivalries of its All Stars.',
    editorialNotes:
      'Includes archival battle footage and interviews with three-time champion Hong 10.',
    featuredSubjects: ['Hong 10', 'Red Bull BC One All Stars'],
    imageUrl: '/src/assets/images/urban_culture_music_1795710490424.jpg',
    officialUrl: 'https://www.redbull.com/int-en/channels/red-bull-bc-one',
  },
  {
    id: 'fuschl-origins',
    slug: 'alpine-water-to-global-stage',
    category: 'Behind the Scenes',
    title: 'Fuschl am See: Architecture of a Global Idea',
    duration: '31 min Profile',
    releaseYear: 'Documentary Profile',
    synopsis:
      'An architectural and historical look at Red Bull’s Austrian lakeside headquarters and Hangar-7 in Salzburg, exploring how an independent media house was built inside a beverage company.',
    editorialNotes:
      'Distinguishes verified corporate milestones from brand storytelling principles.',
    featuredSubjects: ['Fuschl am See', 'Hangar-7'],
    imageUrl: '/src/assets/images/brand_heritage_alpine_1795710490876.jpg',
    officialUrl: 'https://www.redbull.com/int-en/energydrink/company-profile',
  },
];

export const BRAND_TIMELINE: BrandTimelineEntry[] = [
  {
    year: '1984',
    era: 'Origins',
    title: 'Co-Founding by Dietrich Mateschitz & Chaleo Yoovidhya',
    type: 'Documented History',
    summary:
      'Inspired by Chaleo Yoovidhya’s functional tonic Krating Daeng in Thailand, Austrian entrepreneur Dietrich Mateschitz partnered with Yoovidhya to establish Red Bull GmbH in Fuschl am See.',
    detail:
      'Between 1984 and 1987, the partners adapted the formulation with carbonation for international tastes and built the iconic silver-and-blue slim 250 ml can.',
  },
  {
    year: '1987',
    era: 'Launch',
    title: 'First Can Sold in Austria (April 1, 1987)',
    type: 'Documented History',
    summary:
      'Red Bull Energy Drink launched on the Austrian market on April 1, 1987—effectively founding an entirely new functional energy beverage category.',
    detail:
      'Early marketing rejected conventional mass-media templates in favor of word-of-mouth sampling at ski resorts, universities, and nocturnal music venues.',
  },
  {
    year: '1992–1997',
    era: 'Expansion & Events',
    title: 'International Markets & Original Event Formats',
    type: 'Documented History',
    summary:
      'International expansion began in Hungary (1992), Germany and the UK (1994), and California (1997), alongside the first Vienna Flugtag in 1992.',
    detail:
      'Rather than buying passive ad space alone, the brand began inventing participatory sporting and cultural properties.',
  },
  {
    year: '2003–2007',
    era: 'Media House Philosophy',
    title: 'Hangar-7, Red Bull Racing & Red Bull Media House',
    type: 'Brand Philosophy',
    summary:
      'With Hangar-7 opening in Salzburg (2003), Red Bull Racing entering F1 (2005), and Red Bull Media House formalizing in 2007, Red Bull operated as a global content studio.',
    detail:
      'Documented shift: the company treats sporting milestones and cultural documentation as primary editorial products rather than secondary sponsorships.',
  },
  {
    year: '2012',
    era: 'Stratosphere',
    title: 'Red Bull Stratos — 38,969m Freefall',
    type: 'Documented History',
    summary:
      'On October 14, 2012, Felix Baumgartner’s stratospheric jump set world records for exit altitude and supersonic freefall, watched live by millions globally.',
    detail:
      'Demonstrated how scientific aerospace R&D and live documentary broadcasting could merge into a single global moment.',
  },
  {
    year: '2021–2024',
    era: 'Modern Era',
    title: '175+ Countries & Multi-Disciplinary Performance',
    type: 'Documented History',
    summary:
      'Red Bull exceeded 12 billion cans sold annually worldwide while expanding Red Bull Athlete Performance Centers and Oracle Red Bull Racing’s 2021–2024 championship run.',
    detail:
      'Continues to balance its core 250 ml functional beverage portfolio with global motorsport, alpine, ocean, and street-culture ecosystems.',
  },
];

export const GLOBAL_LOCATIONS: GlobalLocation[] = [
  {
    id: 'fuschl',
    name: 'Fuschl am See & Salzburg',
    country: 'Austria',
    lat: 47.795,
    lon: 13.275,
    category: 'Headquarters',
    summary: 'Global corporate headquarters on Lake Fuschl and the iconic Hangar-7 aviation & motorsport pavilion in nearby Salzburg.',
    highlights: ['Global HQ since 1984', 'Hangar-7 Exhibition Space', 'Red Bull Ring nearby in Spielberg'],
    regionalAvailabilityNote: 'Home market (launched 1987); full Core, Sugarfree, Zero, and seasonal Editions available.',
  },
  {
    id: 'milton-keynes',
    name: 'Milton Keynes Technology Campus',
    country: 'United Kingdom',
    lat: 52.008,
    lon: -0.688,
    category: 'Motorsports',
    summary: 'Home of Oracle Red Bull Racing, Red Bull Powertrains, and Red Bull Advanced Technologies.',
    highlights: ['6 Constructors’ Championships (2010–2023)', 'Aerodynamics & Composite Manufacturing', 'Wind Tunnel & Simulator Operations'],
    regionalAvailabilityNote: 'UK distribution includes 250ml, 355ml, and 473ml formats across Core and Editions.',
  },
  {
    id: 'virgin-utah',
    name: 'Virgin, Utah',
    country: 'United States',
    lat: 37.204,
    lon: -113.188,
    category: 'Sports Venue',
    summary: 'Red sandstone desert mesas hosting Red Bull Rampage—the defining proving ground of big-mountain freeride MTB.',
    highlights: ['Red Bull Rampage venue since 2001', 'North American Action Sports Hub'],
    regionalAvailabilityNote: 'US portfolio features 8.4 fl oz (250ml), 12 fl oz (355ml), and 16 fl oz (473ml) cans.',
  },
  {
    id: 'mostar',
    name: 'Mostar (Stari Most)',
    country: 'Bosnia & Herzegovina',
    lat: 43.337,
    lon: 17.815,
    category: 'Sports Venue',
    summary: 'Centuries-old limestone arch bridge over the Neretva River—one of the most revered stops on the Red Bull Cliff Diving World Series.',
    highlights: ['27m Men / 21m Women platform drops', 'Historic high-diving tradition'],
    regionalAvailabilityNote: 'European 250ml aluminum portfolio.',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    lat: 35.676,
    lon: 139.65,
    category: 'Culture & Gaming',
    summary: 'Major Asia-Pacific hub for Red Bull Kumite fighting tournaments, Home Ground esports, and urban street dance.',
    highlights: ['Red Bull Home Ground APAC', 'BC One & Street Culture Collaborations', 'Suzuka F1 nearby'],
    regionalAvailabilityNote: 'Japan features 250ml slim cans plus regional limited-release Editions.',
  },
  {
    id: 'sao-paulo',
    name: 'São Paulo & Rio de Janeiro',
    country: 'Brazil',
    lat: -23.55,
    lon: -46.633,
    category: 'Culture & Gaming',
    summary: 'Vibrant Latin American center for street skateboarding, Red Bull BC One World Finals (2006 & 2024), and Red Bull Bragantino football.',
    highlights: ['Red Bull BC One World Final Host (2006, 2024)', 'Street Skateboarding & Football Academy'],
    regionalAvailabilityNote: 'Latin American distribution across 250ml and 355ml cans.',
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    country: 'South Africa',
    lat: -33.925,
    lon: 18.424,
    category: 'Sports Venue',
    summary: 'Big-air kiteboarding capital (Red Bull King of the Air at Bloubergstrand) and African action sports showcase.',
    highlights: ['Red Bull King of the Air', 'Coastal Ocean & Mountain Terrain'],
    regionalAvailabilityNote: '250ml Core, Sugarfree, and select Editions.',
  },
];
