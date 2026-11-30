import {
  ArtisanCommunity,
  BatikClassificationItem,
  ColorSymbolismItem,
  JournalArticle,
  QuizQuestion,
  TimelineEntry
} from '../types/batik';

export const BATIK_CLASSIFICATIONS: BatikClassificationItem[] = [
  {
    id: 'batik-tulis',
    name: 'Batik Tulis',
    indonesianTerm: 'Hand-Drawn Canting Batik',
    authenticityGrade: 'Heirloom & Museum Grade',
    productionTime: '2 weeks to 18 months per cloth',
    waxMethod:
      'Hot liquid malam (beeswax and resin blend) is drawn freehand line by line onto both sides of the cloth using a spouted copper canting.',
    visualCharacteristics: [
      'Subtle organic irregularities and trembling human hand lines',
      'Identical or near-identical motif clarity on both front and reverse faces',
      'Microscopic wax crackle (remukan) and feathering along dye edges',
      'Faint natural aroma of beeswax and botanical bark dyes'
    ],
    materials: 'Mori primissima cotton or ATBM handwoven silk, pure beeswax, damar resin, soga/indigo botanical dyes.',
    historicalSignificance:
      'The original sacred core recognized by UNESCO in 2009 as Intangible Cultural Heritage; every piece is inherently one of a kind.',
    identificationTip:
      'Inspect two identical motifs side-by-side: in Batik Tulis, subtle human variations ensure no two flowers or dots are mathematically identical.'
  },
  {
    id: 'batik-cap',
    name: 'Batik Cap',
    indonesianTerm: 'Copper-Stamped Wax Batik',
    authenticityGrade: 'Authentic Traditional Craft',
    productionTime: '2 to 7 days per cloth',
    waxMethod:
      'A handcrafted welded copper block stamp (canting cap) dipped into molten wax is pressed rhythmically across the fabric in repeating tiles.',
    visualCharacteristics: [
      'Consistent repeating motif geometry with visible faint grid seams between stamps',
      'Wax penetrates deeply so pattern shows cleanly on both sides of the textile',
      'Slightly bolder, uniform wax line weight compared to delicate canting nibs'
    ],
    materials: 'Hand-soldered copper plate stamps (often works of art themselves), cotton mori, traditional wax & dye vats.',
    historicalSignificance:
      'Invented in Java around the mid-19th century to preserve genuine wax-resist craft while making batik accessible to wider communities.',
    identificationTip:
      'Trace the edge of a repeating square tile (roughly 20 × 20 cm) to spot slight stamp alignment overlaps.'
  },
  {
    id: 'batik-kombinasi',
    name: 'Batik Kombinasi',
    indonesianTerm: 'Tulis & Cap Hybrid Batik',
    authenticityGrade: 'Artisanal Heritage Fusion',
    productionTime: '2 to 6 weeks per cloth',
    waxMethod:
      'The primary architectural framework is stamped with copper cap, then master canting artisans hand-draw intricate floral details, birds, and isen-isen stippling.',
    visualCharacteristics: [
      'Structured geometric rhythm paired with expressive freehand accents',
      'Fine canting stippling and color shading inside stamped borders',
      'Full front-and-back dye penetration confirming genuine wax resist'
    ],
    materials: 'Copper cap blocks combined with fine spouted canting pens on primissima cotton or silk.',
    historicalSignificance:
      'Demonstrates the pragmatic ingenuity of Indonesian workshops—honoring canting artistry while sustaining multi-artisan cooperative production.',
    identificationTip:
      'Look for consistent structural outlines filled inside with unique, non-repeating freehand dots and botanical veins.'
  },
  {
    id: 'batik-printing',
    name: 'Textile Printing (Kain Motif Batik)',
    indonesianTerm: 'Screen or Digital Printed Cloth',
    authenticityGrade: 'Industrial Imitation (Not True Wax Batik)',
    productionTime: 'Minutes per meter',
    waxMethod:
      'No hot wax (malam) or resist dyeing is used. Pigments are pressed onto one side of the fabric via silk-screen or rotary printing machines.',
    visualCharacteristics: [
      'Pattern appears sharp on the front face while the reverse side looks faded or pale',
      'Mathematically perfect pixel or screen repetition with zero wax bleed',
      'Crisp chemical edge without the organic halo of resist-dyed threads'
    ],
    materials: 'Synthetic textile inks on cotton, rayon, or polyester.',
    historicalSignificance:
      'Understanding the distinction protects Indonesian batik artisans: Indonesian cultural standards classify printed fabric as "kain bermotif batik" (batik-patterned cloth), not true batik.',
    identificationTip:
      'Flip the textile over: true wax-resist batik penetrates through the fibers to both faces, while printed cloth looks conspicuously paler on the back.'
  }
];

