// Menu Data for La Madeleine Restaurant
// This file contains all menu items organized by category

export const boissonsData = {
  cafes: {
    title: 'CAFÉS CHAUDS & GLACÉS',
    items: [
      { name: 'ESPRESSO', price: '25 DHS', description: 'Café pur et intense, parfait pour commencer la journée' },
      { name: 'AMERICANO', price: '30 DHS', description: 'Espresso allongé avec de l\'eau chaude' },
      { name: 'DOUBLE ESPRESSO', price: '35 DHS', description: 'Double dose d\'intensité café' },
      { name: 'NESPRESSO', price: '30 DHS', description: 'Café capsule premium' },
      { name: 'ESPRESSO MACCHIATO', price: '30 DHS', description: 'Espresso avec une touche de mousse de lait' },
      { name: 'CAFÉ CORTADO', price: '30 DHS', description: 'Espresso avec lait chaud à parts égales' },
      { name: 'CAFÉ CRÈME', price: '35 DHS', description: 'Espresso avec crème fraîche' },
      { name: 'CAPPUCCINO', price: '35 DHS', description: 'Espresso, lait chaud et mousse de lait' },
      { name: 'CAFÉ LATTÉ', price: '35 DHS', description: 'Espresso avec beaucoup de lait chaud' },
      { name: 'LATTE CARAMEL', price: '40 DHS', description: 'Latté avec sirop de caramel' },
      { name: 'MOCCA LATTE', price: '40 DHS', description: 'Latté avec chocolat et café' },
      { name: 'CAFÉ ROYAL', price: '40 DHS', description: 'Avec crème fraîche' },
      { name: 'ICE CAPPUCCINO', price: '45 DHS', description: 'Cappuccino glacé (caramel, chocolat, vanille)' },
      { name: 'ICE COFFEE LATTE', price: '45 DHS', description: 'Latté glacé rafraîchissant' },
      { name: 'ICE SPANISH LATTE', price: '45 DHS', description: 'Latté glacé à l\'espagnole' },
      { name: 'FRAPPUCCINO', price: '45 DHS', description: 'Boisson glacée (chocolat, vanille, caramel, fraise)' },
      { name: 'BETTERAVE LATTE', price: '55 DHS', description: 'Lait onctueux et douceur de betterave pour une boisson colorée, saine et réconfortante' },
    ]
  },
  chocolats: {
    title: 'CHOCOLATS CHAUDS',
    items: [
      { name: 'CHOCOLAT AU LAIT', price: '35 DHS', description: 'Chocolat au lait' },
      { name: 'CHOCOLAT À L\'ANCIENNE', price: '50 DHS', description: 'Recette traditionnelle' },
      { name: 'CHOCOLAT BLANC', price: '50 DHS', description: 'Chocolat blanc crémeux' },
      { name: 'CHOCOLAT NUTELLA', price: '55 DHS', description: 'Chocolat avec Nutella' },
      { name: 'CHOCOLAT KITKAT', price: '55 DHS', description: 'Chocolat avec KitKat' },
      { name: 'CHOCOLAT KINDER', price: '55 DHS', description: 'Chocolat avec Kinder', isNew: true },
      { name: 'CHOCOLAT LOTUS', price: '55 DHS', description: 'Chocolat avec spéculoos Lotus' },
      { name: 'CHOCOLAT OREO', price: '55 DHS', description: 'Chocolat avec biscuits Oreo' },
      { name: 'CHOCOLAT MARSHMALLOW', price: '60 DHS', description: 'Avec guimauves fondantes' },
      { name: 'RUBY PINKY CHOCOLATE', price: '70 DHS', description: 'Chocolat rubis unique' },
    ]
  },
  matcha: {
    title: 'MATCHA - CONVENTIONNEL / BIO',
    items: [
      { name: 'VIRGIN MATCHA', price: '45 DHS / 95 DHS', description: 'Matcha pur traditionnel' },
      { name: 'HOT or ICED MATCHA LATTE', price: '45 DHS / 85 DHS', description: 'Thé vert matcha avec lait ou boisson végétale' },
      { name: 'STRAWBERRY MATCHA LATTE', price: '50 DHS / 95 DHS', description: 'Une base de purée de fraise, du lait (ou boisson végétale) et de poudre de matcha vert fouettée' },
      { name: 'MATCHA VANILLA LATTE', price: '50 DHS / 95 DHS', description: 'Matcha avec vanille' },
      { name: 'MATCHA COCO LATTE', price: '50 DHS / 95 DHS', description: 'Matcha avec noix de coco' },
      { name: 'DIRTY MATCHA', price: '50 DHS / 95 DHS', description: 'Matcha + Espresso' },
      { name: 'MANGO MATCHA LATTE', price: '50 DHS / 95 DHS', description: 'Ice matcha combine la douceur fruitée de la mangue' },
      { name: 'OREO MATCHA LATTE', price: '50 DHS / 95 DHS', description: 'Combine les saveurs terreuses et végétales du matcha avec le goût sucré et chocolaté des biscuits OREO' },
      { name: 'YUZU MATCHA LATTE', price: '50 DHS / 95 DHS', description: 'mélangeant les saveurs légèrement amères du thé matcha avec les notes vives, florales et acidulées de l\'agrume japonais, le yuzu' },
    ]
  },
  infusions: {
    title: 'INFUSIONS',
    items: [
      { name: 'THÉ MAROCAIN', price: '30 DHS', description: 'Thé à la menthe traditionnel' },
      { name: 'TISANE', price: '35 DHS', description: 'Infusion aux herbes' },
      { name: 'INFUSION HIBISCUS', price: '35 DHS', description: 'Hibiscus rafraîchissant' },
    ]
  },
  frappes: {
    title: 'FRAPPÉS',
    items: [
      { name: 'FRAPPÉ CAFÉ', price: '45 DHS', description: 'Café glacé mixé' },
      { name: 'FRAPPÉ CARAMEL', price: '47 DHS', description: 'Frappé au caramel' },
      { name: 'FRAPPÉ OREO', price: '50 DHS', description: 'Frappé aux biscuits Oreo' },
      { name: 'FRAPPÉ NUTELLA', price: '50 DHS', description: 'Frappé au Nutella' },
      { name: 'FRAPPÉ VANILLE', price: '50 DHS', description: 'Frappé à la vanille' },
      { name: 'FRAPPÉ KINDER', price: '55 DHS', description: 'Frappé Kinder', isNew: true },
      { name: 'FRAPPÉ LOTUS', price: '55 DHS', description: 'Frappé aux spéculoos' },
      { name: 'FRAPPÉ HIBISCUS FRAISE', price: '50 DHS', description: 'Frappé hibiscus-fraise' },
    ]
  },
  mocktails: {
    title: 'MOCKTAILS',
    items: [
      { name: 'LA MADELEINE SIGNATURE', price: '50 DHS', description: 'Création signature du restaurant' },
      { name: 'MOJITO CLASSIQUE', price: '40 DHS', description: 'Mojito sans alcool' },
      { name: 'MOJITO FRAISE', price: '45 DHS', description: 'Mojito à la fraise' },
      { name: 'MOJITO PASSION', price: '45 DHS', description: 'Mojito à la passion' },
      { name: 'VIRGIN COLADA', price: '48 DHS', description: 'Pina colada sans alcool' },
      { name: 'LITCHI BLOSSOM', price: '48 DHS', description: 'Cocktail litchi floral' },
      { name: 'SUNSHINE BREEZE', price: '50 DHS', description: 'Mangue et fruits rouges' },
      { name: 'HIBISCUS SUNSET', price: '50 DHS', description: 'Cocktail hibiscus' },
    ]
  },
  bobaDrinks: {
    title: 'BOBA DRINKS',
    items: [
      { name: 'LITCHI ROSE', price: '48 DHS', description: 'Litchi et rose' },
      { name: 'MANGUE PASSION', price: '48 DHS', description: 'Mangue et passion' },
      { name: 'FRAISE KIWI', price: '48 DHS', description: 'Fraise et kiwi' },
      { name: 'COCO ANANAS', price: '50 DHS', description: 'Noix de coco et ananas' },
      { name: 'PASTÈQUE MENTHE', price: '50 DHS', description: 'Pastèque et menthe' },
      { name: 'HIBISCUS FRUITS ROUGES', price: '50 DHS', description: 'Hibiscus et fruits rouges' },
    ]
  },
  milkTea: {
    title: 'MILK TEA',
    items: [
      { name: 'CLASSIQUE', price: '45 DHS', description: 'Milk tea traditionnel' },
      { name: 'THÉ VERT JASMIN', price: '47 DHS', description: 'Thé vert jasmin' },
      { name: 'VANILLE', price: '47 DHS', description: 'Milk tea vanille' },
      { name: 'CARAMEL', price: '47 DHS', description: 'Milk tea caramel' },
      { name: 'NOISETTE', price: '48 DHS', description: 'Milk tea noisette' },
      { name: 'LAVANDE', price: '50 DHS', description: 'Milk tea lavande' },
      { name: 'HIBISCUS', price: '50 DHS', description: 'Milk tea hibiscus' },
    ]
  },
  smoothies: {
    title: 'SMOOTHIES',
    items: [
      { name: 'FRAISE BANANE', price: '48 DHS', description: 'Fraise et banane' },
      { name: 'MANGUE ANANAS', price: '48 DHS', description: 'Mangue et ananas' },
      { name: 'FRUITS ROUGES', price: '50 DHS', description: 'Mélange de fruits rouges' },
      { name: 'GREEN BOOST', price: '52 DHS', description: 'Kiwi, pomme et menthe' },
      { name: 'PROTÉINÉ', price: '55 DHS', description: 'Banane, beurre de cacahuète, lait d\'amande' },
      { name: 'HIBISCUS FRAMBOISE', price: '52 DHS', description: 'Hibiscus et framboise' },
    ]
  },
  detox: {
    title: 'DÉTOX',
    items: [
      { name: 'GREEN', price: '45 DHS', description: 'Concombre, citron, gingembre, menthe' },
      { name: 'ENERGY', price: '45 DHS', description: 'Carotte, pomme, gingembre' },
      { name: 'IMMUNITÉ', price: '45 DHS', description: 'Orange, curcuma, citron' },
      { name: 'FRAÎCHEUR', price: '45 DHS', description: 'Pastèque, menthe, citron vert' },
      { name: 'HIBISCUS & MENTHE', price: '45 DHS', description: 'Hibiscus et menthe' },
    ]
  },
  jus: {
    title: 'JUS',
    items: [
      { name: 'Jus d\'orange', price: '30 DHS', description: 'Jus d\'orange frais pressé' },
      { name: 'Jus de carotte', price: '35 DHS', description: 'Jus de carotte naturel' },
      { name: 'Jus de citron', price: '35 DHS', description: 'Jus de citron frais' },
      { name: 'Jus de concombre', price: '35 DHS', description: 'Jus de concombre rafraîchissant' },
      { name: 'Jus de banane', price: '40 DHS', description: 'Jus de banane crémeux' },
      { name: 'Jus de pomme', price: '45 DHS', description: 'Jus de pomme naturel' },
      { name: 'Jus de fraise', price: '40 DHS', description: 'Jus de fraise sucré' },
      { name: 'Jus de passion', price: '40 DHS', description: 'Jus de fruit de la passion' },
      { name: 'Avocat fruits secs', price: '60 DHS', description: 'Smoothie avocat aux fruits secs' },
      { name: 'Jus de kiwi', price: '45 DHS', description: 'Jus de kiwi vitaminé' },
      { name: 'Citronnade gingembre', price: '45 DHS', description: 'Citronnade au gingembre' },
      { name: 'Jus d\'avocat', price: '45 DHS', description: 'Jus d\'avocat crémeux' },
      { name: 'Jus d\'ananas', price: '45 DHS', description: 'Jus d\'ananas tropical' },
      { name: 'Jus de mangue', price: '45 DHS', description: 'Jus de mangue exotique' },
    ]
  },
  milkShake: {
    title: 'MILK SHAKE',
    items: [
      { name: 'MILK SHAKE OREO', price: '65 DHS', description: 'Milk shake aux biscuits Oreo' },
      { name: 'MILK SHAKE CHOCOLAT', price: '65 DHS', description: 'Milk shake au chocolat' },
      { name: 'MILK SHAKE CARAMEL', price: '65 DHS', description: 'Milk shake au caramel' },
      { name: 'MILK SHAKE KINDER', price: '65 DHS', description: 'Milk shake Kinder' },
      { name: 'MILK SHAKE SNICKERS', price: '65 DHS', description: 'Milk shake Snickers' },
      { name: 'MILK SHAKE RAFFAELLO', price: '65 DHS', description: 'Milk shake Raffaello' },
      { name: 'MILK SHAKE FERRERO', price: '65 DHS', description: 'Milk shake Ferrero' },
      { name: 'MILK SHAKE MANGUE', price: '65 DHS', description: 'Milk shake à la mangue' },
      { name: 'MILK SHAKE FRAISE', price: '65 DHS', description: 'Milk shake à la fraise' },
      { name: 'MILK SHAKE FRAMBOISE', price: '65 DHS', description: 'Milk shake à la framboise' },
      { name: 'MILK SHAKE BLUE BERRY', price: '65 DHS', description: 'Milk shake aux myrtilles' },
    ]
  },
  orangeShake: {
    title: 'ORANGE SHAKE',
    items: [
      { name: 'ORANGE SHAKE FRAISE', price: '70 DHS', description: 'Orange shake à la fraise' },
      { name: 'ORANGE SHAKE FRAMBOISE', price: '70 DHS', description: 'Orange shake à la framboise' },
      { name: 'ORANGE SHAKE MANGUE', price: '70 DHS', description: 'Orange shake à la mangue' },
      { name: 'ORANGE SHAKE BLUE BERRY', price: '70 DHS', description: 'Orange shake aux myrtilles' },
    ]
  },
  bubbleThe: {
    title: 'BUBBLE THE',
    items: [
      { name: 'THÉ NOIR CLASSIQUE', price: '45 DHS', description: 'Thé noir classique' },
      { name: 'BLACK THE MATCHA', price: '47 DHS', description: 'Thé noir matcha' },
      { name: 'VANILLE CARAMEL', price: '47 DHS', description: 'Vanille caramel' },
      { name: 'FRAISE LITCHI', price: '47 DHS', description: 'Fraise litchi' },
      { name: 'CHOCOLAT', price: '47 DHS', description: 'Bubble tea chocolat' },
      { name: 'HIBISCUS LITCHI', price: '47 DHS', description: 'Hibiscus litchi' },
      { name: 'FRUIT PASSION', price: '47 DHS', description: 'Fruit de la passion' },
      { name: 'MANGUE', price: '47 DHS', description: 'Bubble tea mangue' },
      { name: 'FRAISE', price: '47 DHS', description: 'Bubble tea fraise' },
      { name: 'PEACHE', price: '47 DHS', description: 'Bubble tea pêche' },
      { name: 'BLUEBERRY', price: '47 DHS', description: 'Bubble tea myrtille' },
      { name: 'LITCHI', price: '47 DHS', description: 'Bubble tea litchi' },
    ]
  },
  sodas: {
    title: 'SODAS & EAUX',
    items: [
      { name: 'COCA-COLA / ZERO / SPRITE / SCHWEPPES CITRON / TONIC', price: '25 DHS', description: 'Boissons gazeuses classiques' },
      { name: 'RED BULL', price: '45 DHS', description: 'Boisson énergisante' },
      { name: 'SIDI ALI 75 CL', price: '25 DHS', description: 'Eau minérale 75cl' },
      { name: 'SIDI ALI 50 CL', price: '20 DHS', description: 'Eau minérale 50cl' },
      { name: 'OULMÉS 25 CL', price: '20 DHS', description: 'Eau minérale 25cl' },
      { name: 'OULMÉS 1 L', price: '30 DHS', description: 'Eau minérale 1L' },
      { name: 'SAN PELLEGRINO 33 CL', price: '35 DHS', description: 'Eau pétillante italienne' },
      { name: 'EAU PÉTILLANTE HIBISCUS', price: '35 DHS', description: 'Eau pétillante aromatisée' },
    ]
  }
};

