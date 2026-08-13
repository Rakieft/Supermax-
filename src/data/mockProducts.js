export const categories = [
  'Epicerie',
  'Boissons',
  'Produits frais',
  'Hygiene',
  'Entretien',
  'Produits laitiers',
  'Surgeles',
  'Snacks',
]

const imageBase = 'https://images.unsplash.com/'

export const products = [
  { id: 1, name: 'Riz long grain 10 lb', category: 'Epicerie', price: 1250, oldPrice: 1450, discount: 14, stock: 25, image: `${imageBase}photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80`, description: 'Riz long grain ideal pour les repas familiaux, vendu en sac de 10 lb.', unit: 'Sac 10 lb' },
  { id: 2, name: 'Huile vegetale 1 gallon', category: 'Epicerie', price: 980, oldPrice: 1120, discount: 13, stock: 18, image: `${imageBase}photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80`, description: 'Huile vegetale polyvalente pour cuisson quotidienne et friture.', unit: '1 gallon' },
  { id: 3, name: 'Spaghetti premium 500 g', category: 'Epicerie', price: 185, oldPrice: null, discount: 0, stock: 42, image: `${imageBase}photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=900&q=80`, description: 'Pates spaghetti de qualite, rapides a preparer.', unit: '500 g' },
  { id: 4, name: 'Haricots rouges secs 2 lb', category: 'Epicerie', price: 420, oldPrice: 500, discount: 16, stock: 12, image: `${imageBase}photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80`, description: 'Haricots rouges secs selectionnes pour riz colle et plats traditionnels.', unit: '2 lb' },
  { id: 5, name: 'Jus tropical 1 L', category: 'Boissons', price: 210, oldPrice: 260, discount: 19, stock: 31, image: `${imageBase}photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=900&q=80`, description: 'Boisson tropicale rafraichissante, parfaite pour le petit-dejeuner.', unit: '1 L' },
  { id: 6, name: 'Eau purifiee pack 12', category: 'Boissons', price: 360, oldPrice: null, discount: 0, stock: 55, image: `${imageBase}photo-1559839914-17aae19cec71?auto=format&fit=crop&w=900&q=80`, description: 'Pack de bouteilles d eau purifiee pour la maison ou le bureau.', unit: '12 bouteilles' },
  { id: 7, name: 'Lait entier 1 L', category: 'Produits laitiers', price: 240, oldPrice: 280, discount: 14, stock: 20, image: `${imageBase}photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=80`, description: 'Lait entier pasteurise, riche et onctueux.', unit: '1 L' },
  { id: 8, name: 'Yaourt vanille pack 6', category: 'Produits laitiers', price: 390, oldPrice: null, discount: 0, stock: 14, image: `${imageBase}photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80`, description: 'Yaourts individuels a la vanille pour collations et desserts.', unit: '6 unites' },
  { id: 9, name: 'Tomates fraiches 1 lb', category: 'Produits frais', price: 175, oldPrice: null, discount: 0, stock: 35, image: `${imageBase}photo-1546470427-e5ac89f5c8cf?auto=format&fit=crop&w=900&q=80`, description: 'Tomates fraiches selectionnees pour salades, sauces et plats mijotes.', unit: '1 lb' },
  { id: 10, name: 'Bananes mures', category: 'Produits frais', price: 150, oldPrice: 185, discount: 19, stock: 46, image: `${imageBase}photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80`, description: 'Bananes mures, sucrees et pretes a consommer.', unit: 'Main' },
  { id: 11, name: 'Poulet surgele 5 lb', category: 'Surgeles', price: 1350, oldPrice: 1525, discount: 11, stock: 10, image: `${imageBase}photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=80`, description: 'Poulet surgele emballe, pratique pour repas familiaux.', unit: '5 lb' },
  { id: 12, name: 'Legumes surgeles mix', category: 'Surgeles', price: 325, oldPrice: null, discount: 0, stock: 24, image: `${imageBase}photo-1589985270958-061d10efbbca?auto=format&fit=crop&w=900&q=80`, description: 'Melange de legumes surgeles pret pour cuisson rapide.', unit: '750 g' },
  { id: 13, name: 'Savon antiseptique pack 3', category: 'Hygiene', price: 295, oldPrice: 350, discount: 16, stock: 33, image: `${imageBase}photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=900&q=80`, description: 'Savons antiseptiques pour une hygiene quotidienne fiable.', unit: 'Pack 3' },
  { id: 14, name: 'Dentifrice fraicheur', category: 'Hygiene', price: 210, oldPrice: null, discount: 0, stock: 28, image: `${imageBase}photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=900&q=80`, description: 'Dentifrice familial pour dents propres et haleine fraiche.', unit: '125 ml' },
  { id: 15, name: 'Detergent lessive 2 kg', category: 'Entretien', price: 620, oldPrice: 720, discount: 14, stock: 17, image: `${imageBase}photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=900&q=80`, description: 'Detergent efficace pour linge propre et parfum durable.', unit: '2 kg' },
  { id: 16, name: 'Nettoyant multi-surfaces', category: 'Entretien', price: 260, oldPrice: null, discount: 0, stock: 22, image: `${imageBase}photo-1563453392212-326f5e854473?auto=format&fit=crop&w=900&q=80`, description: 'Nettoyant pratique pour cuisine, salle de bain et surfaces courantes.', unit: '750 ml' },
  { id: 17, name: 'Chips salees format familial', category: 'Snacks', price: 285, oldPrice: 335, discount: 15, stock: 26, image: `${imageBase}photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80`, description: 'Chips croustillantes pour partager en famille.', unit: 'Grand format' },
  { id: 18, name: 'Biscuits au beurre', category: 'Snacks', price: 190, oldPrice: null, discount: 0, stock: 39, image: `${imageBase}photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80`, description: 'Biscuits au beurre croquants pour cafe, lunch ou collation.', unit: 'Paquet' },
  { id: 19, name: 'Cafe moulu haitien', category: 'Epicerie', price: 540, oldPrice: 625, discount: 14, stock: 16, image: `${imageBase}photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80`, description: 'Cafe moulu inspire des saveurs haitiennes, intense et aromatique.', unit: '250 g' },
  { id: 20, name: 'Sucre blanc 5 lb', category: 'Epicerie', price: 375, oldPrice: null, discount: 0, stock: 44, image: `${imageBase}photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80`, description: 'Sucre blanc pour cuisine, boissons et patisserie.', unit: '5 lb' },
  { id: 21, name: 'Fromage cheddar tranche', category: 'Produits laitiers', price: 460, oldPrice: 520, discount: 12, stock: 13, image: `${imageBase}photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=80`, description: 'Fromage cheddar tranche pour sandwichs et repas rapides.', unit: '250 g' },
  { id: 22, name: 'Oeufs frais douzaine', category: 'Produits frais', price: 480, oldPrice: null, discount: 0, stock: 21, image: `${imageBase}photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=900&q=80`, description: 'Douzaine d oeufs frais pour petit-dejeuner et cuisine.', unit: '12 unites' },
  { id: 23, name: 'Papier toilette pack 12', category: 'Hygiene', price: 690, oldPrice: 780, discount: 12, stock: 19, image: `${imageBase}photo-1584556812952-905ffd0c611a?auto=format&fit=crop&w=900&q=80`, description: 'Papier toilette doux et resistant en format familial.', unit: 'Pack 12' },
  { id: 24, name: 'Boisson gazeuse cola 2 L', category: 'Boissons', price: 230, oldPrice: 270, discount: 15, stock: 37, image: `${imageBase}photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=900&q=80`, description: 'Boisson gazeuse cola en format 2 L pour repas et receptions.', unit: '2 L' },
]

export const getProductById = (id) => products.find((product) => product.id === Number(id))
export const promotedProducts = products.filter((product) => product.discount > 0).slice(0, 8)
export const popularProducts = products.slice(0, 8)
