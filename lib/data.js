// Catalog data for ARINAS BIO DAK, transcribed from the client's flyer
// (CATALOGUE_ARINAS_BIO_DAK.pdf) and the Fiche Technique.
//
// NOTE FOR THE CLIENT / DEV: French and English descriptions below are
// short working translations meant to get the site live quickly. Swap in
// the client's own final wording whenever ready — everything lives in
// this one file, no code changes needed elsewhere.

export const CATEGORIES = [
  {
    slug: "sante",
    name_ar: "العناية بالصحة",
    name_fr: "Soins de la santé",
    name_en: "Health care",
    blurb_ar: "أعشاب ومكونات طبيعية لدعم الهضم، المناعة والحيوية اليومية",
    blurb_fr:
      "Plantes et ingrédients naturels pour la digestion, l'immunité et l'énergie au quotidien",
    blurb_en:
      "Natural herbs and ingredients for digestion, immunity and everyday vitality",
  },
  {
    slug: "peau",
    name_ar: "العناية بالبشرة",
    name_fr: "Soins de la peau",
    name_en: "Skin care",
    blurb_ar: "مجموعة متكاملة 100% طبيعية للترطيب اليومي إلى التغذية العميقة",
    blurb_fr:
      "Une gamme complète 100% naturelle, de l'hydratation quotidienne à la nutrition profonde",
    blurb_en:
      "A complete 100% natural range, from daily hydration to deep nourishment",
  },
  {
    slug: "cheveux",
    name_ar: "العناية بالشعر",
    name_fr: "Soins des cheveux",
    name_en: "Hair care",
    blurb_ar: "أعشاب وزيوت طبيعية لتقوية الجذور والحد من التساقط",
    blurb_fr:
      "Plantes et huiles naturelles pour renforcer les racines et limiter la chute",
    blurb_en: "Natural herbs and oils to strengthen roots and reduce hair loss",
  },
  {
    slug: "sahraoui",
    name_ar: "منتجات صحراوية وجمالية",
    name_fr: "Produits sahraouis & beauté",
    name_en: "Sahrawi & beauty products",
    blurb_ar: "عبق الصحراء المغربية: بخور، مخمرية، مساحيق تقليدية أصيلة",
    blurb_fr:
      "L'authenticité du Sahara marocain : encens, khoumassiya, poudres traditionnelles",
    blurb_en:
      "The soul of the Moroccan Sahara: incense, khoumassiya, traditional powders",
  },
  {
    slug: "balea",
    name_ar: "منتجات باليا الألمانية",
    name_fr: "Gamme Balea (Allemagne)",
    name_en: "Balea range (Germany)",
    blurb_ar:
      "عناية ألمانية متطورة للشعر والبشرة: كيراتين، فيتامين سي، هيالورونيك",
    blurb_fr:
      "Soins allemands avancés pour cheveux et peau : kératine, vitamine C, acide hyaluronique",
    blurb_en:
      "Advanced German hair and skin care: keratin, vitamin C, hyaluronic acid",
  },
];

