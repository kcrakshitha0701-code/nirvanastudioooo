
/* ─── DATA ─── */
const tattooCategories=[
  {label:'Minimal',sub:'Clean lines, delicate',img:'https://images.unsplash.com/photo-1590246814883-57c511e4a9c4?w=400&q=80'},
  {label:'Girls',sub:'Feminine & elegant',img:'https://images.unsplash.com/photo-1530979628784-8fc2c4ff69b8?w=400&q=80'},
  {label:'Guys',sub:'Bold & powerful',img:'https://images.unsplash.com/photo-1562962230-16e4623d36e6?w=400&q=80'},
  {label:'Aesthetic',sub:'Art meets skin',img:'https://images.unsplash.com/photo-1520209268518-aec60b8bb5d8?w=400&q=80'},
  {label:'God',sub:'Divine & spiritual',img:'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&q=80'},
  {label:'Lord Shiva',sub:'Sacred & eternal',img:'https://images.unsplash.com/photo-1597600159211-d6c104f408d1?w=400&q=80'},
  {label:'Symbols',sub:'Meaningful marks',img:'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=400&q=80'},
  {label:'Couple',sub:'Shared love',img:'https://images.unsplash.com/photo-1516726817505-d3e3b0028a8b?w=400&q=80'},
  {label:'Hand',sub:'Visible & bold',img:'https://images.unsplash.com/photo-1532635248-cdd3d399f56b?w=400&q=80'},
  {label:'Full Body',sub:'Epic commitment',img:'https://images.unsplash.com/photo-1507019403406-11807eae4b9b?w=400&q=80'},
  {label:'Big Tattoos',sub:'Statement pieces',img:'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&q=80'},
  {label:'Cover-Up',sub:'New beginnings',img:'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80'},
];
const wallartCategories=[
  {label:'Murals',sub:'Large scale stories',img:'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&q=80'},
  {label:'Wall Painting',sub:'Interior art',img:'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80'},
  {label:'Stone Mural',sub:'Textured & raw',img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80'},
  {label:'Neon Art',sub:'Glowing vibes',img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80'},
  {label:'3D Mural',sub:'Depth illusion',img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80'},
  {label:'Floral',sub:'Nature blooms',img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80'},
  {label:'Abstract',sub:'Emotion in color',img:'https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=400&q=80'},
  {label:'Portrait',sub:'Faces that last',img:'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&q=80'},
  {label:'Geometric',sub:'Precision & pattern',img:'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80'},
  {label:'Office Mural',sub:'Corporate stories',img:'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=400&q=80'},
];
const artsCategories=[
  {label:'Water Painting',sub:'Fluid & ethereal',img:'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&q=80'},
  {label:'Acrylic Art',sub:'Bold & vibrant',img:'https://images.unsplash.com/photo-1520209268518-aec60b8bb5d8?w=400&q=80'},
  {label:'Stone Painting',sub:'Rock canvas magic',img:'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80'},
  {label:'Oil Painting',sub:'Rich & timeless',img:'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80'},
  {label:'Sketch & Drawing',sub:'Precision lines',img:'https://images.unsplash.com/photo-1532635248-cdd3d399f56b?w=400&q=80'},
  {label:'Mixed Media',sub:'Layered textures',img:'https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=400&q=80'},
  {label:'Nature Art',sub:'Botanical beauty',img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80'},
  {label:'Spiritual Art',img:'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&q=80'},
  {label:'Portrait Art',sub:'Capturing souls',img:'https://images.unsplash.com/photo-1530979628784-8fc2c4ff69b8?w=400&q=80'},
  {label:'Custom Artwork',sub:'Your vision realized',img:'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&q=80'},
];

/* ─── BUILD TATTOO BG COLLAGE ─── */
const bgImgs=[
  'photo-1562962230-16e4623d36e6','photo-1520209268518-aec60b8bb5d8','photo-1590246814883-57c511e4a9c4',
  'photo-1611501275019-9b5cda994e8d','photo-1547036967-23d11aacaee0','photo-1578301978693-85fa9c0320b9',
  'photo-1547658719-da2b51169166','photo-1530979628784-8fc2c4ff69b8','photo-1532635248-cdd3d399f56b',
  'photo-1507019403406-11807eae4b9b','photo-1513364776144-60967b0f800f','photo-1558618666-fcd25c85cd64',
  'photo-1460661419201-fd4cecdf8a8b','photo-1505740420928-5e560c06d30e','photo-1547036967-23d11aacaee0',
  'photo-1513364776144-60967b0f800f','photo-1562962230-16e4623d36e6','photo-1520209268518-aec60b8bb5d8',
  'photo-1590246814883-57c511e4a9c4','photo-1611501275019-9b5cda994e8d','photo-1460661419201-fd4cecdf8a8b',
  'photo-1558618666-fcd25c85cd64','photo-1547658719-da2b51169166','photo-1530979628784-8fc2c4ff69b8',
];
function buildBg(id){
  const el=document.getElementById(id);
  if(!el)return;
  const img=document.createElement('img');
  img.src=`https://images.unsplash.com/${bgImgs[0]}?w=1600&q=80`;
  img.alt='';el.appendChild(img);
}
buildBg('tattooBg');buildBg('wallartBg');
function buildArtsBg(){
  const el=document.getElementById('artsBg');
  if(!el)return;
  const img=document.createElement('img');
  img.src=`https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1600&q=80`;
  img.alt='';el.appendChild(img);
}
buildArtsBg();

/* ─── TATTOO TRACK ─── */
function buildCatTrack(trackId,cats){
  const track=document.getElementById(trackId);
  if(!track)return;
  let clickFn;
  if(trackId==='artsTrack') clickFn=(c)=>`openArtsSubModal('${c.label}')`;
  else if(trackId==='tattooTrack') clickFn=(c)=>`openTattooSubModal('${c.label}')`;
  else clickFn=(c)=>`openWallartSubModal('${c.label}')`;
  const render=(items)=>items.map(c=>`
    <div class="cat-card" onclick="${clickFn(c)}">
      <img src="${c.img}" alt="${c.label}" loading="lazy"/>
      <div class="cat-card-label">${c.label}<span class="cat-card-sub">${c.sub||''}</span></div>
    </div>`).join('');
  track.innerHTML=render(cats)+render(cats);
}
buildCatTrack('tattooTrack',tattooCategories);
buildCatTrack('wallartTrack',wallartCategories);
buildCatTrack('artsTrack',artsCategories);

/* ─── ARTS SUBCATEGORIES DATA ─── */
const artsSubcatsData={
  'Water Painting':{
    desc:'Watercolor painting is a delicate art form that captures light and fluidity in ways no other medium can. Our master watercolor artists blend pigments with water to create ethereal, translucent works that seem to breathe on the canvas. Each piece is carefully composed using traditional techniques passed down through generations of artists. From botanical illustrations to landscape paintings, watercolor offers a unique transparency and flow. The pigments flow naturally, creating soft edges and beautiful color transitions. Perfect for collectors who appreciate subtlety, elegance, and the unpredictable beauty of water-based art. Each watercolor piece is an original creation, never exactly replicated, making it truly one-of-a-kind.'
  },
  'Acrylic Art':{
    desc:'Acrylic painting is bold, vibrant, and versatile — offering unlimited possibilities for artistic expression. Our acrylic artists work with premium quality paints that provide intense color saturation and quick drying times. This medium allows for both thick impasto techniques and thin glazing, creating dynamic textures and depth. Acrylics can mimic oil or watercolor while maintaining their own unique properties. They\'re perfect for large-scale works, abstract compositions, and contemporary art pieces. The durability of acrylic paint ensures your artwork remains vivid and beautiful for decades. Whether you prefer geometric precision or free-flowing abstracts, acrylic art captures emotions with raw power and visual impact. Our artists specialize in custom commissions that reflect your personal vision and style perfectly.'
  },
  'Stone Painting':{
    desc:'Stone painting transforms natural rock into canvas, creating a unique fusion of sculpture and art. We hand-select premium stones and carefully prepare surfaces before applying specialized paint formulations. Each stone\'s natural texture, color, and shape inspire the final artwork. Our stone painters create everything from decorative pieces to detailed portraits, landscape scenes, and spiritual imagery. Stone art adds organic, earthy beauty to gardens, homes, and outdoor spaces. The permanence of stone combined with vibrant artwork creates timeless installations. Working with nature\'s palette of stone colors, our artists enhance and complement the rock\'s inherent beauty. Stone paintings can be standalone pieces or incorporated into larger landscape designs, making them versatile additions to any space.'
  },
  'Oil Painting':{
    desc:'Oil painting is the classical medium of choice for serious art collectors and enthusiasts. Our accomplished oil painters use traditional techniques combined with contemporary vision to create museum-quality pieces. Oil paints offer rich, luminous colors that develop depth and complexity over time. The slow drying time allows artists to work with subtlety, blending colors seamlessly and building layers of meaning into each composition. From classical realism to modern interpretations, oil paintings capture light, texture, and emotion like no other medium. Each stroke is deliberate, each color choice meaningful. Oil paintings are investments in art — they appreciate in value and transcend generations. Perfect for living rooms, galleries, offices, and homes where refined artistic taste is appreciated and cherished.'
  },
  'Sketch & Drawing':{
    desc:'The power of a skilled sketch lies in its ability to capture essence with minimal lines. Our drawing artists master various pencil techniques, charcoal work, and ink illustrations. From quick gestural sketches to detailed architectural drawings, we create works that showcase pure artistic skill. Drawings work beautifully as standalone pieces or as foundations for larger works. The immediacy and intimacy of drawing connects the artist\'s hand directly to the viewer\'s eye. We create portrait drawings, landscape sketches, character designs, and conceptual illustrations. High-quality drawing paper and premium materials ensure your sketches last generations. Perfect for those who appreciate the intimacy of fine art and the clarity that comes from focusing on form, light, and shadow.'
  },
  'Mixed Media':{
    desc:'Mixed media art combines multiple materials and techniques to create layered, textured, and conceptually rich compositions. Our mixed media artists integrate acrylic, watercolor, ink, collage elements, and found materials into cohesive, compelling artworks. This versatile approach allows unlimited creative possibilities and personal expression. Each piece tells a complex story through the interplay of different materials and techniques. Mixed media can be vibrant and playful, or subtle and contemplative. The tactile quality of mixed media invites viewers to engage with the artwork on multiple sensory levels. Perfect for contemporary collectors who appreciate experimental approaches and want art that challenges conventional thinking. Our artists custom-create mixed media pieces that reflect your unique vision and aesthetic.'
  },
  'Nature Art':{
    desc:'Nature art celebrates the endless beauty found in the natural world. Our botanical and landscape artists specialize in capturing flowers, plants, trees, animals, and natural scenes with scientific accuracy and artistic beauty. From detailed botanical illustrations to sweeping landscape paintings, nature art brings the outdoors into your home. We work in multiple mediums including watercolor, acrylic, and ink to bring natural subjects to life. Each piece is meticulously researched and executed to honor the subject\'s true beauty. Nature art evokes peace, wonder, and connection to the environment. Perfect for homes, offices, gardens, and anyone who finds inspiration in the natural world. Our artists can create custom nature pieces featuring your favorite plants, animals, or landscapes.'
  },
  'Spiritual Art':{
    desc:'Spiritual art transcends the material world, capturing divine beauty, sacred geometry, and the essence of spiritual traditions. Our spiritual artists create works inspired by Hindu, Buddhist, yogic, and universal spiritual themes. From detailed deity portraits to mandala art, from chakra visualizations to meditative abstracts, spiritual art serves as both decoration and meditation focal point. We blend traditional iconography with contemporary artistic styles to create pieces that resonate with modern collectors. Each artwork is created with reverence and understanding of its spiritual significance. Spiritual art is perfect for meditation spaces, yoga studios, homes, and temples. The visual harmony and spiritual resonance of these pieces uplift energy and consciousness. Our artists work with you to create custom spiritual artworks aligned with your personal beliefs and aesthetic preferences.'
  },
  'Portrait Art':{
    desc:'Portrait art immortalizes the human face with depth, dignity, and artistic mastery. Our portrait artists capture not just features, but essence — the subtle expression that reveals character and soul. We work from photographs, live sittings, or description to create stunning likenesses. Portraits can be realistic, stylized, contemporary, or classical depending on your preference. We specialize in single portraits, family portraits, pet portraits, and commemorative pieces. Using acrylic, oil, or mixed media, we bring faces to life with remarkable precision and emotional depth. Portraits make meaningful gifts and treasured family heirlooms. Perfect for celebrating loved ones, honoring mentors, or creating gallery-quality artwork. Each portrait is a unique study in capturing the unique beauty and personality of your subject.'
  },
  'Custom Artwork':{
    desc:'Your imagination is our canvas. We create completely custom artwork tailored to your vision, whether it\'s a specific scene, abstract concept, or personal story. Our custom art process begins with consultation where we understand your ideas, preferences, style, and goals. We develop concepts, create sketches, and refine designs until we perfectly capture your vision. Custom artwork can be any size, any medium, any subject matter. We work with you through every step ensuring the final piece exceeds expectations. Custom art is ideal for corporate offices, homes, gifts, or any situation where standard art won\'t suffice. Whether you want a family narrative captured visually, a dream landscape painted, or an abstract that embodies your personality, our artists bring it to life with skill, creativity, and passion.'
  }
};

/* ─── TATTOO SUBCATEGORY DATA ─── */
const tattooSubcatsData={
  'Minimal':{desc:'Minimal tattoos are the art of saying more with less. Delicate single-needle lines, geometric micro-works, and whisper-thin symbols that sit perfectly on wrist, ankle, or collarbone. Our minimal artists obsess over proportions — every dot, every gap, every curve is intentional. These pieces age beautifully because the design itself is timeless. Ideal for first-timers and seasoned collectors alike who appreciate subtlety. We consult on skin tone, placement, and sizing to ensure your minimal piece looks flawless for decades. No bold lines here — just pure precision and quiet elegance that speaks volumes.'},
  'Girls':{desc:'Feminine tattoo art celebrates softness, strength, and beauty in every form. From delicate floral bouquets and fine butterflies to empowering female portraits and intricate mandalas — our artists craft designs that feel deeply personal. We specialize in placements that flow naturally with the body\'s curves: ribcage, shoulder blade, spine, and inner forearm. Color gradients, blush tones, and watercolor washes bring an ethereal quality to these pieces. Whether you want something sweet and subtle or bold and empowering, our artists work with you to capture exactly the right energy. Every girl\'s tattoo is a story of her own.'},
  'Guys':{desc:'Bold, powerful, and unapologetically striking — men\'s tattoo art at Nirvana is built for statement. Full sleeves crawling with mythology, chest pieces that command presence, back murals that tell epic stories. We work in black-and-grey realism, Japanese traditional, neo-traditional, and dark geometric styles that age like iron on skin. Our male-focused designs draw from warrior traditions, sacred scripture, personal heritage, and raw emotion. The inks we use are deep, saturated, and built to last through years of sun and life. Every piece starts with your story and ends as armor you wear forever. Raw, refined, and rooted in craft.'},
  'Aesthetic':{desc:'Aesthetic tattoos sit at the intersection of fine art and skin — where concept, composition, and execution align into something truly beautiful. Think negative space silhouettes, brush-stroke abstracts, architectural details, and surreal dreamscapes rendered in ink. Our aesthetic artists draw inspiration from contemporary illustration, graphic design, and classical painting traditions. These are gallery-worthy compositions that happen to live on your skin. We spend considerable time on placement and sizing to ensure the artwork\'s visual balance is perfect. If you\'re someone who sees tattoos as wearable art — not just decoration — an aesthetic piece is what you\'ve been searching for.'},
  'God':{desc:'Spiritual and devotional tattoos carry the heaviest weight of all — they are prayers written in ink. Our god and deity tattoos cover the full spectrum of Hindu iconography: Ganesha, Murugan, Hanuman, Kali, Saraswati, Lakshmi, and beyond. Each deity is rendered with deep respect for traditional iconography while incorporating our artists\' refined realism techniques. The result is sacred imagery that is also visually breathtaking. We consult on symbolism, mudras, and vahanas to ensure every detail is spiritually correct. Many of our clients report a profound emotional response when they first see their divine tattoo completed — it is, for them, a lifelong act of devotion.'},
  'Lord Shiva':{desc:'Lord Shiva — the destroyer, the ascetic, the eternal dancer — is one of our signature specialities. From the serene meditative Shiva of the Himalayas to the fierce Rudra form, we render every aspect with spiritual accuracy and artistic mastery. The third eye, the crescent moon, the matted hair cascading with the Ganga, Nandi in the background, the damaru and trishul — each element is placed with purpose and reverence. Our Shiva tattoos range from palm-sized devotional pieces to full-sleeve narrative compositions covering the entire Shaivite cosmos. If you carry Shiva in your heart, let our artists put him on your skin with the honour he deserves.'},
  'Symbols':{desc:'Symbols carry lifetimes of meaning in a single mark. The Om, the Triskelion, the Eye of Horus, runic alphabets, sacred geometry — these ancient marks have been used for millennia to mark belonging, belief, and identity. Our symbol tattoos are executed with jeweller-like precision because at small scales, the difference between perfection and mediocrity is everything. We research the cultural and spiritual significance of every symbol we tattoo, and we share that knowledge with our clients. Many clients combine multiple symbols into a cohesive composition that functions as a personal crest or spiritual map. Symbols: small in size, infinite in meaning.'},
  'Couple':{desc:'A couple tattoo is the most intimate declaration two people can make — a shared mark that says "we are permanent, like this ink." Our couple tattoos range from matching minimalist symbols on the same finger or wrist, to complementary designs that only make sense when seen together, to portrait pieces that capture a shared moment in time. We believe the best couple tattoos are unique to the pair — not generic hearts, but something that speaks to your specific story, your inside jokes, your shared values. We consult both partners together to develop designs that honour the relationship\'s unique identity. Love, rendered permanent.'},
  'Hand':{desc:'Hand tattoos are the boldest statement in the tattooed world — always visible, impossible to ignore. From finger bands and knuckle scripts to full-hand mandalas and geometric back-of-hand pieces, we have the precision and experience to execute hand work at the highest level. Hand skin is notoriously challenging — different texture near knuckles, faster fading on palms, and constant movement all demand an expert touch. Our hand tattoo specialists understand these challenges deeply and design accordingly. We\'ll discuss touchup expectations and longevity honestly during consultation. If you\'re ready to wear your art where everyone can see it, we\'re ready to make it worthy of being seen.'},
  'Full Body':{desc:'Full body and sleeve tattoos are the ultimate expression of commitment to the art form. A full sleeve — inner arm, outer arm, elbow ditch, forearm, and hand — is a unified narrative that takes months and multiple sessions to complete. Our approach is to design the entire piece before beginning, ensuring visual cohesion from shoulder to fingertip. We blend Japanese traditional elements with realism, sacred geometry with botanicals, mythological scenes with portrait work — all in service of your overarching vision. Full back pieces, chest panels, and leg sleeves receive the same meticulous planning. This is life\'s most wearable art. Let\'s plan yours together.'},
  'Big Tattoos':{desc:'Large-scale tattoo work demands a different kind of artistry — the ability to think compositionally across the entire canvas of the human body. Our big tattoo specialists plan every piece like a mural: establishing a focal point, balancing dark and light, ensuring the design breathes properly and reads clearly from a distance. Whether it\'s a chest piece anchored by a deity portrait, a ribs work of botanical detail, or a thigh piece of pure realism, we bring the same level of planning and execution that goes into a fine art commission. Big tattoos are investments — in time, money, and trust. We honour that with flawless execution every single session.'},
  'Cover-Up':{desc:'A cover-up tattoo is one of the most technically demanding forms of the art — it requires not just designing a beautiful new piece, but engineering it to completely transform an old one. Our cover-up specialists are among the most experienced in South India, having transformed hundreds of regretted tattoos into prized possessions. We assess the existing work\'s ink density, colour, and age before designing. We are honest about what is achievable and what is not — our goal is never to overpromise. When we take on a cover-up, we treat it as a new creation entirely, ensuring the final piece stands on its own aesthetic merit. New beginning. New story. Your skin, reclaimed.'},
};

/* ─── WALLART SUBCATEGORY DATA ─── */
const wallartSubcatsData={
  'Murals':{desc:'A mural is the most ambitious form of visual art — it transforms entire walls, buildings, and interiors into immersive experiences that stop people in their tracks. Our muralists work at every scale from intimate 4-foot bedroom pieces to 40-foot outdoor public art installations. The planning process is extensive: site visits, surface preparation, sketch approvals, and a phased execution that ensures quality at every stage. We bring cinematic storytelling to walls — Madurai\'s streets, temples, history, and mythology all inform our work. Whether you want a lush botanical jungle for a café or a sweeping mythological scene for a hotel lobby, our muralists deliver with ambition matched only by technical excellence.'},
  'Wall Painting':{desc:'Wall painting is the art of transforming interior spaces with colour, form, and narrative. From feature walls in contemporary homes to themed restaurant environments, our wall painters blend decorative expertise with fine art sensibility. We work with premium eco-friendly paints that deliver rich, lasting colour even in humidity-prone South Indian climates. Our wall painting services begin with a detailed colour consultation — understanding your existing furniture, lighting, and architecture to recommend designs that enhance rather than overwhelm. Every painted wall becomes a signature element of the space — something guests and residents notice and remember for years.'},
  'Stone Mural':{desc:'Stone murals are among the most ancient and enduring art forms — etched and painted relief works that carry the weight of millennia. Our stone mural specialists fuse traditional South Indian temple craft with contemporary mural aesthetics. We work with natural stone surfaces, brick walls, and textured render to create works that feel rooted in the earth itself. The process involves careful surface reading — understanding the stone\'s natural grain, colour, and texture — before carving or applying paint. Stone murals are particularly powerful in outdoor settings: garden walls, temple premises, traditional homes, and heritage properties where the material speaks of permanence. When you commission a stone mural, you commission something that outlasts generations.'},
  'Neon Art':{desc:'Neon art installations bring electric life to any space — glowing, buzzing, impossibly vivid colour that creates atmosphere like nothing else. Our neon artists design custom signage, typographic pieces, and abstract sculptural works in traditional glass neon and modern LED neon flex. We handle the entire process from concept to installation, including electrical planning. Neon works brilliantly in restaurants, bars, studios, retail spaces, and as dramatic home décor. The warm glow of a hand-bent glass neon piece in particular has a quality that photographs stunningly and creates instant social media-worthy environments. We specialise in custom scripts, Tamil and English typography, and bespoke figurative neon pieces.'},
  '3D Mural':{desc:'3D murals create optical illusions so convincing that viewers do double-takes — painted depth, perspective, and shadow that make flat walls appear to hold infinite space. Our 3D mural artists are masters of trompe l\'oeil technique, having created works that appear to open through walls, extend rooms, and place impossible architectural features in ordinary spaces. These pieces require precise understanding of viewing angles during the planning phase — every 3D mural is calibrated for a specific standing position that delivers maximum impact. Enormously popular in commercial spaces, restaurants, and children\'s rooms where wonder and playfulness are valued. A 3D mural is guaranteed to be the most talked-about feature of any room it inhabits.'},
  'Floral':{desc:'Floral wall art brings the eternal beauty of the natural world indoors — bold blooming walls that transform rooms into living gardens. Our floral artists range from hyperrealist botanical painters who capture every petal vein to more stylised maximalist designers who fill walls with joyful pattern and colour. Tamil Nadu\'s rich tradition of flower iconography — jasmine, lotus, marigold, rose — deeply informs our work. Floral murals are especially powerful in dining rooms, bedrooms, and hospitality spaces where warmth and natural beauty are desired. We work with your existing colour palette to ensure the floral work harmonises with your space rather than competing with it. Full-wall floral commissions are among our most requested and celebrated works.'},
  'Abstract':{desc:'Abstract wall art speaks directly to emotion, bypassing literal representation to create pure visual feeling. Our abstract muralists work in bold colour-field compositions, gestural expressionism, and geometric abstraction — three distinct languages of non-figurative art. Abstract pieces are particularly powerful in corporate environments, contemporary homes, and gallery-style spaces where the art is meant to provoke thought rather than tell a specific story. We begin every abstract commission with an extended conversation about feeling — what emotions should this space evoke? What energy should a visitor carry away? The resulting design brief guides colour palette, scale, mark-making style, and compositional structure. Abstract does not mean random — it means distilled.'},
  'Portrait':{desc:'Large-scale portrait murals create powerful focal points that honour individuals, communities, and legacies. From photorealist celebrity portraits to stylised figurative works, our portrait muralists achieve remarkable likeness and emotional resonance at any scale. We work from high-resolution photographic references, building layers of value and colour to achieve depth that reads powerfully across the room. Portrait murals are particularly meaningful in memorial contexts, family homes, educational institutions, and hospitality spaces seeking to honour local heroes or cultural icons. Our artists discuss the emotional intention behind every portrait commission — the result should make people pause, feel, and remember. A portrait mural is a permanent tribute.'},
  'Geometric':{desc:'Geometric wall art brings mathematical precision and optical dynamism to architectural surfaces. From Islamic-inspired tessellations to contemporary sacred geometry and Bauhaus-influenced compositions, our geometric muralists work with immense precision. These pieces reward close examination — every angle is calculated, every colour choice deliberate. Geometric works are particularly suited to corporate offices, modern homes, and retail spaces where clean, confident design is valued. We work at every scale — from small accent wall patterns to building-spanning geometric compositions that interact with architecture. The precision required for geometric work is significant; we use laser tools, CAD planning, and multiple approval stages to ensure flawless execution. Order, beauty, and mathematics: unified on your wall.'},
  'Office Mural':{desc:'An office mural is one of the highest-impact investments a business can make in its workspace. Research consistently shows that art-rich environments improve employee morale, creativity, and retention. Our corporate mural service is end-to-end: we conduct stakeholder interviews, develop brand-aligned concepts, present multiple design directions, and execute with minimal workplace disruption. We have created murals for startups, hotels, hospitals, schools, restaurants, and large corporations across the region. Each project begins with the question: what do we want people to feel the moment they walk into this space? The answer drives everything — colour, subject matter, scale, and placement. Your brand\'s story, told at mural scale.'},
};

/* ─── TATTOO SUBCATEGORY MODAL ─── */
let currentTattooGalleryImgs=[];
let currentTattooLabel='';
function openTattooSubModal(label){
  const data=tattooSubcatsData[label];
  if(!data)return;
  currentTattooLabel=label;
  document.getElementById('tattooSubcatTitle').innerHTML=`<div class="arts-title-content">${label}</div>`;
  document.getElementById('tattooDescription').textContent=data.desc;
  const imgIndex=tattooCategories.findIndex(a=>a.label===label);
  const featuredImg=tattooCategories[imgIndex]?.img||'https://images.unsplash.com/photo-1562962230-16e4623d36e6?w=600&q=80';
  document.getElementById('tattooFeaturedImg').src=featuredImg;
  const bases=['photo-1562962230-16e4623d36e6','photo-1520209268518-aec60b8bb5d8','photo-1590246814883-57c511e4a9c4','photo-1611501275019-9b5cda994e8d','photo-1547036967-23d11aacaee0','photo-1578301978693-85fa9c0320b9','photo-1547658719-da2b51169166','photo-1530979628784-8fc2c4ff69b8','photo-1532635248-cdd3d399f56b','photo-1507019403406-11807eae4b9b','photo-1516726817505-d3e3b0028a8b','photo-1597600159211-d6c104f408d1'];
  const sizes=['w=300','w=350','w=400','w=280','w=320'];
  const imgs=[];
  for(let i=0;i<72;i++){imgs.push(`https://images.unsplash.com/${bases[i%bases.length]}?${sizes[i%5]}&q=80`);}
  currentTattooGalleryImgs=imgs;
  const isMobileTat=window.innerWidth<=768;
  document.getElementById('tattooModalGallery').innerHTML=imgs.map((src,i)=>`
    <div class="svc-gallery-item" onclick="handleGalleryItemClick(event,${i},'tattoo')">
      <img src="${src}" alt="${label} work ${i+1}" loading="lazy"/>
      ${isMobileTat?buildGalleryActionButtons(i,'tattoo'):''}
    </div>`).join('');
  document.getElementById('tattooSubModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeTattooSubModal(){
  document.getElementById('tattooSubModal').classList.remove('open');
  document.body.style.overflow='';
  document.getElementById('tattooScrollTop').classList.remove('visible');
}

/* ─── WALLART SUBCATEGORY MODAL ─── */
let currentWallartGalleryImgs=[];
let currentWallartLabel='';
function openWallartSubModal(label){
  const data=wallartSubcatsData[label];
  if(!data)return;
  currentWallartLabel=label;
  document.getElementById('wallartSubcatTitle').innerHTML=`<div class="arts-title-content">${label}</div>`;
  document.getElementById('wallartDescription').textContent=data.desc;
  const imgIndex=wallartCategories.findIndex(a=>a.label===label);
  const featuredImg=wallartCategories[imgIndex]?.img||'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&q=80';
  document.getElementById('wallartFeaturedImg').src=featuredImg;
  const bases=['photo-1460661419201-fd4cecdf8a8b','photo-1513364776144-60967b0f800f','photo-1558618666-fcd25c85cd64','photo-1547036967-23d11aacaee0','photo-1490730141103-6cac27aaab94','photo-1505740420928-5e560c06d30e','photo-1567359781514-3b964e2b04d6','photo-1506905925346-21bda4d32df4','photo-1504674900247-0877df9cc836','photo-1547658719-da2b51169166','photo-1530979628784-8fc2c4ff69b8','photo-1532635248-cdd3d399f56b'];
  const sizes=['w=300','w=350','w=400','w=280','w=320'];
  const imgs=[];
  for(let i=0;i<72;i++){imgs.push(`https://images.unsplash.com/${bases[i%bases.length]}?${sizes[i%5]}&q=80`);}
  currentWallartGalleryImgs=imgs;
  const isMobileWa=window.innerWidth<=768;
  document.getElementById('wallartModalGallery').innerHTML=imgs.map((src,i)=>`
    <div class="svc-gallery-item" onclick="handleGalleryItemClick(event,${i},'wallart')">
      <img src="${src}" alt="${label} work ${i+1}" loading="lazy"/>
      ${isMobileWa?buildGalleryActionButtons(i,'wallart'):''}
    </div>`).join('');
  document.getElementById('wallartSubModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeWallartSubModal(){
  document.getElementById('wallartSubModal').classList.remove('open');
  document.body.style.overflow='';
  document.getElementById('wallartScrollTop').classList.remove('visible');
}

/* ─── ENHANCED LIGHTBOX ─── */
const enhancedDescriptions=[
  'A masterful composition capturing intricate detail and emotional depth — each element placed with deliberate intention and craft.',
  'The artist\'s hand guided by years of practice, bringing texture, shadow, and light into perfect balance.',
  'Born from a vision unique to the client — this piece is a one-of-a-kind creation that will never be replicated.',
  'Precision line work executed with steady focus, resulting in clean edges and perfect proportions throughout.',
  'Rich tonal depth achieved through layered technique, creating dimension that draws the eye into the composition.',
  'A testament to the studio\'s signature style — bold, soulful, and rooted in the tradition of Madurai\'s artistic heritage.',
  'The kind of work that stops a room — confident in composition, impeccable in execution, unforgettable in impact.',
  'A fusion of classical inspiration and contemporary sensibility, resulting in something entirely original and deeply personal.',
  'Every mark made with purpose; nothing accidental, nothing superfluous — pure artistic intention made permanent.',
  'An example of our artists at their most expressive, translating raw emotion into visual form with remarkable skill.',
  'Detail-oriented work that rewards close inspection — the more you look, the more you find within the composition.',
  'This piece exemplifies our commitment to quality: flawless technique in service of a deeply personal vision.',
];
let currentLightboxIdx=0;
let currentLightboxType='';
function navigateLightbox(dir){
  let imgs;
  if(currentLightboxType==='tattoo')imgs=currentTattooGalleryImgs;
  else if(currentLightboxType==='wallart')imgs=currentWallartGalleryImgs;
  else if(currentLightboxType==='svc')imgs=currentGalleryImgs;
  else imgs=currentArtsGalleryImgs;
  const next=(currentLightboxIdx+dir+imgs.length)%imgs.length;
  if(currentLightboxType==='svc')openSvcEnhancedLightbox(next);
  else openEnhancedLightbox(next,currentLightboxType);
}
function openEnhancedLightbox(idx,type){
  currentLightboxIdx=idx;
  currentLightboxType=type;
  let imgs,label;
  if(type==='tattoo'){imgs=currentTattooGalleryImgs;label=currentTattooLabel;}
  else if(type==='wallart'){imgs=currentWallartGalleryImgs;label=currentWallartLabel;}
  else{imgs=currentArtsGalleryImgs;label='Arts';}
  document.getElementById('lightboxEnhancedImg').src=imgs[idx].replace(/w=\d+/,'w=1200');
  document.getElementById('lightboxInfoTitle').textContent=`${label} — Work No. ${idx+1}`;
  document.getElementById('lightboxInfoDesc').textContent=enhancedDescriptions[idx%enhancedDescriptions.length];
  const topLabel=document.getElementById('lightboxTopbarLabel');
  if(topLabel)topLabel.textContent=`${label} — Work ${idx+1}`;
  const lb=document.getElementById('lightboxEnhanced');
  lb.classList.add('open');
  lb.scrollTop=0;
  currentZoom=1;panX=0;panY=0;
  updateZoomDisplay();
  injectMobileLightboxActions(idx,type);
}
function closeLightboxEnhanced(e){
  if(e)e.stopPropagation();
  document.getElementById('lightboxEnhanced').classList.remove('open');
  panX=0;panY=0;
  zoomReset();
}

/* ── ZOOM CONTROLS ── */
let currentZoom=1;
let panX=0,panY=0;
let isDragging=false,dragStartX=0,dragStartY=0,panStartX=0,panStartY=0;
const ZOOM_STEP=0.25;
const ZOOM_MIN=0.5;
const ZOOM_MAX=4;
function updateZoomDisplay(){
  const img=document.getElementById('lightboxEnhancedImg');
  const wrap=document.getElementById('lightboxImgWrap');
  const label=document.getElementById('zoomLevelLabel');
  if(currentZoom===1){panX=0;panY=0;}
  img.style.transform=`scale(${currentZoom}) translate(${panX/currentZoom}px,${panY/currentZoom}px)`;
  if(label)label.textContent=Math.round(currentZoom*100)+'%';
  if(wrap){
    wrap.classList.toggle('zoomed',currentZoom>1);
  }
}
function zoomIn(){
  currentZoom=Math.min(ZOOM_MAX,+(currentZoom+ZOOM_STEP).toFixed(2));
  updateZoomDisplay();
}
function zoomOut(){
  currentZoom=Math.max(ZOOM_MIN,+(currentZoom-ZOOM_STEP).toFixed(2));
  if(currentZoom===1){panX=0;panY=0;}
  updateZoomDisplay();
}
function zoomReset(){
  currentZoom=1;panX=0;panY=0;
  updateZoomDisplay();
}
function toggleZoomClick(){
  if(currentZoom===1)zoomIn();
  else zoomReset();
}

/* Drag / pan when zoomed */
(function initDrag(){
  const getWrap=()=>document.getElementById('lightboxImgWrap');
  function onMouseDown(e){
    const wrap=getWrap();
    if(!wrap||currentZoom<=1)return;
    isDragging=true;dragStartX=e.clientX;dragStartY=e.clientY;
    panStartX=panX;panStartY=panY;
    wrap.classList.add('dragging');
    e.preventDefault();
  }
  function onMouseMove(e){
    if(!isDragging)return;
    panX=panStartX+(e.clientX-dragStartX);
    panY=panStartY+(e.clientY-dragStartY);
    const img=document.getElementById('lightboxEnhancedImg');
    if(img)img.style.transform=`scale(${currentZoom}) translate(${panX/currentZoom}px,${panY/currentZoom}px)`;
  }
  function onMouseUp(){
    if(!isDragging)return;
    isDragging=false;
    const wrap=getWrap();
    if(wrap)wrap.classList.remove('dragging');
  }
  /* Touch support */
  let touchStartX=0,touchStartY=0,touchPanStartX=0,touchPanStartY=0;
  function onTouchStart(e){
    if(currentZoom<=1||e.touches.length!==1)return;
    touchStartX=e.touches[0].clientX;touchStartY=e.touches[0].clientY;
    touchPanStartX=panX;touchPanStartY=panY;
    e.preventDefault();
  }
  function onTouchMove(e){
    if(currentZoom<=1||e.touches.length!==1)return;
    panX=touchPanStartX+(e.touches[0].clientX-touchStartX);
    panY=touchPanStartY+(e.touches[0].clientY-touchStartY);
    const img=document.getElementById('lightboxEnhancedImg');
    if(img)img.style.transform=`scale(${currentZoom}) translate(${panX/currentZoom}px,${panY/currentZoom}px)`;
    e.preventDefault();
  }
  document.addEventListener('mousedown',e=>{
    const wrap=getWrap();if(wrap&&wrap.contains(e.target))onMouseDown(e);
  });
  document.addEventListener('mousemove',onMouseMove);
  document.addEventListener('mouseup',onMouseUp);
  document.addEventListener('touchstart',e=>{
    const wrap=getWrap();if(wrap&&wrap.contains(e.target))onTouchStart(e);
  },{passive:false});
  document.addEventListener('touchmove',e=>{
    const wrap=getWrap();if(wrap&&wrap.contains(e.target))onTouchMove(e);
  },{passive:false});
})();
/* Mouse wheel zoom */
document.addEventListener('wheel',function(e){
  const lb=document.getElementById('lightboxEnhanced');
  if(lb&&lb.classList.contains('open')){
    const wrap=document.getElementById('lightboxImgWrap');
    if(wrap&&wrap.contains(e.target)){
      e.preventDefault();
      if(e.deltaY<0)zoomIn();else zoomOut();
    }
  }
},{passive:false});

/* ─── BTS DATA ─── */
const btsItems=[
  {title:'Rajan\'s Lord Shiva Sleeve',story:'Rajan walked in wanting something spiritual. 14 hours later, his entire arm was a sacred canvas. "Every time I look at it, I feel blessed," he said.',thumb:'https://images.unsplash.com/photo-1562962230-16e4623d36e6?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Priya\'s Meenakshi Mural',story:'Priya wanted the goddess above her living room doorway. Three days of work. Now every guest is stopped in their tracks the moment they enter.',thumb:'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Couple\'s Infinite Bond',story:'Anand & Divya wanted matching tattoos that told their story without words. Two intertwined symbols — elegant, meaningful, eternal.',thumb:'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Studio Transformation — Café Mural',story:'Café owners came with a blank wall and a dream. We gave them a mural that became the most photographed wall in Madurai.',thumb:'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Kavya\'s First Tattoo',story:'"I was terrified. But the artist made me feel so comfortable. My little lotus on my wrist is my reminder to keep growing." — Kavya',thumb:'https://images.unsplash.com/photo-1590246814883-57c511e4a9c4?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'The Cover-Up Journey',story:'What was once a regret became a phoenix. Three sessions, one incredible transformation. Vijay now shows it off proudly.',thumb:'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Office Mural — 3 Days Live',story:'A corporate space turned into an inspiring gallery. Watch our artist create a 40-foot mural from concept to completion in a time-lapse.',thumb:'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Surya\'s Full Back Piece',story:'The most ambitious tattoo of the year. 8 sessions, 45 hours of work — a mythological scene covering his entire back. Breathtaking.',thumb:'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Stone Mural — Garden Art',story:'A client\'s garden wall became a stone masterpiece. Carved and painted by our stone mural specialist over an entire week.',thumb:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Watercolor Tattoo Magic',story:'"It looks like someone painted directly onto my skin." Our watercolor specialist creates tattoos that defy what people think is possible.',thumb:'https://images.unsplash.com/photo-1520209268518-aec60b8bb5d8?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Neon Installation — Restaurant',story:'A beachside restaurant wanted to glow. Our neon art team designed custom signage that perfectly captured the brand\'s soul.',thumb:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Geometric Tattoo Precision',story:'Watch our artist create a perfect geometric mandala — one steady hand, no stencil for the freehand sections. Pure skill.',thumb:'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Floral Full Sleeve',story:'Nithya\'s floral sleeve was two years in the making — planned, refined, and executed across 12 sessions. A true labor of love.',thumb:'https://images.unsplash.com/photo-1530979628784-8fc2c4ff69b8?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'Portrait Realism',story:'"He painted my grandmother\'s face so perfectly I cried. It\'s her smile, her eyes — exactly as I remember." Truly remarkable.',thumb:'https://images.unsplash.com/photo-1532635248-cdd3d399f56b?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
  {title:'The Studio Experience',story:'A day in the life of Nirvana Tattoo Art Studio — morning setup, afternoon sessions, creative consultations, and the work that never ends.',thumb:'https://images.unsplash.com/photo-1507019403406-11807eae4b9b?w=400&q=80',reelUrl:'https://www.instagram.com/nirvana_tattoo_art_studio/'},
];
function buildBtsTrack(){
  const track=document.getElementById('btsTrack');
  if(!track)return;
  const render=items=>items.map((b,i)=>`
    <div class="bts-card" onclick="openVidModal(${i})">
      <div class="bts-card-img">
        <img src="${b.thumb}" alt="${b.title}" loading="lazy"/>
        <div class="bts-play-btn">▶</div>
      </div>
      <div class="bts-card-body">
        <div class="bts-card-title">${b.title}</div>
        <div class="bts-card-story">${b.story.substring(0,80)}…</div>
      </div>
    </div>`).join('');
  track.innerHTML=render(btsItems)+render(btsItems);
}
buildBtsTrack();

/* ─── VIDEO MODAL ─── */
function openVidModal(idx){
  const b=btsItems[idx];
  window.open(b.reelUrl,'_blank');
}
function closeVidModal(){
  document.getElementById('vidModal').classList.remove('open');
  document.getElementById('vidEmbed').innerHTML='';
  document.body.style.overflow='';
}

/* ─── SERVICE MODAL DATA ─── */
const svcData={
  tattoo:{
    title:'Tattoo Art',
    desc:'From whisper-thin minimal lines to epic full-body mythological scenes — every tattoo is a one-of-a-kind creation designed exclusively for you.',
    subcats:[
      {icon:'🌿',label:'Minimal'},
      {icon:'👁️',label:'Realism'},
      {icon:'🌸',label:'Girls / Feminine'},
      {icon:'⚡',label:'Guys / Bold'},
      {icon:'🕉️',label:'God / Spiritual'},
      {icon:'🔱',label:'Lord Shiva'},
      {icon:'☯️',label:'Symbols'},
      {icon:'💑',label:'Couple'},
      {icon:'✋',label:'Hand'},
      {icon:'🏛️',label:'Full Body'},
      {icon:'🎨',label:'Watercolor'},
      {icon:'🔄',label:'Cover-Up'},
    ],
    imgBase:['photo-1562962230-16e4623d36e6','photo-1520209268518-aec60b8bb5d8','photo-1590246814883-57c511e4a9c4','photo-1611501275019-9b5cda994e8d','photo-1547036967-23d11aacaee0','photo-1578301978693-85fa9c0320b9','photo-1547658719-da2b51169166','photo-1530979628784-8fc2c4ff69b8','photo-1532635248-cdd3d399f56b','photo-1507019403406-11807eae4b9b','photo-1513364776144-60967b0f800f','photo-1558618666-fcd25c85cd64','photo-1460661419201-fd4cecdf8a8b','photo-1505740420928-5e560c06d30e'],
  },
  wallart:{
    title:'Wall Art',
    desc:'Murals, paintings, stone art, neon installations — we transform every wall, every surface into an immersive statement piece that tells your story.',
    subcats:[
      {icon:'🖼️',label:'Murals'},
      {icon:'🎨',label:'Wall Painting'},
      {icon:'🪨',label:'Stone Mural'},
      {icon:'💡',label:'Neon Art'},
      {icon:'🌸',label:'Floral'},
      {icon:'🔷',label:'Geometric'},
      {icon:'🌀',label:'Abstract'},
      {icon:'👤',label:'Portrait'},
      {icon:'🏢',label:'Office Mural'},
      {icon:'🏠',label:'Home Decor'},
    ],
    imgBase:['photo-1460661419201-fd4cecdf8a8b','photo-1513364776144-60967b0f800f','photo-1558618666-fcd25c85cd64','photo-1547036967-23d11aacaee0','photo-1490730141103-6cac27aaab94','photo-1505740420928-5e560c06d30e','photo-1567359781514-3b964e2b04d6','photo-1506905925346-21bda4d32df4','photo-1504674900247-0877df9cc836','photo-1547658719-da2b51169166','photo-1530979628784-8fc2c4ff69b8','photo-1532635248-cdd3d399f56b'],
  },
  fine:{
    title:'Fine Arts',
    desc:'Oil, watercolour, acrylic, mixed media — bespoke artworks for your walls, as gifts, or as investment pieces. Each one signed by our master artists.',
    subcats:[
      {icon:'🖌️',label:'Oil Painting'},
      {icon:'💧',label:'Watercolour'},
      {icon:'🎨',label:'Acrylic Art'},
      {icon:'✏️',label:'Sketch / Drawing'},
      {icon:'🪨',label:'Stone Carving'},
      {icon:'🖼️',label:'Custom Portrait'},
      {icon:'🌿',label:'Nature Art'},
      {icon:'🕉️',label:'Spiritual Art'},
    ],
    imgBase:['photo-1513364776144-60967b0f800f','photo-1547036967-23d11aacaee0','photo-1460661419201-fd4cecdf8a8b','photo-1558618666-fcd25c85cd64','photo-1590246814883-57c511e4a9c4','photo-1530979628784-8fc2c4ff69b8','photo-1562962230-16e4623d36e6','photo-1520209268518-aec60b8bb5d8','photo-1547658719-da2b51169166','photo-1611501275019-9b5cda994e8d','photo-1532635248-cdd3d399f56b','photo-1507019403406-11807eae4b9b'],
  }
};
let currentGalleryImgs=[];
function openSvcModal(type,subcat){
  const d=svcData[type];
  if(!d)return;
  document.getElementById('svcModalTitle').textContent=d.title;
  document.getElementById('svcModalDesc').textContent=d.desc;
  const subcatEl=document.getElementById('svcSubcats');
  subcatEl.innerHTML=d.subcats.map((s,i)=>`
    <button class="svc-subcat-btn" onclick="showSvcGallery('${type}',${i},'${s.label}')">
      <span class="sub-icon">${s.icon}</span>
      <span>${s.label}</span>
    </button>`).join('');
  showSvcGallery(type,0,d.subcats[0].label);
  const svcModalEl = document.getElementById('svcModal');
  svcModalEl.classList.add('open');
  document.body.style.overflow='hidden';
  setTimeout(initSvcScrollTop, 50);
}
let currentSvcType='';
let currentSvcLabel='';
function showSvcGallery(type,idx,label){
  document.querySelectorAll('.svc-subcat-btn').forEach((b,i)=>b.classList.toggle('active',i===idx));
  document.getElementById('svcGalleryTitle').textContent=label+' — Gallery (70+ Works)';
  currentSvcType=type;currentSvcLabel=label;
  const d=svcData[type];
  const imgs=[];
  const bases=d.imgBase;
  const sizes=['w=300','w=350','w=400','w=280','w=320'];
  const qualSuffix=['&q=80','&q=75','&q=85'];
  for(let i=0;i<72;i++){
    const base=bases[i%bases.length];
    imgs.push(`https://images.unsplash.com/${base}?${sizes[i%5]}${qualSuffix[i%3]}`);
  }
  currentGalleryImgs=imgs;
  const gallery=document.getElementById('svcGallery');
  const isMobile=window.innerWidth<=768;
  gallery.innerHTML=imgs.map((src,i)=>`
    <div class="svc-gallery-item" onclick="handleGalleryItemClick(event,${i},'svc')">
      <img src="${src}" alt="${label} work ${i+1}" loading="lazy"/>
      ${isMobile?buildGalleryActionButtons(i,'svc'):''}
    </div>`).join('');
}
function closeSvcModal(){
  document.getElementById('svcModal').classList.remove('open');
  document.body.style.overflow='';
  document.getElementById('galleryScrollTop').classList.remove('visible');
}

/* ─── MOBILE GALLERY LIKE/SHARE STATE ─── */
const galleryLikes={};
function buildGalleryActionButtons(idx,galleryId){
  const likeKey=`${galleryId}_${idx}`;
  const liked=galleryLikes[likeKey]||false;
  const count=liked?Math.floor(Math.random()*30)+5:Math.floor(Math.random()*30)+4;
  return `<div class="gallery-item-actions">
    <button class="gallery-action-btn${liked?' gal-liked':''}" onclick="toggleGalleryLike(event,${idx},'${galleryId}')" title="Like">
      <svg viewBox="0 0 24 24" fill="${liked?'currentColor':'none'}" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
      <span class="gal-count">${count}</span>
    </button>
    <button class="gallery-action-btn" onclick="shareGalleryItem(event,${idx},'${galleryId}')" title="Share">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
      <span>Share</span>
    </button>
  </div>`;
}
function toggleGalleryLike(e,idx,galleryId){
  e.stopPropagation();
  const key=`${galleryId}_${idx}`;
  galleryLikes[key]=!galleryLikes[key];
  const btn=e.currentTarget;
  btn.classList.toggle('gal-liked',galleryLikes[key]);
  const svg=btn.querySelector('svg');
  if(svg)svg.setAttribute('fill',galleryLikes[key]?'currentColor':'none');
  const countEl=btn.querySelector('.gal-count');
  if(countEl){
    const current=parseInt(countEl.textContent)||0;
    countEl.textContent=galleryLikes[key]?current+1:Math.max(0,current-1);
  }
}
function shareGalleryItem(e,idx,galleryId){
  e.stopPropagation();
  const btn=e.currentTarget;
  btn.classList.add('gal-shared');
  // Get the image src from the parent item
  const item=btn.closest('.svc-gallery-item');
  const imgSrc=item?item.querySelector('img')?.src:'';
  if(navigator.share){
    navigator.share({
      title:'Nirvana Tattoo Art Studio',
      text:'Check out this amazing artwork from Nirvana Tattoo Art Studio, Madurai!',
      url:window.location.href
    }).catch(()=>{});
  } else {
    // Copy link fallback
    const dummy=document.createElement('input');
    document.body.appendChild(dummy);
    dummy.value=window.location.href;
    dummy.select();
    document.execCommand('copy');
    document.body.removeChild(dummy);
    const origContent=btn.innerHTML;
    btn.innerHTML='<span>Copied!</span>';
    setTimeout(()=>{btn.innerHTML=origContent;btn.classList.remove('gal-shared');},1500);
  }
}
/* Touch-tap to reveal actions on mobile */
function initMobileGalleryTouchReveal(){
  if(window.innerWidth>768)return;
  document.addEventListener('click',function(e){
    const item=e.target.closest('.svc-gallery-item');
    // If tapping on an action button, handled by its own listener
    if(e.target.closest('.gallery-action-btn'))return;
    // Remove active from all other items
    document.querySelectorAll('.svc-gallery-item.mob-active').forEach(el=>{
      if(el!==item)el.classList.remove('mob-active');
    });
    if(item){
      const alreadyActive=item.classList.contains('mob-active');
      item.classList.remove('mob-active');
      if(!alreadyActive){
        item.classList.add('mob-active');
        // Auto-hide after 2.5s
        setTimeout(()=>item.classList.remove('mob-active'),2500);
        return; // first tap reveals actions, second tap opens lightbox
      }
    }
  });
}

/* ─── GALLERY ITEM CLICK HANDLER ─── */
function handleGalleryItemClick(e,idx,type){
  if(e.target.closest('.gallery-action-btn'))return; // action button handled separately

  // DESKTOP: open lightbox directly, no tap-to-reveal
  if(window.innerWidth>768){
    if(type==='arts') openEnhancedLightbox(idx,'arts');
    else if(type==='tattoo') openEnhancedLightbox(idx,'tattoo');
    else if(type==='wallart') openEnhancedLightbox(idx,'wallart');
    else openSvcEnhancedLightbox(idx);
    return;
  }

  // MOBILE: first tap reveals actions, second tap opens lightbox
  const item=e.currentTarget;
  if(!item.classList.contains('mob-active')){
    document.querySelectorAll('.svc-gallery-item.mob-active').forEach(el=>{
      if(el!==item)el.classList.remove('mob-active');
    });
    item.classList.add('mob-active');
    clearTimeout(item._hideTimer);
    item._hideTimer=setTimeout(()=>item.classList.remove('mob-active'),2500);
    return;
  }
  item.classList.remove('mob-active');
  if(type==='arts') openEnhancedLightbox(idx,'arts');
  else if(type==='tattoo') openEnhancedLightbox(idx,'tattoo');
  else if(type==='wallart') openEnhancedLightbox(idx,'wallart');
  else openSvcEnhancedLightbox(idx);
}

/* ─── LIGHTBOX ─── */
/* Mobile lightbox like/share state */
const lightboxLikes={};
function buildLightboxMobileActions(idx,type){
  const key=`lb_${type}_${idx}`;
  const liked=lightboxLikes[key]||false;
  return `<div class="lightbox-mobile-actions">
    <button class="lb-action-btn${liked?' lb-liked':''}" onclick="toggleLbLike(${idx},'${type}')" title="Like">
      <svg viewBox="0 0 24 24" fill="${liked?'currentColor':'none'}" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
      Like
    </button>
    <button class="lb-action-btn lb-share-btn" onclick="shareLbItem(${idx},'${type}')" title="Share">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
      Share
    </button>
    <button class="lb-action-btn" onclick="openWhatsAppBook()" title="WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor" style="color:var(--gold)"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      Book
    </button>
  </div>`;
}
function toggleLbLike(idx,type){
  const key=`lb_${type}_${idx}`;
  lightboxLikes[key]=!lightboxLikes[key];
  const liked=lightboxLikes[key];
  const btns=document.querySelectorAll('.lightbox-mobile-actions .lb-action-btn');
  if(btns[0]){
    btns[0].classList.toggle('lb-liked',liked);
    const svg=btns[0].querySelector('svg');
    if(svg)svg.setAttribute('fill',liked?'currentColor':'none');
  }
}
function shareLbItem(idx,type){
  const btn=document.querySelectorAll('.lightbox-mobile-actions .lb-action-btn')[1];
  if(navigator.share){
    navigator.share({
      title:'Nirvana Tattoo Art Studio — Madurai',
      text:'Check out this amazing artwork!',
      url:window.location.href
    }).catch(()=>{});
  } else {
    const dummy=document.createElement('input');
    document.body.appendChild(dummy);
    dummy.value=window.location.href;
    dummy.select();
    document.execCommand('copy');
    document.body.removeChild(dummy);
    if(btn){const t=btn.textContent;btn.textContent='Copied!';setTimeout(()=>btn.textContent=t,1500);}
  }
}
function openWhatsAppBook(){
  window.open('https://wa.me/919XXXXXXXXX','_blank');
}
function injectMobileLightboxActions(idx,type){
  if(window.innerWidth>768)return;
  const info=document.querySelector('.lightbox-info');
  if(!info)return;
  // Remove any existing mobile actions
  const existing=info.querySelector('.lightbox-mobile-actions');
  if(existing)existing.remove();
  // Insert after description
  const desc=info.querySelector('.lightbox-info-desc');
  if(desc){
    desc.insertAdjacentHTML('afterend',buildLightboxMobileActions(idx,type));
  }
}

function openSvcEnhancedLightbox(idx){
  currentLightboxIdx=idx;
  currentLightboxType='svc';
  const imgs=currentGalleryImgs;
  const label=currentSvcLabel;
  document.getElementById('lightboxEnhancedImg').src=imgs[idx].replace(/w=\d+/,'w=1200');
  document.getElementById('lightboxInfoTitle').textContent=`${label} — Work No. ${idx+1}`;
  document.getElementById('lightboxInfoDesc').textContent=enhancedDescriptions[idx%enhancedDescriptions.length];
  const topLabel=document.getElementById('lightboxTopbarLabel');
  if(topLabel)topLabel.textContent=`${label} — Work ${idx+1}`;
  const lb=document.getElementById('lightboxEnhanced');
  lb.classList.add('open');
  lb.scrollTop=0;
  currentZoom=1;panX=0;panY=0;
  updateZoomDisplay();
  injectMobileLightboxActions(idx,'svc');
}
function openLightbox(idx){
  document.getElementById('lightboxImg').src=currentGalleryImgs[idx];
  document.getElementById('lightbox').classList.add('open');
}
function openArtsLightbox(idx){
  document.getElementById('lightboxImg').src=currentArtsGalleryImgs[idx];
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox(){
  document.getElementById('lightbox').classList.remove('open');
}

/* ─── HERO SLIDESHOW ─── */
const slides=document.querySelectorAll('.hero-slide');
const dots=document.querySelectorAll('.hero-dot');
let cur=0,timer;
function goSlide(n){
  slides[cur].classList.remove('active');
  dots[cur].classList.remove('active');
  cur=n;
  slides[cur].classList.add('active');
  dots[cur].classList.add('active');
  clearInterval(timer);
  timer=setInterval(nextSlide,5000);
}
function nextSlide(){goSlide((cur+1)%slides.length)}
timer=setInterval(nextSlide,5000);

/* ─── FAQ ─── */
function toggleFaq(btn){
  const item=btn.closest('.faq-item');
  const isOpen=item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i=>i.classList.remove('open'));
  if(!isOpen)item.classList.add('open');
}

/* ─── CONTACT SUBMIT ─── */
function handleSubmit(){
  alert("Thank you! We'll be in touch within 24 hours.\n\nFor faster response, DM us on Instagram:\n@nirvana_tattoo_art_studio\n\nOr WhatsApp us!");
}

/* ─── MOBILE MENU ─── */
function toggleMobileMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
  document.body.style.overflow=document.getElementById('mobileMenu').classList.contains('open')?'hidden':'';
}

/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    if(id==='#')return;
    const el=document.querySelector(id);
    if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'})}
  });
});

/* ─── NAV ACTIVE ON SCROLL ─── */
const navLinks=document.querySelectorAll('.nav-links a');
const sections=document.querySelectorAll('section[id],div[id]');
window.addEventListener('scroll',()=>{
  let cur2='';
  sections.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur2=s.id});
  navLinks.forEach(a=>{
    const active=a.getAttribute('href')==='#'+cur2;
    a.style.color=active?'var(--gold)':'';
  });
});

/* ─── ARTS SUBCATEGORY MODAL ─── */
let currentArtsGalleryImgs=[];
function openArtsSubModal(label){
  const data=artsSubcatsData[label];
  if(!data)return;
  
  document.getElementById('artsSubcatTitle').innerHTML=`<div class="arts-title-content">${label}</div>`;
  document.getElementById('artsDescription').textContent=data.desc;
  
  const imgIndex=artsCategories.findIndex(a=>a.label===label);
  const featuredImg=artsCategories[imgIndex]?.img||'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80';
  document.getElementById('artsFeaturedImg').src=featuredImg;
  
  const bases=['photo-1513364776144-60967b0f800f','photo-1547036967-23d11aacaee0','photo-1460661419201-fd4cecdf8a8b','photo-1558618666-fcd25c85cd64','photo-1590246814883-57c511e4a9c4','photo-1530979628784-8fc2c4ff69b8','photo-1562962230-16e4623d36e6','photo-1520209268518-aec60b8bb5d8','photo-1547658719-da2b51169166','photo-1611501275019-9b5cda994e8d','photo-1532635248-cdd3d399f56b','photo-1507019403406-11807eae4b9b'];
  const sizes=['w=300','w=350','w=400','w=280','w=320'];
  const qualSuffix=['&q=80','&q=75','&q=85'];
  const imgs=[];
  for(let i=0;i<72;i++){
    const base=bases[i%bases.length];
    imgs.push(`https://images.unsplash.com/${base}?${sizes[i%5]}${qualSuffix[i%3]}`);
  }
  currentArtsGalleryImgs=imgs;
  const gallery=document.getElementById('artsModalGallery');
  const isMobile=window.innerWidth<=768;
  gallery.innerHTML=imgs.map((src,i)=>`
    <div class="svc-gallery-item" onclick="handleGalleryItemClick(event,${i},'arts')">
      <img src="${src}" alt="${label} work ${i+1}" loading="lazy"/>
      ${isMobile?buildGalleryActionButtons(i,'arts'):''}
    </div>`).join('');
  
  document.getElementById('artsSubModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeArtsSubModal(){
  document.getElementById('artsSubModal').classList.remove('open');
  document.body.style.overflow='';
  document.getElementById('artsScrollTop').classList.remove('visible');
}

/* ─── GALLERY SCROLL TO TOP ─── */
function setupScrollTop(modalId, btnId) {
  const modal = document.getElementById(modalId);
  const btn   = document.getElementById(btnId);
  if (!modal || !btn) return;
  modal.addEventListener('scroll', () => {
    btn.classList.toggle('visible', modal.scrollTop > 300);
  });
}
/* subcategory modals — set up immediately */
setupScrollTop('tattooSubModal', 'tattooScrollTop');
setupScrollTop('artsSubModal',   'artsScrollTop');
setupScrollTop('wallartSubModal','wallartScrollTop');

/* svcModal — re-attach each time it opens so scroll fires reliably */
function initSvcScrollTop() {
  const modal = document.getElementById('svcModal');
  const btn   = document.getElementById('galleryScrollTop');
  if (!modal || !btn) return;
  modal.scrollTop = 0;
  btn.classList.remove('visible');
  modal.onscroll = () => {
    btn.classList.toggle('visible', modal.scrollTop > 300);
  };
}

function scrollModalTop(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.scrollTo({ top: 0, behavior: 'smooth' });
}
function scrollGalleryTop() { scrollModalTop('svcModal'); }

/* ─── CLOSE ON ESC ─── */
document.addEventListener('keydown',e=>{
  const lb=document.getElementById('lightboxEnhanced');
  if(lb&&lb.classList.contains('open')){
    if(e.key==='ArrowLeft')navigateLightbox(-1);
    else if(e.key==='ArrowRight')navigateLightbox(1);
  }
  if(e.key==='Escape'){
    closeSvcModal();closeLightbox();closeVidModal();closeArtsSubModal();
    closeTattooSubModal();closeWallartSubModal();closeLightboxEnhanced(null);
    document.getElementById('mobileMenu').classList.remove('open');
    document.body.style.overflow='';
  }
});

/* ─── REVIEW SECTION ─── */
(function(){
  let selectedRating = 0;
  const labels = ['','Poor','Fair','Good','Great','Excellent'];
  const stars = document.querySelectorAll('#starRating .star');
  const label = document.getElementById('starLabel');

  stars.forEach(s => {
    s.addEventListener('mouseenter', () => {
      const v = +s.dataset.val;
      stars.forEach(x => x.classList.toggle('hovered', +x.dataset.val <= v));
      label.textContent = labels[v];
    });
    s.addEventListener('mouseleave', () => {
      stars.forEach(x => x.classList.remove('hovered'));
      label.textContent = selectedRating ? labels[selectedRating] : 'Tap to rate';
    });
    s.addEventListener('click', () => {
      selectedRating = +s.dataset.val;
      stars.forEach(x => x.classList.toggle('active', +x.dataset.val <= selectedRating));
      label.textContent = labels[selectedRating];
    });
  });

  window.submitReview = function(){
    const name = document.getElementById('reviewName').value.trim();
    const text = document.getElementById('reviewText').value.trim();
    if(!selectedRating){ alert('Please select a star rating.'); return; }
    if(!name){ alert('Please enter your name.'); return; }
    if(!text){ alert('Please share your thoughts.'); return; }
    document.getElementById('reviewSuccess').style.display = 'block';
    document.getElementById('reviewName').value = '';
    document.getElementById('reviewText').value = '';
    stars.forEach(x => x.classList.remove('active'));
    selectedRating = 0;
    label.textContent = 'Tap to rate';
    setTimeout(() => { document.getElementById('reviewSuccess').style.display = 'none'; }, 4000);
  };
})();
