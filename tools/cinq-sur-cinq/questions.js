'use strict';
/*
 * Source of the 250 questions of "Carton Plein" (slug cinq-sur-cinq): 50 levels x 5 questions (levels 1-20 are frozen, see niveaux-1-20.json).
 * Edit here, then run `node tools/cinq-sur-cinq/build.js` (rewrites the data block of the game
 * and docs/contenu/cinq-sur-cinq.md). a = right answer, w = three wrong ones,
 * c = certainty of the author: 3 = certain, 2 = very sure but worth a quick check.
 */
const L = (theme, qs) => ({ theme, qs });
const Q = (q, a, w, c) => ({ q, a, w, c: c || 3 });

module.exports = [
  L('Les bases', [
    Q('Combien de joueurs une équipe aligne-t-elle sur le terrain, gardien compris ?', '11', ['9', '10', '12']),
    Q('Qui peut toucher le ballon à la main dans sa surface de réparation, pendant le jeu ?', 'Le gardien', ['Le capitaine', 'Le défenseur central', 'L’attaquant']),
    Q('Combien de minutes dure un match, sans prolongation ni temps additionnel ?', '90', ['70', '80', '100']),
    Q('Combien de minutes dure une mi-temps ?', '45', ['30', '40', '60']),
    Q('Quel carton signifie l’expulsion immédiate d’un joueur ?', 'Le rouge', ['Le jaune', 'Le blanc', 'Le noir'])
  ]),
  L('Sur le terrain', [
    Q('À quelle distance du but est tiré un penalty ?', '11 mètres', ['7 mètres', '9 mètres', '14 mètres']),
    Q('Où se joue le coup d’envoi d’un match ?', 'Au centre du terrain', ['Dans la surface de réparation', 'Sur la ligne de touche', 'Près du poteau de corner']),
    Q('Quand le ballon sort sur le côté du terrain, comment le remet-on en jeu ?', 'Par une touche, à la main', ['Par un penalty', 'Par un corner', 'Par un coup de pied de but']),
    Q('Comment appelle-t-on trois buts marqués par un même joueur dans un match ?', 'Un triplé (hat-trick)', ['Un doublé', 'Un quadruplé', 'Un grand chelem']),
    Q('Que porte le capitaine d’une équipe au bras ?', 'Un brassard', ['Un bracelet rouge', 'Un ruban blanc', 'Un filet'])
  ]),
  L('Premiers mondiaux', [
    Q('Quel pays a organisé et gagné la toute première Coupe du monde, en 1930 ?', 'L’Uruguay', ['Le Brésil', 'L’Argentine', 'La France']),
    Q('Combien d’équipes ont joué la première Coupe du monde, en 1930 ?', '13', ['8', '24', '32'], 2),
    Q('Quel fut le premier pays africain à jouer une Coupe du monde, en 1934 ?', 'L’Égypte', ['Le Cameroun', 'Le Ghana', 'L’Algérie']),
    Q('Quel pays a gagné la Coupe du monde en 1934, puis de nouveau en 1938 ?', 'L’Italie', ['Le Brésil', 'L’Uruguay', 'L’Angleterre']),
    Q('Quel nom portait le trophée de la Coupe du monde jusqu’en 1970 ?', 'Coupe Jules-Rimet', ['Coupe Pelé', 'Coupe Henri-Delaunay', 'Coupe des Nations'])
  ]),
  L('Les débuts de la CAN', [
    Q('Quel pays a gagné la toute première Coupe d’Afrique des Nations, en 1957 ?', 'L’Égypte', ['Le Ghana', 'Le Nigeria', 'Le Maroc']),
    Q('Quel pays a gagné la CAN en 1963 puis en 1965 ?', 'Le Ghana', ['Le Cameroun', 'La Tunisie', 'Le Sénégal']),
    Q('Quel pays a gagné la CAN 1970, jouée chez lui ?', 'Le Soudan', ['Le Ghana', 'L’Égypte', 'La Guinée']),
    Q('Quel pays a gagné la CAN 1972, jouée au Cameroun ?', 'Le Congo (Brazzaville)', ['Le Mali', 'Le Nigeria', 'L’Algérie']),
    Q('Quel pays a accueilli la toute première CAN, en 1957 ?', 'Le Soudan', ['Le Maroc', 'Le Nigeria', 'La Côte d’Ivoire'])
  ]),
  L('Arbitre et sanctions', [
    Q('Que siffle l’arbitre après un hors-jeu ?', 'Un coup franc indirect', ['Un penalty', 'Un corner', 'Une touche']),
    Q('Que se passe-t-il quand un joueur reçoit deux cartons jaunes dans le même match ?', 'Il est expulsé', ['Il continue de jouer', 'Il est remplacé par l’arbitre', 'Son équipe perd 1 but']),
    Q('Combien de minutes dure chaque période de prolongation ?', '15', ['5', '10', '20']),
    Q('Combien de tirs tire chaque équipe au début d’une séance de tirs au but ?', '5', ['3', '7', '11']),
    Q('Combien de joueurs une équipe doit-elle avoir au minimum pour que le match continue ?', '7', ['4', '9', '10'], 2)
  ]),
  L('Surnoms de sélections', [
    Q('Quelle sélection est surnommée « les Lions Indomptables » ?', 'Le Cameroun', ['Le Sénégal', 'Le Maroc', 'Le Nigeria']),
    Q('Quelle sélection est surnommée « les Éléphants » ?', 'La Côte d’Ivoire', ['Le Ghana', 'Le Mali', 'Le Gabon']),
    Q('Quelle sélection est surnommée « les Lions de la Teranga » ?', 'Le Sénégal', ['Le Cameroun', 'La Guinée', 'Le Togo']),
    Q('Quelle sélection est surnommée « les Pharaons » ?', 'L’Égypte', ['La Tunisie', 'Le Soudan', 'La Libye']),
    Q('Quelle sélection est surnommée « les Super Eagles » ?', 'Le Nigeria', ['Le Ghana', 'Le Bénin', 'Le Congo'])
  ]),
  L('Mondiaux 1950-1970', [
    Q('Dans quelle ville se trouve le célèbre stade du Maracanã ?', 'Rio de Janeiro', ['São Paulo', 'Brasilia', 'Buenos Aires']),
    Q('Quel pays a gagné la Coupe du monde 1966, jouée chez lui ?', 'L’Angleterre', ['L’Italie', 'Le Brésil', 'La France']),
    Q('À quel âge Pelé a-t-il marqué en finale de la Coupe du monde 1958 ?', '17 ans', ['21 ans', '25 ans', '30 ans']),
    Q('Quel pays a gardé définitivement le trophée Jules-Rimet après sa victoire de 1970 ?', 'Le Brésil', ['L’Italie', 'L’Uruguay', 'L’Angleterre']),
    Q('Combien de buts le Français Just Fontaine a-t-il marqués à la Coupe du monde 1958 ?', '13', ['7', '9', '20'])
  ]),
  L('Records et légendes', [
    Q('Quel Camerounais est devenu en 1994 le plus vieux buteur de l’histoire de la Coupe du monde ?', 'Roger Milla', ['Samuel Eto’o', 'Thomas N’Kono', 'Rigobert Song'], 2),
    Q('Quel joueur brésilien est célèbre pour avoir gagné trois Coupes du monde (1958, 1962, 1970) ?', 'Pelé', ['Garrincha', 'Zico', 'Romário']),
    Q('Quel joueur portugais, né au Mozambique, fut meilleur buteur de la Coupe du monde 1966 ?', 'Eusébio', ['Cristiano Ronaldo', 'Luís Figo', 'Pauleta']),
    Q('Qui a reçu le tout premier Ballon d’or, en 1956 ?', 'Stanley Matthews', ['Pelé', 'Lev Yachine', 'Johan Cruyff']),
    Q('Quel gardien de but a reçu le Ballon d’or en 1963 ?', 'Lev Yachine', ['Gianluigi Buffon', 'Gordon Banks', 'Sepp Maier'])
  ]),
  L('Stades et clubs d’Europe', [
    Q('Dans quelle ville se trouve le stade Santiago-Bernabéu ?', 'Madrid', ['Barcelone', 'Séville', 'Valence']),
    Q('Quel club joue à Old Trafford ?', 'Manchester United', ['Liverpool', 'Arsenal', 'Chelsea']),
    Q('Quel club joue à Anfield ?', 'Liverpool', ['Manchester United', 'Tottenham', 'Chelsea']),
    Q('Dans quelle ville se trouve le stade Vélodrome ?', 'Marseille', ['Lyon', 'Lille', 'Bordeaux']),
    Q('Quel club a gagné les cinq premières Coupes d’Europe des clubs champions (1956 à 1960) ?', 'Le Real Madrid', ['Le FC Barcelone', 'Le Milan AC', 'Le Bayern Munich'])
  ]),
  L('CAN 1968-1986', [
    Q('Quel pays a gagné la CAN en 1968 puis en 1974 (alors appelé Congo-Kinshasa puis Zaïre) ?', 'La RD Congo', ['Le Congo (Brazzaville)', 'La Zambie', 'Le Gabon']),
    Q('Quel pays a gagné la CAN 1976 ?', 'Le Maroc', ['La Tunisie', 'L’Algérie', 'Le Sénégal']),
    Q('Quel pays a gagné la CAN 1980, jouée chez lui à Lagos ?', 'Le Nigeria', ['Le Ghana', 'Le Cameroun', 'L’Égypte']),
    Q('Quel pays a gagné la CAN 1984, jouée en Côte d’Ivoire ?', 'Le Cameroun', ['La Côte d’Ivoire', 'Le Sénégal', 'Le Mali']),
    Q('Quel pays a gagné la CAN 1986, jouée chez lui ?', 'L’Égypte', ['Le Maroc', 'La Tunisie', 'Le Soudan'])
  ]),
  L('Règles : cas particuliers', [
    Q('Quel autre nom donne-t-on au penalty ?', 'Coup de pied de réparation', ['Coup de pied de but', 'Coup de pied de coin', 'Coup franc indirect']),
    Q('Un défenseur passe volontairement le ballon du pied à son gardien. Que ne peut pas faire le gardien ?', 'Le prendre à la main', ['Le dégager du pied', 'Le passer de la tête', 'Courir avec le ballon']),
    Q('Le ballon sort derrière la ligne de but, touché en dernier par un défenseur. Que siffle l’arbitre ?', 'Un corner', ['Un penalty', 'Une touche', 'Un coup de pied de but']),
    Q('Le ballon sort derrière la ligne de but, touché en dernier par un attaquant. Que siffle l’arbitre ?', 'Un coup de pied de but', ['Un corner', 'Un penalty', 'Un coup franc direct']),
    Q('À quelle distance minimale du ballon doit se tenir le mur lors d’un coup franc ?', '9,15 mètres', ['3 mètres', '5 mètres', '20 mètres'])
  ]),
  L('Légendes du ballon', [
    Q('Quel est le vrai nom de Pelé ?', 'Edson Arantes do Nascimento', ['Diego Armando Maradona', 'Manuel dos Santos', 'Arthur Antunes Coimbra']),
    Q('Quel Allemand surnommé « le Kaiser » a gagné la Coupe du monde comme joueur puis comme entraîneur ?', 'Franz Beckenbauer', ['Gerd Müller', 'Jürgen Klinsmann', 'Lothar Matthäus']),
    Q('En 1995, quel Africain a reçu le Ballon d’or ?', 'George Weah', ['Roger Milla', 'Abedi Pelé', 'Samuel Eto’o']),
    Q('Avec quel club italien Diego Maradona a-t-il gagné deux titres de champion, en 1987 et 1990 ?', 'Naples', ['Milan', 'Turin', 'Rome']),
    Q('Combien de Ballons d’or Michel Platini a-t-il gagnés, de 1983 à 1985 ?', '3', ['1', '2', '5'])
  ]),
  L('Mondiaux 1974-1998', [
    Q('Quel pays a gagné la Coupe du monde 1978, jouée chez lui ?', 'L’Argentine', ['Le Brésil', 'Les Pays-Bas', 'L’Italie']),
    Q('Quel pays a gagné la Coupe du monde 1982, jouée en Espagne ?', 'L’Italie', ['La France', 'Le Brésil', 'L’Angleterre']),
    Q('Quel pays a organisé la Coupe du monde en 1970 et de nouveau en 1986 ?', 'Le Mexique', ['Le Brésil', 'L’Espagne', 'L’Argentine']),
    Q('Quel pays a organisé la Coupe du monde 1994 ?', 'Les États-Unis', ['Le Japon', 'Le Mexique', 'L’Afrique du Sud']),
    Q('Quel joueur a marqué deux buts de la tête en finale de la Coupe du monde 1998 ?', 'Zinédine Zidane', ['Thierry Henry', 'Ronaldo', 'Michel Platini'])
  ]),
  L('Clubs d’Afrique', [
    Q('Quel club guinéen a gagné trois fois la Coupe d’Afrique des clubs champions dans les années 1970 ?', 'Hafia FC', ['Étoile du Sahel', 'Canon de Yaoundé', 'Asante Kotoko'], 2),
    Q('Dans quelle ville de RD Congo joue le club TP Mazembe ?', 'Lubumbashi', ['Kinshasa', 'Goma', 'Kisangani']),
    Q('Dans quelle ville joue l’Espérance sportive, grand club tunisien ?', 'Tunis', ['Alger', 'Casablanca', 'Tripoli']),
    Q('Dans quelle ville se trouvent Al Ahly et Zamalek, deux grands clubs rivaux ?', 'Le Caire', ['Alexandrie', 'Khartoum', 'Tunis']),
    Q('Dans quelle ville joue l’ASEC Mimosas, grand club ivoirien ?', 'Abidjan', ['Accra', 'Dakar', 'Bamako'])
  ]),
  L('Surnoms de sélections 2', [
    Q('Quelle sélection est surnommée « les Fennecs » ?', 'L’Algérie', ['Le Maroc', 'La Tunisie', 'La Libye']),
    Q('Quelle sélection est surnommée « les Aigles de Carthage » ?', 'La Tunisie', ['Le Mali', 'Le Maroc', 'L’Algérie']),
    Q('Quelle sélection est surnommée « les Lions de l’Atlas » ?', 'Le Maroc', ['Le Cameroun', 'Le Sénégal', 'La Guinée']),
    Q('Quelle sélection est surnommée « les Black Stars » ?', 'Le Ghana', ['Le Nigeria', 'Le Togo', 'Le Gabon']),
    Q('Quelle sélection est surnommée « les Étalons » ?', 'Le Burkina Faso', ['Le Mali', 'Le Niger', 'La Guinée'])
  ]),
  L('Europe : sélections et clubs', [
    Q('Quel pays a gagné l’Euro 1984, joué chez lui, avec Michel Platini ?', 'La France', ['L’Espagne', 'L’Italie', 'Le Portugal']),
    Q('Quel pays a gagné l’Euro 1992 ?', 'Le Danemark', ['La Suède', 'Les Pays-Bas', 'La France']),
    Q('Quel club français a gagné la Ligue des champions en 1993 ?', 'L’Olympique de Marseille', ['Le Paris Saint-Germain', 'L’AS Monaco', 'Lyon']),
    Q('Quel pays a créé la surprise en gagnant l’Euro 2004 ?', 'La Grèce', ['Le Portugal', 'La Suisse', 'La Pologne']),
    Q('Quel Algérien a marqué du talon en finale de la Coupe d’Europe 1987 avec Porto ?', 'Rabah Madjer', ['Roger Milla', 'Abedi Pelé', 'Salif Keita'], 2)
  ]),
  L('Histoire du football', [
    Q('En quelle année ont été fixées les premières règles modernes du football, en Angleterre ?', '1863', ['1763', '1913', '1953']),
    Q('Dans quelle ville a été fondée la FIFA en 1904 ?', 'Paris', ['Londres', 'Zurich', 'Rome']),
    Q('Quel magazine a créé le Ballon d’or ?', 'France Football', ['Onze Mondial', 'Paris Match', 'Le Monde']),
    Q('Combien d’équipes ont joué la Coupe du monde 1998, pour la première fois à ce nombre ?', '32', ['16', '24', '48']),
    Q('Quels pays ont organisé ensemble la Coupe du monde 2002 ?', 'Le Japon et la Corée du Sud', ['La Chine et le Japon', 'L’Espagne et le Portugal', 'Les États-Unis et le Mexique'])
  ]),
  L('CAN 1990-2012', [
    Q('Quel pays a gagné la CAN 1990, jouée chez lui ?', 'L’Algérie', ['Le Nigeria', 'Le Maroc', 'La Tunisie']),
    Q('Quel pays a gagné sa première CAN en 1992, jouée au Sénégal ?', 'La Côte d’Ivoire', ['Le Ghana', 'Le Sénégal', 'Le Cameroun']),
    Q('Quel pays a gagné la CAN 1996, jouée chez lui ?', 'L’Afrique du Sud', ['Le Nigeria', 'L’Égypte', 'Le Ghana']),
    Q('Quel pays a gagné la CAN en 2000 puis en 2002 ?', 'Le Cameroun', ['L’Égypte', 'Le Sénégal', 'Le Mali']),
    Q('Quel pays a gagné la CAN 2012, jouée au Gabon et en Guinée équatoriale ?', 'La Zambie', ['Le Ghana', 'Le Gabon', 'Le Mali'])
  ]),
  L('L’Afrique au Mondial', [
    Q('Quelle équipe africaine a remporté la première victoire africaine en Coupe du monde, en 1978 ?', 'La Tunisie', ['Le Maroc', 'L’Algérie', 'Le Zaïre'], 2),
    Q('En 1990, quelle équipe africaine a atteint les quarts de finale de la Coupe du monde ?', 'Le Cameroun', ['Le Nigeria', 'L’Algérie', 'Le Maroc']),
    Q('Quel joueur a marqué le seul but du match d’ouverture de la Coupe du monde 2002, pour le Sénégal ?', 'Papa Bouba Diop', ['El Hadji Diouf', 'Henri Camara', 'Khalilou Fadiga'], 2),
    Q('Quel pays a organisé en 2010 la première Coupe du monde sur le sol africain ?', 'L’Afrique du Sud', ['Le Maroc', 'L’Égypte', 'Le Nigeria']),
    Q('Quel pays africain a gagné l’or olympique de football en 1996, à Atlanta ?', 'Le Nigeria', ['Le Ghana', 'Le Cameroun', 'Le Maroc'])
  ]),
  L('La grande finale', [
    Q('Quel joueur a marqué trois buts en finale de la Coupe du monde 1966 ?', 'Geoff Hurst', ['Bobby Charlton', 'Eusébio', 'Franz Beckenbauer']),
    Q('Quel pays a gagné la Coupe du monde 1950, au Brésil ?', 'L’Uruguay', ['Le Brésil', 'L’Argentine', 'L’Italie']),
    Q('Quel pays a gagné la Coupe du monde 1954, en Suisse ?', 'L’Allemagne de l’Ouest', ['L’Italie', 'L’Uruguay', 'Le Brésil']),
    Q('De quelle nationalité était Jules Rimet, le président de la FIFA qui a donné son nom au trophée ?', 'Français', ['Anglais', 'Brésilien', 'Suisse']),
    Q('Quel pays africain a gagné l’or olympique de football en 2000, à Sydney ?', 'Le Cameroun', ['Le Nigeria', 'Le Ghana', 'Le Sénégal'])
  ])
  ,
  L('Couleurs des maillots', [
    Q('Quelle couleur domine le maillot domicile du Brésil ?', 'Le jaune', ['Le bleu', 'Le vert', 'Le rouge'], 2),
    Q('Quelle couleur domine le maillot des Pays-Bas ?', 'L’orange', ['Le rouge', 'Le bleu', 'Le vert'], 2),
    Q('Quelle couleur domine le maillot domicile du Maroc ?', 'Le rouge', ['Le bleu', 'Le jaune', 'Le noir'], 2),
    Q('Quelle couleur domine le maillot domicile du Cameroun ?', 'Le vert', ['Le bleu', 'Le noir', 'Le violet'], 2),
    Q('Quelle couleur domine le maillot domicile de la Côte d’Ivoire ?', 'L’orange', ['Le bleu', 'Le rouge', 'Le jaune'], 2)
  ]),
  L('Buts et points', [
    Q('Quelle est la largeur d’un but de football ?', '7,32 mètres', ['5,50 mètres', '6,40 mètres', '8,00 mètres']),
    Q('Quelle est la hauteur d’un but de football ?', '2,44 mètres', ['2,00 mètres', '2,20 mètres', '2,70 mètres']),
    Q('Combien de points rapporte une victoire dans la plupart des championnats ?', '3', ['1', '2', '4']),
    Q('Combien de points rapporte un match nul dans la plupart des championnats ?', '1', ['0', '2', '3']),
    Q('Combien de joueurs de champ une équipe aligne-t-elle, sans compter le gardien ?', '10', ['9', '11', '12'])
  ]),
  L('Surnoms de clubs', [
    Q('Quel club anglais est surnommé « les Gunners » ?', 'Arsenal', ['Chelsea', 'Tottenham', 'Everton']),
    Q('Quel club anglais est surnommé « les Red Devils » ?', 'Manchester United', ['Liverpool', 'Manchester City', 'Arsenal']),
    Q('Quel club espagnol est surnommé « les Merengues » ?', 'Le Real Madrid', ['Le FC Barcelone', 'L’Atlético Madrid', 'Le FC Séville']),
    Q('Quel club italien est surnommé « la Vieille Dame » ?', 'La Juventus', ['L’AC Milan', 'L’Inter Milan', 'Naples']),
    Q('Quel club espagnol est surnommé « les Blaugrana » ?', 'Le FC Barcelone', ['Le Real Madrid', 'Valence', 'Le FC Séville'])
  ]),
  L('Pays hôtes du Mondial', [
    Q('Quel pays a organisé la Coupe du monde 1990 ?', 'L’Italie', ['L’Espagne', 'Les États-Unis', 'L’Angleterre']),
    Q('Quel pays a organisé la Coupe du monde 1998 ?', 'La France', ['L’Italie', 'L’Allemagne', 'Le Brésil']),
    Q('Quel pays a organisé la Coupe du monde 2006 ?', 'L’Allemagne', ['La France', 'L’Italie', 'Le Japon']),
    Q('Quel pays a organisé la Coupe du monde 2014 ?', 'Le Brésil', ['L’Argentine', 'Le Mexique', 'L’Afrique du Sud']),
    Q('Quel pays a organisé la Coupe du monde 2018 ?', 'La Russie', ['L’Ukraine', 'La Pologne', 'La Turquie'])
  ]),
  L('Stades d’Afrique', [
    Q('Dans quelle ville se trouve le stade Mohammed-V, au Maroc ?', 'Casablanca', ['Marrakech', 'Tanger', 'Agadir']),
    Q('Dans quelle ville se trouve le stade Soccer City, qui a accueilli la finale du Mondial 2010 ?', 'Johannesbourg', ['Le Cap', 'Durban', 'Pretoria']),
    Q('Dans quelle ville se trouve le stade Léopold-Sédar-Senghor ?', 'Dakar', ['Abidjan', 'Bamako', 'Conakry']),
    Q('Dans quelle ville se trouve le stade du 26-Mars ?', 'Bamako', ['Dakar', 'Niamey', 'Ouagadougou']),
    Q('Dans quelle ville se trouve le stade du 5-Juillet-1962 ?', 'Alger', ['Oran', 'Tunis', 'Rabat'])
  ]),
  L('Champions du monde', [
    Q('Quel pays a gagné la Coupe du monde 1974, jouée chez lui ?', 'L’Allemagne de l’Ouest', ['Les Pays-Bas', 'Le Brésil', 'L’Italie']),
    Q('Quel pays a gagné la Coupe du monde 1986 avec Diego Maradona ?', 'L’Argentine', ['La Belgique', 'L’Allemagne de l’Ouest', 'Le Brésil']),
    Q('Quel pays a gagné la Coupe du monde 1994, jouée aux États-Unis ?', 'Le Brésil', ['L’Italie', 'La Suède', 'L’Argentine']),
    Q('Quel pays a gagné la Coupe du monde 2006 ?', 'L’Italie', ['La France', 'L’Allemagne', 'Le Portugal']),
    Q('Quel pays a gagné la Coupe du monde 2010, en Afrique du Sud ?', 'L’Espagne', ['Les Pays-Bas', 'L’Allemagne', 'L’Uruguay'])
  ]),
  L('Légendes du monde', [
    Q('Quel Néerlandais est la grande figure du « football total » des années 1970 ?', 'Johan Cruyff', ['Marco van Basten', 'Dennis Bergkamp', 'Ruud Gullit']),
    Q('Quel Argentin a marqué le but dit « de la main de Dieu », en 1986 ?', 'Diego Maradona', ['Mario Kempes', 'Gabriel Batistuta', 'Daniel Passarella']),
    Q('Quel attaquant brésilien était surnommé « le Phénomène » ?', 'Ronaldo', ['Romário', 'Zico', 'Kaká']),
    Q('Quel attaquant allemand était surnommé « le Bombardier » ?', 'Gerd Müller', ['Miroslav Klose', 'Rudi Völler', 'Karl-Heinz Rummenigge']),
    Q('Quel Français a reçu le Ballon d’or en 1998 ?', 'Zinédine Zidane', ['Thierry Henry', 'Didier Deschamps', 'Lilian Thuram'])
  ]),
  L('Stades d’Europe', [
    Q('Dans quelle ville se trouve le stade Camp Nou ?', 'Barcelone', ['Madrid', 'Valence', 'Séville']),
    Q('Dans quelle ville se trouve le stade San Siro ?', 'Milan', ['Rome', 'Turin', 'Naples']),
    Q('Dans quelle ville se trouve l’Allianz Arena, le stade du Bayern ?', 'Munich', ['Berlin', 'Hambourg', 'Dortmund']),
    Q('Dans quelle ville se trouve le Parc des Princes ?', 'Paris', ['Lyon', 'Marseille', 'Lille']),
    Q('Quel club joue à Stamford Bridge ?', 'Chelsea', ['Arsenal', 'Tottenham', 'West Ham'])
  ]),
  L('CAN 1982-2004', [
    Q('Quel pays a gagné la CAN 1982, jouée en Libye ?', 'Le Ghana', ['La Libye', 'L’Égypte', 'Le Cameroun']),
    Q('Quel pays a gagné la CAN 1988, jouée au Maroc ?', 'Le Cameroun', ['Le Nigeria', 'Le Maroc', 'L’Algérie']),
    Q('Quel pays a gagné la CAN 1994, jouée en Tunisie ?', 'Le Nigeria', ['La Zambie', 'La Tunisie', 'Le Mali']),
    Q('Quel pays a gagné la CAN 1998, jouée au Burkina Faso ?', 'L’Égypte', ['L’Afrique du Sud', 'Le Burkina Faso', 'Le Ghana']),
    Q('Quel pays a gagné la CAN 2004, jouée chez lui ?', 'La Tunisie', ['Le Maroc', 'Le Nigeria', 'Le Cameroun'])
  ]),
  L('Règles utiles', [
    Q('Que signifie le sigle VAR ?', 'Assistance vidéo à l’arbitrage', ['Vérification automatique des règles', 'Variante d’arbitrage rapide', 'Vision aérienne de l’arbitre']),
    Q('Comment appelle-t-on un but marqué par un joueur dans son propre but ?', 'Un but contre son camp', ['Un but en or', 'Un but d’honneur', 'Un but refusé']),
    Q('Comment départage-t-on deux équipes à égalité après la prolongation, en match à élimination directe ?', 'Par des tirs au but', ['Au tirage au sort', 'Au nombre de corners', 'Au nombre de cartons']),
    Q('Peut-on marquer un but directement sur un corner ?', 'Oui, le but est valable', ['Non, un autre joueur doit le toucher', 'Non, sauf en prolongation', 'Oui, mais il compte demi-but']),
    Q('Un joueur est expulsé. Son équipe peut-elle le remplacer ?', 'Non, elle joue à un joueur de moins', ['Oui, tout de suite', 'Oui, au bout de 10 minutes', 'Oui, à la mi-temps'])
  ]),
  L('Légendes d’Afrique', [
    Q('Quel Ghanéen a gagné la Ligue des champions 1993 avec l’Olympique de Marseille ?', 'Abedi Pelé', ['Asamoah Gyan', 'Michael Essien', 'Tony Yeboah']),
    Q('Quel Ivoirien a égalisé, puis marqué le tir au but décisif, en finale de la Ligue des champions 2012 ?', 'Didier Drogba', ['Yaya Touré', 'Salomon Kalou', 'Gervinho']),
    Q('Quel attaquant camerounais a gagné la Ligue des champions avec Barcelone, puis avec l’Inter Milan ?', 'Samuel Eto’o', ['Roger Milla', 'Patrick Mboma', 'Rigobert Song']),
    Q('Quel milieu nigérian, grand dribbleur, a joué au Paris Saint-Germain ?', 'Jay-Jay Okocha', ['Nwankwo Kanu', 'Taribo West', 'Finidi George']),
    Q('Avec quel club italien George Weah a-t-il gagné le championnat en 1996 et en 1999 ?', 'L’AC Milan', ['La Juventus', 'L’Inter Milan', 'La Roma'], 2)
  ]),
  L('Clubs d’Afrique 2', [
    Q('Dans quelle ville joue l’Étoile sportive du Sahel ?', 'Sousse', ['Sfax', 'Tunis', 'Bizerte']),
    Q('Dans quelle ville joue l’Asante Kotoko, grand club ghanéen ?', 'Kumasi', ['Accra', 'Tamale', 'Takoradi']),
    Q('Dans quelle ville joue l’Enyimba, grand club nigérian ?', 'Aba', ['Lagos', 'Kano', 'Enugu'], 2),
    Q('Dans quelle ville joue le Mamelodi Sundowns ?', 'Pretoria', ['Johannesbourg', 'Le Cap', 'Durban'], 2),
    Q('Dans quelle ville joue le Stade malien, grand club du Mali ?', 'Bamako', ['Dakar', 'Ségou', 'Kayes'])
  ]),
  L('Ligue des champions', [
    Q('Quel club anglais a gagné la Ligue des champions 1999 avec deux buts dans les arrêts de jeu ?', 'Manchester United', ['Liverpool', 'Arsenal', 'Chelsea']),
    Q('Quel club a gagné la Ligue des champions 2005, après avoir été mené 3-0 à la mi-temps de la finale ?', 'Liverpool', ['Chelsea', 'Arsenal', 'Manchester United']),
    Q('Quel club portugais a gagné la Ligue des champions 2004 ?', 'Le FC Porto', ['Benfica', 'Le Sporting', 'Braga']),
    Q('Quel club italien a gagné la Ligue des champions 2007 ?', 'L’AC Milan', ['L’Inter Milan', 'La Juventus', 'La Roma']),
    Q('Quel club allemand a gagné la Ligue des champions 2001, aux tirs au but ?', 'Le Bayern Munich', ['Le Borussia Dortmund', 'Le Bayer Leverkusen', 'Schalke 04'])
  ]),
  L('Les Bleus', [
    Q('Qui était le capitaine de l’équipe de France championne du monde en 1998 ?', 'Didier Deschamps', ['Zinédine Zidane', 'Marcel Desailly', 'Laurent Blanc']),
    Q('Quel défenseur a marqué les deux buts de la France en demi-finale du Mondial 1998 ?', 'Lilian Thuram', ['Marcel Desailly', 'Laurent Blanc', 'Bixente Lizarazu']),
    Q('Quel joueur a marqué le but en or de la France en finale de l’Euro 2000 ?', 'David Trezeguet', ['Thierry Henry', 'Sylvain Wiltord', 'Zinédine Zidane']),
    Q('Combien de buts Michel Platini a-t-il marqués à l’Euro 1984 ?', '9', ['5', '7', '12']),
    Q('Qui était le gardien de but titulaire de la France championne du monde en 1998 ?', 'Fabien Barthez', ['Bernard Lama', 'Grégory Coupet', 'Ulrich Ramé'])
  ]),
  L('Les Euros', [
    Q('Quel pays a gagné l’Euro 1976, avec un penalty « à la Panenka » ?', 'La Tchécoslovaquie', ['La Yougoslavie', 'L’Allemagne de l’Ouest', 'Les Pays-Bas']),
    Q('Quel pays a gagné l’Euro 1988, avec une volée de Marco van Basten en finale ?', 'Les Pays-Bas', ['L’URSS', 'L’Allemagne de l’Ouest', 'L’Italie']),
    Q('Quel pays a gagné l’Euro 1996, joué en Angleterre ?', 'L’Allemagne', ['L’Angleterre', 'La République tchèque', 'La France']),
    Q('Quel pays a gagné l’Euro 2000, organisé par la Belgique et les Pays-Bas ?', 'La France', ['L’Italie', 'L’Espagne', 'Le Portugal']),
    Q('Quel pays a gagné l’Euro 2016, joué en France ?', 'Le Portugal', ['La France', 'L’Allemagne', 'L’Italie'])
  ]),
  L('D’où viennent-ils ?', [
    Q('De quel pays vient le milieu Michael Essien, ancien joueur de Chelsea ?', 'Du Ghana', ['Du Nigeria', 'Du Cameroun', 'Du Sénégal']),
    Q('De quel pays vient Emmanuel Adebayor, ancien attaquant d’Arsenal ?', 'Du Togo', ['Du Bénin', 'Du Ghana', 'Du Gabon']),
    Q('De quel pays vient le milieu Seydou Keïta, ancien joueur du FC Barcelone ?', 'Du Mali', ['De Guinée', 'Du Burkina Faso', 'Du Niger'], 2),
    Q('De quel pays vient Nwankwo Kanu, ancien joueur d’Arsenal ?', 'Du Nigeria', ['Du Ghana', 'Du Cameroun', 'Du Bénin']),
    Q('De quel pays vient l’attaquant Mohamed Salah ?', 'D’Égypte', ['Du Maroc', 'D’Algérie', 'De Tunisie'])
  ]),
  L('Surnoms de sélections 3', [
    Q('Quelle sélection africaine est surnommée « les Léopards » ?', 'La RD Congo', ['Le Gabon', 'Le Togo', 'Le Bénin']),
    Q('Quelle sélection africaine est surnommée « les Diables rouges » ?', 'Le Congo (Brazzaville)', ['La RD Congo', 'Le Gabon', 'Le Burundi']),
    Q('Quelle sélection est surnommée « les Bafana Bafana » ?', 'L’Afrique du Sud', ['Le Zimbabwe', 'La Namibie', 'Le Botswana']),
    Q('Quelle sélection africaine est surnommée « les Éperviers » ?', 'Le Togo', ['Le Bénin', 'Le Niger', 'Le Tchad']),
    Q('Quelle sélection africaine est surnommée « les Panthères » ?', 'Le Gabon', ['Le Cameroun', 'Le Congo (Brazzaville)', 'La Guinée équatoriale'], 2)
  ]),
  L('Or olympique', [
    Q('Quel pays a gagné l’or olympique de football en 1984, à Los Angeles ?', 'La France', ['Le Brésil', 'L’Italie', 'La Yougoslavie']),
    Q('Quel pays a gagné l’or olympique de football en 1992, à Barcelone ?', 'L’Espagne', ['La Pologne', 'Le Ghana', 'L’Italie']),
    Q('Quel pays a gagné l’or olympique de football en 2004, à Athènes ?', 'L’Argentine', ['L’Italie', 'Le Paraguay', 'Le Brésil']),
    Q('Quel pays a gagné l’or olympique de football en 2012, à Londres ?', 'Le Mexique', ['Le Brésil', 'La Corée du Sud', 'L’Espagne']),
    Q('Quel pays a gagné l’or olympique de football en 2016, à Rio ?', 'Le Brésil', ['L’Allemagne', 'Le Nigeria', 'La Colombie'])
  ]),
  L('CAN 2006-2019', [
    Q('Quel pays a gagné trois CAN de suite, en 2006, 2008 et 2010 ?', 'L’Égypte', ['Le Cameroun', 'Le Ghana', 'La Tunisie']),
    Q('Quel pays a gagné la CAN 2013, jouée en Afrique du Sud ?', 'Le Nigeria', ['Le Burkina Faso', 'Le Mali', 'Le Ghana']),
    Q('Quel pays a gagné la CAN 2015, aux tirs au but contre le Ghana ?', 'La Côte d’Ivoire', ['Le Mali', 'Le Cameroun', 'La Guinée']),
    Q('Quel pays a gagné la CAN 2017, jouée au Gabon ?', 'Le Cameroun', ['L’Égypte', 'Le Burkina Faso', 'Le Ghana']),
    Q('Quel pays a gagné la CAN 2019, jouée en Égypte ?', 'L’Algérie', ['Le Sénégal', 'Le Nigeria', 'Madagascar'])
  ]),
  L('Les entraîneurs', [
    Q('Quel entraîneur a mené la France au titre mondial en 1998 ?', 'Aimé Jacquet', ['Michel Hidalgo', 'Roger Lemerre', 'Raymond Domenech']),
    Q('Quel entraîneur a mené l’Italie au titre mondial en 2006 ?', 'Marcello Lippi', ['Arrigo Sacchi', 'Fabio Capello', 'Carlo Ancelotti']),
    Q('Quel entraîneur a mené le Brésil au titre mondial en 1970 ?', 'Mário Zagallo', ['Telê Santana', 'Luiz Felipe Scolari', 'Carlos Alberto Parreira'], 2),
    Q('Quel entraîneur français a mené le Cameroun à la CAN 1988 ?', 'Claude Le Roy', ['Henri Michel', 'Hervé Renard', 'Philippe Troussier'], 2),
    Q('Quel entraîneur français a mené la Zambie à la CAN 2012 ?', 'Hervé Renard', ['Claude Le Roy', 'Henri Michel', 'Bruno Metsu'])
  ]),
  L('Clubs français', [
    Q('Quel club français est surnommé « les Girondins » ?', 'Bordeaux', ['Nantes', 'Toulouse', 'Montpellier']),
    Q('Quel club français est surnommé « les Sang et Or » ?', 'Lens', ['Lille', 'Rennes', 'Metz']),
    Q('Quel club français est surnommé « les Canaris » ?', 'Nantes', ['Lorient', 'Rennes', 'Brest']),
    Q('Quel club français joue au stade Geoffroy-Guichard ?', 'Saint-Étienne', ['Lyon', 'Marseille', 'Lens']),
    Q('Quel club français joue au stade de la Meinau ?', 'Strasbourg', ['Metz', 'Nancy', 'Reims'])
  ]),
  L('Amérique du Sud', [
    Q('Quel club argentin joue à la Bombonera ?', 'Boca Juniors', ['River Plate', 'Independiente', 'San Lorenzo']),
    Q('Avec quel club brésilien Pelé a-t-il passé presque toute sa carrière ?', 'Santos', ['Flamengo', 'Corinthians', 'Palmeiras']),
    Q('Dans quel pays se trouve le stade Azteca, où se sont jouées les finales de 1970 et 1986 ?', 'Au Mexique', ['Au Brésil', 'En Argentine', 'Aux États-Unis']),
    Q('Quelle sélection est surnommée « l’Albiceleste » ?', 'L’Argentine', ['L’Uruguay', 'Le Paraguay', 'Le Chili']),
    Q('Quelle sélection est surnommée « la Canarinha » ?', 'Le Brésil', ['La Colombie', 'Le Pérou', 'L’Équateur'])
  ]),
  L('Clubs d’Europe 2', [
    Q('Quel club italien est surnommé « les Rossoneri » ?', 'L’AC Milan', ['L’Inter Milan', 'La Juventus', 'Naples']),
    Q('Quel club italien est surnommé « les Nerazzurri » ?', 'L’Inter Milan', ['L’AC Milan', 'La Roma', 'La Juventus']),
    Q('Quel club allemand est surnommé « les Bavarois » ?', 'Le Bayern Munich', ['Le Borussia Dortmund', 'Schalke 04', 'Le Bayer Leverkusen']),
    Q('Quel club espagnol joue au stade Mestalla ?', 'Valence', ['Séville', 'Villarreal', 'Bilbao']),
    Q('Quel club espagnol joue au stade Sánchez-Pizjuán ?', 'Le FC Séville', ['Le Betis Séville', 'Valence', 'L’Atlético Madrid'])
  ]),
  L('Chiffres et dates', [
    Q('Tous les combien d’années la Coupe du monde a-t-elle lieu ?', 'Tous les 4 ans', ['Tous les 2 ans', 'Tous les 3 ans', 'Tous les 5 ans']),
    Q('Combien d’équipes y a-t-il dans un groupe de la phase de poules d’une Coupe du monde ?', '4', ['3', '5', '6']),
    Q('En quelle année la France a-t-elle gagné sa première Coupe du monde ?', '1998', ['1984', '1990', '2002']),
    Q('En quelle année le Brésil a-t-il gagné sa première Coupe du monde ?', '1958', ['1950', '1962', '1970']),
    Q('En quelle année l’Espagne a-t-elle gagné sa première Coupe du monde ?', '2010', ['1982', '2006', '2014'])
  ]),
  L('Hôtes de la CAN', [
    Q('Quel pays a accueilli la CAN 2002, gagnée par le Cameroun ?', 'Le Mali', ['Le Sénégal', 'Le Burkina Faso', 'La Guinée']),
    Q('Quel pays a accueilli la CAN 2008 ?', 'Le Ghana', ['Le Nigeria', 'La Tunisie', 'Le Mali']),
    Q('Quel pays a accueilli la CAN 2010 ?', 'L’Angola', ['L’Afrique du Sud', 'La Zambie', 'Le Mozambique']),
    Q('Quel pays a accueilli la CAN 2015 ?', 'La Guinée équatoriale', ['Le Gabon', 'Le Maroc', 'Le Cameroun']),
    Q('Quel pays a accueilli la CAN 2017 ?', 'Le Gabon', ['La Guinée équatoriale', 'Le Congo (Brazzaville)', 'Le Cameroun'])
  ]),
  L('Ballon d’or', [
    Q('Qui a reçu le Ballon d’or en 1993 ?', 'Roberto Baggio', ['Paolo Maldini', 'Romário', 'Hristo Stoïtchkov']),
    Q('Qui a reçu le Ballon d’or en 1999 ?', 'Rivaldo', ['Zinédine Zidane', 'Thierry Henry', 'Luís Figo']),
    Q('Qui a reçu le Ballon d’or en 2000 ?', 'Luís Figo', ['Rivaldo', 'Zinédine Zidane', 'Andriy Shevchenko']),
    Q('Quel défenseur italien a reçu le Ballon d’or en 2006 ?', 'Fabio Cannavaro', ['Paolo Maldini', 'Alessandro Nesta', 'Gianluigi Buffon']),
    Q('Qui a reçu le Ballon d’or en 2007 ?', 'Kaká', ['Ronaldinho', 'Cristiano Ronaldo', 'Lionel Messi'])
  ]),
  L('Surnoms de sélections 4', [
    Q('Quelle sélection africaine est surnommée « les Écureuils » ?', 'Le Bénin', ['Le Togo', 'Le Niger', 'Le Burkina Faso']),
    Q('Quelle sélection africaine est surnommée « les Chipolopolo » ?', 'La Zambie', ['Le Malawi', 'Le Zimbabwe', 'Le Mozambique']),
    Q('Quelle sélection africaine est surnommée « les Requins bleus » ?', 'Le Cap-Vert', ['Les Comores', 'Madagascar', 'Maurice'], 2),
    Q('Quelle sélection africaine est surnommée « les Palancas Negras » ?', 'L’Angola', ['Le Mozambique', 'La Namibie', 'La Zambie'], 2),
    Q('Quelle sélection africaine est surnommée « les Barea » ?', 'Madagascar', ['Les Comores', 'Maurice', 'Les Seychelles'], 2)
  ]),
  L('L’Afrique au Mondial 2', [
    Q('Quelle équipe africaine a battu l’Allemagne de l’Ouest 2-1 à la Coupe du monde 1982 ?', 'L’Algérie', ['Le Cameroun', 'Le Maroc', 'La Tunisie']),
    Q('Quelle équipe africaine a battu l’Argentine, championne du monde, au match d’ouverture de 1990 ?', 'Le Cameroun', ['Le Nigeria', 'Le Maroc', 'L’Égypte']),
    Q('Quelle équipe africaine a battu l’Espagne 3-2 à la Coupe du monde 1998 ?', 'Le Nigeria', ['Le Cameroun', 'Le Maroc', 'La Tunisie']),
    Q('Quelle équipe africaine a atteint les quarts de finale de la Coupe du monde 2010 ?', 'Le Ghana', ['La Côte d’Ivoire', 'Le Cameroun', 'L’Algérie']),
    Q('Quel pays africain a terminé en tête de son groupe au Mondial 1986, une première pour l’Afrique ?', 'Le Maroc', ['L’Algérie', 'Le Cameroun', 'Le Nigeria'], 2)
  ]),
  L('Finales mémorables', [
    Q('Quel Italien a raté le dernier tir au but de la finale de la Coupe du monde 1994 ?', 'Roberto Baggio', ['Paolo Maldini', 'Gianfranco Zola', 'Alessandro Costacurta']),
    Q('Quelle équipe a battu le Brésil 7-1 en demi-finale de la Coupe du monde 2014 ?', 'L’Allemagne', ['L’Argentine', 'Les Pays-Bas', 'La France']),
    Q('Quel Italien a reçu un coup de tête de Zinédine Zidane en finale de la Coupe du monde 2006 ?', 'Marco Materazzi', ['Gennaro Gattuso', 'Fabio Cannavaro', 'Andrea Pirlo']),
    Q('Quel pays a perdu la finale de la Coupe du monde 2018 face à la France ?', 'La Croatie', ['La Belgique', 'L’Angleterre', 'Le Brésil']),
    Q('Quel pays a battu l’Argentine en finale de la Coupe du monde 1990 ?', 'L’Allemagne de l’Ouest', ['L’Italie', 'Le Brésil', 'Les Pays-Bas'])
  ]),
  L('Sommet final', [
    Q('Quelle équipe a perdu les finales de la Coupe du monde 1974, 1978 et 2010 ?', 'Les Pays-Bas', ['La Hongrie', 'La Suède', 'La Tchécoslovaquie']),
    Q('Quel pays est devenu en 1958 le premier à gagner la Coupe du monde hors de son continent ?', 'Le Brésil', ['L’Uruguay', 'L’Italie', 'L’Allemagne de l’Ouest'], 2),
    Q('Quel attaquant allemand a marqué le but en or de la finale de l’Euro 1996 ?', 'Oliver Bierhoff', ['Jürgen Klinsmann', 'Matthias Sammer', 'Andreas Möller']),
    Q('Quel pays a perdu la finale de la première Coupe du monde, en 1930 ?', 'L’Argentine', ['Le Brésil', 'Le Chili', 'La Yougoslavie']),
    Q('Quel pays a perdu la finale de la Coupe du monde 1998 contre la France ?', 'Le Brésil', ['L’Italie', 'La Croatie', 'Les Pays-Bas'])
  ])
];
