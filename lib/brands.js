// Marcas y vídeos UGC. Los vídeos viven en /public/ugc/<slug>-<n>.mp4 (+ .webp de portada).
// cat: skincare | makeup | fragrance | hair | fashion | fitness | lifestyle
// Todas las marcas tienen página propia: /marcas/<slug> y /en/brands/<slug>
//
// PARA MAHOLA: rellena estos tres datos de cada marca y aparecen solos en su página.
//   campaigns: 3            -> número de campañas hechas con la marca
//   since: '2024'           -> año de la primera colaboración
//   fav: { es: '...', en: '...' }  -> la campaña favorita, en una frase
//   modo: 'marca' | 'perfil' | 'ambos'  -> si el contenido se entregó a la marca, se publicó en su perfil, o las dos
// Lo que dejes sin rellenar simplemente no se muestra.

export const CATS = {
  skincare: { es: 'Skincare', en: 'Skincare' },
  makeup: { es: 'Maquillaje y uñas', en: 'Makeup & nails' },
  fragrance: { es: 'Perfume', en: 'Fragrance' },
  hair: { es: 'Cabello', en: 'Haircare' },
  fashion: { es: 'Moda', en: 'Fashion' },
  fitness: { es: 'Fitness', en: 'Fitness' },
  lifestyle: { es: 'Lifestyle', en: 'Lifestyle' },
};

const EMBAJADORA = { es: 'Embajadora', en: 'Brand ambassador' };
const CANJE = { es: 'Canje', en: 'Gifted' };
const AFILIADA = { es: 'Afiliada', en: 'Affiliate' };

