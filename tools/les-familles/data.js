'use strict';
/*
 * Source data of "Qui va où" (slug les-familles).
 *
 * TAGS   : every family name that can appear in a grid (id -> label shown in the game).
 * CATS   : the honest table, written by family: ALL the words of the pool that really belong to the
 *          family, so a word that fits two families is simply listed in both. WORDS (word -> tags)
 *          is derived from it. The verifier relies on it to prove that each grid has exactly one
 *          complete split. When adding a word, check it against EVERY family below.
 * GRIDS  : 50 grids, each 4 families [tag, [3 words]]; the order is the colour/shape order in the game.
 *
 * Content to be validated by a human before publication (see docs/contenu/les-familles.md).
 */

const TAGS = {
  fruit: 'Fruits', couleur: 'Couleurs', corps: 'Le corps', ferme: 'À la ferme', transp: 'Transports',
  legume: 'Légumes', cartable: 'Dans le cartable', meuble: 'Meubles', boisson: 'Boissons', sport: 'Sports',
  instru: 'Instruments de musique', meteo: "Le temps qu'il fait", metier: 'Métiers', sauvage: 'Animaux sauvages',
  habit: 'Habits', partie: "Parties d'une maison", famille: 'La famille', arbre: 'Arbres',
  ustensile: 'Ustensiles de cuisine', insecte: 'Insectes', poisson: 'Poissons', argent: "L'argent",
  piece: 'Pièces de la maison', percu: 'Percussions', matiere: "Matières à l'école", oiseau: 'Oiseaux',
  saveur: 'Saveurs', epice: 'Pour assaisonner', cereale: 'Céréales', cuisson: 'Façons de cuire',
  feculent: 'Féculents', jour: 'Jours de la semaine', fleur: 'Fleurs', moment: 'Moments de la journée',
  astre: 'Astres', relief: 'Reliefs', eau: "Étendues d'eau", souffle: 'On souffle dedans', foot: 'Au football',
  unite: 'Unités de mesure', marche: 'Au marché', champ: 'Outils du champ', bricol: 'Outils de bricolage',
  chaussure: 'Chaussures', plante: "Parties d'une plante", vehicule: "Pièces d'un véhicule", materiel: 'Matériel de sport',
  // grids 21-50
  laitier: 'Produits laitiers', culture: 'Cultures à vendre', tissu: 'Tissus', metal: 'Métaux', planete: 'Les planètes',
  mois: 'Les mois', forme: 'Les formes', nombre: 'Les nombres', temps: 'Unités de temps', element: 'Les éléments',
  velo: 'Sur un vélo', classe: 'Dans la classe', organe: 'Dans le corps', visage: 'Le visage', cartes: 'Aux cartes',
  echecs: 'Aux échecs', jeu: 'Les jeux', nage: 'Les nages', marin: 'Dans la mer', reptile: 'Reptiles',
  toilette: 'Pour se laver', construct: 'Pour construire', coiffe: 'Sur la tête', peche: 'Pour pêcher',
  lumiere: "Pour s'éclairer", corde: 'Instruments à cordes', arbrepart: "Parties d'un arbre",
};

