import { ArchipelagoRegion } from '../types/batik';

export const ARCHIPELAGO_REGIONS: ArchipelagoRegion[] = [
  {
    id: 'solo',
    name: 'Surakarta (Solo)',
    province: 'Central Java',
    island: 'Java',
    mapX: 334,
    mapY: 274,
    styleCategory: 'Vorstenlanden (Royal Court)',
    signaturePalette: ['#5D3A29', '#A67E46', '#F4ECDD'],
    headline: 'Warm Golden Sogan & Royal Bridal Heritage',
    culturalBackground:
      'Centered around the Kasunanan and Mangkunegaran palaces, Surakarta batik embodies gentle Javanese court refinement. Unlike Yogyakarta’s crisp ivory grounds, Solo classics bathe in warm golden-brown sogan dyes.',
    traditionalTechniques:
      'Fine canting tulis on high-thread-count mori cloth, repeatedly steeped in soga tingi, jambal, and tegeran bark baths to achieve a luminous amber-brown patina.',
    localCraftsmanship:
      'Historic guilds in Kampung Batik Laweyan and Kauman preserve multi-generational family workshops where master pen-draughtswomen (pembatik) still trace classical bridal cloths.',
    iconicMotifIds: ['truntum', 'sidomukti', 'sidoasih'],
    featuredWorkshop: 'Kampung Batik Laweyan (Est. 1546 guild roots)'
  },
  {
    id: 'yogyakarta',
    name: 'Yogyakarta',
    province: 'Special Region of Yogyakarta',
    island: 'Java',
    mapX: 318,
    mapY: 280,
    styleCategory: 'Vorstenlanden (Royal Court)',
    signaturePalette: ['#2A1D19', '#F6F0E4', '#6B4834'],
    headline: 'Sacred Geometry & Crisp Keraton Contrast',
    culturalBackground:
      'Home to the Sultanate of Yogyakarta and Pakualaman Court, Yogyakarta batik is famed for architectural geometry, strict Batik Larangan court edicts, and high-contrast ivory-and-sogan visual clarity.',
    traditionalTechniques:
      'Double-sided canting waxing with crisp white mori grounds (latar putih) achieved by carefully scraping and re-waxing (kerokan) before deep indigo and sogan immersion.',
    localCraftsmanship:
      'Giriloyo in Imogiri and the Tamansari enclave remain living bastions of hand-drawn court batik, passing sacred proportions from grandmother to granddaughter.',
    iconicMotifIds: ['parang-rusak', 'kawung', 'sekar-jagad', 'tambal', 'ceplok-grompol', 'nitik'],
    featuredWorkshop: 'Sentra Batik Tulis Giriloyo, Imogiri'
  },
  {
    id: 'pekalongan',
    name: 'Pekalongan',
    province: 'Central Java (North Coast)',
    island: 'Java',
    mapX: 304,
    mapY: 263,
    styleCategory: 'Pesisir (Coastal Trade)',
    signaturePalette: ['#D49BA4', '#7A8C72', '#D9BC8C'],
    headline: 'Cosmopolitan Botanical Bouquets & Pagi-Sore Craft',
    culturalBackground:
      'As Java’s premier coastal port for Arab, Chinese, Indian, and Dutch traders, Pekalongan transformed batik into a sunlit botanical garden of roses, birds, and pastel harmonies.',
    traditionalTechniques:
      'Ultra-fine stippled background textures (tanahan) combined with multi-bath natural and mineral dyeing, including double-sided Batik Pagi-Sore textiles.',
    localCraftsmanship:
      'Pesindon and Kauman Pekalongan workshops are renowned for meticulous precision—often taking 12 to 24 months to complete a single heirloom Buketan cloth.',
    iconicMotifIds: ['pekalongan-buketan'],
    featuredWorkshop: 'Pesindon & Kauman Coastal Ateliers'
  },
  {
    id: 'cirebon',
    name: 'Cirebon',
    province: 'West Java (North Coast)',
    island: 'Java',
    mapX: 278,
    mapY: 263,
    styleCategory: 'Pesisir (Coastal Trade)',
    signaturePalette: ['#B5727C', '#472D38', '#F3EAE3'],
    headline: 'Wadasan Rockwork & Seven-Layered Clouds',
    culturalBackground:
      'Shaped by the Kasepuhan and Kanoman Sultanates and maritime trade with Ming China, Cirebon batik balances palace spiritual symbolism (keratonan) with airy coastal cloud and rock motifs.',
    traditionalTechniques:
      'Graduated tonal waxing (gradasi) where seven consecutive color baths build luminous depth around crisp canting outlines without dense background stippling.',
    localCraftsmanship:
      'Desa Trusmi preserves hundreds of family studios producing both classical keraton Mega Mendung and Pesisiran sea-garden textiles.',
    iconicMotifIds: ['mega-mendung'],
    featuredWorkshop: 'Kampung Batik Trusmi, Plered'
  },
  {
    id: 'lasem',
    name: 'Lasem',
    province: 'Central Java (Rembang Coast)',
    island: 'Java',
    mapX: 356,
    mapY: 264,
    styleCategory: 'Pesisir (Coastal Trade)',
    signaturePalette: ['#8F3D46', '#2B3A4A', '#6B4834'],
    headline: 'Chicken-Blood Crimson & Three-City Masterworks',
    culturalBackground:
      'One of Java’s earliest Chinese-Javanese maritime settlements, Lasem fused Taoist phoenixes, peonies, and bamboo with Javanese filler dots to birth the legendary Tiga Negeri tradition.',
    traditionalTechniques:
      'Mineral-rich coastal groundwater reacts with Morinda citrifolia (mengkudu) roots to produce Lasem’s unmistakable deep crimson-rose "getih pitik" dye.',
    localCraftsmanship:
      'Heritage mansions in Babagan and Karangturi still house traditional dye vats operated by fifth-generation Peranakan and Javanese artisans.',
    iconicMotifIds: ['tiga-negeri'],
    featuredWorkshop: 'Babagan Heritage Houses, Lasem'
  },
  {
    id: 'madura',
    name: 'Madura',
    province: 'East Java (Madura Island)',
    island: 'Madura',
    mapX: 405,
    mapY: 268,
    styleCategory: 'Pesisir (Coastal Trade)',
    signaturePalette: ['#944348', '#C2934B', '#3D2722'],
    headline: 'Clay-Jar Fermentation & Fearless Coastal Hues',
    culturalBackground:
      'Madurese batik reflects the island’s seafaring character: bold, expressive strokes, uninhibited floral silhouettes, and colors matured patiently inside buried earthenware jars.',
    traditionalTechniques:
      'Batik Gentongan requires submerging waxed cloths in buried terracotta vats for up to one year, yielding extraordinarily durable, luminous natural hues.',
    localCraftsmanship:
      'Coastal women in Tanjung Bumi, Bangkalan guard secret botanical dye recipes passed solely along maternal lines.',
    iconicMotifIds: ['gentongan'],
    featuredWorkshop: 'Tanjung Bumi Guild, Bangkalan'
  },
  {
    id: 'banyumas',
    name: 'Banyumas & Interior East Java',
    province: 'Central & East Java',
    island: 'Java',
    mapX: 300,
    mapY: 277,
    styleCategory: 'Vorstenlanden (Royal Court)',
    signaturePalette: ['#5D7059', '#4B3227', '#EFE6D5'],
    headline: 'Egalitarian Earth Tones & Agrarian Poetry',
    culturalBackground:
      'Bridging Sundanese openness and Javanese philosophy, Banyumas and interior East Java (Magetan, Pacitan) celebrate agrarian life—bamboo groves, river reeds, and village humility.',
    traditionalTechniques:
      'Both sides of the cloth are carefully waxed (tembus) with bold sogan and indigo outlines, often emphasizing sturdy everyday elegance.',
    localCraftsmanship:
      'Sokaraja (Banyumas) and Sidomukti (Magetan) workshops sustain rural cooperative batik traditions deeply tied to local ecology.',
    iconicMotifIds: ['pring-sedapur'],
    featuredWorkshop: 'Sokaraja & Sidomukti Village Cooperatives'
  },
  {
    id: 'garut',
    name: 'Garut & Tasikmalaya',
    province: 'West Java (Priangan Highlands)',
    island: 'Java',
    mapX: 256,
    mapY: 275,
    styleCategory: 'Priangan & West Java',
    signaturePalette: ['#EFE3CE', '#C67B84', '#5A3A2E'],
    headline: 'Gumading Ivory Grounds & Sundanese Grace',
    culturalBackground:
      'Batik Priangan from Garut and Tasikmalaya radiates gentle highland optimism—swapping rigid royal hierarchy for playful mountain slopes, wild orchids, and luminous ivory backgrounds.',
    traditionalTechniques:
      'Signature "gumading" cream backgrounds tinted subtly with turmeric and root infusions, paired with rose-terracotta and sogan lines.',
    localCraftsmanship:
      'Tarogong (Garut) and Ciroyom (Tasikmalaya) continue delicate hand-drawn traditions favored by collectors of refined daily kain.',
    iconicMotifIds: ['lereng-garut'],
    featuredWorkshop: 'Tarogong Artisanal Enclave, Garut'
  },
  {
    id: 'betawi',
    name: 'Betawi (Jakarta)',
    province: 'DKI Jakarta',
    island: 'Java',
    mapX: 232,
    mapY: 258,
    styleCategory: 'Pesisir (Coastal Trade)',
    signaturePalette: ['#B5727C', '#C49449', '#2A1D19'],
    headline: 'Urban Maritime Memory & Tumpal Borders',
    culturalBackground:
      'Batik Betawi weaves together Jakarta’s coastal Malay, Javanese, Arab, and Chinese heritage—highlighting Ciliwung river flora, ondel-ondel guardians, and classic triangular tumpal borders.',
    traditionalTechniques:
      'Bright coastal wax-resist dyeing paired with prominent triangular tumpal geometry along the sarong head (kepala kain).',
    localCraftsmanship:
      'Revitalized studios in Setu Babakan, Terogong, and Marunda nurture a vibrant urban batik renaissance.',
    iconicMotifIds: ['pekalongan-buketan', 'sekar-jagad'],
    featuredWorkshop: 'Kampung Batik Terogong & Setu Babakan'
  },
  {
    id: 'bali',
    name: 'Bali',
    province: 'Bali',
    island: 'Bali',
    mapX: 442,
    mapY: 286,
    styleCategory: 'Outer Archipelago',
    signaturePalette: ['#8D494B', '#352724', '#EFE4D0'],
    headline: 'Island Mythology & Sacred Protective Scales',
    culturalBackground:
      'While Bali is anciently famed for double-ikat Gringsing and songket weaves, Balinese artisans embraced wax-resist batik in the 20th century to depict frangipani blossoms, Barong guardians, and temple carvings.',
    traditionalTechniques:
      'Expressive hand-drawn canting work paired with bold brush-applied coastal dyes and traditional gold-leaf prada accents.',
    localCraftsmanship:
      'Tohpati and Gianyar workshops blend Balinese painting traditions with fine cotton and silk batik.',
    iconicMotifIds: ['gringsing'],
    featuredWorkshop: 'Tohpati & Gianyar Textile Guilds'
  },
  {
    id: 'kalimantan',
    name: 'Kalimantan (Sasirangan & Benang Bintik)',
    province: 'South & Central Kalimantan',
    island: 'Kalimantan',
    mapX: 390,
    mapY: 165,
    styleCategory: 'Outer Archipelago',
    signaturePalette: ['#9E5D68', '#A67E46', '#38251E'],
    headline: 'Riverine Healing Cloths & Dayak Hornbill Geometry',
    culturalBackground:
      'Kalimantan’s resist-dye heritage unites Banjarese Sasirangan stitch-resist healing textiles and Central Kalimantan’s Batang Garing (Tree of Life) canting batik.',
    traditionalTechniques:
      'Combines hand-drawn canting motifs of Dayak shield spirals and hornbills with stitched resist lines and natural forest dyes.',
    localCraftsmanship:
      'Banjarmasin and Palangka Raya cooperatives preserve healing motifs historically woven for ceremonial purification.',
    iconicMotifIds: ['sekar-jagad'],
    featuredWorkshop: 'Kampung Sasirangan & Benang Bintik Palangka Raya'
  },
  {
    id: 'sumatra',
    name: 'Sumatra (Bengkulu & Jambi)',
    province: 'Bengkulu & Jambi',
    island: 'Sumatra',
    mapX: 145,
    mapY: 196,
    styleCategory: 'Outer Archipelago',
    signaturePalette: ['#A45A63', '#B98E4E', '#271E1C'],
    headline: 'Calligraphic Besurek & Sumatran Botanical Heritage',
    culturalBackground:
      'Sumatran batik flourishes especially in Bengkulu (Batik Besurek) and Jambi (Batik Jambi), translating woodcarving, songket florals, and Islamic calligraphic rhythm into wax-resist silk and cotton.',
    traditionalTechniques:
      'Rich deep-toned dyeing using gambier, sappanwood, and lac resin, drawing rhythmic non-literal script and giant Rafflesia blossoms.',
    localCraftsmanship:
      'Seberang Kota Jambi and Bengkulu family studios sustain heirloom Sumatran motifs across generations.',
    iconicMotifIds: ['besurek'],
    featuredWorkshop: 'Seberang Kota Jambi & Besurek Bengkulu Studios'
  },
  {
    id: 'sulawesi',
    name: 'Sulawesi (Toraja & Gorontalo)',
    province: 'South Sulawesi & Gorontalo',
    island: 'Sulawesi',
    mapX: 528,
    mapY: 175,
    styleCategory: 'Outer Archipelago',
    signaturePalette: ['#8D494B', '#C2934B', '#2A1D19'],
    headline: 'Ancestral Tongkonan Carvings in Wax Resist',
    culturalBackground:
      'Sulawesi’s modern heritage batiks adapt ancient Torajan Tongkonan house carvings (Pa’tedong, Pa’barre Allo) and Bugis Lontara botanicals onto breathable cotton.',
    traditionalTechniques:
      'Precision geometric canting work mirroring carved buffalo-horn and sun-ray reliefs in deep earth, gold, and crimson palettes.',
    localCraftsmanship:
      'Artisan collectives in Makassar, Rantepao, and Gorontalo (Karawo-Batik hybrids) bridge woven and waxed traditions.',
    iconicMotifIds: ['ceplok-grompol'],
    featuredWorkshop: 'Rantepao & Makassar Heritage Workshops'
  },
  {
    id: 'papua',
    name: 'Papua',
    province: 'Papua & West Papua',
    island: 'Papua',
    mapX: 775,
    mapY: 220,
    styleCategory: 'Outer Archipelago',
    signaturePalette: ['#C49449', '#A65E64', '#38251E'],
    headline: 'Cendrawasih Plumes & Sentani Barkcloth Spirals',
    culturalBackground:
      'Batik Papua translates centuries-old Asmat woodcarving, Tifa drums, and Lake Sentani barkcloth painting into vibrant contemporary Indonesian wax-resist textiles.',
    traditionalTechniques:
      'Bold canting and cap outlining filled with warm mineral ochres, ironwood browns, and golden plumes.',
    localCraftsmanship:
      'Jayapura and Sentani artisan centers empower local mothers and carvers to document eastern Indonesian cosmology on cloth.',
    iconicMotifIds: ['cendrawasih'],
    featuredWorkshop: 'Sentani & Jayapura Indigenous Batik Collective'
  }
];
