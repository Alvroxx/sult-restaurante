export type Locale = "pt" | "en";
export type UnitId = "rio" | "cascais";

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: string;
  signature?: boolean;
  tag?: LocalizedText;
}

export interface MenuCategory {
  id: string;
  label: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  imageCaption: LocalizedText;
  items: MenuItem[];
}

export interface UnitInfo {
  id: UnitId;
  city: string;
  neighborhood: LocalizedText;
  country: LocalizedText;
  badge: LocalizedText;
  address: string;
  postal: string;
  phone: string;
  whatsappHref: string;
  email?: string;
  instagramHandle: string;
  instagramHref: string;
  bookingUrl: string;
  bookingPlatform: string;
  mapsUrl: string;
  coordinates: string;
  hours: {
    days: LocalizedText;
    time: string;
  }[];
  currencyNote: LocalizedText;
  menuNote: LocalizedText;
  categories: MenuCategory[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
  span: "wide" | "tall" | "square";
}

export const AWARDS: {
  institution: string;
  title: LocalizedText;
  region: string;
}[] = [
  {
    institution: "Guia Michelin",
    title: { pt: "Bib Gourmand", en: "Bib Gourmand" },
    region: "Rio de Janeiro",
  },
  {
    institution: "VEJA Rio Comer & Beber",
    title: { pt: "Melhor Italiano", en: "Best Italian Restaurant" },
    region: "Rio de Janeiro",
  },
  {
    institution: "The World's 50 Best",
    title: { pt: "50 Best Discovery", en: "50 Best Discovery" },
    region: "Global Selection",
  },
  {
    institution: "Guia Michelin Portugal",
    title: { pt: "Restaurante Recomendado", en: "Selected Restaurant" },
    region: "Cascais",
  },
];

export const UNITS: Record<UnitId, UnitInfo> = {
  rio: {
    id: "rio",
    city: "Rio de Janeiro",
    neighborhood: { pt: "Botafogo · Brasil", en: "Botafogo · Brazil" },
    country: { pt: "Brasil", en: "Brazil" },
    badge: {
      pt: "Guia Michelin · Bib Gourmand",
      en: "Michelin Guide · Bib Gourmand",
    },
    address: "Rua Fernandes Guimarães, 77",
    postal: "Botafogo, Rio de Janeiro — RJ",
    phone: "(21) 3486-6777",
    whatsappHref:
      "https://wa.me/5521999223125?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20reservas%20no%20Sult%20Botafogo.",
    instagramHandle: "@sult.restaurante",
    instagramHref: "https://www.instagram.com/sult.restaurante/",
    bookingUrl: "https://www.getinapp.com.br/rio-de-janeiro/sult",
    bookingPlatform: "GetIn",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sult+Restaurante+Rua+Fernandes+Guimaraes+77+Botafogo+Rio+de+Janeiro",
    coordinates: "22°57'16\"S · 43°10'49\"W",
    hours: [
      {
        days: { pt: "Terça a Quinta", en: "Tuesday – Thursday" },
        time: "12h–16h · 19h–23h",
      },
      {
        days: { pt: "Sexta e Sábado", en: "Friday & Saturday" },
        time: "12h–16h · 19h–00h",
      },
      {
        days: { pt: "Domingo", en: "Sunday" },
        time: "12h–17h",
      },
      {
        days: { pt: "Segunda-feira", en: "Monday" },
        time: "Fechado / Closed",
      },
    ],
    currencyNote: {
      pt: "Valores em Reais (R$) · Cardápio sazonal sujeito à disponibilidade de ingredientes frescos",
      en: "Prices in Brazilian Reais (R$) · Seasonal menu subject to fresh market availability",
    },
    menuNote: {
      pt: "Na matriz de Botafogo, a cozinha liderada por Nelson Soares e Júlia Lottus une técnica italiana, massas artesanais diárias e ingredientes brasileiros.",
      en: "At our Botafogo flagship, Nelson Soares and Júlia Lottus pair Italian craftsmanship and daily handmade pasta with vibrant Brazilian ingredients.",
    },
    categories: [
      {
        id: "antipasti",
        label: { pt: "Antipasti & Crudos", en: "Antipasti & Crudos" },
        subtitle: {
          pt: "Para começar e compartilhar à mesa",
          en: "To begin and share across the table",
        },
        image: "/images/prato-12.jpg",
        imageCaption: {
          pt: "Carne Cruda com Grana Padano e pão crocante da Sardenha feito na casa",
          en: "Carne Cruda with Grana Padano and house-baked crispy Sardinian flatbread",
        },
        items: [
          {
            id: "suppli",
            name: { pt: "Supplì al Telefono", en: "Supplì al Telefono" },
            description: {
              pt: "Trio de bolinhos romanos de risoto e ragu de carne, recheados com queijo defumado derretido.",
              en: "Trio of Roman risotto and slow-braised meat croquettes filled with molten smoked cheese.",
            },
            price: "R$ 52",
            signature: true,
          },
          {
            id: "crudo-vieiras",
            name: { pt: "Crudo de Vieiras", en: "Scallop Crudo" },
            description: {
              pt: "Vieira fresca laminada com leite de tigre de romã, vieira curada ralada e sementes de romã.",
              en: "Fresh sliced sea scallop with pomegranate leche de tigre, grated cured scallop and ruby seeds.",
            },
            price: "R$ 75",
          },
          {
            id: "carne-cruda",
            name: { pt: "Carne Cruda", en: "Carne Cruda" },
            description: {
              pt: "Tartar italiano cortado na ponta da faca com avelãs tostadas, Grana Padano e pão crocante da Sardenha feito na casa.",
              en: "Hand-cut Italian beef tartare with toasted hazelnuts, Grana Padano and house-made pane carasau.",
            },
            price: "R$ 59",
          },
          {
            id: "lambretas",
            name: { pt: "Lambretas com Gremolata", en: "Clams alla Gremolata" },
            description: {
              pt: "Mariscos frescos da costa salteados no vinho branco, alho dourado e gremolata cítrica de ervas.",
              en: "Fresh coastal clams sautéed in white wine, golden garlic and bright citrus herb gremolata.",
            },
            price: "R$ 59",
          },
        ],
      },
      {
        id: "massas",
        label: { pt: "Massas & Principais", en: "Pasta & Mains" },
        subtitle: {
          pt: "Massas frescas feitas diariamente na casa e assados de cozimento lento",
          en: "Daily handmade pasta and slow-cooked Italian-Brazilian mains",
        },
        image: "/images/prato-05.jpg",
        imageCaption: {
          pt: "A icônica Lasanha de Carne Clássica — fonduta de Grana Padano, molho rôti e pangrattato",
          en: "The iconic Classic Beef Lasagna — Grana Padano fonduta, rich jus and toasted pangrattato",
        },
        items: [
          {
            id: "lasanha-rio",
            name: { pt: "Lasanha de Carne Clássica", en: "Classic Sult Lasagna" },
            description: {
              pt: "Nosso carro-chefe desde a abertura: camadas finas de massa fresca artesanal, ragu de carne de longo cozimento, fonduta de Grana Padano e pangrattato crocante.",
              en: "Our signature since day one: paper-thin handmade pasta layers, slow-simmered beef ragù, Grana Padano fonduta and crisp pangrattato.",
            },
            price: "R$ 97",
            signature: true,
            tag: { pt: "Carro-Chefe", en: "House Signature" },
          },
          {
            id: "pirarucu",
            name: { pt: "Filé de Pirarucu Fresco", en: "Seared Amazonian Pirarucu" },
            description: {
              pt: "Peixe amazônico de manejo sustentável grelhado sobre risoto cremoso de tucupi, jambu fresco e castanha-do-pará ralada na hora.",
              en: "Sustainably sourced Amazonian pirarucu seared over creamy tucupi risotto, fresh jambu leaves and grated Brazil nut.",
            },
            price: "R$ 118",
            signature: true,
          },
          {
            id: "cavatelli-siri",
            name: { pt: "Cavatelli com Siri", en: "Handmade Cavatelli & Crab" },
            description: {
              pt: "Massa artesanal fatto in casa envolta em siri sustentável, picles delicado de pimenta-de-cheiro e salicórnia.",
              en: "House-rolled cavatelli tossed with sustainable local crab, sweet chili pickles and sea asparagus.",
            },
            price: "R$ 85",
          },
          {
            id: "milanesa-vitelo",
            name: { pt: "Milanesa de Vitelo", en: "Veal Milanese" },
            description: {
              pt: "Lombo de vitelo empanado crocante, servido com purê aveludado de batata-doce roxa, tomatinhos assados e rúcula fresca.",
              en: "Crisp golden veal chop Milanese with velvety purple sweet potato purée, roasted cherry tomatoes and wild arugula.",
            },
            price: "R$ 89",
          },
          {
            id: "vongole",
            name: { pt: "Spaghetti alle Vongole", en: "Spaghetti alle Vongole" },
            description: {
              pt: "Spaghetti artesanal al dente com vôngoles frescos, emulsão de vinho branco, azeite extravirgem e ervas.",
              en: "Artisanal spaghetti al dente with fresh Manila clams, white wine emulsion, extra-virgin olive oil and herbs.",
            },
            price: "R$ 74",
          },
        ],
      },
      {
        id: "dolci",
        label: { pt: "Dolci", en: "Dolci" },
        subtitle: {
          pt: "Clássicos italianos com acento brasileiro",
          en: "Italian desserts with a Brazilian accent",
        },
        image: "/images/banner-contato.jpg",
        imageCaption: {
          pt: "Serviço de salão clássico em toalhas de linho branco e luz de velas em Botafogo",
          en: "Classic linen-tablecloth dining service under warm evening light in Botafogo",
        },
        items: [
          {
            id: "mil-folhas",
            name: { pt: "Mil-Folhas de Cupuaçu", en: "Cupuaçu Mille-Feuille" },
            description: {
              pt: "Massa folhada caramelizada extremamente crocante, creme mascarpone aerado, geleia ácida de cupuaçu e frutas vermelhas.",
              en: "Crisp caramelized puff pastry layered with whipped mascarpone cream, tangy Amazonian cupuaçu compote and red berries.",
            },
            price: "R$ 45",
            signature: true,
          },
          {
            id: "tiramisult",
            name: { pt: "Tiramisult", en: "Tiramisult" },
            description: {
              pt: "A releitura autoral da casa para o clássico italiano: creme de mascarpone intenso, espresso fresco e cacau amargo.",
              en: "Our house interpretation of the Italian classic: rich mascarpone cream, freshly pulled espresso and dark cocoa.",
            },
            price: "R$ 35",
          },
        ],
      },
      {
        id: "bar",
        label: { pt: "Coquetéis & Vinhos", en: "Cocktails & Wines" },
        subtitle: {
          pt: "Coquetelaria autoral de Lucho Moroz e carta dedicada a vinhos de baixa intervenção",
          en: "Signature cocktails by Lucho Moroz & curated low-intervention wine list",
        },
        image: "/images/prato-08.jpg",
        imageCaption: {
          pt: "Vinhos naturais, orgânicos e biodinâmicos harmonizados com a mesa italiana",
          en: "Natural, organic and biodynamic wines curated for the Italian table",
        },
        items: [
          {
            id: "chamego",
            name: { pt: "Chamego", en: "Chamego" },
            description: {
              pt: "Bourbon equilibrado com xarope artesanal de rapadura e acidez fresca de maracujá.",
              en: "Small-batch bourbon balanced with artisanal sugarcane rapadura and bright passion fruit.",
            },
            price: "R$ 40",
            signature: true,
          },
          {
            id: "borogodo",
            name: { pt: "Borogodó", en: "Borogodó" },
            description: {
              pt: "Cachaça artesanal selecionada, infusão de mate tostado da casa e limão tahiti.",
              en: "Artisanal Brazilian cachaça infused with house-brewed roasted mate tea and fresh lime.",
            },
            price: "R$ 40",
          },
          {
            id: "carta-vinhos",
            name: {
              pt: "Carta de Vinhos de Baixa Intervenção",
              en: "Low-Intervention Wine Cellar",
            },
            description: {
              pt: "Seleção viva de pequenos produtores italianos, sul-americanos e europeus — rótulos naturais, orgânicos e biodinâmicos servidos em taça ou garrafa.",
              en: "Living selection from independent Italian, South American and European growers — natural, organic and biodynamic bottles by the glass or bottle.",
            },
            price: "Taça / Garrafa",
          },
        ],
      },
    ],
  },
  cascais: {
    id: "cascais",
    city: "Cascais",
    neighborhood: { pt: "Centro Histórico · Portugal", en: "Historic Center · Portugal" },
    country: { pt: "Portugal", en: "Portugal" },
    badge: {
      pt: "Guia Michelin Portugal",
      en: "Michelin Guide Portugal",
    },
    address: "Rua das Flores, 10A",
    postal: "2750-642 Cascais — Portugal",
    phone: "+351 910 183 580",
    whatsappHref:
      "https://wa.me/351910183580?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20reservas%20no%20Sult%20Cascais.",
    email: "reservas@sultcascais.pt",
    instagramHandle: "@sult.cascais",
    instagramHref: "https://www.instagram.com/sult.cascais/",
    bookingUrl:
      "https://widget.thefork.com/ba9dc567-32e5-4317-b8d6-141c2b58a595",
    bookingPlatform: "TheFork",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sult+Cascais+Rua+das+Flores+10A+Cascais+Portugal",
    coordinates: "38°41'51\"N · 9°25'18\"W",
    hours: [
      {
        days: { pt: "Segunda a Quinta", en: "Monday – Thursday" },
        time: "12h–15h · 19h–22h30",
      },
      {
        days: { pt: "Sexta-feira", en: "Friday" },
        time: "12h–15h · 19h–23h",
      },
      {
        days: { pt: "Sábado", en: "Saturday" },
        time: "12h–23h",
      },
      {
        days: { pt: "Domingo", en: "Sunday" },
        time: "12h–22h30",
      },
    ],
    currencyNote: {
      pt: "Valores em Euros (€) · IVA incluído à taxa legal em vigor",
      en: "Prices in Euros (€) · VAT included at the prevailing legal rate",
    },
    menuNote: {
      pt: "Na Rua das Flores, Nelson Soares combina a herança da cozinha italiana com os melhores produtos do Atlântico e do terroir lusitano.",
      en: "On Rua das Flores, Chef Nelson Soares harmonizes authentic Italian heritage with pristine Atlantic seafood and Portuguese terroir.",
    },
    categories: [
      {
        id: "antipasti-pt",
        label: { pt: "Antipasti", en: "Antipasti" },
        subtitle: {
          pt: "Produtos do Atlântico e charcutaria italiana DOP",
          en: "Atlantic seafood & DOP Italian charcuterie",
        },
        image: "/images/prato-10.jpg",
        imageCaption: {
          pt: "Burrata fresca com tomates da época, rúcula selvagem e pesto da casa",
          en: "Fresh burrata with seasonal tomatoes, wild arugula and house pesto",
        },
        items: [
          {
            id: "ostras-sado",
            name: {
              pt: "Ostras do Sado com Ponzu Siciliano (6 un.)",
              en: "Sado Oysters with Sicilian Ponzu (6 pcs)",
            },
            description: {
              pt: "Ostras portuguesas do estuário do Sado finalizadas com ponzu cítrico inspirado na Sicília.",
              en: "Fresh Portuguese oysters from the Sado estuary dressed with Sicilian citrus ponzu.",
            },
            price: "30€",
          },
          {
            id: "burrata-pt",
            name: { pt: "Burrata & Tomates Frescos", en: "Burrata & Fresh Tomatoes" },
            description: {
              pt: "Burrata cremosa servida com tomates frescos, pesto de tomate seco e manjericão.",
              en: "Creamy Apulian burrata served with ripe tomatoes and sun-dried tomato pesto.",
            },
            price: "20€",
          },
          {
            id: "tartaro-atum",
            name: { pt: "Tártaro de Atum", en: "Atlantic Tuna Tartare" },
            description: {
              pt: "Atum fresco temperado na hora sobre crocante leve de polvilho artesanal.",
              en: "Fresh Atlantic tuna tartare served over delicate crisp cassava cracker.",
            },
            price: "22€",
          },
          {
            id: "cogumelos-cacio",
            name: {
              pt: "Cogumelos “Cacio e Pepe”",
              en: "“Cacio e Pepe” Seared Mushrooms",
            },
            description: {
              pt: "Cogumelos salteados na manteiga dourada envolvidos em fonduta cremosa de Pecorino e pimenta preta moída na hora.",
              en: "Golden-seared mushrooms finished tableside with Pecorino fonduta and freshly cracked black pepper.",
            },
            price: "24€",
            signature: true,
          },
          {
            id: "lulinhas",
            name: { pt: "Lulinhas à Gremolata", en: "Baby Squid alla Gremolata" },
            description: {
              pt: "Lulinhas da costa salteadas rapidamente em azeite, alho, limão e salsa fresca.",
              en: "Coastal baby squid flash-seared with olive oil, garlic, lemon zest and parsley.",
            },
            price: "24€",
          },
          {
            id: "culatello",
            name: { pt: "Culatello di Zibello DOP", en: "Culatello di Zibello DOP" },
            description: {
              pt: "Charcutaria nobre de Parma fatiada finamente e servida na tábua de oliveira da casa.",
              en: "Prized aged Parma charcuterie thinly sliced and served on our olive-wood board.",
            },
            price: "26€",
          },
        ],
      },
      {
        id: "piatti-pt",
        label: { pt: "Piatti & Massas", en: "Piatti & Pasta" },
        subtitle: {
          pt: "Massas artesanais e clássicos ítalo-lusitanos",
          en: "Handmade pasta & Italian-Portuguese mains",
        },
        image: "/images/prato-15.jpg",
        imageCaption: {
          pt: "Finalização à mesa: molhos aveludados e ingredientes sazonais em Cascais",
          en: "Finished at the table: velvety reductions and seasonal produce in Cascais",
        },
        items: [
          {
            id: "lasagna-sult-pt",
            name: { pt: "Lasagna Sult", en: "Lasagna Sult" },
            description: {
              pt: "O grande clássico que atravessou o Atlântico: massa fresca da casa, ragu de carne, fonduta de parmesão e molho rôti.",
              en: "The iconic signature that crossed the Atlantic: handmade pasta, slow beef ragù, parmesan fonduta and rich rôti jus.",
            },
            price: "30€",
            signature: true,
            tag: { pt: "Icônico", en: "Signature" },
          },
          {
            id: "risotto-nduja",
            name: { pt: "Risotto 'Nduja e Polvo", en: "'Nduja & Grilled Octopus Risotto" },
            description: {
              pt: "Arroz Carnaroli cremoso com 'nduja calabresa picante e polvo do Atlântico grelhado na brasa.",
              en: "Creamy Carnaroli risotto infused with spicy Calabrian 'nduja and charcoal-grilled Atlantic octopus.",
            },
            price: "38€",
            signature: true,
          },
          {
            id: "pappardelle-porco",
            name: {
              pt: "Pappardelle ao Ragù de Porco Preto Alentejano",
              en: "Pappardelle with Alentejo Black Pork Ragù",
            },
            description: {
              pt: "Fitas largas de massa artesanal envoltas em ragù lento de porco preto do Alentejo e ervas frescas.",
              en: "Wide ribbons of handmade pasta tossed with slow-braised Alentejo black pork ragù.",
            },
            price: "29€",
          },
          {
            id: "spaghetti-ameijoas",
            name: {
              pt: "Spaghetti Amêijoas à Bulhão Pato",
              en: "Spaghetti Clams Bulhão Pato",
            },
            description: {
              pt: "Encontro perfeito entre Roma e Lisboa: massa al dente com amêijoas frescas, coentros, alho e vinho branco.",
              en: "Where Rome meets Lisbon: al dente spaghetti with fresh clams, coriander, garlic and crisp white wine.",
            },
            price: "32€",
          },
          {
            id: "tortellini-trufa",
            name: {
              pt: "Tortellini de Espargos, Mascarpone e Trufa",
              en: "Asparagus, Mascarpone & Truffle Tortellini",
            },
            description: {
              pt: "Massa recheada delicadamente com espargos verdes e mascarpone, finalizada com aroma de trufa.",
              en: "Delicate handmade pasta filled with green asparagus and mascarpone, finished with aromatic truffle.",
            },
            price: "26€",
          },
          {
            id: "cotoletta",
            name: {
              pt: "Cotoletta de Vitela de Leite (para 2)",
              en: "Milk-Fed Veal Cotoletta (for 2)",
            },
            description: {
              pt: "Clássica costeleta de vitela de leite empanada e frita na manteiga clarificada, servida para compartilhar.",
              en: "Classic bone-in milk-fed veal cutlet breaded and pan-fried in clarified butter, carved to share.",
            },
            price: "58€",
          },
        ],
      },
      {
        id: "dolci-pt",
        label: { pt: "Dolci", en: "Dolci" },
        subtitle: {
          pt: "Sobremesas artesanais preparadas na casa",
          en: "Artisanal house-made Italian desserts",
        },
        image: "/images/prato-03.jpg",
        imageCaption: {
          pt: "Cuidado artesanal em cada detalhe, das entradas ao último tempo da refeição",
          en: "Artisanal attention to detail from antipasti to the final sweet course",
        },
        items: [
          {
            id: "tiramisu-pistacio",
            name: { pt: "Tiramisù de Pistácio", en: "Pistachio Tiramisù" },
            description: {
              pt: "Creme aveludado de mascarpone e pasta pura de pistácio siciliano sobre biscoitos embebidos em café.",
              en: "Velvety mascarpone and pure Sicilian pistachio cream layered over espresso-soaked savoiardi.",
            },
            price: "12€",
            signature: true,
          },
          {
            id: "bolo-avela",
            name: {
              pt: "Bolo de Chocolate e Avelãs",
              en: "Dark Chocolate & Hazelnut Cake",
            },
            description: {
              pt: "Bolo úmido de chocolate amargo e avelãs tostadas com caramelo salgado artesanal.",
              en: "Rich dark chocolate and roasted hazelnut torte finished with warm salted caramel.",
            },
            price: "12€",
          },
          {
            id: "torta-ricotta",
            name: { pt: "Torta de Ricotta", en: "Ricotta Tart" },
            description: {
              pt: "Torta leve de ricotta fresca acompanhada de morangos macerados no aceto balsâmico envelhecido.",
              en: "Light baked fresh ricotta tart paired with strawberries macerated in aged balsamic.",
            },
            price: "12€",
          },
        ],
      },
      {
        id: "degustacao-pt",
        label: { pt: "Menus Degustação", en: "Tasting Menus" },
        subtitle: {
          pt: "Percursos completos assinados pelo chef Nelson Soares",
          en: "Complete culinary journeys curated by Chef Nelson Soares",
        },
        image: "/images/banner-ementa.jpg",
        imageCaption: {
          pt: "Menus degustação de 6 e 8 momentos com opção de harmonização de vinhos",
          en: "6- and 8-course tasting journeys with curated wine pairing options",
        },
        items: [
          {
            id: "menu-6",
            name: { pt: "Menu Degustação · 6 Momentos", en: "6-Course Tasting Menu" },
            description: {
              pt: "Percurso sazonal selecionado pelo chef pelas criações mais emblemáticas da cozinha em Cascais. Harmonização de vinhos opcional: +40€.",
              en: "Seasonal six-course selection highlighting our signature kitchen creations in Cascais. Optional wine pairing: +40€.",
            },
            price: "75€",
            signature: true,
          },
          {
            id: "menu-8",
            name: { pt: "Menu Degustação · 8 Momentos", en: "8-Course Tasting Menu" },
            description: {
              pt: "Experiência completa do Sult Cascais, da crudo atlântica às massas artesanais e sobremesas. Harmonização de vinhos opcional: +60€.",
              en: "The complete Sult Cascais experience from Atlantic crudos to handmade pasta and dolci. Optional wine pairing: +60€.",
            },
            price: "100€",
            signature: true,
          },
          {
            id: "executivo-2",
            name: {
              pt: "Almoço Executivo · 2 Tempos",
              en: "Executive Lunch · 2 Courses",
            },
            description: {
              pt: "Disponível ao almoço durante a semana: entrada + prato principal ou prato principal + sobremesa.",
              en: "Served weekday lunchtimes: starter + main course, or main course + dessert.",
            },
            price: "21€",
          },
          {
            id: "executivo-3",
            name: {
              pt: "Almoço Executivo · 3 Tempos",
              en: "Executive Lunch · 3 Courses",
            },
            description: {
              pt: "Percurso completo de almoço durante a semana: entrada, prato principal e sobremesa.",
              en: "Complete weekday lunch experience: starter, main course and dessert.",
            },
            price: "25€",
          },
        ],
      },
    ],
  },
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "salao-06",
    src: "/images/salao-06.jpg",
    alt: {
      pt: "Salão do Sult com banquetas terracota e fotografias emolduradas",
      en: "Sult dining room with terracotta velvet banquettes and gilt Italian frames",
    },
    caption: {
      pt: "Banquetas em veludo terracota, linho branco e fotografias clássicas da Itália.",
      en: "Terracotta velvet banquettes, crisp white linen and classic Italian photography.",
    },
    location: { pt: "Salão Principal", en: "Main Dining Room" },
    span: "wide",
  },
  {
    id: "prato-02",
    src: "/images/prato-02.jpg",
    alt: {
      pt: "Lasagna Sult com fonduta de parmesão e molho rôti",
      en: "Lasagna Sult with parmesan fonduta and rich rôti reduction",
    },
    caption: {
      pt: "Lasagna Sult: camadas de massa fresca, fonduta de Grana Padano e rôti.",
      en: "Lasagna Sult: handmade pasta layers, Grana Padano fonduta and rich jus.",
    },
    location: { pt: "Rio & Cascais", en: "Rio & Cascais" },
    span: "tall",
  },
  {
    id: "banner-galeria",
    src: "/images/banner-galeria.jpg",
    alt: {
      pt: "Chef finalizando burrata fresca com pesto de ervas e tomates",
      en: "Chef finishing fresh burrata with herb pesto and cherry tomatoes",
    },
    caption: {
      pt: "Finalização precisa com ingredientes frescos colhidos na estação.",
      en: "Delicate finishing touches with peak-season produce.",
    },
    location: { pt: "Cozinha", en: "The Kitchen" },
    span: "wide",
  },
  {
    id: "prato-09",
    src: "/images/prato-09.jpg",
    alt: {
      pt: "Crudo de peixe fresco com azeite aromático",
      en: "Fresh coastal fish crudo dressed in aromatic olive oil",
    },
    caption: {
      pt: "Crudos luminosos celebrando o frescor do litoral carioca e do Atlântico.",
      en: "Luminous crudos celebrating the freshness of Rio's coast and the Atlantic.",
    },
    location: { pt: "Antipasti", en: "Antipasti" },
    span: "square",
  },
  {
    id: "salao-05",
    src: "/images/salao-05.jpg",
    alt: {
      pt: "Quadro dourado Taralli Napoletani sobre taças de cristal no Sult",
      en: "Gilt-framed Naples photograph above crystal wine glasses at Sult",
    },
    caption: {
      pt: "Memória afetiva italiana nas paredes, calor humano em cada mesa.",
      en: "Affectionate Italian memory on the walls, genuine warmth at every table.",
    },
    location: { pt: "Detalhes da Casa", en: "House Details" },
    span: "square",
  },
  {
    id: "banner-ementa",
    src: "/images/banner-ementa.jpg",
    alt: {
      pt: "Chef servindo molho escuro reduzido sobre prato principal",
      en: "Chef spooning dark reduced jus onto plated main dish",
    },
    caption: {
      pt: "Fundos reduzidos lentamente e respeito absoluto ao tempo de cada receita.",
      en: "Slow-simmered stocks and deep respect for the rhythm of every recipe.",
    },
    location: { pt: "Cozinha Autoral", en: "Signature Kitchen" },
    span: "wide",
  },
];