// d = duración en segundos de cada vídeo, en orden
// nuevos = cuántos de esos vídeos, contando desde el final, se subieron en enero de 2027
// logro = el mejor dato de la campaña · ig = reels publicados · propio = no fue campaña
export const BRANDS = [
  {
    slug: 'huda-beauty', name: 'Huda Beauty', cat: 'makeup', page: true, d: [4.9], videoCredit: true, propio: true,
    es: { t: 'Huda Beauty, en rosa de arriba abajo', p: 'Pieza con dirección visual: escenario rosa, vestuario a juego, el logo detrás y la marca convertida en personaje. Expresión, actitud y estilismo al servicio de un universo, no solo de un producto.' },
    en: { t: 'Huda Beauty, pink from top to bottom', p: 'A piece with real art direction: a pink set, matching wardrobe, the logo behind and the brand turned into a character. Expression, attitude and styling serving a whole universe, not just a product.' },
  },
  {
    slug: 'cerave', name: 'CeraVe', cat: 'skincare', page: true, d: [34.4, 30.1, 15.4, 66.5], nuevos: 2, campaigns: 2, since: '2026', tipo: EMBAJADORA, modo: 'perfil',
    fav: { es: "Si tu piel necesita hidratación de verdad, esta rutina es perfecta para ti.", en: "If your skin is asking for real hydration, this routine is perfect for you." },
    ig: ["DTnaZ9nDAK8", "DVv-80yjAkE"],
    es: { t: 'Piel normal, seca y bien explicada', p: 'La rutina de mañana contada en primera persona, el producto en la mano y una charla a cámara para resolver dudas: qué me pongo, en qué orden y por qué.' },
    en: { t: 'Dry skin, properly explained', p: 'A morning routine told first-hand, the product in hand and a talk to camera that clears up doubts: what I use, in what order and why.' },
  },
  {
    slug: 'loreal-paris', name: "L'Oréal Paris", cat: 'makeup', page: true, d: [6.9, 21.0, 19.2, 31.0, 58.6], nuevos: 2, campaigns: 7, since: '2026', tipo: EMBAJADORA, modo: 'perfil',
    fav: { es: "La libertad para crear el contenido, y poder grabar muchas de las piezas en la playa.", en: "The freedom to create, and getting to film so many of the pieces at the beach." },
    ig: ["DZutRPXNkzV", "DZkw_dRNM6U", "DV6WO8QDGf_", "DXMzWz-tbBw", "DXUwGtvNldc", "DXPIIswtrWX"],
    es: { t: 'De la playa a la feria', p: 'Un get ready with me completo, el sérum y el protector solar en la playa, una cita por Valencia y el pelo con Elvive Collagen Lifter a prueba de una noche de feria.' },
    en: { t: 'From the beach to the funfair', p: 'A full get ready with me, serum and sunscreen at the beach, a date around Valencia and Elvive Collagen Lifter hair put to the test on a night at the funfair.' },
  },
  {
    slug: 'shein', name: 'SHEIN', cat: 'fashion', page: true, d: [21.1, 12.0, 13.3, 11.4, 12.0, 12.8, 10.8, 11.1, 13.6, 13.3], nuevos: 8, photos: ['shein-1', 'shein-2', 'shein-3'], photoCredit: true, campaigns: 20, since: '2026', tipo: { es: 'Influencer de la marca', en: 'Brand influencer' }, modo: 'perfil',
    fav: { es: "Después de tanto tiempo con ellos he descubierto mi estilo y mi esencia, y me han dado libertad creativa.", en: "After so long working together I have found my own style, and they have given me creative freedom." },
    logro: { es: "1,7 millones de visualizaciones", en: "1.7 million views" },
    ig: ["DZ5gpAWNShI", "DaLLp7It0Ei", "DaNUaX0tuce", "Da2rcdVtIdF", "DbDcdVbtm26", "DbXyLRwtPmo", "DbbcbbVNtTr", "Db5lHAUNeRx", "DcOtEActsxR", "DcbxMA7tbui", "DceSSXPx1Rn", "Dcg3EebRECm", "DctuqrntYkq", "Dct5KQ-tL8q", "DdY7khNtEvC", "DdhB9U9trcC", "Ddl-caEtHxa", "DdobwsENZK_", "DdtnzsFtEIF", "DeFAn7hNA5Z", "De9u3ZjNqtL", "DfDiuHFNLI1", "DfGH94MNmrW", "DfSYTLpNP8B", "DfXwdeTtfFs", "DfcgedNNIM4", "Dfh4K1GNFdf", "DfnKPfYtI67", "DgGSet8NVeF", "DgK91mPNXHH", "DgQIJAStv0w", "DgkpkaBtBjE", "Dgns7IBNTqt", "Dgu5HbeNkmI", "Dgx3KoGtMQA", "Dgz-yhOtWOg", "Dg29SFstbKD", "Dg5coT3Nl8V", "DhBr04oNiqc", "DhGFdxtNbJD", "DhI-HDdt0M_", "DhN9oUsNQhq", "Dhd9oMON89I", "DhgBLNYN5l7", "DhivBxqBphc", "DhnxxErNLgT"],
    es: { t: 'Un look para cada plan', p: 'Try-ons con ritmo: bikinis, viajes, un crucero, Nochevieja y el día a día. Una prenda tras otra, para que se vea cómo queda la ropa en movimiento y no solo en percha.' },
    en: { t: 'A look for every plan', p: 'Try-ons with rhythm: swimwear, trips, a cruise, New Year’s Eve and everyday life. One piece after another, so you see how the clothes move and not just how they hang.' },
  },
  {
    slug: 'mugler', name: 'Mugler', cat: 'fragrance', page: true, d: [11.8, 9.2], campaigns: 2, since: '2025', tipo: { es: 'Embajadora', en: 'Brand ambassador' }, modo: 'ambos',
    fav: { es: "Lo que más me gusta de las campañas de perfume es la esencia de cada fragancia.", en: "What I love most about fragrance campaigns is the essence of each scent." },
    ig: ["DVtdQxCjX-p", "DXZn-7UN-Ng"],
    es: { t: 'Angel y Alien, dos perfumes en un plano', p: 'Perfume en vídeo corto: luz cuidada, el frasco como protagonista y una expresión que cuenta lo que no se puede oler.' },
    en: { t: 'Angel and Alien in a single frame', p: 'Fragrance in short-form: careful lighting, the bottle as the hero and an expression that says what you cannot smell.' },
  },
  {
    slug: 'vichy', name: 'Vichy', cat: 'skincare', page: true, d: [17.3], campaigns: 1, since: '2026', tipo: EMBAJADORA, modo: 'perfil',
    ig: ["Dah4u6kNMZW"],
    es: { t: 'La crema que va al neceser', p: 'Producto en mano, textura en la piel y una frase clara de por qué lo uso. Directo, cercano y en menos de veinte segundos.' },
    en: { t: 'The cream that makes it into the bag', p: 'Product in hand, texture on skin and one clear line on why I use it. Direct, warm and under twenty seconds.' },
  },
  {
    slug: 'garnier', name: 'Garnier', cat: 'skincare', page: true, d: [11.6, 11.5, 16.7, 14.3], nuevos: 1, campaigns: 3, since: '2025', tipo: EMBAJADORA, modo: 'perfil',
    fav: { es: "Pelazo, frescura y playa.", en: "Great hair, freshness and the beach." },
    ig: ["DUQhVNwDKy1", "DTf-vYHDSsE", "DZaJUpDNb0-"],
    es: { t: 'De la ducha a la playa', p: 'Cuatro piezas para Garnier: la mascarilla de aguacate en primer plano, las texturas, un bodegón de producto con color y una escena de verano en la playa.' },
    en: { t: 'From the shower to the beach', p: 'Four pieces for Garnier: the avocado mask in close-up, the textures, a colourful product still life and a summer scene at the beach.' },
  },
  {
    slug: 'la-roche-posay', name: 'La Roche-Posay', cat: 'skincare', page: true, d: [24.1], campaigns: 1, since: '2026', tipo: EMBAJADORA, modo: 'perfil',
    fav: { es: "El dúo que mi piel necesitaba.", en: "The duo my skin needed." },
    ig: ["DZhosaENcFU"],
    es: { t: 'Effaclar para piel con granitos', p: 'Reseña a cámara con los productos a la vista: el problema, lo que he probado y lo que me ha funcionado.' },
    en: { t: 'Effaclar for breakout-prone skin', p: 'A to-camera review with the products in shot: the problem, what I tried and what actually worked.' },
  },
  {
    slug: 'maybelline', name: 'Maybelline', cat: 'makeup', page: true, d: [24.4, 13.2, 37.9], nuevos: 1, campaigns: 4, since: '2026', tipo: EMBAJADORA, modo: 'perfil',
    fav: { es: "Maybelline todo lo hace bien.", en: "Maybelline gets everything right." },
    ig: ["DWt35AWtQCq", "DV_v6yJjZOY", "DVi28EJjKvT", "DVdxuCUDHID"],
    es: { t: 'Maquillaje que aguanta unas Fallas', p: 'Labios puestos a prueba en la vida real, un día entero de Fallas, y un get ready with me paso a paso con todo el neceser.' },
    en: { t: 'Makeup that lasts a whole Fallas day', p: 'Lips put to the test in real life, through a full day of Fallas in Valencia, and a step-by-step get ready with me with the whole makeup bag.' },
  },
  {
    slug: 'kiehls', name: "Kiehl's", cat: 'skincare', page: true, d: [25.2], campaigns: 1, since: '2025', tipo: EMBAJADORA, modo: 'perfil',
    fav: { es: "El limpiador facial estaba increíble.", en: "The facial cleanser was incredible." },
    ig: ["DU8xJVljYXO"],
    es: { t: 'Reseña de crema a cámara', p: 'Una reseña honesta, con el producto en mano y la textura explicada.' },
    en: { t: 'A to-camera cream review', p: 'An honest review with the product in hand and the texture explained.' },
  },
  {
    slug: 'cosrx', name: 'COSRX', cat: 'skincare', page: true, d: [22.8, 10.0], campaigns: 2, since: '2025', tipo: { es: 'Canje', en: 'Gifted' }, modo: 'perfil',
    fav: { es: "Crear contenido con una amiga.", en: "Creating it with a friend." },
    logro: { es: "10.000 visualizaciones", en: "10,000 views" },
    ig: ["DXHFoKONM3N", "DWJ_nR1tlcB"],
    es: { t: 'Skincare con humor y en compañía', p: 'Mascarillas y planes de día libre: skincare coreano contado como un meme.' },
    en: { t: 'Skincare with humour and company', p: 'Sheet masks and day-off plans: Korean skincare told like a meme.' },
  },
  {
    slug: 'lancome', name: 'Lancôme', cat: 'makeup', page: true, d: [14.2, 13.1, 15.8], nuevos: 2, campaigns: 4, since: '2024', tipo: { es: 'Embajadora', en: 'Brand ambassador' }, modo: 'ambos',
    fav: { es: "La máscara que me enviaron me dio un volumen increíble en las pestañas.", en: "The mascara they sent gave my lashes incredible volume." },
    ig: ["DV35qrgjeiV"],
    es: { t: 'Pestañas, piel y un lanzamiento', p: 'La máscara probada en plena tienda, la crema Hydra Zen en la rutina de mañana y una reacción a cámara para presentar una novedad.' },
    en: { t: 'Lashes, skin and a launch', p: 'The mascara tried on right in the store, Hydra Zen cream in a morning routine and a reaction to camera to introduce something new.' },
  },
  {
    slug: 'nyx', name: 'NYX', cat: 'makeup', page: true, d: [18.6], since: '2026', campaigns: 1, tipo: EMBAJADORA, modo: 'perfil',
    fav: { es: "El gloss que no decepciona.", en: "The gloss that never lets you down." },
    ig: ["DUlUT3TjVK2"],
    es: { t: 'El mejor combo de labios', p: 'Perfilador y gloss, paso a paso y con pregunta a la comunidad.' },
    en: { t: 'The best lip combo', p: 'Liner and gloss step by step, with a question for the community.' },
  },
  {
    slug: 'essie', name: 'Essie', cat: 'makeup', page: true, d: [13.1], campaigns: 1, since: '2025', tipo: AFILIADA, modo: 'perfil',
    fav: { es: "La libertad creativa.", en: "The creative freedom." },
    ig: ["DUTCx1SjFY5"],
    es: { t: 'Si se te rompe una uña', p: 'Un problema real resuelto en trece segundos.' },
    en: { t: 'When a nail breaks', p: 'A real problem solved in thirteen seconds.' },
  },
  {
    slug: 'azzaro', name: 'Azzaro', cat: 'fragrance', page: true, d: [29.6], campaigns: 1, since: '2026', tipo: EMBAJADORA, modo: 'perfil',
    fav: { es: "Hice feliz a mi marido con este regalo.", en: "I made my husband happy with this one." },
    ig: ["DVyzyJJjVWu"],
    es: { t: 'Un perfume como regalo', p: 'Storytelling de pareja para una fragancia masculina.' },
    en: { t: 'A fragrance as a gift', p: 'Couple storytelling for a men’s fragrance.' },
  },
  {
    slug: 'cacharel', name: 'Cacharel', cat: 'fragrance', page: true, d: [14.1], campaigns: 1, since: '2025', tipo: { es: 'Embajadora', en: 'Brand ambassador' }, modo: 'ambos',
    fav: { es: "El olor de la fragancia: transmite frescura.", en: "The scent itself: it feels fresh." },
    ig: ["DaP8_PVtxRD"],
    es: { t: 'Yummy Flower Mist, bruma de vainilla', p: 'Embajadora de Cacharel. Perfume en formato corto y dulce: el gesto de perfumarse, el frasco en primer plano y una expresión que cuenta lo que no se puede oler.' },
    en: { t: 'Yummy Flower Mist, a vanilla body mist', p: 'Cacharel ambassador. Fragrance in short-form: the gesture of spraying it, the bottle in close-up and an expression that says what you cannot smell.' },
  },
  {
    slug: 'pantene', name: 'Pantene', cat: 'hair', page: true, d: [21.2], campaigns: 1, since: '2025', tipo: CANJE, modo: 'perfil',
    fav: { es: "Cabello abundante y fuerte gracias a este producto.", en: "Fuller, stronger hair thanks to this product." },
    ig: ["DU-9fKLjC3F"],
    es: { t: 'Pelo sin vida, pelo con brillo', p: 'Antes y después con el sérum en mano.' },
    en: { t: 'From dull to shiny hair', p: 'Before and after, serum in hand.' },
  },
  {
    slug: 'tresemme', name: 'TRESemmé', cat: 'hair', page: true, d: [9.0], propio: true,
    es: { t: 'Peinado de diario', p: 'Producto de styling en una rutina rápida.' },
    en: { t: 'Everyday styling', p: 'A styling product in a quick routine.' },
  },
  {
    slug: 'nyk1', name: 'NYK1', cat: 'hair', page: true, d: [10.4], campaigns: 1, since: '2024', tipo: CANJE, modo: 'perfil',
    fav: { es: "El sérum de pestañas se convirtió en mi favorito.", en: "The lash serum became my favourite." },
    ig: ["DCzkCrJIMjc"],
    es: { t: 'Unboxing de haircare', p: 'Champú y acondicionador del paquete al lavabo.' },
    en: { t: 'Haircare unboxing', p: 'Shampoo and conditioner from box to basin.' },
  },
  {
    slug: 'esgir', name: 'Esgir', cat: 'lifestyle', page: true, d: [26.4], propio: true,
    es: { t: 'Reseña a cámara con micro', p: 'Formato entrevista, directo y creíble.' },
    en: { t: 'Mic-in-hand review', p: 'Interview format, direct and believable.' },
  },
  {
    slug: 'glocolens', name: 'Glocolens', cat: 'makeup', page: true, d: [18.4], campaigns: 1, since: '2025', tipo: CANJE, modo: 'perfil',
    fav: { es: "Nunca había usado lentillas y me encantaron.", en: "I had never worn lenses before and I loved them." },
    logro: { es: "12.000 visualizaciones", en: "12,000 views" },
    ig: ["DVJmBAPjV47"],
    es: { t: 'Lentillas de color, el PR', p: 'Unboxing y prueba de cuatro pares.' },
    en: { t: 'Coloured lenses PR', p: 'Unboxing and trying four pairs.' },
  },
  {
    slug: 'rena-chris', name: 'Rena Chris', cat: 'skincare', page: true, d: [15.6], campaigns: 1, since: '2025', tipo: CANJE, modo: 'perfil',
    fav: { es: "El estilo de vídeo que me pidieron fue un reto y me encantó.", en: "The style of video they asked for was a challenge and I loved it." },
    ig: ["DRr_XvsAjHh"],
    es: { t: 'Gua sha de acupresión', p: 'Self-care en plano detalle.' },
    en: { t: 'Acupressure gua sha', p: 'Self-care in close-up.' },
  },
  {
    slug: 'yesstyle', name: 'YesStyle', cat: 'skincare', page: true, d: [12.8, 15.4], nuevos: 1, campaigns: 1, since: '2026', tipo: CANJE, modo: 'perfil',
    fav: { es: "La piel, hidratadísima.", en: "Skin, deeply hydrated." },
    ig: ["DaAd699tmw7"],
    es: { t: 'K-beauty, de la caja a la piel', p: 'La caja abierta a cámara y los productos coreanos ya puestos en la rutina.' },
    en: { t: 'K-beauty, from box to skin', p: 'The box opened on camera and the Korean products already in the routine.' },
  },
  {
    slug: 'cossy-island', name: 'Cossy Island', cat: 'fashion', page: true, d: [10.3], campaigns: 1, since: '2024', tipo: CANJE, modo: 'perfil',
    fav: { es: "Amé esta marca: es muy elegante y única.", en: "I loved this brand: so elegant and one of a kind." },
    ig: ["DDfcgHZoibA"],
    es: { t: 'Bolso y tacones por la ciudad', p: 'Moda en la calle, con ritmo de paseo.' },
    en: { t: 'Bag and heels around town', p: 'Street fashion with a walking rhythm.' },
  },
  {
    slug: 'mooslover', name: 'Moonslover', cat: 'fashion', page: true, d: [12.0, 15.6], campaigns: 3, since: '2024', tipo: CANJE, modo: 'perfil',
    fav: { es: "La calidad de la ropa: la tela es increíble.", en: "The quality of the clothes: the fabric is incredible." },
    logro: { es: "17.000 visualizaciones", en: "17,000 views" },
    ig: ["DCfFcx-ICmq", "DBHV2c5Il-_", "C_sj7vzoaoo"],
    es: { t: 'Conjunto cómodo, del paquete al parque', p: 'Unboxing y paseo con la prenda puesta.' },
    en: { t: 'Loungewear, from parcel to park', p: 'Unboxing and a walk wearing it.' },
  },
  {
    slug: 'prozis', name: 'Prozis', cat: 'fitness', page: true, d: [56.3], propio: true,
    es: { t: 'Ropa deportiva, try-on', p: 'Conjuntos de entreno probados en casa, con movimiento: cómo sientan y cómo aguantan.' },
    en: { t: 'Activewear try-on', p: 'Training sets tried on at home, in motion: how they fit and how they hold up.' },
  },
  {
    slug: 'temu', name: 'Temu', cat: 'lifestyle', page: true, d: [27.4, 45.9, 36.8], campaigns: 1, since: '2024', tipo: AFILIADA, modo: 'perfil',
    es: { t: 'Hauls y rutina de noche', p: 'Haul de casa, maquillaje probado y night routine.' },
    en: { t: 'Hauls and a night routine', p: 'A home haul, makeup tested and a night routine.' },
  },
  {
    slug: 'meoki', name: 'Meoki', cat: 'lifestyle', page: true, d: [13.9, 39.2], campaigns: 3, since: '2024', tipo: EMBAJADORA, modo: 'ambos',
    fav: { es: "Trabajar con esta marca fue una experiencia muy buena.", en: "Working with this brand was a great experience." },
    logro: { es: "Más de 200 ventas para la marca", en: "Over 200 sales for the brand" },
    ig: ["C6oaJNJIp8p", "DAWggHeoj7x", "DB4lMlhIMpu"],
    es: { t: 'El vaso que va a todas partes', p: 'Producto integrado en el día a día, sin forzar.' },
    en: { t: 'The tumbler that goes everywhere', p: 'A product woven into everyday life, never forced.' },
  },
  {
    slug: 'sheglam', name: 'SHEGLAM', cat: 'makeup', page: true, d: [9.4, 42.7, 77.5, 77.1], nuevos: 4,
    es: { t: 'Base, coloretes y melena', p: 'Los tonos en piel morena, uno por uno, para que nadie compre a ciegas. Y dos piezas de pelo, antes y después de peinar.' },
    en: { t: 'Foundation, blush and hair', p: 'Every shade on brown skin, one by one, so nobody has to buy blind. Plus two hair pieces, before and after styling.' },
  },
  {
    slug: 'kerastase', name: 'Kérastase', cat: 'hair', page: true, d: [33.3], nuevos: 1,
    es: { t: 'Beauty sleep para el pelo', p: 'La rutina de noche con el dúo de sérums: raíz, medios y puntas, y a dormir sin aclarar.' },
    en: { t: 'Beauty sleep for your hair', p: 'A night routine with the serum duo: roots, lengths and ends, then straight to bed with no rinsing.' },
  },
  {
    slug: 'lorealistar', name: 'Lorealistar by L’Oréal', cat: 'skincare', page: true, d: [44.8, 35.2, 15.2], nuevos: 3, tipo: EMBAJADORA,
    es: { t: 'El club de embajadoras de L’Oréal', p: 'La caja que recibo como embajadora, abierta y probada a cámara: CeraVe, Vichy, La Roche-Posay, Kiehl’s y Garnier en una misma rutina, y un resumen del año mes a mes.' },
    en: { t: 'L’Oréal’s ambassador club', p: 'The box I get as an ambassador, opened and tested on camera: CeraVe, Vichy, La Roche-Posay, Kiehl’s and Garnier in one routine, plus a month-by-month recap of the year.' },
  },
  {
    slug: 'loreal-men-expert', name: 'L’Oréal Men Expert', cat: 'skincare', page: true, d: [40.6], nuevos: 1,
    es: { t: 'El skincare de él', p: 'Una escapada de hotel en pareja con el producto metido en la historia: él se cuida, yo grabo.' },
    en: { t: 'Skincare for him', p: 'A couple’s hotel getaway with the product woven into the story: he looks after his skin, I film.' },
  },
  {
    slug: 'medicube', name: 'Medicube', cat: 'skincare', page: true, d: [18.8], nuevos: 1,
    es: { t: 'Unboxing de K-beauty', p: 'La caja llena de Zero Pore y la cara de ilusión de quien no quiere normalizarlo nunca.' },
    en: { t: 'K-beauty unboxing', p: 'A box full of Zero Pore and the face of someone who never wants to get used to it.' },
  },
  {
    slug: 'noor-skinlab', name: 'Noor Skinlab', cat: 'skincare', page: true, d: [26.3, 83.2], nuevos: 2,
    es: { t: 'Sérum y crema con certificado halal', p: 'Primero la textura y el antes y después. Luego, a cámara, qué significa que una crema sea halal.' },
    en: { t: 'Halal-certified serum and cream', p: 'First the texture and the before and after. Then, to camera, what it means for a cream to be halal.' },
  },
  {
    slug: 'nala', name: 'Nala', cat: 'skincare', page: true, d: [21.3], nuevos: 1,
    es: { t: 'Exfoliante a la orilla del mar', p: 'El producto en la arena, la textura en la piel y el mar de fondo. Sin una palabra.' },
    en: { t: 'Body scrub by the sea', p: 'The product on the sand, the texture on skin and the sea behind. Not a single word.' },
  },
  {
    slug: 'fluff', name: 'Fluff', cat: 'skincare', page: true, d: [59.4], nuevos: 1,
    es: { t: 'Get unready with me, para dormir', p: 'La rutina de noche completa, de la cara al cuerpo, en menos de un minuto.' },
    en: { t: 'Get unready with me, before bed', p: 'The full night routine, from face to body, in under a minute.' },
  },
];

// Las seis del zig-zag de la home, en orden
export const FEATURED = ['shein', 'loreal-paris', 'sheglam', 'mugler', 'kerastase', 'cerave'];

// Con marca detrás, y vídeos que hizo por su cuenta (propio: true): estos nunca se presentan como campaña
export const CLIENTES = BRANDS.filter((b) => !b.propio);
export const PROPIOS = BRANDS.filter((b) => b.propio);
export const reel = (code) => `https://www.instagram.com/reel/${code}/`;

export const bySlug = (s) => BRANDS.find((b) => b.slug === s);
export const videos = (b) => b.d.map((_, i) => `/ugc/${b.slug}-${i + 1}`);
export const isoDuration = (s) => `PT${Math.round(s)}S`;