export const COLOR_SYMBOLISM: ColorSymbolismItem[] = [
  {
    id: 'sogan',
    name: 'Sogan Warm Brown',
    javaneseName: 'Soga (Tingi, Jambal & Tegeran)',
    hex: '#5D3A29',
    secondaryHex: '#8F6239',
    naturalSource: 'Tree barks of Ceriops tagal (tingi), Peltophorum pterocarpum (jambal), and Cudrania javanensis (tegeran).',
    regionDominance: 'Surakarta (Solo) & Yogyakarta Royal Courts',
    culturalMeaning:
      'Symbolizes earth, humility, grounded wisdom, and spiritual maturity. Sogan evokes the quiet dignity of Javanese elders and sacred palace wooden architecture.',
    spiritualSignificance: 'Represents human connection to the fertile soil (tanah) from which life springs and returns.'
  },
  {
    id: 'nila',
    name: 'Deep Indigo Blue-Black',
    javaneseName: 'Wedi / Nila (Tom)',
    hex: '#242938',
    secondaryHex: '#3A455B',
    naturalSource: 'Fermented leaves of Indigofera tinctoria mixed with limestone paste and palm sugar.',
    regionDominance: 'Yogyakarta, Pekalongan, Cirebon & Lasem',
    culturalMeaning:
      'Embodies cosmic depth, contemplation, steadfast serenity, and the vast night sky or ocean surrounding the archipelago.',
    spiritualSignificance: 'Indigo fermentation takes days of silent alchemy, symbolizing inner transformation and quiet courage.'
  },
  {
    id: 'mengkudu',
    name: 'Dusty Rose & Mengkudu Crimson',
    javaneseName: 'Abang Mengkudu / Ros Pesisir',
    hex: '#9E5D68',
    secondaryHex: '#D49BA4',
    naturalSource: 'Roots of Morinda citrifolia (mengkudu) blended with candlenut oil, alum, and coastal sappanwood (secang).',
    regionDominance: 'Lasem, Pekalongan, Cirebon, Garut & Madura',
    culturalMeaning:
      'Expresses vitality, joy, feminine grace, auspicious life energy, and warm coastal hospitality across maritime Nusantara.',
    spiritualSignificance: 'In Peranakan and coastal traditions, crimson and soft rose invoke longevity, protection, and celebratory blessing.'
  },
  {
    id: 'gading',
    name: 'Warm Ivory & Cream',
    javaneseName: 'Putih Gading / Gumading',
    hex: '#F4ECDD',
    secondaryHex: '#EFE3CE',
    naturalSource: 'Carefully protected unbleached mori cotton sealed beneath pure beeswax and rice-starch treatments.',
    regionDominance: 'Yogyakarta (Latar Putih) & Garut (Gumading)',
    culturalMeaning:
      'Represents purity of intention, clarity of thought, spiritual transparency, and luminous morning calm.',
    spiritualSignificance: 'In batik, white is not emptiness—it is space deliberately guarded by wax against external stain.'
  },
  {
    id: 'kunyit-emas',
    name: 'Muted Gold & Turmeric',
    javaneseName: 'Kuning Kunyit & Prada',
    hex: '#B38B59',
    secondaryHex: '#D6B784',
    naturalSource: 'Curcuma longa (turmeric), tegeran wood, mundu leaves, or traditional gold-leaf prada accents.',
    regionDominance: 'Solo, Bali, Sumatra & Papua',
    culturalMeaning:
      'Signifies illumination, royal grace, divine warmth, and reverence for ancestral wisdom.',
    spiritualSignificance: 'Golden highlights on ceremonial cloths mirror sunlit morning prayers and harvest gratitude.'
  },
  {
    id: 'hijau-botani',
    name: 'Botanical Sage & Bamboo Green',
    javaneseName: 'Ijo Gadung / Daun',
    hex: '#677B62',
    secondaryHex: '#8C9E84',
    naturalSource: 'Over-dyeing soft turmeric yellow with light indigofera baths, or mango and ketapang leaves.',
    regionDominance: 'Pekalongan, Cirebon, Magetan & Banyumas',
    culturalMeaning:
      'Celebrates fertility, botanical renewal, youthfulness, and living harmony with Indonesia’s tropical forests.',
    spiritualSignificance: 'Evokes growing leaves and fresh mountain springs in coastal and highland textile art.'
  }
];