const CATS = {
  fruit: 'mangue banane papaye ananas goyave orange avocat citron pastèque plantain raisin datte pomme poire corossol tomate',
  couleur: 'rouge bleu vert jaune noir blanc gris violet beige rose orange turquoise doré pourpre bordeaux crème aubergine acajou ocre marron saumon argent lilas',
  corps: 'main pied tête dos cœur estomac foie',
  visage: '',
  organe: 'cœur estomac foie',
  ferme: 'vache chèvre âne cochon cheval mouton coq poule lapin brebis veau pintade dinde canard bélier agneau',
  oiseau: 'aigle perroquet coq hibou vautour poule cigogne moineau canard dinde pintade',
  sauvage: 'lion girafe zèbre éléphant crocodile gazelle singe léopard buffle aigle vautour hibou cigogne moineau serpent caméléon python',
  reptile: 'serpent caméléon python crocodile',
  insecte: 'fourmi abeille moustique termite criquet mouche papillon',
  poisson: 'thon sardine carpe tilapia silure capitaine requin dorade maquereau saumon',
  marin: 'requin baleine éponge',
  transp: 'taxi bus train moto pirogue avion camion tracteur',
  vehicule: 'moteur frein klaxon batterie roue volant phare pneu pédale bougie',
  velo: 'selle guidon chaîne sonnette pneu roue frein pédale',
  lumiere: 'lampe bougie torche lanterne ampoule phare',
  legume: 'carotte oignon chou gombo aubergine piment poireau navet courgette patate salade concombre épinard radis betterave niébé tomate ail',
  epice: 'sel poivre muscade piment oignon ail cumin cannelle curry thym basilic laurier',
  cereale: 'riz mil blé',
  feculent: 'manioc igname patate plantain riz mil blé',
  cuisson: 'frire griller bouillir',
  saveur: 'sucré salé amer',
  boisson: 'eau lait jus thé café soda limonade sirop tisane bissap cacao',
  laitier: 'lait fromage yaourt beurre crème',
  culture: 'café cacao coton arachide',
  tissu: 'coton soie velours satin',
  metal: 'fer argent plomb zinc mercure acier',
  cartable: 'cahier stylo gomme crayon règle feuille',
  classe: 'tableau craie pupitre élève maître bureau',
  matiere: 'maths dessin histoire',
  meuble: 'lit chaise armoire fauteuil étagère commode bureau',
  piece: 'salon chambre cuisine pièce grenier couloir bureau cave véranda',
  partie: 'toit mur porte fenêtre plafond',
  construct: 'brique bois sable',
  ustensile: 'marmite cuillère assiette batterie couteau tasse poêle mortier pilon calebasse plateau bol',
  toilette: 'savon éponge shampoing brosse',
  habit: 'pagne robe chemise tailleur boubou jupe short veste sandale botte basket babouche sabot crampon',
  coiffe: '',
  chaussure: 'sandale botte basket babouche sabot crampon',
  instru: 'kora flûte guitare djembé tambour balafon cymbale maracas batterie trompette saxophone sifflet trombone bongo triangle',
  percu: 'djembé tambour balafon cymbale maracas batterie bongo triangle',
  souffle: 'trompette saxophone sifflet flûte trombone',
  corde: 'kora guitare',
  sport: 'foot judo boxe natation course lutte basket volley karaté handball tir tennis rugby pétanque',
  nage: 'crawl brasse papillon dos',
  jeu: 'ludo cartes billes marelle toupie pétanque',
  cartes: 'cœur pique trèfle carreau',
  echecs: 'pion tour fou',
  foot: 'penalty tir corner sifflet but arbitre ballon gardien dribble carton buteur tribune crampon filet',
  materiel: 'raquette haltère ballon corde tapis filet',
  peche: 'filet hameçon appât canne pirogue',
  metier: 'médecin boulanger chauffeur tailleur maçon pêcheur coiffeur infirmier avocat forgeron potier menuisier gardien arbitre fromager maître pilote facteur plombier cuisinier couturier vendeur',
  marche: 'étal panier balance',
  famille: 'père oncle cousin tante frère sœur',
  arbre: 'baobab palmier manguier cocotier acajou fromager bananier bambou teck oranger',
  arbrepart: 'racine feuille',
  plante: 'racine tige graine feuille',
  fleur: 'hibiscus jasmin rose orchidée lys tulipe tournesol lilas violette',
  meteo: 'pluie vent orage brume grêle nuage soleil',
  astre: 'lune étoile soleil terre mars jupiter saturne mercure vénus uranus neptune',
  planete: 'terre mars jupiter saturne mercure vénus uranus neptune',
  element: 'feu air eau terre',
  relief: 'vallée falaise colline montagne plateau désert',
  eau: 'fleuve lac mare',
  moment: 'matin midi soir',
  jour: 'lundi mardi samedi dimanche jeudi',
  mois: 'février mars mai juin août novembre',
  temps: '',
  nombre: '',
  forme: 'cercle triangle losange rectangle ovale étoile',
  unite: 'kilo litre mètre',
  bricol: 'marteau scie tournevis mètre',
  champ: 'houe râteau faucille',
  argent: 'billet monnaie pièce',
  souffle2: '',
};
delete CATS.souffle2;

const WORDS = {};
for (const [tag, list] of Object.entries(CATS)) {
  for (const w of list.split(' ').filter(Boolean)) (WORDS[w] = WORDS[w] || []).push(tag);
}

