const PRODUCTS = [
  {
    "name": "Hawas Fire",
    "brand": "Rasasi",
    "family": "Aromático",
    "accords": "aromático · mineral · especiado",
    "usage": "Versátil; moderar en calor intenso",
    "climate": "Cálido o templado",
    "image": "assets/productos/hawas-fire.png"
  },
  {
    "name": "Ultra Male",
    "brand": "Jean Paul Gaultier",
    "family": "Avainillado",
    "accords": "avainillado · afrutado · aromático",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/ultra-male.png"
  },
  {
    "name": "9PM Night Out",
    "brand": "Afnan",
    "family": "Afrutado",
    "accords": "afrutado · tropical · aromático",
    "usage": "Noche",
    "climate": "Fresco o templado",
    "image": "assets/productos/9pm-night-out.png"
  },
  {
    "name": "Stronger With You",
    "brand": "Emporio Armani",
    "family": "Dulce",
    "accords": "dulce · cálido · especiado",
    "usage": "Noche / versátil",
    "climate": "Templado o fresco",
    "image": "assets/productos/stronger-with-you.png"
  },
  {
    "name": "Creed Aventus",
    "brand": "Creed",
    "family": "Amaderado",
    "accords": "amaderado · cuero · almizclado",
    "usage": "Versátil",
    "climate": "Templado",
    "image": "assets/productos/creed-aventus.png"
  },
  {
    "name": "Art of Universe",
    "brand": "Lattafa",
    "family": "Cítrico",
    "accords": "cítrico · afrutado · fresco",
    "usage": "Día",
    "climate": "Cálido",
    "image": "assets/productos/art-of-universe.png"
  },
  {
    "name": "Summer Hammer",
    "brand": "Lorenzo Pazzaglia",
    "family": "Tropical",
    "accords": "tropical · afrutado · coco",
    "usage": "Versátil; preferible de día",
    "climate": "Cálido o templado",
    "image": "assets/productos/summer-hammer.png"
  },
  {
    "name": "Santal 33",
    "brand": "Le Labo",
    "family": "Amaderado",
    "accords": "amaderado · cuero",
    "usage": "Versátil",
    "climate": "Templado",
    "image": "assets/productos/santal-33.png"
  },
  {
    "name": "Al Noble Ameer",
    "brand": "Lattafa",
    "family": "Oud",
    "accords": "oud · aromático · especiado",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/al-noble-ameer.png"
  },
  {
    "name": "Ombre Nomade",
    "brand": "Louis Vuitton",
    "family": "Oud",
    "accords": "oud · ahumado · amaderado",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/ombre-nomade.png"
  },
  {
    "name": "Sublime",
    "brand": "Lattafa",
    "family": "Rosas",
    "accords": "rosas · musgoso · verde",
    "usage": "Versátil",
    "climate": "Templado",
    "image": "assets/productos/sublime.png"
  },
  {
    "name": "Amethyst",
    "brand": "Lattafa",
    "family": "Oud",
    "accords": "oud · especiado · fresco",
    "usage": "Noche / versátil",
    "climate": "Templado o fresco",
    "image": "assets/productos/amethyst.png"
  },
  {
    "name": "Oud Maracujá",
    "brand": "Maison Crivelli",
    "family": "Oud",
    "accords": "oud · cuero · amaderado",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/oud-maracuj.png"
  },
  {
    "name": "Sorbetto Rosso",
    "brand": "Escada",
    "family": "Acuático",
    "accords": "acuático · ozónico · afrutado",
    "usage": "Día",
    "climate": "Cálido",
    "image": "assets/productos/sorbetto-rosso.png"
  },
  {
    "name": "Yara Candy",
    "brand": "Lattafa",
    "family": "Dulce",
    "accords": "dulce · afrutado · avainillado",
    "usage": "Día / versátil",
    "climate": "Templado",
    "image": "assets/productos/yara-candy.png"
  },
  {
    "name": "Baccarat Rouge 540",
    "brand": "Maison Francis Kurkdjian",
    "family": "Ámbar",
    "accords": "ámbar · amaderado · cálido",
    "usage": "Versátil",
    "climate": "Templado o fresco",
    "image": "assets/productos/baccarat-rouge-540.png"
  },
  {
    "name": "Le Male Elixir",
    "brand": "Jean Paul Gaultier",
    "family": "Avainillado",
    "accords": "avainillado · amielado · aromático",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/le-male-elixir.png"
  },
  {
    "name": "Le Beau Le Parfum",
    "brand": "Jean Paul Gaultier",
    "family": "Coco",
    "accords": "coco · avainillado · tropical",
    "usage": "Versátil",
    "climate": "Cálido o templado",
    "image": "assets/productos/le-beau-le-parfum.png"
  },
  {
    "name": "Layton",
    "brand": "Parfums de Marly",
    "family": "Amaderado",
    "accords": "amaderado · avainillado · aromático",
    "usage": "Versátil; mejor en tarde/noche",
    "climate": "Templado o fresco",
    "image": "assets/productos/layton.png"
  },
  {
    "name": "Sauvage Elixir",
    "brand": "Dior",
    "family": "Fresco especiado",
    "accords": "fresco especiado · aromático · lavanda",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/sauvage-elixir.png"
  },
  {
    "name": "Pacific Chill",
    "brand": "Louis Vuitton",
    "family": "Cítrico",
    "accords": "cítrico · fresco · verde",
    "usage": "Día",
    "climate": "Cálido",
    "image": "assets/productos/pacific-chill.png"
  },
  {
    "name": "Atlas",
    "brand": "Lattafa",
    "family": "Marino",
    "accords": "marino · aromático · ambarado",
    "usage": "Día",
    "climate": "Cálido",
    "image": "assets/productos/atlas.png"
  },
  {
    "name": "Hawas For Him",
    "brand": "Rasasi",
    "family": "Cítrico",
    "accords": "cítrico · acuático · fresco",
    "usage": "Día",
    "climate": "Cálido",
    "image": "assets/productos/hawas-for-him.png"
  },
  {
    "name": "Light Blue",
    "brand": "Dolce & Gabbana",
    "family": "Amaderado",
    "accords": "amaderado · fresco · afrutado",
    "usage": "Día",
    "climate": "Cálido",
    "image": "assets/productos/light-blue.png"
  },
  {
    "name": "Bharara King",
    "brand": "Bharara",
    "family": "Cítrico",
    "accords": "cítrico · afrutado · avainillado",
    "usage": "Versátil",
    "climate": "Cálido o templado",
    "image": "assets/productos/bharara-king.png"
  },
  {
    "name": "Mayar",
    "brand": "Lattafa",
    "family": "Afrutado",
    "accords": "afrutado · fresco · tropical",
    "usage": "Día",
    "climate": "Cálido",
    "image": "assets/productos/mayar.png"
  },
  {
    "name": "Imagination",
    "brand": "Louis Vuitton",
    "family": "Cítrico",
    "accords": "cítrico · fresco especiado · ambarado",
    "usage": "Día / versátil",
    "climate": "Cálido o templado",
    "image": "assets/productos/imagination.png"
  },
  {
    "name": "Amber Oud Gold Edition",
    "brand": "Al Haramain",
    "family": "Dulce",
    "accords": "dulce · ozónico · avainillado",
    "usage": "Versátil",
    "climate": "Templado",
    "image": "assets/productos/amber-oud-gold-edition.png"
  },
  {
    "name": "Arabians Tonka",
    "brand": "Montale",
    "family": "Oud",
    "accords": "oud · almizclado · cálido",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/arabians-tonka.png"
  },
  {
    "name": "Colombia",
    "brand": "Casa por confirmar",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Asad Bourbon",
    "brand": "Lattafa",
    "family": "Cacao",
    "accords": "cacao · dulce · lavanda · cálido especiado",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/asad-bourbon.png"
  },
  {
    "name": "His Confession",
    "brand": "Lattafa",
    "family": "Avainillado",
    "accords": "avainillado · atalcado · amaderado",
    "usage": "Noche / versátil",
    "climate": "Templado o fresco",
    "image": "assets/productos/his-confession.png"
  },
  {
    "name": "Mandarin Sky",
    "brand": "Armaf",
    "family": "Cítrico",
    "accords": "cítrico · caramelo · amaderado",
    "usage": "Versátil",
    "climate": "Templado",
    "image": "assets/productos/mandarin-sky.png"
  },
  {
    "name": "Go Mango",
    "brand": "Armaf",
    "family": "Dulce",
    "accords": "dulce · amaderado · ambarado",
    "usage": "Día / versátil",
    "climate": "Cálido",
    "image": "assets/productos/go-mango.png"
  },
  {
    "name": "Sauvage",
    "brand": "Dior",
    "family": "Fresco especiado",
    "accords": "fresco especiado · cítrico · aromático",
    "usage": "Día / versátil",
    "climate": "Cálido o templado",
    "image": "assets/productos/sauvage.png"
  },
  {
    "name": "Amber Rouge",
    "brand": "Orientica",
    "family": "Metálico",
    "accords": "metálico · cuero · animalic",
    "usage": "Noche",
    "climate": "Fresco",
    "image": "assets/productos/amber-rouge.png"
  },
  {
    "name": "Club de Nuit Intense Man",
    "brand": "Armaf",
    "family": "Cuero",
    "accords": "cuero · ahumado · amaderado",
    "usage": "Versátil",
    "climate": "Templado",
    "image": "assets/productos/club-de-nuit-intense-man.png"
  },
  {
    "name": "Yum Yum",
    "brand": "Armaf",
    "family": "Afrutado",
    "accords": "afrutado · atalcado · avainillado",
    "usage": "Día / versátil",
    "climate": "Templado",
    "image": "assets/productos/yum-yum.png"
  },
  {
    "name": "Good Girl",
    "brand": "Carolina Herrera",
    "family": "Floral blanco",
    "accords": "floral blanco · avainillado · amaderado",
    "usage": "Noche / versátil",
    "climate": "Templado",
    "image": "assets/productos/good-girl.png"
  },
  {
    "name": "La Cloud",
    "brand": "Ariana Grande",
    "family": "Dulce",
    "accords": "dulce · cremoso · almizclado",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Coco Mademoiselle",
    "brand": "Chanel",
    "family": "Cítrico",
    "accords": "cítrico · floral · pachulí",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Harrods Pure Universe",
    "brand": "Harrods",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Creed Silver",
    "brand": "Creed (versión por confirmar)",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Tobacco Vanille",
    "brand": "Tom Ford",
    "family": "Tabaco",
    "accords": "tabaco · vainilla · especiado",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Nautica Voyage",
    "brand": "Nautica",
    "family": "Acuático",
    "accords": "acuático · verde · fresco",
    "usage": "Día",
    "climate": "Cálido",
    "image": ""
  },
  {
    "name": "212 Men",
    "brand": "Carolina Herrera",
    "family": "Aromático",
    "accords": "aromático · verde · amaderado",
    "usage": "Día / versátil",
    "climate": "Cálido o templado",
    "image": ""
  },
  {
    "name": "L'Eau d'Issey Pour Homme",
    "brand": "Issey Miyake",
    "family": "Acuático",
    "accords": "acuático · cítrico · amaderado",
    "usage": "Día",
    "climate": "Cálido",
    "image": ""
  },
  {
    "name": "Intense Café",
    "brand": "Montale",
    "family": "Café",
    "accords": "café · rosa · vainilla",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Teriaq Intense",
    "brand": "Lattafa",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Noche / versátil",
    "climate": "Templado o fresco",
    "image": ""
  },
  {
    "name": "Bianco Latte",
    "brand": "Giardini di Toscana",
    "family": "Caramelo",
    "accords": "caramelo · vainilla · leche",
    "usage": "Versátil",
    "climate": "Templado o fresco",
    "image": ""
  },
  {
    "name": "Éclaire",
    "brand": "Lattafa",
    "family": "Caramelo",
    "accords": "caramelo · leche · vainilla",
    "usage": "Versátil",
    "climate": "Templado o fresco",
    "image": ""
  },
  {
    "name": "Chocolate Greedy",
    "brand": "Montale",
    "family": "Chocolate",
    "accords": "chocolate · cacao · vainilla",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Vulcan Feu",
    "brand": "French Avenue",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Marshmallow",
    "brand": "Versión por confirmar",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "La Vie Est Belle",
    "brand": "Lancôme",
    "family": "Dulce",
    "accords": "dulce · iris · pralina",
    "usage": "Versátil",
    "climate": "Templado o fresco",
    "image": ""
  },
  {
    "name": "La Bomba",
    "brand": "Carolina Herrera",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Miss Dior",
    "brand": "Dior",
    "family": "Floral",
    "accords": "floral · amaderado · fresco",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Fakhar Black",
    "brand": "Lattafa",
    "family": "Afrutado",
    "accords": "afrutado · fresco · amaderado",
    "usage": "Día / versátil",
    "climate": "Cálido o templado",
    "image": ""
  },
  {
    "name": "Roses Musk",
    "brand": "Montale",
    "family": "Rosa",
    "accords": "rosa · almizclado · floral",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Erba Pura",
    "brand": "Xerjoff",
    "family": "Afrutado",
    "accords": "afrutado · almizclado · ambarado",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Bvlgari Man in Black",
    "brand": "Bvlgari",
    "family": "Ámbar",
    "accords": "ámbar · especiado · cuero",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Rain Essence",
    "brand": "Bvlgari",
    "family": "Acuático",
    "accords": "acuático · fresco · amaderado",
    "usage": "Día",
    "climate": "Cálido o templado",
    "image": ""
  },
  {
    "name": "Berry On Top",
    "brand": "Armaf",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Maravilla Prestige",
    "brand": "Casa por confirmar",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Siniyak",
    "brand": "Casa por confirmar",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Perfect",
    "brand": "Casa / versión por confirmar",
    "family": "Por verificar",
    "accords": "Ficha olfativa por verificar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "9PM Rebel",
    "brand": "Afnan",
    "family": "Afrutado",
    "accords": "afrutado · piña · amaderado",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Creed Absolu",
    "brand": "Creed (versión por confirmar)",
    "family": "Por verificar",
    "accords": "Versión exacta por confirmar",
    "usage": "Uso por confirmar",
    "climate": "Por confirmar",
    "image": ""
  },
  {
    "name": "Supremacy Collector's Edition",
    "brand": "Afnan",
    "family": "Afrutado",
    "accords": "afrutado · piña · amaderado · musgo",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Stronger With You Intensely",
    "brand": "Emporio Armani",
    "family": "Dulce",
    "accords": "dulce · toffee · vainilla",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Khamrah Qahwa",
    "brand": "Lattafa",
    "family": "Café",
    "accords": "café · canela · dulce",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Mancera Red Tobacco",
    "brand": "Mancera",
    "family": "Tabaco",
    "accords": "tabaco · especiado · ambarado",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Le Male Le Parfum",
    "brand": "Jean Paul Gaultier",
    "family": "Cardamomo",
    "accords": "cardamomo · lavanda · vainilla",
    "usage": "Noche / versátil",
    "climate": "Templado o fresco",
    "image": ""
  },
  {
    "name": "Scandal Pour Homme",
    "brand": "Jean Paul Gaultier",
    "family": "Caramelo",
    "accords": "caramelo · tonka · amaderado",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Yara Tous",
    "brand": "Lattafa",
    "family": "Mango",
    "accords": "mango · coco · floral",
    "usage": "Día",
    "climate": "Cálido",
    "image": ""
  },
  {
    "name": "Burberry Her",
    "brand": "Burberry",
    "family": "Afrutado",
    "accords": "afrutado · dulce · almizclado",
    "usage": "Día / versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Black Sea",
    "brand": "Lorenzo Pazzaglia",
    "family": "Marino",
    "accords": "marino · salado · amaderado",
    "usage": "Día / versátil",
    "climate": "Cálido",
    "image": ""
  },
  {
    "name": "Alexandria II",
    "brand": "Xerjoff",
    "family": "Oud",
    "accords": "oud · ambarado · especiado",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Naxos",
    "brand": "Xerjoff",
    "family": "Miel",
    "accords": "miel · tabaco · lavanda",
    "usage": "Versátil; tarde/noche",
    "climate": "Templado o fresco",
    "image": ""
  },
  {
    "name": "Khamrah",
    "brand": "Lattafa",
    "family": "Canela",
    "accords": "canela · dátiles · pralina · vainilla",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Honor & Glory",
    "brand": "Lattafa",
    "family": "Piña",
    "accords": "piña · vainilla · especiado",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Supremacy Not Only Intense",
    "brand": "Afnan",
    "family": "Afrutado",
    "accords": "afrutado · amaderado · musgo",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Club de Nuit Untold",
    "brand": "Armaf",
    "family": "Azafrán",
    "accords": "azafrán · ámbar · maderas",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Hawas Ice",
    "brand": "Rasasi",
    "family": "Acuático",
    "accords": "acuático · fresco · afrutado",
    "usage": "Día",
    "climate": "Cálido",
    "image": ""
  },
  {
    "name": "Her Confession",
    "brand": "Lattafa",
    "family": "Leche",
    "accords": "leche · flores blancas · vainilla",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Angel",
    "brand": "Mugler",
    "family": "Gourmand",
    "accords": "gourmand · pachulí · chocolate",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Le Beau Paradise Garden",
    "brand": "Jean Paul Gaultier",
    "family": "Coco",
    "accords": "coco · higo · verde · acuático",
    "usage": "Día / versátil",
    "climate": "Cálido",
    "image": ""
  },
  {
    "name": "Fame",
    "brand": "Rabanne",
    "family": "Mango",
    "accords": "mango · jazmín · incienso",
    "usage": "Día / versátil",
    "climate": "Cálido",
    "image": ""
  },
  {
    "name": "Y Eau de Parfum",
    "brand": "Yves Saint Laurent",
    "family": "Manzana",
    "accords": "manzana · jengibre · salvia · amaderado",
    "usage": "Día / versátil",
    "climate": "Templado",
    "image": ""
  },
  {
    "name": "Angels' Share",
    "brand": "Kilian Paris",
    "family": "Coñac",
    "accords": "coñac · canela · vainilla · tonka",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Azzaro The Most Wanted Parfum",
    "brand": "Azzaro",
    "family": "Cardamomo",
    "accords": "cardamomo · toffee · ámbar",
    "usage": "Noche",
    "climate": "Fresco",
    "image": ""
  },
  {
    "name": "Givenchy Gentleman Eau de Parfum",
    "brand": "Givenchy",
    "family": "Iris",
    "accords": "iris · pimienta negra · pachulí · vainilla",
    "usage": "Noche / versátil",
    "climate": "Templado o fresco",
    "image": ""
  },
  {
    "name": "Blanche Bête",
    "brand": "Liquides Imaginaires",
    "family": "Leche",
    "accords": "leche · tuberosa · vainilla · almizcle",
    "usage": "Versátil",
    "climate": "Templado",
    "image": ""
  }
];
const WA = "573126272909";
const BREB = "0092810093";
const NEQUI = "3142529926";
let cart = [];
const money = n => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n);