export const petitDejeunerBrunchData = {
  petitDejeuner: {
    title: 'PETIT-DÉJEUNER SIGNATURE LA MADELEINE',
    subtitle: '(Servis de 7h30 à 13h)',
    items: [
      { 
        name: 'Petit Déjeuner Express', 
        price: '55 DHS', 
        components: 'Boisson chaude & jus d\'orange, Corbeille de pain, beurre, confiture, Deux Mini viennoiseries',
        description: 'Un petit déjeuner express parfait pour commencer la journée avec une boisson chaude, jus d\'orange, corbeille de pain avec beurre et confiture, et deux mini viennoiseries.',
        image: '/Petitdéjeuner_Brunch/Express.png'
      },
      { 
        name: 'Continental', 
        price: '75 DHS', 
        components: 'Boisson chaude & jus d\'orange, Corbeille de pain, beurre, confiture, Omelette nature, Mini-viennoiseries, Yaourt au miel et fruits frais',
        description: 'Un petit déjeuner continental complet avec boisson chaude, jus d\'orange, corbeille de pain, omelette nature, mini-viennoiseries et yaourt au miel avec fruits frais.',
        image: '/Petitdéjeuner_Brunch/Continental.png'
      },
      { 
        name: 'Koutoubia', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus d\'orange, Harbal, Œuf au plat, Batbout, harcha, msemen, churro, Fromage blanc, Beurre & miel, Raib et fruits secs',
        description: 'Un petit déjeuner marocain traditionnel avec harbal, œuf au plat, assortiment de pains : batbout, harcha, msemen, churro, fromage blanc, beurre & miel, et raib avec fruits secs.',
        image: '/Petitdéjeuner_Brunch/Koutoubia.png'
      },
      { 
        name: 'Haouz', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus d\'orange, Barkoukch, Harcha au lait & Amlou, Pain grillé, Beurre & Olive noir, Œufs aux herbes fraîches',
        description: 'Un petit déjeuner aux saveurs du Haouz avec barkoukch, harcha au lait et amlou, pain grillé avec beurre et olive noir, et œufs aux herbes fraîches.',
        image: '/Petitdéjeuner_Brunch/Haouz.png'
      },
      { 
        name: 'Nature', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus détox, Pain complet grillé, Omelette aux herbes fraîches, Bowl de yaourt nature, granola maison et fruits frais, Verrine de graines de chia',
        description: 'Un petit déjeuner nature et équilibré avec pain complet grillé, omelette aux herbes fraîches, bowl de yaourt nature avec granola maison et fruits frais, et verrine de graines de chia.',
        image: '/Petitdéjeuner_Brunch/Nature.png'
      },
      { 
        name: 'Tangis', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus détox, Churros, Poêle œuf tomate, Mini Baghrir servi avec amlou et fruits frais, Paissar (purée de fèves et petit pois), Pain, Fromage frais, tomates confites',
        description: 'Un petit déjeuner aux saveurs de Tanger avec churros, poêle œuf tomate, mini baghrir avec amlou et fruits frais, paissar (purée de fèves et petit pois), pain, fromage frais et tomates confites.',
        image: '/Petitdéjeuner_Brunch/Tangis.png'
      }
    ]
  },
  brunchs: {
    title: 'LES BRUNCHS SIGNATURE LA MADELEINE',
    subtitle: '(Servis de 7h30 à 16h)',
    items: [
      { 
        name: 'Le Croissant Bénédictin', 
        price: '120 DHS', 
        components: 'Boisson chaude & jus d\'orange, Croissant salé artisanal, Œufs brouillés, Jambon de dinde, Cream cheese, Cake du jour, Quiche aux épinards, Yaourt & fruits frais',
        description: 'Un croissant salé artisanal garni d\'œufs brouillés, jambon de dinde et cream cheese. Accompagné d\'un cake du jour, quiche aux épinards, yaourt et fruits frais pour un brunch complet et savoureux.',
        image: '/Petitdéjeuner_Brunch/Croissant_Benidictain.png'
      },
      { 
        name: 'Brunch Soleil du Sud', 
        price: '135 DHS', 
        components: 'Boisson chaude & jus d\'orange, Bissara, Tajine de khlii, Assortiment de pains et galettes : batbout, harcha, msemen, churro, Beurre & miel, Baghrir servi avec amlou et fruits frais, Raib à l\'huile d\'argan et fruits secs',
        description: 'Un brunch aux saveurs du sud avec bissara et tajine de khlii traditionnel. Accompagné d\'un assortiment de pains et galettes : batbout, harcha, msemen, churro. Terminé par du baghrir avec amlou et un raib à l\'huile d\'argan.',
        image: '/Petitdéjeuner_Brunch/Brunch_Soleil_du_Sud.PNG'
      },
      { 
        name: '🇺🇸 La Belle Américaine', 
        price: '145 DHS', 
        components: 'Boisson chaude & jus d\'orange, Salade Cobb, Toast gratiné avec bacon halal, saucisse, œufs au plat, champignons poêlés, tomates confites et hash browns, Pancakes au sirop d\'érable, Yaourt au granola & fruits frais',
        description: 'Un brunch américain authentique avec une salade Cobb et un toast gratiné garni de bacon halal, saucisse, œufs au plat, champignons poêlés et tomates confites. Complété par des pancakes au sirop d\'érable et un yaourt au granola.',
        image: '/breakfast-americaine.jpg'
      },
      { 
        name: 'Brunch Évasion Nordique', 
        price: '145 DHS', 
        components: 'Boisson chaude & jus d\'orange frais, Tartine aux graines garnie de cream cheese, saumon fumé, guacamole maison, œufs pochés et sauce hollandaise, Quiche aux épinards, Yaourt grec accompagné de granola et de fruits frais',
        description: 'Une expérience nordique raffinée avec une tartine aux graines garnie de cream cheese et saumon fumé, accompagnée d\'œufs pochés et sauce hollandaise. Complété par une quiche aux épinards et un yaourt grec avec granola et fruits frais.',
        image: '/breakfast_nordique.jpg'
      },
      { 
        name: 'Brunch Bagel Royal', 
        price: '145 DHS', 
        components: 'Boisson chaude & jus d\'orange, Bagel aux céréales, laitue, œufs au plat ou brouillés, pastrami et sauce aïoli, Muffin, Yaourt maison, Salade de fruits frais',
        description: 'Un brunch royal avec un bagel aux céréales garni de laitue, œufs au choix, pastrami et sauce aïoli. Accompagné d\'un muffin, yaourt maison et une salade de fruits frais pour une expérience complète.',
        image: '/breakfast-bagel.jpg'
      },
      { 
        name: 'Brunch Andalou', 
        price: '145 DHS', 
        components: 'Boisson chaude & jus d\'orange, Pain grillé, Tortilla, Fromage et charcuterie, Purée de tomate aux herbes fines, Huile d\'olive & ail, Fromage blanc au thym, Salade de fruits, Cake du jour',
        description: 'Un brunch aux saveurs andalouses avec pain grillé, tortilla, fromage et charcuterie. Accompagné de purée de tomate aux herbes fines, huile d\'olive & ail, fromage blanc au thym, salade de fruits et cake du jour.',
        image: '/Petitdéjeuner_Brunch/Andalou.png'
      }
    ]
  }
};