export const HISTORICAL_TIMELINE: TimelineEntry[] = [
  {
    id: 'ancient-roots',
    period: '7th – 14th Century',
    yearSort: '0700',
    title: 'Stone Reliefs & Nusantara Resist Roots',
    eraCategory: 'Classical Kingdoms',
    summary:
      'Early resist-dye traditions across Java and Sumatra appear on Hindu-Buddhist temple sculptures at Prambanan, Borobudur, and Singhasari—already displaying four-lobed Kawung rosettes and Ceplok grids carved into royal garments.',
    culturalShift: 'Sacred geometric patterns became visual codes of cosmic harmony long before European contact.',
    keyArtifactOrMotif: 'Prajnaparamita statue garment (Singhasari) featuring early Kawung geometry'
  },
  {
    id: 'mataram-keraton',
    period: '17th – 18th Century',
    yearSort: '1650',
    title: 'Mataram Sultanate & The Canting Revolution',
    eraCategory: 'Royal Court Codification',
    summary:
      'The invention of the spouted copper canting allowed delicate linework impossible with earlier bamboo brushes. Within the Yogyakarta and Surakarta palaces, sultans issued Batik Larangan decrees reserving Parang, Kawung, and Semen motifs for royalty.',
    culturalShift: 'Batik evolved into a meditative aristocratic art practiced by court women as spiritual discipline.',
    keyArtifactOrMotif: 'Parang Rusak Barong & Truntum (Kanjeng Ratu Kencana)'
  },
  {
    id: 'pesisir-golden-age',
    period: '19th – Early 20th Century',
    yearSort: '1880',
    title: 'Coastal Pesisir & Peranakan Cultural Synthesis',
    eraCategory: 'Maritime Flourishing',
    summary:
      'Port cities along Java’s northern coast—Pekalongan, Cirebon, Lasem, and Madura—welcomed Chinese, Arab, Indian, and European motifs. Copper stamp (batik cap) technology emerged alongside luminous botanical Buketan and Tiga Negeri masterworks.',
    culturalShift: 'From monochromatic court earth tones to a joyful spectrum of rose, crimson, pastel sage, and coastal blues.',
    keyArtifactOrMotif: 'Pekalongan Buketan & Lasem Tiga Negeri'
  },
  {
    id: 'batik-indonesia',
    period: '1950s – 1970s',
    yearSort: '1955',
    title: 'Batik Indonesia & Post-Independence Identity',
    eraCategory: 'National Heritage',
    summary:
      'Encouraged by President Sukarno and master designer K.R.T. Hardjonagoro (Go Tik Swan), "Batik Indonesia" united Central Javanese philosophy with vibrant coastal colors—creating a shared national emblem beyond regional boundaries.',
    culturalShift: 'Batik transformed from court-restricted attire into an inclusive symbol of modern Indonesian dignity.',
    keyArtifactOrMotif: 'Batik Indonesia synthesis & Batik Pagi-Sore'
  },
  {
    id: 'unesco-2009',
    period: '2 October 2009',
    yearSort: '2009',
    title: 'UNESCO Intangible Cultural Heritage of Humanity',
    eraCategory: 'Global Recognition',
    summary:
      'UNESCO officially inscribed Indonesian Batik onto the Representative List of the Intangible Cultural Heritage of Humanity, recognizing not merely the fabric, but the entire ecosystem of canting craft, natural dyes, oral philosophy, and life-cycle rituals from birth to burial.',
    culturalShift: 'October 2nd is celebrated annually across Indonesia as Hari Batik Nasional (National Batik Day).',
    keyArtifactOrMotif: 'UNESCO Citation: "Techniques, symbolism and culture surrounding hand-dyed cotton and silk"'
  },
  {
    id: 'contemporary-botanical',
    period: '2010s – Present',
    yearSort: '2026',
    title: 'Botanical Revival & Contemporary Archipelago Design',
    eraCategory: 'Living Future',
    summary:
      'A new generation of Indonesian artisans, natural dyers, and textile historians is reviving fermented botanical dyes, zero-waste studio water filtration, and eastern archipelago motifs from Papua, Kalimantan, and Sulawesi.',
    culturalShift: 'Slow-craft transparency, ecological stewardship, and global museum curation sustain batik for future generations.',
    keyArtifactOrMotif: 'Botanical Natural-Dye Revival & Batik Cendrawasih'
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'philosophy-of-malam',
    category: 'Craft Philosophy',
    title: 'The Quiet Patience of Beeswax: Why True Batik Takes Seasons to Bloom',
    subtitle: 'Inside the meditative rhythm of nglowong, nembok, and mbabar in Javanese workshops.',
    author: 'Raden Ajeng Kartika Sari',
    authorRole: 'Senior Textile Curator',
    publishedDate: 'October 2026',
    readTime: '5 min read',
    pullQuote:
      'Wax does not add color to cloth; it guards memory against the dye vat, teaching that what we protect defines what endures.',
    paragraphs: [
      'When visitors first encounter an authentic Batik Tulis cloth draped under warm museum light, they often marvel at its minute stippling and hairline tendrils. Yet the true miracle of Indonesian batik lies in what is invisible at first glance: the choreography of hot liquid malam (beeswax and pine resin) applied at precisely 65 to 75 degrees Celsius.',
      'Before a single drop of wax touches the woven mori cotton, the fabric must be washed, beaten gently with a wooden mallet (ngemplong) to soften its threads, and cured in candlenut oil so botanical dyes bind evenly. Only then does the artisan lift the copper canting, blowing softly across its brass spout to ensure the wax flows without blotting.',
      'Each stage carries its own Javanese verb: nglowong traces the primary skeletal contours; ngiseni fills negative spaces with microscopic seeds, scales, and tendrils; nembok seals luminous ivory zones with thicker wax walls before the cloth enters fermented indigo or soga bark vats. Between every dye immersion, wax must be scraped or boiled away (nglorod) and reapplied anew—meaning a multi-colored Pekalongan or Lasem piece may pass through an artisan’s hands dozens of times across months.'
    ],
    marginNoteTitle: 'Canting Anatomy',
    marginNoteBody:
      'A traditional canting consists of three parts: the nyamplung (brass wax reservoir), the cucuk (delicate pouring spout sized 0.3mm–2mm), and the gagang (bamboo handle).',
    relatedMotifId: 'pekalongan-buketan'
  },
  {
    id: 'botanical-dyes-archipelago',
    category: 'Botanical Chemistry',
    title: 'Leaves, Roots & Clay Vats: Decoding Indonesia’s Living Dye Garden',
    subtitle: 'How tropical bark, fermented indigo, and limestone groundwater paint distinct regional palettes.',
    author: 'Dr. Sekar Ayu Pramesti',
    authorRole: 'Ethnobotanist & Natural Dye Researcher',
    publishedDate: 'September 2026',
    readTime: '6 min read',
    pullQuote:
      'You can often tell which Indonesian riverbank a batik was dyed beside simply by reading the warmth of its crimson and sogan.',
    paragraphs: [
      'Long before synthetic aniline pigments arrived in the late nineteenth century, Indonesian batik dyers were master forest botanists. Their palette did not originate in chemical factories, but in shaded courtyard gardens and coastal clay jars where bark, leaves, and roots underwent slow microbial fermentation.',
      'In Central Java’s Vorstenlanden courts, warm sogan brown comes from combining three complementary barks: tingi for deep reddish earthiness, jambal for soft warm umber, and tegeran heartwood for golden luminosity. Meanwhile along the northern coast in Lasem, artisans discovered that alkaline coastal well water reacts uniquely with Morinda citrifolia (mengkudu) roots to yield a radiant dusty-rose crimson impossible to duplicate in inland Solo.',
      'Today, botanical dye collectives across Yogyakarta, Madura, and Garut are replanting Indigofera tinctoria and sappanwood groves alongside wastewater reed-beds—proving that ancestral luxury and ecological care belong to the same continuous thread.'
    ],
    marginNoteTitle: 'Why Lasem Crimson Glows',
    marginNoteBody:
      'High calcium mineral content in Lasem’s coastal wells acts as a natural mordant enhancer with mengkudu root, deepening its signature rose-crimson hue.',
    relatedMotifId: 'tiga-negeri'
  },
  {
    id: 'silent-language-of-weddings',
    category: 'Cultural Rituals',
    title: 'Reading a Javanese Wedding Through Cloth: From Truntum to Sidoasih',
    subtitle: 'Why families never wear Parang at a marriage ceremony—and what parents silently pray through star blossoms.',
    author: 'Bagus Pratomo',
    authorRole: 'Cultural Historian, Surakarta',
    publishedDate: 'August 2026',
    readTime: '4 min read',
    pullQuote:
      'In traditional Indonesian life, you do not merely dress for a ceremony; you wrap your guests and loved ones in woven blessings.',
    paragraphs: [
      'At a classical Javanese wedding, unspoken prayers are written across yards of hand-waxed cotton. Long before vows are spoken, the attire chosen by each generation communicates its exact role and blessing within the family tapestry.',
      'The parents of the bride and groom traditionally wear Batik Truntum—its constellation of tiny star-like tanjung blossoms recalling Queen Beruk’s quiet devotion. By wearing Truntum, parents express a timeless wish: that their unconditional love will guide the young couple like stars illuminating a clear night.',
      'Meanwhile, the bride and groom step forward in Sidomukti ("may you attain noble prosperity") or Sidoasih ("may compassion deepen across your years"). Parang motifs, despite their royal prestige, are respectfully left in the cedar chest for weddings: their crashing coastal wave energy belongs to courage in battle and governance, whereas marriage calls for blossoms, butterflies, and gathered blessings.'
    ],
    marginNoteTitle: 'The "Sido-" Trilogy',
    marginNoteBody:
      'Sido means "realized" or "to become." Together, Sidomukti (prosperity), Sidoluhur (nobility), and Sidoasih (love) form the moral triad of Javanese bridal cloth.',
    relatedMotifId: 'truntum'
  },
  {
    id: 'eastern-horizons-papua',
    category: 'Regional Discovery',
    title: 'Beyond Java: How Wax-Resist Found New Voice in Sumatra, Kalimantan & Papua',
    subtitle: 'Tracing the creative dialogue between Javanese canting tools and indigenous carvings of the outer islands.',
    author: 'Martha Rumwaropen',
    authorRole: 'Archipelago Textile Contributor',
    publishedDate: 'July 2026',
    readTime: '5 min read',
    pullQuote:
      'When the copper canting traveled east to Jayapura and west to Bengkulu, it did not erase local heritage—it learned to speak new visual languages.',
    paragraphs: [
      'While Java remains the historical cradle of canting batik, reducing Indonesian batik to a single island overlooks one of the archipelago’s richest cultural stories: how wax-resist artistry took root across Sumatra, Kalimantan, Sulawesi, Bali, and Papua.',
      'In Bengkulu, 19th-century artisans fused ornamental Arabic calligraphic strokes with the massive five-petaled Rafflesia flower to create Batik Besurek. Across the Java Sea in South Kalimantan, Banjarese healing stitch-resist traditions evolved alongside Benang Bintik canting motifs celebrating the Dayak Tree of Life.',
      'Far to the east in Papua, contemporary artisans draw the sweeping plumes of the Bird of Paradise (Cendrawasih) encircled by ancestral Sentani barkcloth spirals and Tifa drums—demonstrating that batik is not a frozen museum relic, but a living Indonesian bridge.'
    ],
    marginNoteTitle: 'Archipelago Unity',
    marginNoteBody:
      'Over 28 Indonesian provinces today register distinct regional batik motifs inspired by local flora, architecture, and folklore.',
    relatedMotifId: 'cendrawasih'
  }
];