// price / oldPrice are in Moroccan dirhams (DH). Where the flyer listed two
// sizes/prices (e.g. "40DH / 20DH") oldPrice holds the higher figure so the
// UI can show a strikethrough, matching the fiche technique's requirement.
export const PRODUCTS = [
  // ---------------- Santé ----------------
  {
    slug: "zaafaran-hor",
    category: "sante",
    image: "/images/products/sante/zaafaran-hor.jpg",
    name_ar: "زعفران الحر",
    name_fr: "Safran pur",
    name_en: "Pure saffron",
    price: 20,
    oldPrice: 40,
    desc_ar:
      "ذهب المائدة والجمال، طبيعي وثمين، يقوي المناعة، يحسّن المزاج ويساعد على الهضم ويمنح إشراقة للبشرة.",
    desc_fr:
      "L'or de la table et de la beauté : renforce l'immunité, améliore l'humeur, aide à la digestion et illumine la peau.",
    desc_en:
      "The gold of the table and of beauty: boosts immunity, lifts mood, aids digestion and brightens skin.",
  },
  {
    slug: "alk-sahraoui",
    category: "sante",
    name_ar: "العلك الصحراوي",
    name_fr: "Gomme du désert",
    name_en: "Desert gum",
    price: 30,
    desc_ar:
      "سر الصحراء 100%، غني بمضادات الأكسدة والمنعش، يساعد على الهضم، يقوي اللثة وينعش النفس.",
    desc_fr:
      "Le secret du désert, 100% naturel, riche en antioxydants, aide à la digestion et renforce les gencives.",
    desc_en:
      "The secret of the desert, 100% natural, rich in antioxidants, supports digestion and strengthens gums.",
  },
  {
    slug: "acheb-chai",
    category: "sante",
    image: "/images/products/sante/acheb-chai.jpg",
    name_ar: "أعشاب الشاي",
    name_fr: "Herbes à infuser",
    name_en: "Tea herbs blend",
    price: 15,
    oldPrice: 20,
    desc_ar:
      "خلطة أعشاب طبيعية للراحة والهضم والمناعة، تمنح استرخاء وانتعاشاً طبيعياً من قلب الطبيعة.",
    desc_fr:
      "Mélange de plantes naturelles pour la détente, la digestion et l'immunité.",
    desc_en: "A natural herbal blend for relaxation, digestion and immunity.",
  },
  {
    slug: "houboub-katouna",
    category: "sante",
    image: "/images/products/sante/houboub-katouna.jpg",
    name_ar: "حبوب القاطونة",
    name_fr: "Graines de psyllium",
    name_en: "Psyllium seeds",
    price: 35,
    desc_ar:
      "غنية بالألياف الطبيعية، تنظم حركة الأمعاء وتخفف الإمساك وتساعد على الشعور بالشبع.",
    desc_fr:
      "Riches en fibres naturelles, régulent le transit intestinal et procurent une sensation de satiété.",
    desc_en:
      "Rich in natural fiber, regulate bowel movement and help you feel fuller for longer.",
  },
  {
    slug: "nkhala-katouna",
    category: "sante",
    image: "/images/products/sante/nkhala-katouna.jpg",
    name_ar: "نخالة قاطونة",
    name_fr: "Son de psyllium",
    name_en: "Psyllium bran",
    price: 40,
    oldPrice: 70,
    desc_ar:
      "غنية بالألياف الطبيعية، تساعد على تحسين الهضم وتنظيم الأمعاء ودعم صحة الجهاز الهضمي بشكل طبيعي.",
    desc_fr:
      "Riche en fibres naturelles, aide à améliorer la digestion et soutient la santé intestinale.",
    desc_en:
      "Rich in natural fiber, helps improve digestion and supports gut health.",
  },
  {
    slug: "moringa",
    category: "sante",
    image: "/images/products/sante/moringa.jpg",
    name_ar: "مورينكا",
    name_fr: "Moringa",
    name_en: "Moringa",
    price: 50,
    desc_ar:
      "غذاء خارق طبيعي، غني بالفيتامينات والمعادن، يقوي المناعة وينشط الجسم ويساعد على نضارة البشرة وصحة الشعر.",
    desc_fr:
      "Un super-aliment naturel, riche en vitamines et minéraux, renforce l'immunité et dynamise le corps.",
    desc_en:
      "A natural superfood rich in vitamins and minerals; boosts immunity and energizes the body.",
  },
  {
    slug: "meska-hora-sante",
    category: "sante",
    name_ar: "مسكة الحرة",
    name_fr: "Mastic pur",
    name_en: "Pure mastic",
    price: 20,
    desc_ar:
      "تقوي المناعة وتساعد الجسم على مقاومة الأمراض، تساهم في تهدئة الجهاز العصبي وتحسين الدورة الدموية.",
    desc_fr:
      "Renforce l'immunité, aide le corps à résister aux maladies et apaise le système nerveux.",
    desc_en:
      "Boosts immunity, helps the body resist illness and soothes the nervous system.",
  },
  {
    slug: "kamoun-soufi",
    category: "sante",
    image: "/images/products/sante/kamoun-soufi.jpg",
    name_ar: "كامون الصوفي",
    name_fr: "Cumin soufi",
    name_en: "Sufi cumin",
    price: 10,
    desc_ar:
      "عشب طبيعي يساعد على الهضم، تخفيف الانتفاخات والغازات، ويدعم راحة المعدة والجهاز الهضمي.",
    desc_fr:
      "Une plante naturelle qui aide à la digestion et soulage les ballonnements.",
    desc_en: "A natural herb that aids digestion and relieves bloating.",
  },
  {
    slug: "zaater-mjaffaf",
    category: "sante",
    image: "/images/products/sante/zaater-mjaffaf.jpg",
    name_ar: "الزعتر المجفف",
    name_fr: "Thym séché",
    name_en: "Dried thyme",
    price: 10,
    desc_ar:
      "عشبة طبيعية تساعد على الهضم وتخفف الغازات، تقوي المناعة، يهدئ الجسم ويوازن الطاقة.",
    desc_fr:
      "Une plante naturelle qui facilite la digestion, renforce l'immunité et équilibre l'énergie.",
    desc_en:
      "A natural herb that eases digestion, boosts immunity and balances energy.",
  },
  {
    slug: "irk-sous-sante",
    category: "sante",
    image: "/images/products/sante/irk-sous-sante.jpg",
    name_ar: "عرق سوس",
    name_fr: "Réglisse",
    name_en: "Licorice root",
    price: 10,
    desc_ar:
      "يخفف مشاكل الهضم وحرقة المعدة، يهدئ التهابات الحلق ويخفف السعال ويحتوي على مضادات أكسدة طبيعية.",
    desc_fr:
      "Soulage les troubles digestifs et les brûlures d'estomac, apaise la gorge et la toux.",
    desc_en:
      "Eases digestive discomfort and heartburn, soothes a sore throat and cough.",
  },
  {
    slug: "khal-touffah",
    category: "sante",
    image: "/images/products/sante/khal-touffah.jpg",
    name_ar: "خل تفاح طبيعي",
    name_fr: "Vinaigre de cidre naturel",
    name_en: "Natural apple cider vinegar",
    price: 20,
    desc_ar:
      "يساعد على الهضم ويخفف الحموضة، يساهم في تنظيم سكر الدم، يعزز صحة القلب ويدعم التخلص من السموم.",
    desc_fr:
      "Aide à la digestion, réduit l'acidité, contribue à réguler la glycémie et soutient la santé cardiaque.",
    desc_en:
      "Aids digestion, reduces acidity, helps regulate blood sugar and supports heart health.",
  },
  {
    slug: "maa-ward-santé",
    category: "sante",
    image: "/images/products/sante/maa-ward-sante.jpg",
    name_ar: "ماء ورد مقطر",
    name_fr: "Eau de rose distillée",
    name_en: "Distilled rose water",
    price: 60,
    desc_ar:
      "يهدئ الجهاز العصبي ويقلل التوتر والقلق، يعزز الهضم، يخفف الغازات ويساعد على ترطيب الجسم.",
    desc_fr:
      "Apaise le système nerveux, réduit le stress, favorise la digestion et hydrate le corps.",
    desc_en:
      "Calms the nervous system, reduces stress, supports digestion and hydrates the body.",
  },

  // ---------------- Peau ----------------
  {
    slug: "koumaj-tabii",
    image: "/images/products/peau/koumaj-tabii.jpg",
    category: "peau",
    name_ar: "كوماج طبيعي",
    name_fr: "Gommage naturel",
    name_en: "Natural body scrub",
    price: 70,
    desc_ar:
      "مستحضر 100% طبيعي بجودة عالية جداً، يخلص البشرة من الشوائب ويجددها بلطف، يقشر ويزيل الخلايا الميتة دون إيذاء الجلد.",
    desc_fr:
      "Un soin 100% naturel haut de gamme qui exfolie en douceur et élimine les cellules mortes.",
    desc_en:
      "A premium 100% natural scrub that gently exfoliates and clears away dead skin cells.",
  },
  {
    slug: "mask-tabii",
    image: "/images/products/peau/mask-tabii.jpg",
    category: "peau",
    name_ar: "ماسك طبيعي",
    name_fr: "Masque naturel",
    name_en: "Natural face mask",
    price: 65,
    desc_ar:
      "مستحضر 100% طبيعي مصمم لتغذية البشرة وتجديدها بعمق، يغذي البشرة ويعزز إشراقتها الطبيعية.",
    desc_fr:
      "Un soin 100% naturel conçu pour nourrir la peau en profondeur et révéler son éclat.",
    desc_en:
      "A 100% natural treatment designed to deeply nourish skin and reveal its natural glow.",
  },
  {
    slug: "cream-tabii",
    image: "/images/products/peau/cream-tabii.jpg",
    category: "peau",
    name_ar: "كريم طبيعي",
    name_fr: "Crème naturelle",
    name_en: "Natural cream",
    price: 70,
    desc_ar:
      "مستحضر 100% طبيعي بجودة عالية جداً، يمنح بشرتك ترطيباً عميقاً وحماية صحية، يترك البشرة ناعمة وحريرية.",
    desc_fr:
      "Une crème 100% naturelle qui hydrate en profondeur et laisse la peau douce et soyeuse.",
    desc_en:
      "A 100% natural cream that hydrates deeply and leaves skin soft and silky.",
  },
  {
    slug: "serum-tabii",
    category: "peau",
    name_ar: "سيروم طبيعي",
    name_fr: "Sérum naturel",
    name_en: "Natural serum",
    price: 60,
    desc_ar:
      "مستحضر 100% طبيعي يمنح بشرتك تغذية وترطيباً عميقاً مع حماية صحية، يغذي البشرة بالفيتامينات والزيوت الطبيعية.",
    desc_fr:
      "Un sérum 100% naturel qui nourrit et hydrate en profondeur grâce aux vitamines et huiles naturelles.",
    desc_en:
      "A 100% natural serum that deeply nourishes and hydrates with vitamins and natural oils.",
  },
  {
    slug: "koumaj-lilbachra",
    image: "/images/products/peau/koumaj-lilbachra.jpg",
    category: "peau",
    name_ar: "كوماج طبيعي للبشرة",
    name_fr: "Gommage corps",
    name_en: "Body scrub",
    price: 25,
    desc_ar:
      "يقشر البشرة بلطف، يزيل الخلايا الميتة وينقّعها ويجعلها مشرقة وصحية، متوفر بجميع الأنواع.",
    desc_fr:
      "Exfolie en douceur, élimine les cellules mortes et laisse la peau lumineuse et saine.",
    desc_en:
      "Gently exfoliates, removes dead skin cells and leaves skin radiant and healthy.",
  },
  {
    slug: "savon-tabii",
    image: "/images/products/peau/savon-tabii.jpg",
    category: "peau",
    name_ar: "صابون طبيعي للبشرة",
    name_fr: "Savon naturel",
    name_en: "Natural soap",
    price: 30,
    desc_ar:
      "صابون 100% طبيعي، يغذي وينقي البشرة بلطف، يحافظ على نعومتها ورطوبتها، متوفر بجميع الأنواع لمعالجة مشاكل البشرة.",
    desc_fr:
      "Un savon 100% naturel qui nettoie en douceur et préserve la souplesse de la peau.",
    desc_en:
      "A 100% natural soap that gently cleanses and preserves skin's softness.",
  },
  {
    slug: "maa-ward-peau",
    image: "/images/products/peau/maa-ward-peau.jpg",
    category: "peau",
    name_ar: "ماء الورد مقطر",
    name_fr: "Eau de rose",
    name_en: "Rose water",
    price: 30,
    oldPrice: 35,
    desc_ar:
      "ماء ورد مقطر 100% طبيعي، يغذي وينعش البشرة بلطف، يتركها ناعمة ومشرقة، مثالي لجميع أنواع البشرة.",
    desc_fr:
      "Eau de rose distillée 100% naturelle, rafraîchit la peau et la laisse douce et lumineuse.",
    desc_en:
      "100% natural distilled rose water; refreshes skin and leaves it soft and radiant.",
  },
  {
    slug: "moratib-jism",
    image: "/images/products/peau/moratib-jism.jpg",
    category: "peau",
    name_ar: "مرطب طبيعي للبشرة",
    name_fr: "Lait corporel",
    name_en: "Body milk",
    price: 20,
    desc_ar:
      "يرطب ويغذي البشرة بعمق، يمنحها نعومة وإشراقة طبيعية، متوفر بجميع الأنواع لتلبية احتياجات كل أنواع البشرة.",
    desc_fr:
      "Hydrate et nourrit la peau en profondeur, lui offrant douceur et éclat naturel.",
    desc_en:
      "Deeply hydrates and nourishes skin, giving it softness and a natural glow.",
  },
  {
    slug: "mask-lilbachra",
    image: "/images/products/peau/mask-lilbachra.jpg",
    category: "peau",
    name_ar: "ماسك طبيعي للبشرة",
    name_fr: "Masque visage & corps",
    name_en: "Face & body mask",
    price: 20,
    desc_ar:
      "يغذي وينقي البشرة بلطف، يمنحها إشراقة ونعومة طبيعية، متوفر بجميع الأنواع لتلبية احتياجات كل أنواع البشرة.",
    desc_fr:
      "Nourrit et purifie la peau en douceur, pour un teint naturellement éclatant.",
    desc_en:
      "Nourishes and purifies skin gently for a naturally radiant complexion.",
  },
  {
    slug: "teen-lilbachra",
    image: "/images/products/peau/teen-lilbachra.jpg",
    category: "peau",
    name_ar: "الطين للبشرة",
    name_fr: "Argile pour la peau",
    name_en: "Clay for skin",
    price: 20,
    desc_ar:
      "طين طبيعي للبشرة، عناية فعّالة، يعمل على تنقية البشرة، يمتص الزيوت الزائدة ويفتح المسام ويمنح إشراقة طبيعية.",
    desc_fr:
      "Une argile naturelle qui purifie la peau, absorbe l'excès de sébum et resserre les pores.",
    desc_en:
      "A natural clay that purifies skin, absorbs excess oil and tightens pores.",
  },
  {
    slug: "tabrima-sahraouia",
    image: "/images/products/peau/tabrima-sahraouia.jpg",
    category: "peau",
    name_ar: "التبريمة الصحراوية",
    name_fr: "Tbrima du désert",
    name_en: "Desert tbrima",
    price: 15,
    desc_ar:
      "تبريمة صحراوية للجسم طبيعية، تقشر البشرة بلطف، تمنحها نعومة وإشراقة طبيعية، متوفرة بالنيلة والعكر الفاسي.",
    desc_fr:
      "Un gommage traditionnel du désert qui exfolie en douceur pour une peau souple et lumineuse.",
    desc_en:
      "A traditional desert scrub that gently exfoliates for soft, radiant skin.",
  },
  {
    slug: "savon-beldi",
    image: "/images/products/peau/savon-beldi.jpg",
    category: "peau",
    name_ar: "صابون بلدي",
    name_fr: "Savon noir beldi",
    name_en: "Beldi black soap",
    price: 15,
    desc_ar:
      "صابون بلدي طبيعي غني بمكونات طبيعية مفيدة للبشرة، ينظف البشرة ويرطبها بلطف ويمنحها نعومة وإشراقة طبيعية.",
    desc_fr:
      "Un savon noir traditionnel riche en ingrédients naturels, nettoie et adoucit la peau.",
    desc_en:
      "A traditional black soap rich in natural ingredients that cleanses and softens skin.",
  },
  {
    slug: "moratib-liljism",
    category: "peau",
    name_ar: "مرطب للجسم",
    name_fr: "Lait hydratant corps",
    name_en: "Body moisturizer",
    price: 30,
    desc_ar:
      "مرطب طبيعي للجسم يمنح تغذية ونعومة مثالية، يرطب البشرة بعمق ويغذيها ويمنحها ملمساً ناعماً وإشراقة صحية.",
    desc_fr:
      "Un lait hydratant naturel qui nourrit et adoucit la peau en profondeur.",
    desc_en: "A natural moisturizer that deeply nourishes and softens skin.",
  },
  {
    slug: "gel-douche-tabii",
    image: "/images/products/peau/gel-douche-tabii.jpg",
    category: "peau",
    name_ar: "جيل دوش طبيعي",
    name_fr: "Gel douche naturel",
    name_en: "Natural shower gel",
    price: 25,
    desc_ar:
      "جيل دوش طبيعي خالٍ من المواد الكيماوية، ينظف وينعش البشرة بلطف، يرطبها ويترك إحساساً بالنعومة والانتعاش.",
    desc_fr:
      "Un gel douche naturel sans produits chimiques, nettoie et rafraîchit la peau en douceur.",
    desc_en:
      "A natural, chemical-free shower gel that gently cleanses and refreshes skin.",
  },

  // ---------------- Cheveux ----------------
  {
    slug: "ghassoul-mosqui",
    image: "/images/products/cheveux/ghassoul-mosqui.jpg",
    category: "cheveux",
    name_ar: "غاسول مسقي",
    name_fr: "Ghassoul infusé",
    name_en: "Infused ghassoul",
    price: 10,
    desc_ar:
      "غاسول مسقي بالأعشاب للشعر، ينظف فروة الرأس بلطف، يغذي الشعر من الجذور، يمنحه قوة ولمعان طبيعي.",
    desc_fr:
      "Un ghassoul infusé aux plantes qui nettoie le cuir chevelu et nourrit les racines.",
    desc_en:
      "An herb-infused ghassoul that gently cleanses the scalp and nourishes hair from the roots.",
  },
  {
    slug: "acheb-chaar",
    image: "/images/products/cheveux/acheb-chaar.jpg",
    category: "cheveux",
    name_ar: "أعشاب الشعر",
    name_fr: "Herbes pour cheveux",
    name_en: "Hair herbs blend",
    price: 10,
    desc_ar:
      "أعشاب طبيعية لتساقط الشعر، خليط غني من الأعشاب الطبيعية تعمل على تقوية الجذور والحد من تساقط الشعر.",
    desc_fr:
      "Un mélange de plantes naturelles qui renforce les racines et limite la chute des cheveux.",
    desc_en:
      "A blend of natural herbs that strengthens roots and reduces hair loss.",
  },
  {
    slug: "zouyout-tabiya",
    image: "/images/products/cheveux/zouyout-tabiya.jpg",
    category: "cheveux",
    name_ar: "زيوت طبيعية",
    name_fr: "Huiles capillaires (anti-pelliculaire & 7 huiles)",
    name_en: "Natural hair oils (anti-dandruff & 7 oils)",
    price: 50,
    desc_ar:
      "مجموعة زيوت طبيعية مغذية ومركزة: زيت ضد القشرة يحارب قشرة الشعر، وزيت 7 زيوت مزيج سحري لتقوية الشعر وتغذيته ومنحه لمعاناً وحيوية.",
    desc_fr:
      "Un duo d'huiles concentrées : anti-pelliculaire et le mélange magique aux 7 huiles pour fortifier et faire briller les cheveux.",
    desc_en:
      "A concentrated oil duo: an anti-dandruff oil and the magic 7-oil blend to strengthen and add shine to hair.",
  },
  {
    slug: "serum-chaar",
    image: "/images/products/cheveux/serum-chaar.jpg",
    category: "cheveux",
    name_ar: "سيروم طبيعي للشعر",
    name_fr: "Sérum capillaire naturel",
    name_en: "Natural hair serum",
    price: 55,
    desc_ar:
      "سيروم طبيعي للشعر يقوي ويرطب الشعر بعمق، يمنحه لمعاناً ومرونة صحية، يحميه من التقصف والتساقط.",
    desc_fr:
      "Un sérum naturel qui fortifie et hydrate le cheveu en profondeur, protège des pointes fourchues.",
    desc_en:
      "A natural serum that deeply strengthens and hydrates hair, protecting against split ends and breakage.",
  },
  {
    slug: "shampoo-tabii",
    image: "/images/products/cheveux/shampoo-tabii.jpg",
    category: "cheveux",
    name_ar: "شامبو طبيعي",
    name_fr: "Shampoing naturel",
    name_en: "Natural shampoo",
    price: 35,
    desc_ar:
      "شامبو طبيعي للشعر خالٍ من المواد الكيماوية، ينظف فروة الرأس بلطف، يغذي الشعر من الجذور، يتركه ناعماً ولامعاً وصحياً.",
    desc_fr:
      "Un shampoing naturel sans produits chimiques, nettoie en douceur et laisse les cheveux doux et brillants.",
    desc_en:
      "A chemical-free natural shampoo that gently cleanses and leaves hair soft and shiny.",
  },

  // ---------------- Sahraoui & Beauté ----------------
  {
    slug: "mokhamriya-chaar",
    category: "sahraoui",
    name_ar: "مخمرية الشعر الصحراوية",
    name_fr: "Khoumassiya cheveux",
    name_en: "Desert hair khoumassiya",
    price: 30,
    desc_ar:
      "بتركيبة طبيعية تعطر الشعر وتمنحه رائحة فريدة تدوم طوال اليوم، تزيد من سحر إطلالتك وتترك أثراً لا يُنسى.",
    desc_fr:
      "Une formule naturelle qui parfume les cheveux d'une senteur unique et durable toute la journée.",
    desc_en:
      "A natural formula that scents hair with a unique, long-lasting fragrance all day.",
  },
  {
    slug: "mokhamriya-3arous",
    category: "sahraoui",
    name_ar: "مخمرية العروس الصحراوية",
    name_fr: "Khoumassiya mariée",
    name_en: "Bridal khoumassiya",
    price: 30,
    desc_ar:
      "مخمرية غنية وعريقة بلمسة صحراوية أصيلة، تمنح الجسم رائحة فواحة تدوم طويلاً مع إحساس أنثوي ناعم يليق بكل عروس.",
    desc_fr:
      "Une khoumassiya riche et authentique qui laisse une fragrance durable et une touche féminine délicate.",
    desc_en:
      "A rich, authentic khoumassiya that leaves a long-lasting fragrance and a delicate feminine touch.",
  },
  {
    slug: "richouch-abyad",
    image: "/images/products/sahraoui/richouch-abyad.jpg",
    category: "sahraoui",
    name_ar: "رشوش أبيض للعروس",
    name_fr: "Vaporisateur blanc mariée",
    name_en: "Bridal white spray",
    price: 25,
    oldPrice: 40,
    desc_ar:
      "يتميز برائحة راقية وثابتة تمنح العروس لمسة من الفخامة في يومها المميز. مثالي لتعطير الملابس والجسم وإضفاء إحساس بالنقاء.",
    desc_fr:
      "Une fragrance élégante et durable qui apporte une touche de raffinement le jour J.",
    desc_en:
      "An elegant, long-lasting fragrance that adds a touch of refinement on the big day.",
  },
  {
    slug: "bakhour-amir-al-3oud",
    image: "/images/products/sahraoui/bakhour-amir-al-3oud.jpg",
    category: "sahraoui",
    name_ar: "بخور أمير العود",
    name_fr: "Encens Amir Al Oud",
    name_en: "Amir Al Oud incense",
    price: 20,
    desc_ar:
      "عبير فاخر يملأ المكان بالأناقة، يهدئ النفس ويعزز الاسترخاء، ينقي الجو ويطرد الروائح غير المرغوبة.",
    desc_fr:
      "Un parfum d'ambiance raffiné qui apaise, purifie l'air et chasse les odeurs indésirables.",
    desc_en:
      "A refined ambient fragrance that calms, purifies the air and clears unwanted odors.",
  },
  {
    slug: "bakhour-tidkt",
    category: "sahraoui",
    name_ar: "بخور تيدكت (مسكة الحرة)",
    name_fr: "Encens Tidkt (mastic pur)",
    name_en: "Tidkt incense (pure mastic)",
    price: 20,
    desc_ar:
      "يهدئ الجهاز العصبي ويخفف التوتر والقلق، يعزز التركيز ويصفّي الذهن، ينظف الهواء من الروائح الضارة والبكتيريا.",
    desc_fr:
      "Apaise le système nerveux, réduit le stress, favorise la concentration et purifie l'air.",
    desc_en:
      "Calms the nervous system, reduces stress, supports focus and purifies the air.",
  },
  {
    slug: "louban-dakar",
    image: "/images/products/sahraoui/louban-dakar.jpg",
    category: "sahraoui",
    name_ar: "اللبان الذكر",
    name_fr: "Encens oliban",
    name_en: "Frankincense",
    price: 20,
    desc_ar:
      "ينقي البشرة ويقلل الاحمرار والبقع، يعزز مرونة الجلد ويخفف التجاعيد، يهدئ التهيج ويقلل الالتهابات الجلدية.",
    desc_fr:
      "Purifie la peau, réduit les rougeurs et les taches, améliore l'élasticité cutanée.",
    desc_en:
      "Purifies skin, reduces redness and dark spots, and improves skin elasticity.",
  },
  {
    slug: "3akar-fassi-poudre",
    image: "/images/products/sahraoui/3akar-fassi-poudre.jpg",
    category: "sahraoui",
    name_ar: "العكر الفاسي بودر",
    name_fr: "Akar Fassi en poudre",
    name_en: "Akar Fassi powder",
    price: 20,
    oldPrice: 30,
    desc_ar:
      "ينقي البشرة ويقلل البقع الداكنة، يرطب البشرة ويحافظ على مرونتها، يهدئ الالتهابات ويخفف الاحمرار.",
    desc_fr:
      "Purifie la peau, réduit les taches foncées et apaise les rougeurs.",
    desc_en: "Purifies skin, reduces dark spots and soothes redness.",
  },
  {
    slug: "wad3a-poudre",
    category: "sahraoui",
    name_ar: "ودعة بودر",
    name_fr: "Poudre de cauris",
    name_en: "Cowrie powder",
    price: 40,
    desc_ar:
      "تمنح البشرة نعومة وملمساً حريرياً، تساعد على امتصاص الزيوت الزائدة وتنظّم اللمعان، تضفي إشراقة طبيعية للبشرة الحساسة.",
    desc_fr:
      "Offre à la peau douceur et texture soyeuse, absorbe l'excès de sébum et régule la brillance.",
    desc_en:
      "Gives skin a soft, silky texture, absorbs excess oil and regulates shine.",
  },
  {
    slug: "nila-hora-poudre",
    image: "/images/products/sahraoui/nila-hora-poudre.jpg",
    category: "sahraoui",
    name_ar: "نيلة الحرة بودر",
    name_fr: "Poudre de nila",
    name_en: "Nila powder",
    price: 20,
    desc_ar:
      "تفتح لون البشرة وتوحده، تعزز نعومة البشرة وتجدد خلاياها، تقلل الالتهابات والاحمرار، تضفي إشراقة طبيعية وصحية للبشرة.",
    desc_fr:
      "Éclaircit et unifie le teint, favorise la douceur de la peau et régénère les cellules.",
    desc_en:
      "Brightens and evens skin tone, promotes softness and renews skin cells.",
  },
  {
    slug: "krounfel",
    category: "sahraoui",
    image: "/images/products/sahraoui/krounfel.jpg",
    name_ar: "القرنفل",
    name_fr: "Clou de girofle",
    name_en: "Cloves",
    price: 15,
    desc_ar:
      "مضاد للبكتيريا ويقوي المناعة، يخفف التهابات الفم ويقلل رائحة الفم الكريهة، ينشط الدورة الدموية للبشرة ويمنحها مرونة.",
    desc_fr:
      "Antibactérien, renforce l'immunité, apaise les inflammations buccales et rafraîchit l'haleine.",
    desc_en:
      "Antibacterial, boosts immunity, eases mouth inflammation and freshens breath.",
  },
  {
    slug: "irk-sous-poudre",
    category: "sahraoui",
    name_ar: "عرق السوس بودر",
    name_fr: "Réglisse en poudre",
    name_en: "Licorice powder",
    price: 20,
    desc_ar:
      "يفتح لون البشرة ويخفف البقع الداكنة، يهدئ الالتهابات والاحمرار، ينظم إفراز الزيوت ويحافظ على توازن البشرة.",
    desc_fr:
      "Éclaircit le teint et réduit les taches foncées, apaise les rougeurs et régule le sébum.",
    desc_en:
      "Brightens complexion and reduces dark spots, soothes redness and regulates oil.",
  },
  {
    slug: "karkadiya-poudre",
    image: "/images/products/sahraoui/karkadiya-poudre.jpg",
    category: "sahraoui",
    name_ar: "كركدية بودر",
    name_fr: "Poudre d'hibiscus",
    name_en: "Hibiscus powder",
    price: 15,
    desc_ar:
      "تمنح البشرة إشراقة طبيعية، تقلل ظهور البقع الداكنة والتصبغات، تنشط الدورة الدموية للبشرة وتجعلها أكثر حيوية.",
    desc_fr:
      "Offre un éclat naturel à la peau, réduit les taches foncées et stimule la circulation.",
    desc_en:
      "Gives skin a natural glow, reduces dark spots and stimulates circulation.",
  },
  {
    slug: "zouyout-tabiya-multi",
    image: "/images/products/sahraoui/zouyout-tabiya-multi.jpg",
    category: "sahraoui",
    name_ar: "زيوت طبيعية",
    name_fr: "Huiles naturelles",
    name_en: "Natural oils",
    price: 30,
    desc_ar:
      "تشكيلة واسعة من الزيوت الطبيعية، كل نوع بخصائصه وفوائده، لتغذية الشعر والبشرة، متوفر بأنواع متعددة تناسب جميع الاحتياجات.",
    desc_fr:
      "Une large sélection d'huiles naturelles pour nourrir cheveux et peau.",
    desc_en: "A wide selection of natural oils to nourish hair and skin.",
  },
  {
    slug: "mashouk-henna",
    image: "/images/products/sahraoui/mashouk-henna.jpg",
    category: "sahraoui",
    name_ar: "مسحوق الحناء",
    name_fr: "Poudre de henné",
    name_en: "Henna powder",
    price: 5,
    desc_ar:
      "تنظف فروة الرأس وتزيل القشرة، تقوي الشعر وتمنع التساقط، تعطي لوناً طبيعياً وتحافظ على لمعانه.",
    desc_fr:
      "Nettoie le cuir chevelu, élimine les pellicules et renforce les cheveux.",
    desc_en: "Cleanses the scalp, removes dandruff and strengthens hair.",
  },
  {
    slug: "mashouk-sidr",
    category: "sahraoui",
    name_ar: "مسحوق السدر",
    name_fr: "Poudre de sidr",
    name_en: "Sidr powder",
    price: 15,
    desc_ar:
      "ينظف البشرة بعمق ويقشر خلايا الجلد الميتة، يعزز نعومة البشرة ويجعلها مشرقة، يقوي الشعر ويمنع التساقط.",
    desc_fr:
      "Nettoie la peau en profondeur et exfolie les cellules mortes, renforce les cheveux.",
    desc_en:
      "Deeply cleanses skin and exfoliates dead cells, strengthens hair.",
  },
  {
    slug: "dohn-massage",
    category: "sahraoui",
    name_ar: "دهن المساج",
    name_fr: "Baume de massage",
    name_en: "Massage balm",
    price: 30,
    desc_ar:
      "مجموعة دهن المساج تساعد على تخفيف آلام الظهر والرقبة والمفاصل، تحسّن الدورة الدموية وتهدئ الالتهابات الجلدية.",
    desc_fr:
      "Un baume qui aide à soulager les douleurs du dos, de la nuque et des articulations.",
    desc_en: "A balm that helps ease back, neck and joint pain.",
  },
  {
    slug: "poudre-mubaidh-asnan",
    category: "sahraoui",
    name_ar: "بودر مبيض الأسنان",
    name_fr: "Poudre blanchissante pour les dents",
    name_en: "Teeth whitening powder",
    price: 40,
    desc_ar:
      "بودر الأعشاب الطبيعية لتبييض الأسنان بشكل طبيعي، يزيل البقع والتصبغات، يقوي اللثة ويحافظ على صحتها، ينعش الفم.",
    desc_fr:
      "Une poudre à base de plantes naturelles pour blanchir les dents et éliminer les taches.",
    desc_en: "A natural herbal powder to whiten teeth and remove stains.",
  },
  {
    slug: "krounfel-asnan",
    category: "sahraoui",
    image: "/images/products/sahraoui/krounfel-asnan.jpg",
    name_ar: "قرنفل الأسنان",
    name_fr: "Girofle pour les dents",
    name_en: "Clove for teeth",
    price: 20,
    desc_ar:
      "تخفيف آلام الأسنان، مضاد للبكتيريا وتسوس الأسنان، ينقي الفم ويقلل الرائحة الكريهة، تهدئة اللثة الملهبة.",
    desc_fr:
      "Soulage les douleurs dentaires, antibactérien et rafraîchit l'haleine.",
    desc_en: "Eases toothache, antibacterial and freshens breath.",
  },

  // ---------------- Balea (Germany) ----------------
  {
    slug: "balea-oil-repair-shampoo",
    image: "/images/products/balea/balea-oil-repair-shampoo.jpg",
    category: "balea",
    name_ar: "شامبو أويل ريبير",
    name_fr: "Shampooing Oil Repair Intensiv",
    name_en: "Oil Repair Intensiv shampoo",
    price: 60,
    desc_ar:
      "ينظف بلطف الشعر وفروة الرأس، يصلح الألياف التالفة من الداخل، يمنح الشعر لمعاناً طبيعياً وصحة أقوى.",
    desc_fr:
      "Nettoie en douceur, répare les fibres abîmées et redonne brillance et vitalité aux cheveux.",
    desc_en:
      "Gently cleanses, repairs damaged fibers from within, and restores shine and strength.",
  },
  {
    slug: "balea-oil-repair-balsam",
    image: "/images/products/balea/balea-oil-repair-balsam.jpg",
    category: "balea",
    name_ar: "بلسم أويل ريبير",
    name_fr: "Après-shampooing Oil Repair Intensiv",
    name_en: "Oil Repair Intensiv conditioner",
    price: 60,
    desc_ar:
      "عناية عميقة بعد الشامبو، يرطب الشعر بعمق، يسهل فك التشابك ويجعل التصفيف أسهل، يقوي الخصلات ويمنع تكسرها.",
    desc_fr:
      "Un soin profond post-shampooing qui démêle facilement et renforce les longueurs.",
    desc_en:
      "A deep post-shampoo treatment that detangles easily and strengthens strands.",
  },
  {
    slug: "balea-oil-repair-huile",
    image: "/images/products/balea/balea-oil-repair-huile.jpg",
    category: "balea",
    name_ar: "زيت الشعر أويل ريبير",
    name_fr: "Huile capillaire Oil Repair Intensiv",
    name_en: "Oil Repair Intensiv hair oil",
    price: 70,
    desc_ar:
      "عناية مركزة لحماية الشعر من التلف، يحمي من حرارة السيشوار والمكواة حتى 230°، يمنح لمعاناً حريرياً يدوم طويلاً.",
    desc_fr:
      "Un soin concentré qui protège des outils chauffants jusqu'à 230° et offre une brillance durable.",
    desc_en:
      "A concentrated treatment that protects against heat styling up to 230°C for lasting shine.",
  },
  {
    slug: "balea-keratin-shampoo",
    image: "/images/products/balea/balea-keratin-shampoo.jpg",
    category: "balea",
    name_ar: "شامبو كيراتين ريبير",
    name_fr: "Shampooing Keratin Repair",
    name_en: "Keratin Repair shampoo",
    price: 60,
    desc_ar:
      "ينظف الشعر بلطف ويقويه من الداخل، يعزز البنية الطبيعية للشعر، يقلل من تكسر الخصلات ويحافظ على لمعانها.",
    desc_fr:
      "Nettoie en douceur et fortifie de l'intérieur, renforce la structure naturelle du cheveu.",
    desc_en:
      "Gently cleanses and strengthens from within, reinforcing hair's natural structure.",
  },
  {
    slug: "balea-keratin-balsam",
    image: "/images/products/balea/balea-keratin-balsam.jpg",
    category: "balea",
    name_ar: "بلسم كيراتين ريبير",
    name_fr: "Après-shampooing Keratin Repair",
    name_en: "Keratin Repair conditioner",
    price: 60,
    desc_ar:
      "ينعم سطح الشعر ويصلح الألياف المتضررة، يسهل فك التشابك ويترك الشعر حريرياً، يمنح مرونة ونعومة ملحوظة.",
    desc_fr:
      "Lisse la surface du cheveu et répare les fibres abîmées, démêle facilement.",
    desc_en:
      "Smooths the hair surface and repairs damaged fibers, detangling easily.",
  },
  {
    slug: "balea-keratin-serum",
    image: "/images/products/balea/balea-keratin-serum.jpg",
    category: "balea",
    name_ar: "سيروم الليل كيراتين",
    name_fr: "Sérum de nuit Keratin Repair",
    name_en: "Keratin Repair overnight serum",
    price: 70,
    desc_ar:
      "يُستعمل بالليل دون شطف، يصلح الشعر أثناء النوم ويمنحه ترطيباً مكثفاً، يحمي من التلف ويعيد له النعومة صباحاً.",
    desc_fr:
      "À utiliser la nuit, sans rinçage : répare le cheveu pendant le sommeil et hydrate intensément.",
    desc_en:
      "A leave-in overnight treatment that repairs hair while you sleep with intensive hydration.",
  },
  {
    slug: "balea-natural-shampoo",
    image: "/images/products/balea/balea-natural-shampoo.jpg",
    category: "balea",
    name_ar: "شامبو ناتشورال بيوتي",
    name_fr: "Shampooing Natural Beauty",
    name_en: "Natural Beauty shampoo",
    price: 60,
    desc_ar:
      "ينظف الشعر بلطف دون تجفيف، يمنح ترطيباً عميقاً من الجذور حتى الأطراف، يحافظ على حيوية ولمعان الشعر بشكل طبيعي.",
    desc_fr:
      "Nettoie en douceur sans dessécher, hydrate en profondeur des racines aux pointes.",
    desc_en:
      "Cleanses gently without drying out hair, hydrating deeply from roots to ends.",
  },
  {
    slug: "balea-natural-balsam",
    image: "/images/products/balea/balea-natural-balsam.jpg",
    category: "balea",
    name_ar: "بلسم ناتشورال بيوتي",
    name_fr: "Après-shampooing Natural Beauty",
    name_en: "Natural Beauty conditioner",
    price: 60,
    desc_ar:
      "يغذي الشعر ويجعله أسهل في التسريح، يرطب الألياف الشعرية ويقلل من التشابك، يمنح نعومة ولمعاناً طبيعياً.",
    desc_fr:
      "Nourrit les cheveux et facilite le coiffage, hydrate les fibres et limite les nœuds.",
    desc_en:
      "Nourishes hair and makes styling easier, hydrating fibers and reducing tangles.",
  },
  {
    slug: "balea-natural-spray",
    image: "/images/products/balea/balea-natural-spray.jpg",
    category: "balea",
    name_ar: "بخاخ الترطيب",
    name_fr: "Spray hydratant",
    name_en: "Hydrating spray",
    price: 70,
    desc_ar:
      "عناية سريعة للشعر دون شطف، يمنح ترطيباً فورياً ويقلل من جفاف الأطراف، يحمي الشعر من العوامل الخارجية ويتركه لامعاً.",
    desc_fr:
      "Un soin sans rinçage qui hydrate instantanément et protège des agressions extérieures.",
    desc_en:
      "A leave-in treatment that hydrates instantly and protects against external damage.",
  },
  {
    slug: "balea-vit-magnesium",
    image: "/images/products/balea/balea-vit-magnesium.jpg",
    category: "balea",
    name_ar: "فيتامين المغنزيوم الفوار",
    name_fr: "Magnésium effervescent",
    name_en: "Effervescent magnesium",
    price: 25,
    desc_ar:
      "مكمل غذائي عملي يمنح جسمك الدعم اللازم للعضلات والأعصاب، يساعد على تقليل التعب والإرهاق، قرص فوار سهل الاستخدام.",
    desc_fr:
      "Un complément pratique qui soutient muscles et nerfs, aide à réduire la fatigue.",
    desc_en:
      "A convenient supplement that supports muscles and nerves and helps reduce fatigue.",
  },
  {
    slug: "balea-vit-c",
    image: "/images/products/balea/balea-vit-c.jpg",
    category: "balea",
    name_ar: "فيتامين سي الفوار",
    name_fr: "Vitamine C effervescente",
    name_en: "Effervescent vitamin C",
    price: 25,
    desc_ar:
      "مكمل غذائي يمنعش جسمك ويدعم المناعة ويقلل الإرهاق، يساهم في نضارة البشرة وحماية الخلايا من التأكسد.",
    desc_fr:
      "Soutient l'immunité, réduit la fatigue et contribue à l'éclat de la peau.",
    desc_en:
      "Supports immunity, reduces fatigue and contributes to radiant skin.",
  },
  {
    slug: "balea-vit-b12",
    image: "/images/products/balea/balea-vit-b12.jpg",
    category: "balea",
    name_ar: "فيتامين B12 الفوار",
    name_fr: "Vitamine B12 effervescente",
    name_en: "Effervescent vitamin B12",
    price: 25,
    desc_ar:
      "مكمل غذائي يمنح جسمك الطاقة والحيوية التي يحتاجها يومياً، يساهم في دعم الجهاز العصبي وصحة الخلايا وتقليل التعب.",
    desc_fr:
      "Apporte l'énergie et la vitalité nécessaires au quotidien, soutient le système nerveux.",
    desc_en:
      "Provides the daily energy and vitality your body needs, supporting the nervous system.",
  },
  {
    slug: "balea-multivitamin",
    image: "/images/products/balea/balea-multivitamin.jpg",
    category: "balea",
    name_ar: "فيتامينات متعددة فوارة",
    name_fr: "Multivitamines effervescentes",
    name_en: "Effervescent multivitamin",
    price: 25,
    desc_ar:
      "مكمل غذائي يمنح جسمك مجموعة متكاملة من الفيتامينات الضرورية لدعم الطاقة والنشاط اليومي.",
    desc_fr:
      "Un complément complet en vitamines essentielles pour soutenir l'énergie au quotidien.",
    desc_en:
      "A complete blend of essential vitamins to support everyday energy.",
  },
  {
    slug: "balea-fer-vitc",
    image: "/images/products/balea/balea-fer-vitc.jpg",
    category: "balea",
    name_ar: "فيتامين الحديد + فيتامين سي",
    name_fr: "Fer + Vitamine C effervescent",
    name_en: "Iron + Vitamin C effervescent",
    price: 25,
    desc_ar:
      "مكمل غذائي يمنح جسمك الحديد الضروري لدعم النشاط اليومي، مع فيتامين سي الذي يعزز امتصاص الحديد ويقوي المناعة.",
    desc_fr:
      "Apporte le fer essentiel à l'énergie quotidienne, avec la vitamine C qui améliore son absorption.",
    desc_en:
      "Delivers essential iron for daily energy, with vitamin C to boost absorption.",
  },
  {
    slug: "balea-calcium",
    image: "/images/products/balea/balea-calcium.jpg",
    category: "balea",
    name_ar: "فيتامين الكالسيوم الفوار",
    name_fr: "Calcium effervescent",
    name_en: "Effervescent calcium",
    price: 25,
    desc_ar:
      "مكمل غذائي يمنح جسمك الكالسيوم الضروري لدعم صحة العظام والأسنان، يساعد في الحفاظ على القوة والمرونة.",
    desc_fr: "Apporte le calcium essentiel à la santé des os et des dents.",
    desc_en: "Provides the calcium essential for healthy bones and teeth.",
  },
  {
    slug: "balea-serum-hyaluronique",
    image: "/images/products/balea/balea-serum-hyaluronique.jpg",
    category: "balea",
    name_ar: "سيروم هيالورونيك",
    name_fr: "Sérum acide hyaluronique",
    name_en: "Hyaluronic acid serum",
    price: 120,
    desc_ar:
      "سيروم حمض الهيالورونيك من باليا الألمانية، بتركيبة مرطبة وخفيفة، يساعد على ترطيب عميق وطويل الأمد وملء الخطوط الرفيعة.",
    desc_fr:
      "Un sérum léger et hydratant qui offre une hydratation profonde et durable.",
    desc_en:
      "A lightweight, hydrating serum offering deep, long-lasting moisture.",
  },
  {
    slug: "balea-serum-vitc",
    image: "/images/products/balea/balea-serum-vitc.jpg",
    category: "balea",
    name_ar: "سيروم فيتامين سي",
    name_fr: "Sérum vitamine C",
    name_en: "Vitamin C serum",
    price: 120,
    desc_ar:
      "سيروم فيتامين سي من باليا الألمانية، تركيبة خفيفة وسريعة الامتصاص، يعطي إشراقة طبيعية ويقلل البقع الداكنة.",
    desc_fr:
      "Une formule légère et rapide à absorber qui unifie le teint et réduit les taches.",
    desc_en:
      "A light, fast-absorbing formula that evens skin tone and reduces dark spots.",
  },
  {
    slug: "balea-multi-mineral",
    image: "/images/products/balea/balea-multi-mineral.jpg",
    category: "balea",
    name_ar: "متعدد المعادن الفوار",
    name_fr: "Multi-minéraux effervescent",
    name_en: "Effervescent multi-mineral",
    price: 25,
    desc_ar:
      "مكمل غذائي عملي يمنح جسمك مجموعة متكاملة من المعادن الضرورية لدعم صحة الجسم والعضلات.",
    desc_fr:
      "Un complément complet en minéraux essentiels pour soutenir muscles et santé générale.",
    desc_en:
      "A complete blend of essential minerals to support muscles and overall health.",
  },
  {
    slug: "balea-spray-hamaya-chaar",
    image: "/images/products/balea/balea-spray-hamaya-chaar.jpg",
    category: "balea",
    name_ar: "بخاخ حماية الشعر من الحرارة",
    name_fr: "Spray thermo-protecteur",
    name_en: "Heat protection spray",
    price: 80,
    desc_ar:
      "بتركيبة خفيفة وعملية، يشكل طبقة واقية ضد الحرارة أثناء استعمال المجفف أو المكواة، يقلل من الجفاف والتقصف.",
    desc_fr:
      "Forme une barrière protectrice contre la chaleur du sèche-cheveux ou du lisseur.",
    desc_en:
      "Forms a protective barrier against heat from dryers or straighteners.",
  },
  {
    slug: "balea-serum-niacinamide",
    image: "/images/products/balea/balea-serum-niacinamide.jpg",
    category: "balea",
    name_ar: "سيروم نياسيناميد",
    name_fr: "Sérum niacinamide",
    name_en: "Niacinamide serum",
    price: 120,
    desc_ar:
      "سيروم نياسيناميد من باليا الألمانية، تركيبة خفيفة وعملية، تعطي للبشرة عناية متوازنة، تساهم في تقليل اللمعان وتنظيم إفراز الدهون.",
    desc_fr:
      "Une formule légère qui offre un soin équilibrant et aide à réduire la brillance.",
    desc_en:
      "A light formula that offers balanced care and helps reduce shine.",
  },
  {
    slug: "balea-serum-collagene-retinol",
    category: "balea",
    name_ar: "سيروم كولاجين ريتينول",
    name_fr: "Sérum collagène rétinol",
    name_en: "Collagen retinol serum",
    price: 120,
    desc_ar:
      "سيروم الكولاجين والريتينول من باليا الألمانية، تركيبة متطورة تجمع بين الكولاجين والريتينول لنتائج مضاعفة، يدعم مرونة البشرة ويقلل التجاعيد.",
    desc_fr:
      "Une formule avancée combinant collagène et rétinol pour renforcer l'élasticité et réduire les rides.",
    desc_en:
      "An advanced formula combining collagen and retinol to boost elasticity and reduce wrinkles.",
  },
  {
    slug: "balea-capsule-hyaluronique",
    image: "/images/products/balea/balea-capsule-hyaluronique.jpg",
    category: "balea",
    name_ar: "كبسولة هيالورونيك",
    name_fr: "Capsules acide hyaluronique",
    name_en: "Hyaluronic acid capsules",
    price: 25,
    desc_ar:
      "كبسولات مركزة بهيالورونيك، مصممة لترطيب البشرة بعمق وتعزيز جمالها، تعمل على ملء الخطوط الدقيقة ومنح مرونة.",
    desc_fr:
      "Des capsules concentrées qui hydratent la peau en profondeur et lissent les ridules.",
    desc_en:
      "Concentrated capsules that deeply hydrate skin and smooth fine lines.",
  },
  {
    slug: "balea-capsule-vitc",
    image: "/images/products/balea/balea-capsule-vitc.jpg",
    category: "balea",
    name_ar: "كبسولة فيتامين سي",
    name_fr: "Capsules vitamine C",
    name_en: "Vitamin C capsules",
    price: 25,
    desc_ar:
      "كبسولات مركزة بفيتامين سي لتفتيح البشرة وتوحيد لونها وتقليل البقع الداكنة، حماية من علامات التعب والإجهاد.",
    desc_fr:
      "Des capsules concentrées qui éclaircissent le teint et réduisent les taches foncées.",
    desc_en:
      "Concentrated capsules that brighten skin tone and reduce dark spots.",
  },
  {
    slug: "balea-capsule-retinol",
    image: "/images/products/balea/balea-capsule-retinol.jpg",
    category: "balea",
    name_ar: "كبسولة الريتينول",
    name_fr: "Capsules rétinol",
    name_en: "Retinol capsules",
    price: 25,
    desc_ar:
      "كبسولات مركزة بعناية الريتينول، مصممة لتعزيز جمال بشرتك، تحفز تجديد الخلايا وتمنح مظهراً أكثر نضارة وتقلل التجاعيد.",
    desc_fr:
      "Des capsules concentrées au rétinol qui stimulent le renouvellement cellulaire.",
    desc_en:
      "Concentrated retinol capsules that stimulate cell renewal for a fresher look.",
  },
  {
    slug: "balea-deo-creme",
    category: "balea",
    name_ar: "كريم مزيل العرق",
    name_fr: "Crème déodorante",
    name_en: "Deodorant cream",
    price: 45,
    desc_ar:
      "كريم مزيل عرق طبيعي وفعّال، يحتوي على الصودا لتنظيم إفراز العرق ومنع الروائح، بدون كحول أو مكونات ضارة.",
    desc_fr:
      "Une crème déodorante efficace, sans alcool ni ingrédients irritants.",
    desc_en:
      "An effective deodorant cream, free from alcohol and irritating ingredients.",
  },
  {
    slug: "balea-capsule-tajaid",
    image: "/images/products/balea/balea-capsule-tajaid.jpg",
    category: "balea",
    name_ar: "كبسولة التجاعيد",
    name_fr: "Capsules anti-âge",
    name_en: "Anti-aging capsules",
    price: 25,
    desc_ar:
      "كبسولة مركزة مضادة للتجاعيد تعمل على تقليل التجاعيد والخطوط الدقيقة، تحسن مرونة البشرة وملمسها.",
    desc_fr:
      "Des capsules anti-âge concentrées qui réduisent rides et ridules.",
    desc_en:
      "Concentrated anti-aging capsules that reduce wrinkles and fine lines.",
  },
  {
    slug: "balea-capsule-3ainain",
    image: "/images/products/balea/balea-capsule-3ainain.jpg",
    category: "balea",
    name_ar: "كبسولة العينين",
    name_fr: "Capsules contour des yeux",
    name_en: "Eye contour capsules",
    price: 25,
    desc_ar:
      "كبسولة مخصصة لمنطقة العينين، تعمل على ترطيب بعمق وتقليل الخطوط الدقيقة والتجاعيد، منح ملمس ناعم ومشدود.",
    desc_fr:
      "Des capsules spécifiques pour le contour des yeux, hydratent et réduisent les ridules.",
    desc_en:
      "Targeted eye-contour capsules that hydrate and reduce fine lines.",
  },
  {
    slug: "balea-baume-levres",
    image: "/images/products/balea/balea-baume-levres.jpg",
    category: "balea",
    name_ar: "مرطب الشفاه",
    name_fr: "Baume à lèvres",
    name_en: "Lip balm",
    price: 25,
    desc_ar:
      "يجمع بين العناية والترطيب واللون في منتج واحد، تركيبة غنية بالعناصر المرطبة تحافظ على نعومة الشفاه وحمايتها من الجفاف.",
    desc_fr:
      "Un baume qui combine soin, hydratation et couleur en un seul produit.",
    desc_en: "A balm that combines care, hydration and color in one product.",
  },
  {
    slug: "balea-gel-douche",
    image: "/images/products/balea/balea-gel-douche.jpg",
    category: "balea",
    name_ar: "جيل دوش باليا",
    name_fr: "Gel douche Balea",
    name_en: "Balea shower gel",
    price: 40,
    desc_ar:
      "جيل دوش من باليا الألمانية ينظف بلطف وانتعاشاً يومياً، بتركيبة غنية وروائح فواحة تنقلك في لحظة استحمام ممتعة.",
    desc_fr:
      "Un gel douche qui nettoie en douceur avec des senteurs fraîches et gourmandes.",
    desc_en: "A shower gel that cleanses gently with fresh, delightful scents.",
  },
  {
    slug: "balea-mouzil-3arak",
    image: "/images/products/balea/balea-mouzil-3arak.jpg",
    category: "balea",
    name_ar: "مزيل العرق باليا",
    name_fr: "Déodorant Balea",
    name_en: "Balea deodorant",
    price: 35,
    desc_ar:
      "مزيلات عرق من باليا الألمانية تمنحك انتعاشاً دائماً وحماية موثوقة من الروائح طوال اليوم، مع عناية طبيعية ومنعشة.",
    desc_fr:
      "Un déodorant qui offre une fraîcheur durable et une protection fiable toute la journée.",
    desc_en:
      "A deodorant that offers lasting freshness and reliable all-day protection.",
  },
  {
    slug: "balea-masks-3inaya",
    image: "/images/products/balea/balea-masks-3inaya.jpg",
    category: "balea",
    name_ar: "ماسكات للعناية",
    name_fr: "Masques soin",
    name_en: "Care masks",
    price: 20,
    desc_ar:
      "ماسكات باليا تقدم تجربة عناية منزلية فاخرة، بتركيبات متنوعة تلبي جميع الاحتياجات: ترطيب، تنقية، إشراقة وتجديد.",
    desc_fr:
      "Des masques qui offrent une expérience de soin haut de gamme à la maison.",
    desc_en: "Masks that bring a premium at-home care experience.",
  },
  {
    slug: "balea-masks-nadara",
    image: "/images/products/balea/balea-masks-nadara.jpg",
    category: "balea",
    name_ar: "ماسكات للنضارة",
    name_fr: "Masques éclat",
    name_en: "Radiance masks",
    price: 20,
    desc_ar:
      "ماسكات العناية من باليا صُممت لتمنح بشرتك إشراقة طبيعية ونضارة فورية بتركيبات غنية بالفيتامينات.",
    desc_fr:
      "Des masques riches en vitamines pour un éclat naturel et instantané.",
    desc_en: "Vitamin-rich masks for a natural, instant glow.",
  },
  {
    slug: "balea-moratib-chifaa",
    image: "/images/products/balea/balea-moratib-chifaa.jpg",
    category: "balea",
    name_ar: "مرطب الشفاه المكثف",
    name_fr: "Baume à lèvres intensif",
    name_en: "Intensive lip balm",
    price: 25,
    desc_ar:
      "مرطب شفاه خفيف وفعّال يمنح ترطيباً عميقاً وحماية من الجفاف طوال اليوم، مثالي للاستعمال اليومي وفي كل الفصول.",
    desc_fr:
      "Un baume léger et efficace qui hydrate en profondeur et protège du dessèchement.",
    desc_en:
      "A light, effective balm that deeply hydrates and protects against dryness.",
  },
];

export function getProductsByCategory(categorySlug) {
  return PRODUCTS.filter((p) => p.category === categorySlug);
}

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function searchProducts(query, lang) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const nameKey = `name_${lang}`;
  const descKey = `desc_${lang}`;
  return PRODUCTS.filter(
    (p) =>
      p[nameKey]?.toLowerCase().includes(q) ||
      p[descKey]?.toLowerCase().includes(q) ||
      p.name_ar?.includes(q),
  );
}