export const COPY = {
  nav: {
    house: { pt: "A Casa", en: "Our Story" },
    menu: { pt: "Cardápio", en: "Menu" },
    wines: { pt: "Vinhos & Bar", en: "Wine & Bar" },
    gallery: { pt: "Galeria", en: "Gallery" },
    events: { pt: "Eventos Privados", en: "Private Events" },
    units: { pt: "Unidades", en: "Locations" },
    reserve: { pt: "Reservar Mesa", en: "Book a Table" },
  },
  hero: {
    kicker: {
      pt: "Guia Michelin · Bib Gourmand · Rio de Janeiro & Cascais",
      en: "Michelin Guide · Bib Gourmand · Rio de Janeiro & Cascais",
    },
    headlineLine1: {
      pt: "Cozinha italiana de alma carioca,",
      en: "Italian soul, Carioca spirit,",
    },
    headlineLine2: {
      pt: "do Rio a Cascais.",
      en: "from Rio to Cascais.",
    },
    lead: {
      pt: "Massas artesanais feitas diariamente, vinhos de baixa intervenção e a hospitalidade sem pressa de uma casa de toalha branca — em Botafogo e no centro histórico de Cascais.",
      en: "Daily handmade pasta, low-intervention wines, and the unhurried warmth of a white-tablecloth dining room — in Botafogo, Rio and historic Cascais.",
    },
    ctaReserveRio: {
      pt: "Reservar em Botafogo (RJ)",
      en: "Reserve in Rio (Botafogo)",
    },
    ctaReserveCascais: {
      pt: "Reservar em Cascais (PT)",
      en: "Reserve in Cascais (PT)",
    },
    ctaMenu: {
      pt: "Explorar o Cardápio",
      en: "Explore the Menu",
    },
    scrollCue: {
      pt: "Descubra a casa",
      en: "Discover the house",
    },
  },
  story: {
    kicker: { pt: "01 · A Casa", en: "01 · Our Story" },
    title: {
      pt: "Tradição italiana sem formalidade excessiva, construída no detalhe.",
      en: "Italian tradition without stiffness, crafted in every detail.",
    },
    p1: {
      pt: "Nascido em uma esquina charmosa de Botafogo sob a visão do fundador Nelson Soares e hoje com a cozinha carioca conduzida ao lado da chef sócia Júlia Lottus, o Sult tornou-se referência absoluta da cozinha italiana contemporânea no Rio — premiado como Melhor Italiano pela VEJA Rio, distinguido com o Bib Gourmand do Guia Michelin e incluído no 50 Best Discovery.",
      en: "Born on a tree-lined corner in Botafogo under founder Nelson Soares and led in Rio alongside partner-chef Júlia Lottus, Sult became a defining voice of contemporary Italian cooking in Brazil — named Best Italian by VEJA Rio, awarded a Michelin Bib Gourmand, and featured in The World's 50 Best Discovery.",
    },
    p2: {
      pt: "Em 2024, a mesma essência cruzou o Atlântico até a Rua das Flores, em Cascais, conquistando imediatamente o Guia Michelin Portugal. Em ambas as margens, o compromisso permanece intacto: massas feitas à mão todos os dias, respeito ao produtor local e um salão que convida a ficar até a última taça.",
      en: "In 2024, that same essence crossed the Atlantic to Rua das Flores in Cascais, earning immediate recognition in the Michelin Guide Portugal. On both shores, the promise remains unchanged: pasta rolled by hand every morning, deep respect for local growers, and a dining room made to linger until the last glass.",
    },
    quote: {
      pt: "“Comida italiana de memória afetiva, feita com rigor técnico, produto vivo e o acolhimento de quem recebe amigos em casa.”",
      en: "“Italian cooking rooted in memory, prepared with quiet precision, living ingredients, and the warmth of welcoming close friends.”",
    },
    quoteAuthor: {
      pt: "Nelson Soares & Júlia Lottus · Sult Restaurante",
      en: "Nelson Soares & Júlia Lottus · Sult Restaurante",
    },
    stats: [
      {
        value: "2",
        label: { pt: "Casas · Rio & Cascais", en: "Homes · Rio & Cascais" },
      },
      {
        value: "100%",
        label: {
          pt: "Massas frescas feitas na casa",
          en: "Daily handmade pasta",
        },
      },
      {
        value: "Bib",
        label: {
          pt: "Gourmand · Guia Michelin",
          en: "Gourmand · Michelin Guide",
        },
      },
    ],
  },
  menu: {
    kicker: { pt: "02 · Cardápio", en: "02 · The Menu" },
    title: {
      pt: "Duas margens do Atlântico, a mesma assinatura.",
      en: "Two shores of the Atlantic, one unmistakable signature.",
    },
    reservePrompt: {
      pt: "Deseja garantir sua mesa nesta unidade?",
      en: "Would you like to reserve a table at this location?",
    },
    reserveAction: {
      pt: "Reservar agora",
      en: "Book now",
    },
  },
  wines: {
    kicker: { pt: "03 · Adega & Bar", en: "03 · Cellar & Bar" },
    title: {
      pt: "Vinhos vivos de baixa intervenção e coquetelaria autoral.",
      en: "Living low-intervention wines & signature cocktails.",
    },
    description: {
      pt: "Nossa adega privilegia pequenos vinhateiros de agricultura orgânica, biodinâmica e mínima intervenção — rótulos com frescor, textura e personalidade para acompanhar tanto um crudo delicado quanto a nossa lasanha clássica. No bar do Rio, a carta assinada por Lucho Moroz traduz ingredientes brasileiros como rapadura, maracujá e mate tostado em clássicos contemporâneos.",
      en: "Our cellar champions independent organic, biodynamic, and low-intervention winemakers — vibrant bottles with texture and energy crafted to pair from delicate crudo to our classic lasagna. At the Rio bar, Lucho Moroz weaves Brazilian rapadura, passion fruit and roasted mate into sleek contemporary cocktails.",
    },
    highlights: [
      {
        title: { pt: "Vinhos Naturais & Biodinâmicos", en: "Natural & Biodynamic Wines" },
        text: {
          pt: "Curadoria dinâmica em taça e garrafa com produtores independentes da Itália, Portugal, França e América do Sul.",
          en: "Rotating curation by the glass and bottle from independent growers in Italy, Portugal, France and South America.",
        },
      },
      {
        title: { pt: "Coquetelaria de Lucho Moroz", en: "Cocktails by Lucho Moroz" },
        text: {
          pt: "Autorais como Chamego (bourbon, rapadura e maracujá) e Borogodó (cachaça artesanal, mate da casa e limão).",
          en: "Originals including Chamego (bourbon, rapadura & passion fruit) and Borogodó (artisanal cachaça, house mate & lime).",
        },
      },
      {
        title: { pt: "Harmonização Degustação", en: "Tasting Pairings" },
        text: {
          pt: "Em Cascais, percursos harmonizados de 6 momentos (40€) e 8 momentos (60€) conduzidos pelo nosso sommelier.",
          en: "In Cascais, sommelier-guided pairings for our 6-course (40€) and 8-course (60€) tasting journeys.",
        },
      },
    ],
  },
  gallery: {
    kicker: { pt: "04 · Atmosfera & Pratos", en: "04 · Atmosphere & Kitchen" },
    title: {
      pt: "A luz do salão, o rigor da cozinha.",
      en: "The glow of the room, the craft of the kitchen.",
    },
    hint: {
      pt: "Clique em qualquer fotografia para ampliar",
      en: "Select any photograph to view full size",
    },
  },
  events: {
    kicker: { pt: "05 · Eventos Privados & Grupos", en: "05 · Private Events & Groups" },
    title: {
      pt: "Jantares fechados, celebrações e mesas corporativas.",
      en: "Private dinners, celebrations & corporate buyouts.",
    },
    description: {
      pt: "Receba convidados com menus degustação exclusivos, harmonização dedicada de vinhos naturais e fechamento parcial ou total do salão — tanto em Botafogo quanto em Cascais.",
      en: "Host unforgettable gatherings with bespoke tasting menus, dedicated natural wine pairings, and partial or full dining room buyouts — in Rio de Janeiro or Cascais.",
    },
    perks: [
      { pt: "Menus personalizados para grupos de 12 a 60 pessoas", en: "Bespoke menus for groups of 12 to 60 guests" },
      { pt: "Curadoria exclusiva de vinhos e open bar autoral", en: "Curated wine pairings & signature cocktail service" },
      { pt: "Atendimento direto com nossa equipe de hospitalidade", en: "Direct coordination with our hospitality team" },
    ],
    form: {
      title: { pt: "Solicitar Proposta Personalizada", en: "Request a Private Event Proposal" },
      unitLabel: { pt: "Unidade desejada", en: "Preferred Location" },
      nameLabel: { pt: "Seu nome ou empresa", en: "Your name or company" },
      namePlaceholder: { pt: "Ex: Mariana Costa / Studio ...", en: "e.g. Sophia Laurent / Company" },
      dateLabel: { pt: "Data prevista", en: "Preferred date" },
      guestsLabel: { pt: "Convidados", en: "Guests" },
      occasionLabel: { pt: "Tipo de evento", en: "Occasion" },
      occasions: {
        pt: ["Jantar Corporativo", "Aniversário / Celebração", "Mini Wedding / Noivado", "Degustação de Vinhos"],
        en: ["Corporate Dinner", "Birthday / Celebration", "Intimate Wedding", "Private Wine Tasting"],
      },
      notesLabel: { pt: "Detalhes ou preferências (opcional)", en: "Notes or preferences (optional)" },
      notesPlaceholder: {
        pt: "Ex: preferência por menu degustação harmonizado ou fechamento exclusivo do salão.",
        en: "e.g. preference for paired tasting menu or full dining room buyout.",
      },
      submit: {
        pt: "Enviar Solicitação via WhatsApp",
        en: "Send Inquiry via WhatsApp",
      },
      success: {
        pt: "Mensagem pronta! Abrimos o WhatsApp oficial da unidade com todos os detalhes do seu evento.",
        en: "Inquiry prepared! We opened the unit's official WhatsApp with all your event details.",
      },
    },
  },
  unitsSection: {
    kicker: { pt: "06 · Nossas Casas & Reservas", en: "06 · Locations & Reservations" },
    title: {
      pt: "Escolha sua mesa no Rio ou em Cascais.",
      en: "Choose your table in Rio or Cascais.",
    },
    hoursTitle: { pt: "Horários de Funcionamento", en: "Opening Hours" },
    bookVia: { pt: "Reservar pelo", en: "Reserve via" },
    directions: { pt: "Como chegar", en: "Directions" },
  },
  footer: {
    tagline: {
      pt: "Cozinha italiana autoral · Rio de Janeiro & Cascais",
      en: "Authorial Italian cuisine · Rio de Janeiro & Cascais",
    },
    rights: {
      pt: "Todos os direitos reservados.",
      en: "All rights reserved.",
    },
  },
};