export const ARTISAN_COMMUNITIES: ArtisanCommunity[] = [
  {
    id: 'laweyan',
    name: 'Kampung Batik Laweyan',
    location: 'Surakarta (Solo), Central Java',
    established: 'Roots dating to 1546 (Pajang Kingdom)',
    specialty: 'Sogan Keraton Tulis, Sidomukti & Truntum',
    description:
      'An architectural enclave of walled merchant heritage houses along the Kabanaran River where generations of master pembatik have guarded Surakarta’s golden sogan dye formulas.',
    preservationEffort: 'Operates cooperative wastewater bio-filtration gardens and open apprenticeship studios for young Javanese designers.'
  },
  {
    id: 'giriloyo',
    name: 'Sentra Batik Tulis Giriloyo',
    location: 'Imogiri, Bantul, Yogyakarta',
    established: '17th-century royal cemetery custodian guild',
    specialty: 'Court-grade Batik Tulis (Parang, Kawung, Tambal)',
    description:
      'Nestled beneath the hills of the Mataram royal tombs, over 600 women artisans in Giriloyo continue exclusively hand-drawn canting work passed down across five centuries.',
    preservationEffort: 'Runs the Giriloyo Batik Museum and hands-on educational ateliers teaching youth the patience of full natural-dye tulis craft.'
  },
  {
    id: 'trusmi',
    name: 'Kampung Batik Trusmi',
    location: 'Plered, Cirebon, West Java',
    established: '15th–16th century (Ki Buyut Trusmi lineage)',
    specialty: 'Mega Mendung & Pesisir Wadasan motifs',
    description:
      'A vibrant village of courtyard workshops where multi-generational families preserve Cirebon’s luminous seven-stage cloud gradients and maritime rockwork borders.',
    preservationEffort: 'Maintains community pattern archives safeguarding over 400 historic Cirebon wadasan and keratonan compositions.'
  },
  {
    id: 'tanjung-bumi',
    name: 'Tanjung Bumi Coastal Guild',
    location: 'Bangkalan, Madura Island',
    established: '19th-century coastal seafaring families',
    specialty: 'Batik Gentongan (buried clay-vat fermentation)',
    description:
      'While fishermen sailed across the Java Sea, Madurese women tended buried terracotta gentong jars—producing some of Indonesia’s most colorfast botanical crimson and gold batiks.',
    preservationEffort: 'Documenting secret maternal natural-dye plant gardens and certifying authentic slow-fermented Gentongan pieces.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Pattern Recognition',
    prompt: 'Which iconic Yogyakarta motif consists of four symmetrical almond-shaped lobes modeled after the cross-section of the sugar palm fruit?',
    svgPreview: 'kawung',
    imageUrl: '/src/assets/images/motif_kawung_sekar_1796043493245.jpg',
    options: ['Parang Rusak', 'Kawung', 'Mega Mendung', 'Truntum'],
    correctIndex: 1,
    explanation:
      'Kawung depicts four symmetrical lobes of the aren (sugar palm) fruit, symbolizing purity of heart, impartial justice, and cosmic balance.'
  },
  {
    id: 'q2',
    category: 'Regional Origin',
    prompt: 'Famous for its seven-layered undulating clouds symbolizing patience and emotional serenity, where does Batik Mega Mendung originate?',
    svgPreview: 'mega-mendung',
    imageUrl: '/src/assets/images/motif_mega_mendung_1796043493155.jpg',
    options: ['Cirebon, West Java', 'Garut, West Java', 'Tanjung Bumi, Madura', 'Bengkulu, Sumatra'],
    correctIndex: 0,
    explanation:
      'Mega Mendung is the signature motif of Cirebon, shaped in the 16th century through cultural synthesis between the Cirebon Sultanate and Chinese maritime heritage.'
  },
  {
    id: 'q3',
    category: 'Cultural Symbolism',
    prompt: 'Which Surakarta motif was created by Kanjeng Ratu Kencana under the night sky and is traditionally worn by parents at weddings as a blessing of unconditional love?',
    svgPreview: 'truntum',
    options: ['Parang Rusak', 'Gringsing', 'Truntum', 'Besurek'],
    correctIndex: 2,
    explanation:
      'Truntum ("to bloom again") depicts starry tanjung blossoms and represents steadfast parental devotion and guidance.'
  },
  {
    id: 'q4',
    category: 'Pattern Recognition',
    prompt: 'How can a visitor immediately distinguish Batik Tambal from Batik Sekar Jagad visually?',
    svgPreview: 'tambal',
    options: [
      'Tambal uses sharp triangular patchwork seams, while Sekar Jagad uses rounded map-like cells',
      'Tambal always depicts birds, while Sekar Jagad never uses brown dye',
      'Tambal is only printed by machine, while Sekar Jagad is woven',
      'Tambal comes from Papua, while Sekar Jagad comes from Bali'
    ],
    correctIndex: 0,
    explanation:
      'Batik Tambal is built from tilted triangles symbolizing healing patchwork, whereas Sekar Jagad features rounded island-like compartments celebrating diversity.'
  },
  {
    id: 'q5',
    category: 'Craft & UNESCO',
    prompt: 'On what date did UNESCO officially recognize Indonesian Batik as an Intangible Cultural Heritage of Humanity (now celebrated as National Batik Day)?',
    options: ['17 August 1945', '2 October 2009', '21 April 1998', '10 November 2012'],
    correctIndex: 1,
    explanation:
      'On 2 October 2009, UNESCO inscribed Indonesian Batik on the Representative List of the Intangible Cultural Heritage of Humanity.'
  },
  {
    id: 'q6',
    category: 'Craft & UNESCO',
    prompt: 'What is the clearest physical test to tell authentic wax-resist Batik (Tulis or Cap) apart from industrial textile printing?',
    options: [
      'True batik smells strongly of synthetic perfume',
      'True batik only uses black ink on polyester',
      'True batik penetrates deeply so the pattern is crisp and vivid on both front and reverse sides',
      'True batik never repeats any geometric shapes'
    ],
    correctIndex: 2,
    explanation:
      'Because hot beeswax penetrates through the cotton fibers before dyeing, genuine Batik Tulis and Batik Cap display rich, clear patterns on both sides.'
  },
  {
    id: 'q7',
    category: 'Regional Origin',
    prompt: 'Why is Lasem’s celebrated heirloom motif called "Batik Tiga Negeri" (Three Lands)?',
    svgPreview: 'tiga-negeri',
    options: [
      'It can only be worn in three royal palaces',
      'Historically, each cloth traveled across Lasem, Pekalongan/Kudus, and Solo for its crimson, indigo, and sogan dyes',
      'It combines three types of silk from Sumatra, Bali, and Papua',
      'It is drawn simultaneously by three artisans using one canting'
    ],
    correctIndex: 1,
    explanation:
      'Tiga Negeri cloths were famously dyed in three distinct cities to capture Lasem’s mineral crimson, Pekalongan’s indigo blue, and Solo’s warm sogan brown.'
  },
  {
    id: 'q8',
    category: 'Cultural Symbolism',
    prompt: 'In Bengkulu (Sumatra), Batik Besurek uniquely pairs stylized ornamental Arabic-inspired calligraphy with which iconic native flower?',
    svgPreview: 'besurek',
    options: ['Lotus (Padma)', 'Jasmine (Melati)', 'Rafflesia arnoldii', 'Frangipani (Kamboja)'],
    correctIndex: 2,
    explanation:
      'Batik Besurek celebrates Bengkulu’s rare giant Rafflesia arnoldii flower alongside rhythmic calligraphic-style strokes.'
  }
];