export const gouterData = {
  formulesTeaTime: {
    title: 'FORMULES TEA TIME',
    subtitle: 'De 15h à 20h',
    items: [
      { 
        name: 'Douce Pause', 
        price: '55 DH', 
        components: 'Crêpe Sucrée ou gauffre ou pancake chocolat, Nuttela, Miel, Beurro & Miel, Caramel Bourro Salá, Jus frais ou Boisson chaude au choix'
      },
      { 
        name: 'Sweet Illusion', 
        price: '80 DH', 
        components: 'Trompe l\'oeil, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'Gourmet Break', 
        price: '65 DH', 
        components: 'Cheese Cake < Lotus, Framboise>, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'Thé & Pastilla', 
        price: '50 DH', 
        components: 'Pastilla Poulet, Boisson chaude au choix'
      },
      { 
        name: 'Saveurs Du Bled', 
        price: '40 DH', 
        components: 'Assortiment Marocain Msemen (Nature & Khlii), Harcha, Boisson chaude au choix'
      },
      { 
        name: 'Délice Salé', 
        price: '60 DH', 
        components: 'Crêpe salée <Fromage, Jambon, Poulet Champignon >, Jus frais ou Boisson chaude au choix'
      },
      { 
        name: 'Tarte Time', 
        price: '55 DH', 
        components: 'Tarte au Choix <Citron, Chocolat, Framboise, Amande >, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'Douceur Parisienne', 
        price: '60 DH', 
        components: 'Assortiment de 4 Macaron, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'Cake Time', 
        price: '65 DH', 
        components: 'Red Velvet ou Cake aux Carottes, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'ALL YOU CAN EAT', 
        price: '200 DH', 
        components: 'SUCRÉ: Mini crêpes, gaufres, pancakes, Mini cakes (red velvet, carrot cake, cheesecake, brownies), Mini tartelettes (citron, framboise, chocolat, amande), Assortiment de macarons & cookies, Fruits de saison, yaourts & confitures. SALÉ: Mini sandwichs (saumon, poulet, fromage, légumes grillés), Mini quiches & mini crêpes salées, Spécialités marocaines (briouates, mini msemen, harcha). BOISSONS À VOLONTÉ: Thé, café, chocolat chaud, Jus frais & smoothies'
      }
    ]
  }
};