function groupPrice(size,qty){
  if(!qty) return 0;
  if(size===30) return qty===1?25000:qty===2?50000:qty===3?60000:qty*20000;
  return qty===1?40000:qty===2?70000:qty===3?100000:qty<=6?40000+(qty-1)*30000:190000+(qty-6)*30000;
}
function filteredProducts(){
 const q=(document.getElementById('search').value||'').toLowerCase();
 return PRODUCTS.filter(p=>(p.name+' '+p.brand+' '+p.accords).toLowerCase().includes(q));
}
function renderProducts(){
 const filtered=filteredProducts();
 document.getElementById('products').innerHTML=filtered.map((p,i)=>`
 <article class="product">
  <div class="photo">${p.image?`<img src="${p.image}" alt="${p.name}" loading="lazy">`:`<div class="no-photo"><span>♛</span><small>AROMA IMPERIAL</small></div>`}</div>
  <div class="product-info">
   <div class="brand">${p.brand}</div><h3>${p.name}</h3>
   <p class="family"><b>Familia / perfil:</b> ${p.family}</p>
   <p><b>Acordes:</b> ${p.accords}</p>
   <p><b>Uso recomendado:</b> ${p.usage}</p>
   <p><b>Clima:</b> ${p.climate}</p>
   <div class="buy-row">
    <select aria-label="Presentación de ${p.name}" id="size-${i}"><option value="30">30 ml</option><option value="50">50 ml</option></select>
    <input aria-label="Cantidad de ${p.name}" id="qty-${i}" type="number" min="1" value="1">
   </div>
   <button class="gold-btn add" onclick="addToCart(${i})">Agregar al carrito</button>
  </div>
 </article>`).join('');
 document.getElementById('empty-search').hidden=filtered.length>0;
}
function addToCart(i){
 const list=filteredProducts();
 const p=list[i];
 if(!p)return;
 const size=Number(document.getElementById('size-'+i).value);
 const qty=Math.max(1,Number(document.getElementById('qty-'+i).value)||1);
 const old=cart.find(x=>x.name===p.name&&x.size===size);
 if(old)old.qty+=qty;else cart.push({name:p.name,brand:p.brand,size:size,qty:qty});
 renderCart();
}
function renderCart(){
 const items=document.getElementById('cart-items');
 items.innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-item"><div><b>${x.name}</b><small>${x.brand} · ${x.size} ml</small><div class="qty-tools"><button onclick="changeQty(${i},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${i},1)">+</button><button class="remove" onclick="removeItem(${i})">Quitar</button></div></div><strong>${money(groupPrice(x.size,x.qty))}</strong></div>`).join(''):'<p class="muted">Tu carrito está vacío.</p>';
 const q30=cart.filter(x=>x.size===30).reduce((s,x)=>s+x.qty,0);
 const q50=cart.filter(x=>x.size===50).reduce((s,x)=>s+x.qty,0);
 const t30=groupPrice(30,q30),t50=groupPrice(50,q50),total=t30+t50;
 document.getElementById('sub30').textContent=money(t30);
 document.getElementById('sub50').textContent=money(t50);
 document.getElementById('total').textContent=money(total);
 document.getElementById('cart-count').textContent=cart.reduce((s,x)=>s+x.qty,0);
}
function changeQty(i,d){cart[i].qty+=d;if(cart[i].qty<1)cart.splice(i,1);renderCart();}
function removeItem(i){cart.splice(i,1);renderCart();}
function copyText(v){navigator.clipboard.writeText(v).then(()=>alert('Copiado: '+v)).catch(()=>prompt('Copia este dato:',v));}
function sendOrder(){
 if(!cart.length){alert('Agrega al menos una fragancia al carrito.');return;}
 const q30=cart.filter(x=>x.size===30).reduce((s,x)=>s+x.qty,0),q50=cart.filter(x=>x.size===50).reduce((s,x)=>s+x.qty,0);
 const total=groupPrice(30,q30)+groupPrice(50,q50);
 let msg='Hola, Aroma Imperial. Quiero confirmar este pedido:\n\n';
 cart.forEach(x=>msg+=`• ${x.name} — ${x.size} ml — cantidad: ${x.qty}\n`);
 msg+=`\n30 ml: ${money(groupPrice(30,q30))}\n50 ml: ${money(groupPrice(50,q50))}\nTotal: ${money(total)}\n\n¿Me ayudan a confirmar disponibilidad y envío?`;
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
}
document.getElementById('search').addEventListener('input',renderProducts);
renderProducts();renderCart();