const G = (...fams) => fams.map(([tag, ws]) => [tag, ws.split(' ')]);
const GRIDS = [
  // 1-5: four plain families, no word fits two of them
  G(['fruit', 'mangue banane papaye'], ['couleur', 'rouge bleu vert'], ['corps', 'main pied tête'], ['ferme', 'vache chèvre âne']),
  G(['transp', 'taxi bus train'], ['legume', 'carotte oignon chou'], ['cartable', 'cahier stylo gomme'], ['meuble', 'lit chaise armoire']),
  G(['boisson', 'eau lait jus'], ['sport', 'foot judo boxe'], ['instru', 'kora flûte guitare'], ['meteo', 'pluie vent orage']),
  G(['metier', 'médecin boulanger chauffeur'], ['sauvage', 'lion girafe zèbre'], ['habit', 'pagne robe chemise'], ['partie', 'toit mur porte']),
  G(['famille', 'père oncle cousin'], ['arbre', 'baobab palmier manguier'], ['ustensile', 'marmite cuillère assiette'], ['insecte', 'fourmi abeille moustique']),
  // 6-15: one word that could go elsewhere
  G(['fruit', 'ananas goyave orange'], ['couleur', 'jaune noir blanc'], ['sport', 'natation course lutte'], ['poisson', 'thon sardine carpe']),
  G(['argent', 'billet monnaie pièce'], ['piece', 'salon chambre cuisine'], ['percu', 'djembé tambour balafon'], ['matiere', 'maths dessin histoire']),
  G(['oiseau', 'aigle perroquet coq'], ['ferme', 'cochon cheval mouton'], ['boisson', 'thé café soda'], ['saveur', 'sucré salé amer']),
  G(['meuble', 'fauteuil étagère commode'], ['piece', 'grenier couloir bureau'], ['transp', 'moto pirogue avion'], ['metier', 'tailleur maçon pêcheur']),
  G(['epice', 'sel poivre muscade'], ['legume', 'gombo aubergine piment'], ['cereale', 'riz mil blé'], ['cuisson', 'frire griller bouillir']),
  G(['fleur', 'hibiscus jasmin rose'], ['couleur', 'gris violet beige'], ['moment', 'matin midi soir'], ['sauvage', 'éléphant crocodile gazelle']),
  G(['astre', 'lune étoile soleil'], ['meteo', 'brume grêle nuage'], ['relief', 'vallée falaise colline'], ['eau', 'fleuve lac mare']),
  G(['souffle', 'trompette saxophone sifflet'], ['foot', 'penalty tir corner'], ['arbre', 'cocotier acajou fromager'], ['insecte', 'termite criquet mouche']),
  G(['unite', 'kilo litre mètre'], ['bricol', 'marteau scie tournevis'], ['champ', 'houe râteau faucille'], ['marche', 'étal panier balance']),
  G(['chaussure', 'sandale botte basket'], ['sport', 'volley karaté handball'], ['legume', 'poireau navet courgette'], ['famille', 'tante frère sœur']),
  // 16-20: two or three traps, the last grids chain them
  G(['cartable', 'crayon règle feuille'], ['plante', 'racine tige graine'], ['oiseau', 'hibou vautour poule'], ['ferme', 'lapin brebis veau']),
  G(['fruit', 'citron pastèque plantain'], ['couleur', 'turquoise doré orange'], ['feculent', 'manioc igname patate'], ['sauvage', 'singe léopard buffle']),
  G(['percu', 'cymbale maracas batterie'], ['vehicule', 'moteur frein klaxon'], ['materiel', 'raquette haltère ballon'], ['foot', 'but arbitre corner']),
  G(['materiel', 'corde tapis ballon'], ['foot', 'dribble carton gardien'], ['metier', 'forgeron potier menuisier'], ['jour', 'lundi mardi samedi']),
  G(['fruit', 'raisin datte orange'], ['couleur', 'pourpre bordeaux crème'], ['fleur', 'orchidée lys rose'], ['metier', 'coiffeur infirmier avocat']),
  // 21-25: progressive blocks (more traps and rarer words)
  G(['mois', 'mars juin novembre'], ['planete', 'neptune jupiter terre'], ['metal', 'mercure plomb fer'], ['partie', 'plafond fenêtre porte']),
  G(['insecte', 'papillon mouche abeille'], ['jeu', 'marelle ludo billes'], ['nage', 'brasse crawl dos'], ['sport', 'pétanque course rugby']),
  G(['legume', 'radis carotte courgette'], ['couleur', 'aubergine argent acajou'], ['poisson', 'saumon sardine requin'], ['epice', 'curry basilic thym']),
  G(['relief', 'vallée désert montagne'], ['ustensile', 'plateau couteau mortier'], ['percu', 'triangle batterie bongo'], ['forme', 'cercle losange rectangle']),
  G(['peche', 'filet pirogue hameçon'], ['transp', 'tracteur camion taxi'], ['foot', 'penalty carton buteur'], ['chaussure', 'crampon babouche botte']),
  // 26-30: progressive blocks (more traps and rarer words)
  G(['boisson', 'tisane sirop lait'], ['culture', 'cacao café arachide'], ['echecs', 'tour pion fou'], ['element', 'feu air terre']),
  G(['arbre', 'palmier bananier oranger'], ['metier', 'maître fromager avocat'], ['fruit', 'pomme ananas tomate'], ['classe', 'craie pupitre bureau']),
  G(['vehicule', 'bougie volant moteur'], ['jour', 'lundi jeudi dimanche'], ['lumiere', 'lampe lanterne ampoule'], ['velo', 'pneu roue guidon']),
  G(['ferme', 'dinde canard âne'], ['metier', 'tailleur cuisinier facteur'], ['habit', 'jupe boubou short'], ['oiseau', 'cigogne hibou aigle']),
  G(['toilette', 'brosse savon shampoing'], ['marin', 'éponge requin baleine'], ['poisson', 'capitaine sardine tilapia'], ['couleur', 'saumon marron ocre']),
  // 31-35: progressive blocks (more traps and rarer words)
  G(['tissu', 'satin soie velours'], ['culture', 'coton cacao arachide'], ['boisson', 'lait bissap limonade'], ['laitier', 'yaourt beurre crème']),
  G(['ferme', 'bélier agneau vache'], ['cartes', 'trèfle carreau pique'], ['organe', 'cœur foie estomac'], ['oiseau', 'coq pintade moineau']),
  G(['lumiere', 'ampoule torche lampe'], ['vehicule', 'batterie phare bougie'], ['reptile', 'caméléon serpent python'], ['ustensile', 'bol pilon tasse']),
  G(['legume', 'piment tomate oignon'], ['epice', 'thym basilic cumin'], ['fruit', 'avocat poire plantain'], ['construct', 'brique sable bois']),
  G(['jeu', 'ludo cartes toupie'], ['sport', 'pétanque tennis rugby'], ['foot', 'crampon carton tribune'], ['chaussure', 'basket babouche sabot']),
  // 36-40: progressive blocks (more traps and rarer words)
  G(['mois', 'février août mai'], ['planete', 'mars uranus vénus'], ['element', 'terre eau air'], ['metal', 'mercure plomb argent']),
  G(['classe', 'élève craie bureau'], ['velo', 'selle sonnette guidon'], ['metier', 'maître chauffeur cuisinier'], ['vehicule', 'pneu pédale volant']),
  G(['poisson', 'dorade silure maquereau'], ['couleur', 'crème saumon violet'], ['laitier', 'yaourt fromage beurre'], ['fleur', 'lilas violette tournesol']),
  G(['souffle', 'sifflet flûte trombone'], ['foot', 'arbitre gardien tribune'], ['habit', 'tailleur veste pagne'], ['metier', 'vendeur avocat plombier']),
  G(['percu', 'triangle batterie djembé'], ['forme', 'rectangle ovale cercle'], ['vehicule', 'phare volant bougie'], ['velo', 'pédale pneu chaîne']),
  // 41-45: progressive blocks (more traps and rarer words)
  G(['laitier', 'lait beurre fromage'], ['couleur', 'acajou crème marron'], ['legume', 'aubergine concombre chou'], ['arbre', 'oranger palmier teck']),
  G(['epice', 'oignon ail laurier'], ['relief', 'plateau désert colline'], ['ustensile', 'mortier cuillère calebasse'], ['legume', 'épinard radis salade']),
  G(['piece', 'bureau véranda cave'], ['classe', 'maître tableau pupitre'], ['metier', 'gardien arbitre facteur'], ['foot', 'crampon sifflet filet']),
  G(['fleur', 'rose lilas violette'], ['couleur', 'acajou noir bleu'], ['metal', 'argent plomb zinc'], ['planete', 'mercure neptune saturne']),
  G(['relief', 'plateau montagne colline'], ['ustensile', 'calebasse pilon poêle'], ['vehicule', 'roue pneu batterie'], ['velo', 'chaîne guidon selle']),
  // 46-50: progressive blocks (more traps and rarer words)
  G(['foot', 'gardien filet arbitre'], ['metier', 'fromager tailleur facteur'], ['arbre', 'bambou baobab oranger'], ['peche', 'appât canne hameçon']),
  G(['legume', 'tomate oignon ail'], ['epice', 'thym curry poivre'], ['fruit', 'citron mangue corossol'], ['metier', 'avocat chauffeur fromager']),
  G(['fleur', 'lilas rose tulipe'], ['couleur', 'aubergine argent jaune'], ['legume', 'patate niébé épinard'], ['metal', 'acier plomb fer']),
  G(['velo', 'guidon sonnette chaîne'], ['epice', 'ail piment cannelle'], ['legume', 'betterave concombre chou'], ['vehicule', 'pneu frein phare']),
  G(['sport', 'tennis rugby natation'], ['foot', 'gardien arbitre tir'], ['habit', 'robe short veste'], ['metier', 'tailleur pilote couturier']),
];

module.exports = { TAGS, CATS, WORDS, GRIDS };