export const sucresData = {
  bubbleWaffle: {
    title: 'CÔNE BUBBLE SIGNATURE',
    items: [
      { 
        name: 'UNICORN DREAM', 
        price: '90 DH', 
        components: 'Vanilla Bubble, Bubble gum gelato, Marshmallows, Strawberry syrup, M&M\'s, Multicolor sprinkles, Whipped cream, White Caprice',
        description: 'Cône bubble licorne avec M&M\'s, glace bubble gum et guimauves colorées.'
      },
      { 
        name: 'COOKIE RUSH', 
        price: '95 DH', 
        components: 'Vanilla Bubble with chocolate chips, Stracciatella gelato, Oreo biscuits, Chocolate syrup, Chocolate pearls, Whipped cream, Mikado sticks',
        description: 'Cône bubble cookies avec pépites de chocolat, glace stracciatella et biscuits Oreo.'
      },
      { 
        name: 'GOLDEN TROPIC', 
        price: '100 DH', 
        components: 'Double chocolate Bubble, Butter biscuits with chocolate chips, Butter caramel, Banoffee gelato, Whipped cream, Banana, Chocolate caprice, Hazelnut praline',
        description: 'Cône bubble tropical avec double chocolat, banane et glace banoffee.'
      },
      { 
        name: 'CRUMBLE KING', 
        price: '100 DH', 
        components: 'Vanilla Bubble, Biscuit syrup, Biscuit gelato, Chocolate caprice, Brownies, Gofretino, Whipped cream, Dark chocolate & vanilla chocolate cookies',
        description: 'Cône bubble crumble avec brownies, gofretino et chocolat noir et vanille.'
      },
      { 
        name: 'VELVET CRUNCH', 
        price: '100 DH', 
        components: 'Vanilla Bubble, Bueno gelato, Bueno choco bar, Whipped cream, Bueno praline, Gofretino Praline, Meringue, Mikado sticks',
        description: 'Cône bubble velvet avec praliné Bueno, glace Bueno et meringue.'
      },
      { 
        name: 'CHOCOBERRY', 
        price: '100 DH', 
        components: 'Vanilla Bubble, Cookie caramel crunch gelato, Oreo biscuits, Whipped cream, White hot chocolate, Fresh strawberries, White caprice',
        description: 'Cône bubble chocolat-fraise avec glace caramel crunch et chocolat chaud blanc.'
      },
      { 
        name: 'BERRY BLOOM', 
        price: '105 DH', 
        components: 'Vanilla Bubble, Milk hot chocolate, Lila gelato, Strawberries pearls, Fresh strawberries, White caprice, Lila Pause choco bar, Whipped cream',
        description: 'Cône bubble aux fruits rouges avec fraises fraîches et chocolat chaud au lait.'
      },
      { 
        name: 'CITY SWEET', 
        price: '105 DH', 
        components: 'Double chocolate Bubble, Caramelized with chocolate chips Almond, Belgium Choco Noir, Chocolate icecream, Mikado sticks, Chocolate cream, Whipped cream',
        description: 'Cône bubble city sweet avec double chocolat et amandes caramélisées.'
      },
      { 
        name: 'SWEET & SALTY CRUMBLE', 
        price: '110 DH', 
        components: 'Vanilla Bubble with pecan, Pecan, Salted caramel & pecan, Brownies cubes gelato, Mikado sticks, Butter caramel, Whipped cream',
        description: 'Cône bubble sucré-salé avec pacanes, caramel beurre et cubes de brownies.'
      }
    ]
  },
  crepes: {
    title: 'CRÊPES SIGNATURE',
    items: [
      { 
        name: 'SNICKERS', 
        price: '95 DH', 
        components: 'Crepe, Hazelnut Praline, Butter Biscuit',
        description: 'Crêpe Snickers avec praliné aux noisettes et biscuits au beurre.'
      },
      { 
        name: 'CINNAPLE', 
        price: '95 DH', 
        components: 'Crepe, Bugatsa cream, Crispy filo, Powdered sugar',
        description: 'Crêpe aux saveurs de cannelle avec crème bugatsa et filo croustillant.'
      },
      { 
        name: 'RAFFAELLO', 
        price: '95 DH', 
        components: 'Crepe, Coconut, Hazelnut, White chocolate, Raffaello choco sauce',
        description: 'Crêpe Raffaello avec chocolat blanc, sauce chocolat Raffaello, noix de coco et noisettes.'
      },
      { 
        name: 'SALTED CARAMEL BROWNIES', 
        price: '95 DH', 
        components: 'Crepe, Brownies, Walnuts, Salted caramel',
        description: 'Crêpe caramel salé avec brownies et noix.'
      },
      { 
        name: 'CINNAPLE', 
        price: '105 DH', 
        components: 'Crepe, Oreo biscuit, Hazelnut praline bueno',
        description: 'Crêpe Cinnaple avec biscuits Oreo et praliné aux noisettes Bueno.'
      },
      { 
        name: 'BANANA NUTS', 
        price: '95 DH', 
        components: 'Crepe, Banana, Butter biscuit, Hazelnut praline',
        description: 'Crêpe banane noix avec praliné aux noisettes et biscuits au beurre.'
      },
      { 
        name: 'STRAWBABY', 
        price: '105 DH', 
        components: 'Crepe, White chocolate, Fresh strawberries, Oreo biscuits, Strawberry chocolate pearls',
        description: 'Crêpe aux fraises avec chocolat blanc, fraises fraîches et perles de chocolat à la fraise.'
      },
      { 
        name: 'TWIX', 
        price: '105 DH', 
        components: 'Crepe, Milk chocolate, Miranda biscuits, Twix choco bar, Dulce de leche',
        description: 'Crêpe Twix avec chocolat au lait, biscuits Miranda et dulce de leche.'
      },
      { 
        name: 'MOSAIC', 
        price: '105 DH', 
        components: 'Crepe, White chocolate, Whipped cream, Crema Madagascar gelato, Chocolate gelato, Oreo biscuit, Premium praline',
        description: 'Crêpe mosaïque avec chocolat blanc, crème fouettée et glaces premium.'
      }
    ]
  },
  pancakes: {
    title: 'PANCAKES SIGNATURE',
    items: [
      { 
        name: 'NUTELLA', 
        price: '105 DH', 
        components: '4 Pancakes, Hazelnut praline, Caprice, Banana, Butter biscuits',
        description: 'Pancakes signature avec Nutella, praliné aux noisettes, caprice, banane et biscuits au beurre.'
      },
      { 
        name: 'CINNAMON ROLL', 
        price: '105 DH', 
        components: '4 Pancakes, Bueno choco bar, Bueno praline, Gofretino praline, Chocolate pearls',
        description: 'Pancakes cannelle avec barre chocolat Bueno, praliné Bueno et perles de chocolat.'
      },
      { 
        name: 'CHEESE CAKE', 
        price: '105 DH', 
        components: '4 Pancakes, Fresh strawberries, Cream cheese, Strawberry syrup, Whipped cream',
        description: 'Pancakes cheesecake avec fraises fraîches, fromage à la crème et sirop de fraise.'
      },
      { 
        name: 'CARAMEL CREAM', 
        price: '105 DH', 
        components: '4 Pancakes, Butter vanilla cream, Banana, Salted caramel, Caramelized almonds',
        description: 'Pancakes avec crème vanille beurre, banane, caramel salé et amandes caramélisées.'
      },
      { 
        name: 'BUENO BOMB', 
        price: '105 DH', 
        components: '4 Pancakes, Bueno choco bar, Bueno praline, Gofretino praline, Chocolate pearls',
        description: 'Explosion de saveurs Bueno avec barre chocolat, praliné et perles de chocolat.'
      },
      { 
        name: 'CEREAL', 
        price: '105 DH', 
        components: '4 Pancakes, Bitter chocolate, White chocolate, Oreo cereal, Oreo biscuit',
        description: 'Pancakes aux céréales avec chocolat noir et blanc, céréales Oreo et biscuits.'
      },
      { 
        name: 'WHITE OREO BERRY', 
        price: '105 DH', 
        components: '4 Pancakes, Butter vanilla cream, Banana, Salted caramel, Caramelized almonds',
        description: 'Pancakes aux Oreo blancs avec crème vanille beurre, banane et caramel salé.'
      },
      { 
        name: 'RED VELVET', 
        price: '105 DH', 
        components: '4 Pancakes, Red velvet cake, Cheesecake cream, Red velvet fruit sauce',
        description: 'Pancakes red velvet avec gâteau red velvet, crème cheesecake et sauce aux fruits.'
      },
      { 
        name: 'DARK CHOCOLATE', 
        price: '105 DH', 
        components: '4 Chocolate pancakes with fresh strawberries, Dark chocolate, Oreo biscuits, Nuts',
        description: 'Pancakes au chocolat noir avec fraises fraîches, chocolat noir, biscuits Oreo et noix.'
      }
    ]
  },
  puffPastry: {
    title: 'SPÉCIALITÉ PÂTE FEUILLETÉE',
    items: [
      { 
        name: 'CLASSIC WITH CREAM', 
        price: '85 MAD', 
        components: 'Pâte feuilletée, crème pâtissière',
        description: 'Pâte feuilletée classique avec crème pâtissière.'
      },
      { 
        name: 'PISTACHIO PUFF PASTRY', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, pistaches, crème',
        description: 'Pâte feuilletée aux pistaches avec crème.'
      },
      { 
        name: 'DARK CHOCOLATE PUFF PASTRY', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, chocolat noir, crème',
        description: 'Pâte feuilletée au chocolat noir avec crème.'
      },
      { 
        name: 'LOTUS SPECULOOS WITH CREAM', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, Lotus Speculoos, crème',
        description: 'Pâte feuilletée Lotus Speculoos avec crème.'
      },
      { 
        name: 'OREO WITH CREAM', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, Oreo, crème',
        description: 'Pâte feuilletée Oreo avec crème.'
      },
      { 
        name: 'BANANA PUFF PASTRY', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, banane, crème',
        description: 'Pâte feuilletée à la banane avec crème.'
      },
      { 
        name: 'PUFF PASTRY SAMPLES', 
        price: '120 MAD', 
        components: 'Assortiment de pâtes feuilletées',
        description: 'Assortiment de différentes pâtes feuilletées.'
      }
    ]
  },
  toShare: {
    title: 'À PARTAGER',
    items: [
      { 
        name: 'SPECIAL BUBBLES', 
        price: '125 MAD', 
        components: 'Bubbles spéciales à partager',
        description: 'Bubbles spéciales pour partager entre amis.'
      },
      { 
        name: 'MINI PANCAKES', 
        price: '125 MAD', 
        components: 'Mini pancakes à partager',
        description: 'Mini pancakes pour partager.'
      },
      { 
        name: 'MINI ROLLS', 
        price: '125 MAD', 
        components: 'Mini rolls à partager',
        description: 'Mini rolls pour partager.'
      },
      { 
        name: 'DELUXE MINI PANCAKES', 
        price: '125 MAD', 
        components: 'Mini pancakes deluxe à partager',
        description: 'Mini pancakes deluxe pour partager.'
      },
      { 
        name: 'ASSIETTE MIX', 
        price: '185 MAD', 
        components: 'Assiette mixte à partager',
        description: 'Assiette mixte pour partager.'
      },
      { 
        name: 'MEGA MIXING PLATE', 
        price: '240 MAD', 
        components: 'Méga assiette mixte à partager',
        description: 'Méga assiette mixte pour partager.'
      }
    ]
  },
  brookie: {
    title: 'SPÉCIALITÉ BROOKIE',
    items: [
      { 
        name: 'DARK CHOCOLATE BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie chocolat noir',
        description: 'Brookie au chocolat noir - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'WHITE CHOCOLATE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie chocolat blanc',
        description: 'Brookie au chocolat blanc - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'KIT KAT', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie Kit Kat',
        description: 'Brookie Kit Kat - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'PISTACHIO BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie pistache',
        description: 'Brookie à la pistache - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'OREO BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie Oreo',
        description: 'Brookie Oreo - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'BROOKIE LOTUS', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie Lotus',
        description: 'Brookie Lotus - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'M&M\'S BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie M&M\'s',
        description: 'Brookie M&M\'s - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'KINDER', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie Kinder',
        description: 'Brookie Kinder - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'BROOKIE RED FRUITS', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie fruits rouges',
        description: 'Brookie aux fruits rouges - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'BROWNIE BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie brownie',
        description: 'Brookie brownie - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'SPECIALE PAN BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie spéciale pan',
        description: 'Brookie spéciale pan - Petit: 95 MAD / Grand: 120 MAD.'
      }
    ]
  },
  cups: {
    title: 'COUPES',
    items: [
      { 
        name: 'HAWAIIAN BREEZE', 
        price: '90 MAD', 
        components: 'Fruits tropicaux, crème',
        description: 'Cup aux fruits tropicaux avec crème.'
      },
      { 
        name: 'BANANA SPLIT', 
        price: '80 MAD', 
        components: 'Banane, glace, chocolat',
        description: 'Banana split classique.'
      },
      { 
        name: 'AMERICANA', 
        price: '85 MAD', 
        components: 'Fruits, crème, chocolat',
        description: 'Cup Americana aux fruits.'
      },
      { 
        name: 'STRAWBERRY CAKE', 
        price: '89 MAD', 
        components: 'Fraise, gâteau, crème',
        description: 'Cup gâteau aux fraises.'
      },
      { 
        name: 'FRUIT CUPS', 
        price: '95 MAD', 
        components: 'Fruits frais, crème',
        description: 'Cup aux fruits frais.'
      },
      { 
        name: 'LOTUS FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, Lotus, crème',
        description: 'Bowl aux fruits avec Lotus.'
      },
      { 
        name: 'OREO FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, Oreo, crème',
        description: 'Bowl aux fruits avec Oreo.'
      },
      { 
        name: 'KITKAT FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, KitKat, crème',
        description: 'Bowl aux fruits avec KitKat.'
      },
      { 
        name: 'KINDAR FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, Kindar, crème',
        description: 'Bowl aux fruits avec Kindar.'
      },
      { 
        name: 'NUTELLA FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, Nutella, crème',
        description: 'Bowl aux fruits avec Nutella.'
      },
      { 
        name: 'DIET FRUIT CUP', 
        price: '80 MAD', 
        components: 'Fruits, crème légère',
        description: 'Cup aux fruits diététique.'
      },
      { 
        name: 'AVOCADO FRUIT CUP', 
        price: '95 MAD', 
        components: 'Avocat, fruits, crème',
        description: 'Cup aux fruits avec avocat.'
      },
      { 
        name: 'KIDSPOT', 
        price: '60 MAD', 
        components: 'Fruits, crème, chocolat',
        description: 'Cup spéciale enfants.'
      },
      { 
        name: 'WHITE CHOCOLAT', 
        price: '95 MAD', 
        components: 'Fruits, chocolat blanc, crème',
        description: 'Cup aux fruits avec chocolat blanc.'
      },
      { 
        name: 'FERRERO ROCHER', 
        price: '95 MAD', 
        components: 'Fruits, Ferrero Rocher, crème',
        description: 'Cup aux fruits avec Ferrero Rocher.'
      }
    ]
  },
  cakes: {
    title: 'GÂTEAUX',
    items: [
      { 
        name: 'CHOCOLATE TRUFFLE CAKE', 
        price: '85 MAD', 
        components: 'Gâteau chocolat truffe, crème',
        description: 'Gâteau au chocolat truffe avec crème.'
      },
      { 
        name: 'CARROT CAKE', 
        price: '85 MAD', 
        components: 'Gâteau carotte, crème cheese',
        description: 'Gâteau à la carotte avec crème cheese.'
      },
      { 
        name: 'CHEESECAKE CLASSIC', 
        price: '75 MAD', 
        components: 'Cheesecake classique, crème',
        description: 'Cheesecake classique avec crème.'
      },
      { 
        name: 'RED VELVET CAKE', 
        price: '85 MAD', 
        components: 'Gâteau red velvet, crème cheese',
        description: 'Gâteau red velvet avec crème cheese.'
      },
      { 
        name: 'CHEESECAKE LOTUS', 
        price: '85 MAD', 
        components: 'Cheesecake Lotus, crème',
        description: 'Cheesecake Lotus avec crème.'
      },
      { 
        name: 'CHEESECAKE COCONUT PIE', 
        price: '85 MAD', 
        components: 'Cheesecake coco, noix de coco',
        description: 'Cheesecake à la noix de coco.'
      },
      { 
        name: 'CHEESECAKE TIRAMISU', 
        price: '85 MAD', 
        components: 'Cheesecake tiramisu, café',
        description: 'Cheesecake tiramisu au café.'
      },
      { 
        name: 'CHEESECAKE PEANUT BUTTER', 
        price: '85 MAD', 
        components: 'Cheesecake beurre de cacahuète',
        description: 'Cheesecake au beurre de cacahuète.'
      },
      { 
        name: 'CHEESECAKE 3 CHOCOLATS', 
        price: '85 MAD', 
        components: 'Cheesecake 3 chocolats',
        description: 'Cheesecake aux 3 chocolats.'
      },
      { 
        name: 'CHEESECAKE PISTACHIO', 
        price: '85 MAD', 
        components: 'Cheesecake pistache',
        description: 'Cheesecake à la pistache.'
      },
      { 
        name: 'CHEESECAKE LEMON MERINGUE', 
        price: '85 MAD', 
        components: 'Cheesecake citron meringue',
        description: 'Cheesecake citron meringue.'
      }
    ]
  }
};

export const dejeunerDinerData = {
  salades: {
    title: 'SALADES FRAÎCHES',
    items: [
      { name: 'Salade Verte', price: '45 DHS', description: 'Laitue, tomate, concombre, oignon, vinaigrette maison' },
      { name: 'Salade Cobb', price: '95 DHS', description: 'Poulet, bacon halal, bleu fromage, œuf, avocat, tomate' },
      { name: 'Salade César', price: '75 DHS', description: 'Laitue romaine, parmesan, croutons, sauce César' },
      { name: 'Salade Niçoise', price: '85 DHS', description: 'Thon, œuf, haricots, tomate, olives noires' },
      { name: 'Salade Marocaine', price: '55 DHS', description: 'Tomate, concombre, oignon, menthe fraîche, coriandre' },
      { name: 'Salade Feta et Pastèque', price: '75 DHS', description: 'Feta, pastèque fraîche, raisin, menthe' },
    ]
  },
  soupes: {
    title: 'SOUPES',
    items: [
      { name: 'Harira Marocaine', price: '45 DHS', description: 'Soupe marocaine traditionnelle avec pois chiches et lentilles' },
      { name: 'Soupe à l\'Oignon', price: '55 DHS', description: 'Soupe à l\'oignon gratinée avec fromage' },
      { name: 'Soupe de Legumes', price: '50 DHS', description: 'Mélange de légumes frais de saison' },
      { name: 'Soupe de Poisson', price: '75 DHS', description: 'Soupe méditerranéenne aux fruits de mer' },
      { name: 'Soupe Chorba', price: '50 DHS', description: 'Chorba traditionnelle avec viande et pois chiches' },
    ]
  },
  sandwiches: {
    title: 'SANDWICHES & WRAPS',
    items: [
      { name: 'Sandwich Poulet Grillé', price: '65 DHS', description: 'Poulet grillé, tomate, laitue, sauce aïoli' },
      { name: 'Sandwich Kofta', price: '70 DHS', description: 'Kofta fraîchement grillée, oignon, coriandre, sauce harissa' },
      { name: 'Wrap Végétien', price: '60 DHS', description: 'Houmous, avocat, légumes grillés, fromage frais' },
      { name: 'Sandwich Saumon', price: '85 DHS', description: 'Saumon fumé, cream cheese, concombre, aneth' },
      { name: 'Pastilla Poulet', price: '75 DHS', description: 'Feuille de brick, poulet, amandes, miel, cannelle' },
    ]
  },
  pates: {
    title: 'PÂTES',
    items: [
      { name: 'Spaghetti Bolognaise', price: '85 DHS', description: 'Pâtes, sauce bolognaise, parmesan' },
      { name: 'Penne à la Crème', price: '80 DHS', description: 'Penne, crème fraîche, chamignons, bacon' },
      { name: 'Pasta Carbonara', price: '85 DHS', description: 'Spaghetti, œuf, bacon halal, fromage' },
      { name: 'Lasagne Maison', price: '95 DHS', description: 'Lasagne fait maison, sauce béchamel, fromage' },
      { name: 'Pâtes Primavera', price: '80 DHS', description: 'Pâtes, légumes frais de saison, sauce tomate légère' },
    ]
  },
  grillades: {
    title: 'GRILLADES',
    items: [
      { name: 'Brochette Poulet', price: '95 DHS', description: 'Brochette de poulet grillé, oignon, poivron' },
      { name: 'Brochette Kofta', price: '100 DHS', description: 'Kofta agneau et veau, herbes fraîches' },
      { name: 'Côtelettes d\'Agneau', price: '140 DHS', description: 'Côtelettes d\'agneau grillées, citron, herbes' },
      { name: 'Steak Frites', price: '120 DHS', description: 'Steak grillé, frites maison, sauce béarnaise' },
      { name: 'Tandoori Poulet', price: '110 DHS', description: 'Poulet mariné épices tandoori, riz, légumes' },
    ]
  },
  poisson: {
    title: 'POISSON & FRUITS DE MER',
    items: [
      { name: 'Saumon Grillé', price: '120 DHS', description: 'Saumon frais, citron, herbes, accompagnements' },
      { name: 'Brochette Crevettes', price: '115 DHS', description: 'Crevettes fraîches, ail, poivron, oignon' },
      { name: 'Dorade Royale', price: '125 DHS', description: 'Dorade entière grillée, sauce citron' },
      { name: 'Tajine Poisson', price: '110 DHS', description: 'Poisson tajine traditionnel, légumes, ras el hanout' },
      { name: 'Calamars Grillés', price: '100 DHS', description: 'Calamar entier, citron, ail, persil' },
    ]
  },
  tajines: {
    title: 'TAJINES MAROCAINS',
    items: [
      { name: 'Tajine Khlii Tomate', price: '85 DHS', description: 'Khlii traditionnel, tomate, oignon, œuf' },
      { name: 'Tajine Poulet Citron', price: '90 DHS', description: 'Poulet, citron confit, olives vertes' },
      { name: 'Tajine Agneau Pruneaux', price: '105 DHS', description: 'Agneau, pruneaux, amandes, épices' },
      { name: 'Tajine Végétarien', price: '75 DHS', description: 'Légumes de saison, pois chiches, herbes' },
      { name: 'Tajine Kefta', price: '95 DHS', description: 'Kefta, tomate, oignon, œuf, harissa' },
    ]
  },
  pizzas: {
    title: 'PIZZAS',
    items: [
      { name: 'Pizza Margherita', price: '70 DHS', description: 'Tomate, mozzarella, basilic frais' },
      { name: 'Pizza Carnivore', price: '90 DHS', description: 'Bacon halal, saucisses, viande hachée, fromage' },
      { name: 'Pizza Végétienne', price: '75 DHS', description: 'Légumes grillés, oignon, poivron, fromage' },
      { name: 'Pizza 4 Fromages', price: '85 DHS', description: 'Mozzarella, chèvre, bleu, parmesan' },
      { name: 'Pizza BBQ Poulet', price: '85 DHS', description: 'Poulet, sauce BBQ, oignon, mozzarella' },
    ]
  },
};

// Note: Additional lunch/dinner data can be expanded as needed
