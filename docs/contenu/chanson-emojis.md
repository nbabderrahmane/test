# Fredonne (`chanson-emojis`) : contenu

**À valider par un humain avant publication.** Les 90 titres des niveaux 21 à 50 sont en plus **à valider par l'équipe locale** (colonne « Statut »).

> **Part de l'Afrique et du Maghreb.** Sur 150 titres, 20 sont d'artistes africains ou maghrébins (13 %), dont 10 d'Afrique francophone, du Maghreb ou d'artistes français d'origine africaine directe (Premier Gaou, Magic in the Air, Soul Makossa, 7 Seconds, Aïcha, Ya Rayah, A Vava Inouva, Yéké Yéké, Dimanche à Bamako, Saga Africa). C'est mieux que les 4 titres sur 60 de la première version, mais c'est encore peu pour le public visé : le modèle qui a écrit cette liste ne connaît pas assez de titres africains francophones avec une certitude complète, et il n'a pas voulu remplir avec du douteux. Pour les niveaux 21 à 50, il a écarté les artistes qu'il sait entourés d'une controverse grave et les titres aux paroles sensibles (à vérifier par l'équipe). **Les titres africains et maghrébins doivent être complétés et validés par une équipe locale** (la plupart des succès congolais, ivoiriens récents, sénégalais, marocains et tunisiens manquent).

Source unique : `tools/chanson-emojis/devinettes.json`. Ce fichier est généré par `node tools/chanson-emojis/build.js`.

Règles suivies : titres et noms d'artistes seulement (ni paroles, ni pochette, ni extrait) ; les emojis évoquent le titre ; seuls des emojis anciens et courants sont utilisés (pas de séquence composée, pas de drapeau, pas de teinte de peau) ; rien d'explicite, de violent, de politique ou de religieux. La « certitude » est mon propre degré de confiance sur le titre, l'artiste et la date ; elle ne remplace pas la vérification humaine.

Chaque niveau compte 3 devinettes dans l'ordre ci-dessous. Les 3 mauvaises réponses de chaque devinette sont tirées au sort (graine) parmi les autres titres du même groupe (A ou M) qui ne sont pas dans le même niveau. Quand la décennie est discutable, l'indice ne montre que l'artiste. Un leurre n'est jamais un titre que les mêmes emojis évoquent aussi : deux devinettes qui partagent un emoji, et les paires listées dans `exclusions.json`, s'excluent l'une l'autre.

## Répartition

- Niveaux 1 à 20 (60 titres) : inchangés depuis la première version. Niveaux 21 à 50 (90 titres) : ajoutés, la difficulté monte par les titres plus anciens, les emojis plus abstraits et les artistes moins connus.
- Groupe A (titres africains ou francophones) : 89. Groupe M (succès mondiaux) : 61.
- Artistes africains ou maghrébins (20) : Magic in the Air, Premier Gaou, Pata Pata, Soul Makossa, Sodade, 7 Seconds, Aïcha, Calm Down, Saga Africa, Essence, Dimanche à Bamako, Love Nwantiti, Yéké Yéké, Rush, Malaika, Johnny, Sweet Mother, Petit Pays, Ya Rayah, A Vava Inouva. Maghreb : Aïcha, Ya Rayah, A Vava Inouva.
- Niveaux 21 à 50 : 14 titres africains ou maghrébins, un tous les deux niveaux (niveaux impairs de 21 à 47).
- Par décennie : 1940 : 3 · 1950 : 6 · 1960 : 24 · 1970 : 31 · 1980 : 20 · 1990 : 14 · 2000 : 12 · 2010 : 35 · 2020 : 5.
- À signaler pour la revue (niveaux 1 à 20, non modifiés) : plusieurs titres de Michael Jackson (Thriller, Heal the World), artiste visé par des accusations graves ; l'équipe pourra préférer les remplacer.

## Devinettes

| Niv. | N° | Emojis | Titre | Artiste | Année | Décennie affichée (indice) | Pays / région | Certitude | Statut | Remarque |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 💃 💃 🎶 | Alors on danse | Stromae | 2009 | (non affichée) | Belgique, très écouté en Afrique francophone | Très élevée | revu une fois | Sortie fin 2009 : décennie à la limite, non affichée dans l'indice. |
| 1 | 2 | 👨 ❓ 👶 | Papaoutai | Stromae | 2013 | années 2010 | Belgique, très écouté en Afrique francophone | Très élevée | revu une fois |  |
| 1 | 3 | 😊 🎉 | Happy | Pharrell Williams | 2013 | années 2010 | États-Unis | Très élevée | revu une fois |  |
| 2 | 1 | 🌳 🚶 🚗 | Les Champs-Élysées | Joe Dassin | 1969 | années 60 | France | Très élevée | revu une fois |  |
| 2 | 2 | 🌹 👓 | La Vie en rose | Édith Piaf | 1947 | années 40 | France | Très élevée | revu une fois |  |
| 2 | 3 | 👋 📞 | Hello | Adele | 2015 | années 2010 | Royaume-Uni | Très élevée | revu une fois |  |
| 3 | 1 | 🎩 ✨ 💨 | Magic in the Air | Magic System | 2014 | années 2010 | Côte d'Ivoire | Très élevée | revu une fois | Avec Chawki ; le titre seul est affiché. |
| 3 | 2 | 🔝 👨 😵 | Premier Gaou | Magic System | 2002 | (non affichée) | Côte d'Ivoire | Élevée | revu une fois | Titre et artiste sûrs ; décennie discutable (1999 en Côte d'Ivoire, succès en 2002) : non affichée dans l'indice. |
| 3 | 3 | ❄️ 👸 🎶 | Let It Go | Idina Menzel | 2013 | années 2010 | États-Unis (film d'animation) | Très élevée | revu une fois | Version du film ; le titre en français est « Libérée, délivrée ». |
| 4 | 1 | 🔚 💃 | Dernière danse | Indila | 2013 | années 2010 | France, très écouté en Afrique francophone | Très élevée | revu une fois |  |
| 4 | 2 | 🙋 🎁 | Je veux | Zaz | 2010 | années 2010 | France | Très élevée | revu une fois |  |
| 4 | 3 | ☔ 🌂 | Umbrella | Rihanna | 2007 | années 2000 | Barbade | Très élevée | revu une fois | Avec Jay-Z ; seule Rihanna est affichée. |
| 5 | 1 | 🙅 😌 | Non, je ne regrette rien | Édith Piaf | 1960 | années 60 | France | Très élevée | revu une fois |  |
| 5 | 2 | 🐾 🐾 🎶 | Pata Pata | Miriam Makeba | 1967 | (non affichée) | Afrique du Sud | Élevée | revu une fois | Titre et artiste sûrs ; décennie discutable (enregistrée en 1957, succès mondial en 1967) : non affichée dans l'indice. |
| 5 | 3 | 🎆 🎇 | Firework | Katy Perry | 2010 | années 2010 | États-Unis | Très élevée | revu une fois |  |
| 6 | 1 | 👶 🎶 | Bambino | Dalida | 1956 | années 50 | France (née en Égypte) | Très élevée | revu une fois |  |
| 6 | 2 | 🌟 👏 👍 | Formidable | Stromae | 2013 | années 2010 | Belgique, très écouté en Afrique francophone | Très élevée | revu une fois |  |
| 6 | 3 | 😱 🌙 🎃 | Thriller | Michael Jackson | 1982 | années 80 | États-Unis | Très élevée | revu une fois |  |
| 7 | 1 | 🚫 🚶 😢 | Ne me quitte pas | Jacques Brel | 1959 | années 50 | Belgique | Très élevée | revu une fois |  |
| 7 | 2 | 👨 🚕 | Joe le taxi | Vanessa Paradis | 1987 | années 80 | France | Très élevée | revu une fois |  |
| 7 | 3 | 💃 👑 | Dancing Queen | ABBA | 1976 | années 70 | Suède | Très élevée | revu une fois |  |
| 8 | 1 | 🔁 ⏰ 📅 | Comme d'habitude | Claude François | 1967 | années 60 | France | Très élevée | revu une fois |  |
| 8 | 2 | 🎷 💃 🌴 | Soul Makossa | Manu Dibango | 1972 | années 70 | Cameroun | Très élevée | revu une fois |  |
| 8 | 3 | 🔢 ⭐ 🌌 | Counting Stars | OneRepublic | 2013 | années 2010 | États-Unis | Très élevée | revu une fois |  |
| 9 | 1 | ✈️ 🌍 🎒 | Voyage, voyage | Desireless | 1986 | années 80 | France | Très élevée | revu une fois |  |
| 9 | 2 | 😢 💭 🌊 ⛵ | Sodade | Cesária Évora | 1992 | années 90 | Cap-Vert | Très élevée | revu une fois |  |
| 9 | 3 | 🐴 💃 😎 | Gangnam Style | PSY | 2012 | années 2010 | Corée du Sud | Très élevée | revu une fois |  |
| 10 | 1 | 🎨 ✏️ 🏠 | La Bohème | Charles Aznavour | 1965 | années 60 | France (origine arménienne) | Très élevée | revu une fois |  |
| 10 | 2 | 📞 😢 | Le Téléphone pleure | Claude François | 1974 | années 70 | France | Très élevée | revu une fois |  |
| 10 | 3 | 💃 🙌 | Macarena | Los del Río | 1993 | années 90 | Espagne | Très élevée | revu une fois | Sortie en 1993, succès mondial en 1996 (années 1990 dans les deux cas). |
| 11 | 1 | 🌙 🎉 😜 | Nuit de folie | Début de Soirée | 1988 | années 80 | France | Très élevée | revu une fois |  |
| 11 | 2 | 🕖 ⏳ 🎶 | 7 Seconds | Youssou N'Dour et Neneh Cherry | 1994 | années 90 | Sénégal | Très élevée | revu une fois |  |
| 11 | 3 | 🚶 🚶 ⚽ 🌍 | Waka Waka | Shakira | 2010 | années 2010 | Chanson de la Coupe du monde 2010 en Afrique du Sud (thème africain, artiste colombienne) | Très élevée | revu une fois | Titre complet : « Waka Waka (This Time for Africa) ». |
| 12 | 1 | 💖 🔁 | Pour que tu m'aimes encore | Céline Dion | 1995 | années 90 | Canada francophone | Très élevée | revu une fois |  |
| 12 | 2 | ✈️ 🙋 | Ça plane pour moi | Plastic Bertrand | 1977 | années 70 | Belgique | Très élevée | revu une fois |  |
| 12 | 3 | ⏪ 📅 😢 | Yesterday | The Beatles | 1965 | années 60 | Royaume-Uni | Très élevée | revu une fois |  |
| 13 | 1 | 🌊 ⛵ ☀️ | La Mer | Charles Trenet | 1946 | années 40 | France | Élevée | revu une fois | Sortie en 1946 (années 1940). |
| 13 | 2 | ❄️ ⬇️ | Tombe la neige | Adamo | 1963 | années 60 | Belgique (chanteur italo-belge) | Très élevée | revu une fois |  |
| 13 | 3 | 🌍 🐘 🌅 | Africa | Toto | 1982 | années 80 | États-Unis | Très élevée | revu une fois |  |
| 14 | 1 | 💬 💬 | Paroles, paroles | Dalida et Alain Delon | 1973 | années 70 | France | Très élevée | revu une fois |  |
| 14 | 2 | 📖 ❤️ ✨ | Une belle histoire | Michel Fugain | 1972 | années 70 | France | Très élevée | revu une fois |  |
| 14 | 3 | ⬆️ 🌆 🎺 | Uptown Funk | Mark Ronson et Bruno Mars | 2014 | années 2010 | Royaume-Uni et États-Unis | Très élevée | revu une fois |  |
| 15 | 1 | 🎻 ❤️ | Hymne à l'amour | Édith Piaf | 1950 | (non affichée) | France | Très élevée | revu une fois | Décennie non affichée : écrite en 1949, enregistrée en 1950. |
| 15 | 2 | ⬇️ ☀️ 🌴 | Le Sud | Nino Ferrer | 1975 | années 70 | France (chanteur italo-français) | Très élevée | revu une fois |  |
| 15 | 3 | 🏨 🌴 ☀️ | Hotel California | Eagles | 1977 | années 70 | États-Unis | Très élevée | revu une fois | Album paru fin 1976, single en 1977 (années 1970 dans les deux cas). |
| 16 | 1 | 💬 💙 | Les Mots bleus | Christophe | 1974 | années 70 | France | Très élevée | revu une fois |  |
| 16 | 2 | 🎁 👉 ❤️ | Je te donne | Jean-Jacques Goldman et Michael Jones | 1985 | années 80 | France | Très élevée | revu une fois |  |
| 16 | 3 | ❤️ 🚢 ➡️ | My Heart Will Go On | Céline Dion | 1997 | années 90 | Canada | Très élevée | revu une fois |  |
| 17 | 1 | 🕔 🗼 🌅 | Il est cinq heures, Paris s'éveille | Jacques Dutronc | 1968 | années 60 | France | Très élevée | revu une fois |  |
| 17 | 2 | 👦 👧 🎶 | Tous les garçons et les filles | Françoise Hardy | 1962 | années 60 | France | Très élevée | revu une fois |  |
| 17 | 3 | 🌍 💊 💖 | Heal the World | Michael Jackson | 1991 | années 90 | États-Unis | Très élevée | revu une fois |  |
| 18 | 1 | 🏫 🔚 🎉 | L'école est finie | Sheila | 1963 | années 60 | France | Très élevée | revu une fois |  |
| 18 | 2 | 🌍 ➡️ 🚶 🌆 | Parce qu'on vient de loin | Corneille | 2002 | années 2000 | Canada (né en Allemagne, enfance au Rwanda) | Élevée | revu une fois | Titre et artiste sûrs ; année 2002 ou 2003 selon la source, décennie 2000 dans les deux cas. |
| 18 | 3 | 👥 🏆 🎉 | We Are the Champions | Queen | 1977 | années 70 | Royaume-Uni | Très élevée | revu une fois |  |
| 19 | 1 | 👋 💑 | Salut les amoureux | Joe Dassin | 1972 | années 70 | France | Élevée | revu une fois | Titre et artiste sûrs ; année 1972 ou 1973 selon la source, décennie 1970 dans les deux cas. |
| 19 | 2 | 🎶 👍 😄 | Quand la musique est bonne | Jean-Jacques Goldman | 1982 | années 80 | France | Très élevée | revu une fois |  |
| 19 | 3 | 💛 ⬇️ 🌊 🐟 | Yellow Submarine | The Beatles | 1966 | années 60 | Royaume-Uni | Très élevée | revu une fois |  |
| 20 | 1 | 🌍 🌈 😍 | What a Wonderful World | Louis Armstrong | 1967 | années 60 | États-Unis | Très élevée | revu une fois |  |
| 20 | 2 | 🚶 💓 😎 | Stayin' Alive | Bee Gees | 1977 | années 70 | Royaume-Uni | Très élevée | revu une fois |  |
| 20 | 3 | 🐯 📢 | Roar | Katy Perry | 2013 | années 2010 | États-Unis | Très élevée | revu une fois |  |
| 21 | 1 | 👸 💎 🎁 | Aïcha | Khaled | 1996 | années 90 | Algérie | Très élevée | à valider par l'équipe locale | Écrite par Jean-Jacques Goldman. |
| 21 | 2 | ⏩ 🔮 🌅 | Avenir | Louane | 2015 | années 2010 | France | Très élevée | à valider par l'équipe locale |  |
| 21 | 3 | ⭕ 🔷 💘 | Shape of You | Ed Sheeran | 2017 | années 2010 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |
| 22 | 1 | 🐦 📱 🎭 | Carmen | Stromae | 2013 | années 2010 | Belgique, très écouté en Afrique francophone | Très élevée | à valider par l'équipe locale |  |
| 22 | 2 | 👤 ➕ 👤 ❤️ | Toi + moi | Grégoire | 2008 | années 2000 | France | Très élevée | à valider par l'équipe locale | Le titre s'écrit avec un signe plus. |
| 22 | 3 | 💣 💥 ✨ | Dynamite | BTS | 2020 | années 2020 | Corée du Sud | Très élevée | à valider par l'équipe locale |  |
| 23 | 1 | 😌 ⬇️ 🔇 | Calm Down | Rema | 2022 | années 2020 | Nigeria | Très élevée | à valider par l'équipe locale | Le titre seul est affiché (remix avec Selena Gomez non retenu). |
| 23 | 2 | 🌍 😊 🌈 | Tout le bonheur du monde | Sinsemilia | 1999 | (non affichée) | France | Élevée | à valider par l'équipe locale | Sortie fin 1999 : décennie à la limite, non affichée dans l'indice. |
| 23 | 3 | 👯 ✌️ 🌟 | Wannabe | Spice Girls | 1996 | années 90 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |
| 24 | 1 | ❓ 😊 🔍 | Il est où le bonheur | Christophe Maé | 2007 | années 2000 | France | Très élevée | à valider par l'équipe locale |  |
| 24 | 2 | 🚶 👋 🚪 🌅 | Je m'en vais | Vianney | 2014 | années 2010 | France | Élevée | à valider par l'équipe locale |  |
| 24 | 3 | 💔 😢 👤 | Someone Like You | Adele | 2011 | années 2010 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |
| 25 | 1 | 📖 🌍 🌅 | Saga Africa | Yannick Noah | 1991 | années 90 | France, père camerounais | Très élevée | à valider par l'équipe locale | Artiste français d'origine camerounaise. |
| 25 | 2 | 📅 💃 🎶 | Laissez-moi danser | Dalida | 1979 | années 70 | France (artiste née en Égypte) | Très élevée | à valider par l'équipe locale | Titre complet : « Laissez-moi danser (Monday, Tuesday) » ; le titre court est affiché. |
| 25 | 3 | ✨ 🚗 🌃 💡 | Blinding Lights | The Weeknd | 2019 | années 2010 | Canada | Très élevée | à valider par l'équipe locale |  |
| 26 | 1 | 🌀 🔄 😔 | Tourner dans le vide | Indila | 2014 | années 2010 | France | Élevée | à valider par l'équipe locale |  |
| 26 | 2 | 🐪 🌅 🎶 | Caravane | Raphaël | 2005 | années 2000 | France | Élevée | à valider par l'équipe locale |  |
| 26 | 3 | ⬆️ 🎈 ✨ | Levitating | Dua Lipa | 2020 | années 2020 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |
| 27 | 1 | 🌸 ✨ 💞 | Essence | Wizkid et Tems | 2020 | années 2020 | Nigeria | Très élevée | à valider par l'équipe locale | Avec Tems ; le titre et le premier artiste sont affichés. |
| 27 | 2 | 💭 📖 🙋 | Ma philosophie | Amel Bent | 2004 | années 2000 | France, origines algérienne et marocaine | Très élevée | à valider par l'équipe locale |  |
| 27 | 3 | ⚡ ☁️ 🎶 | Thunder | Imagine Dragons | 2017 | années 2010 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 28 | 1 | 🙋 🌙 ❓ | J'ai demandé à la lune | Indochine | 2002 | années 2000 | France | Très élevée | à valider par l'équipe locale |  |
| 28 | 2 | 🌃 ✨ 😍 | Éblouie par la nuit | Zaz | 2010 | années 2010 | France | Élevée | à valider par l'équipe locale |  |
| 28 | 3 | 💃 🙌 ❌ | Shake It Off | Taylor Swift | 2014 | années 2010 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 29 | 1 | ☀️ 🌆 🎶 📅 | Dimanche à Bamako | Amadou et Mariam | 2004 | années 2000 | Mali | Très élevée | à valider par l'équipe locale | Album et titre éponyme, produit par Manu Chao. |
| 29 | 2 | 🎈 ⬆️ ☁️ 🙋 | Envole-moi | Jean-Jacques Goldman | 1984 | années 80 | France | Très élevée | à valider par l'équipe locale |  |
| 29 | 3 | 🐒 💃 🎶 | Dance Monkey | Tones and I | 2019 | années 2010 | Australie | Très élevée | à valider par l'équipe locale |  |
| 30 | 1 | 👫 ❤️ 🎹 | On va s'aimer | Gilbert Montagné | 1983 | années 80 | France | Élevée | à valider par l'équipe locale |  |
| 30 | 2 | 📞 👩 😢 | Allô maman bobo | Alain Souchon | 1977 | années 70 | France | Très élevée | à valider par l'équipe locale |  |
| 30 | 3 | 🌴 🌙 💃 | Havana | Camila Cabello | 2017 | années 2010 | États-Unis (artiste née à Cuba) | Très élevée | à valider par l'équipe locale |  |
| 31 | 1 | ❤️ 🙈 🎶 | Love Nwantiti | CKay | 2019 | (non affichée) | Nigeria | Élevée | à valider par l'équipe locale | Sortie en 2019, succès mondial en 2021 : décennie non affichée dans l'indice. |
| 31 | 2 | 👩 🎤 ✨ 🌟 | Ella, elle l'a | France Gall | 1987 | années 80 | France | Très élevée | à valider par l'équipe locale |  |
| 31 | 3 | 💎 ✨ ☁️ | Diamonds | Rihanna | 2012 | années 2010 | Barbade | Très élevée | à valider par l'équipe locale |  |
| 32 | 1 | 🐦 ✨ ✌️ | Fais comme l'oiseau | Michel Fugain | 1973 | années 70 | France | Élevée | à valider par l'équipe locale | Avec le Big Bazar ; le nom de l'artiste seul est affiché. |
| 32 | 2 | 🌴 ⛵ 👋 💔 | Capri, c'est fini | Hervé Vilard | 1965 | années 60 | France | Très élevée | à valider par l'équipe locale |  |
| 32 | 3 | 💪 😤 💃 | I Will Survive | Gloria Gaynor | 1978 | années 70 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 33 | 1 | 🙌 🙌 🎶 🌍 | Yéké Yéké | Mory Kanté | 1987 | années 80 | Guinée | Très élevée | à valider par l'équipe locale |  |
| 33 | 2 | 👥 💞 📺 | Foule sentimentale | Alain Souchon | 1993 | années 90 | France | Très élevée | à valider par l'équipe locale |  |
| 33 | 3 | 👧 🔥 | Girl on Fire | Alicia Keys | 2012 | années 2010 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 34 | 1 | 🙋 💘 🔥 🎤 | Que je t'aime | Johnny Hallyday | 1969 | années 60 | France | Très élevée | à valider par l'équipe locale |  |
| 34 | 2 | 🔨 🎤 🔊 | Casser la voix | Patrick Bruel | 1989 | années 80 | France | Très élevée | à valider par l'équipe locale |  |
| 34 | 3 | 🍀 🎧 ✨ 🎶 | Get Lucky | Daft Punk | 2013 | années 2010 | France | Très élevée | à valider par l'équipe locale | Avec Pharrell Williams et Nile Rodgers ; le duo seul est affiché. |
| 35 | 1 | 🏃 💨 🔥 | Rush | Ayra Starr | 2022 | années 2020 | Nigeria | Élevée | à valider par l'équipe locale |  |
| 35 | 2 | 😷 💔 😭 | Je suis malade | Serge Lama | 1973 | années 70 | France | Très élevée | à valider par l'équipe locale |  |
| 35 | 3 | 👩 😮 🎶 | Mamma Mia | ABBA | 1975 | années 70 | Suède | Très élevée | à valider par l'équipe locale |  |
| 36 | 1 | 🌉 🚌 🏠 💙 | San Francisco | Maxime Le Forestier | 1972 | années 70 | France | Très élevée | à valider par l'équipe locale |  |
| 36 | 2 | 🆘 🌍 👽 | SOS d'un terrien en détresse | Daniel Balavoine | 1978 | années 70 | France | Très élevée | à valider par l'équipe locale | Titre tiré de Starmania ; orthographe courante sans points. |
| 36 | 3 | ✏️ 🙋 🎬 | Take On Me | a-ha | 1985 | années 80 | Norvège | Très élevée | à valider par l'équipe locale |  |
| 37 | 1 | 👼 💗 🎶 | Malaika | Miriam Makeba | 1960 | (non affichée) | Afrique de l'Est (chanson swahili), Afrique du Sud (Makeba) | Élevée | à valider par l'équipe locale | Chanson swahili d'origine est-africaine, popularisée par Miriam Makeba ; la décennie de son enregistrement est discutable : non affichée dans l'indice. |
| 37 | 2 | 👧 🎸 🌹 | Petite Marie | Francis Cabrel | 1977 | années 70 | France | Très élevée | à valider par l'équipe locale |  |
| 37 | 3 | 🍋 🌳 🕐 | Lemon Tree | Fool's Garden | 1995 | années 90 | Allemagne | Très élevée | à valider par l'équipe locale | Succès mondial en 1996 : la décennie reste les années 90. |
| 38 | 1 | 🚢 🌍 🙋 | Emmenez-moi | Charles Aznavour | 1967 | années 60 | France | Très élevée | à valider par l'équipe locale |  |
| 38 | 2 | 🚶 ☀️ 😄 | Walking on Sunshine | Katrina and the Waves | 1985 | années 80 | Royaume-Uni et États-Unis | Très élevée | à valider par l'équipe locale |  |
| 38 | 3 | 🔧 💔 💙 | Fix You | Coldplay | 2005 | années 2000 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |
| 39 | 1 | 👨 💃 😍 | Johnny | Yemi Alade | 2014 | années 2010 | Nigeria | Élevée | à valider par l'équipe locale |  |
| 39 | 2 | 🎤 😮 🌟 | Le Chanteur | Daniel Balavoine | 1978 | années 70 | France | Très élevée | à valider par l'équipe locale |  |
| 39 | 3 | 🌴 🌅 🌺 💃 | La Isla Bonita | Madonna | 1987 | années 80 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 40 | 1 | 🎎 👧 🎤 | Poupée de cire, poupée de son | France Gall | 1965 | années 60 | France (Eurovision pour le Luxembourg) | Très élevée | à valider par l'équipe locale |  |
| 40 | 2 | 💰 💰 💰 | Money, Money, Money | ABBA | 1976 | années 70 | Suède | Très élevée | à valider par l'équipe locale |  |
| 40 | 3 | 🍬 🍭 🎶 | Sugar | Maroon 5 | 2015 | années 2010 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 41 | 1 | 🍬 👩 👶 ❤️ | Sweet Mother | Prince Nico Mbarga | 1976 | années 70 | Nigeria (artiste camerounais) | Élevée | à valider par l'équipe locale | Avec Rocafil Jazz ; le nom de l'artiste principal est affiché. |
| 41 | 2 | 🌊 ✍️ 👩 💔 | Aline | Christophe | 1965 | années 60 | France | Très élevée | à valider par l'équipe locale |  |
| 41 | 3 | 🚀 🌙 ✨ 🎩 | Fly Me to the Moon | Frank Sinatra | 1964 | années 60 | États-Unis | Très élevée | à valider par l'équipe locale | Version de 1964 ; la chanson date de 1954. |
| 42 | 1 | 🌹 👭 🌅 | Mon amie la rose | Françoise Hardy | 1964 | années 60 | France | Très élevée | à valider par l'équipe locale |  |
| 42 | 2 | 🎷 💔 🌙 | Careless Whisper | George Michael | 1984 | années 80 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |
| 42 | 3 | 🌴 ☀️ 🌊 😌 | Paradise | Coldplay | 2011 | années 2010 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |
| 43 | 1 | 🌊 🌴 🏠 ❤️ | Petit Pays | Cesária Évora | 1995 | années 90 | Cap-Vert | Élevée | à valider par l'équipe locale | Chanson en français de l'artiste cap-verdienne ; l'année exacte est discutable (années 90). |
| 43 | 2 | ❓ ⏰ 🔙 💭 | Dis, quand reviendras-tu ? | Barbara | 1962 | années 60 | France | Très élevée | à valider par l'équipe locale |  |
| 43 | 3 | 👧 👧 🎉 ☀️ | Girls Just Want to Have Fun | Cyndi Lauper | 1983 | années 80 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 44 | 1 | 🌙 😴 🎶 👶 | Une chanson douce | Henri Salvador | 1950 | (non affichée) | France (artiste né en Guyane) | Élevée | à valider par l'équipe locale | Berceuse ; la décennie de sa parution est discutable : non affichée dans l'indice. |
| 44 | 2 | 🚫 😟 😄 | Don't Worry, Be Happy | Bobby McFerrin | 1988 | années 80 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 44 | 3 | 💍 👩 👩 👩 | Single Ladies | Beyoncé | 2008 | années 2000 | États-Unis | Très élevée | à valider par l'équipe locale | Titre complet : « Single Ladies (Put a Ring on It) ». |
| 45 | 1 | 🚶 👋 😢 💭 | Ya Rayah | Dahmane El Harrachi | 1973 | années 70 | Algérie | Élevée | à valider par l'équipe locale | Chanson de Dahmane El Harrachi, reprise et rendue célèbre par Rachid Taha en 1997 ; à vérifier quel interprète afficher. |
| 45 | 2 | 🍂 🍂 💔 | Les Feuilles mortes | Yves Montand | 1946 | années 40 | France | Très élevée | à valider par l'équipe locale |  |
| 45 | 3 | 🏡 🚗 ⛰ 🌄 | Take Me Home, Country Roads | John Denver | 1971 | années 70 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 46 | 1 | 👥 💃 💞 | La Foule | Édith Piaf | 1957 | années 50 | France | Très élevée | à valider par l'équipe locale |  |
| 46 | 2 | 👍 👩 😍 | Just the Way You Are | Bruno Mars | 2010 | années 2010 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 46 | 3 | 👧 👦 💞 🎬 | Reality | Richard Sanderson | 1980 | années 80 | Royaume-Uni (chanson du film La Boum) | Très élevée | à valider par l'équipe locale |  |
| 47 | 1 | 👴 ⛰ 🎶 | A Vava Inouva | Idir | 1973 | années 70 | Algérie (Kabylie) | Très élevée | à valider par l'équipe locale | Chanson en kabyle ; sortie en 1973, album de 1976. |
| 47 | 2 | 🚪 👋 🚶 🚗 | Hit the Road Jack | Ray Charles | 1961 | années 60 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 47 | 3 | 👫 🌙 ⛰ | Stand by Me | Ben E. King | 1961 | années 60 | États-Unis | Très élevée | à valider par l'équipe locale |  |
| 48 | 1 | 👬 ⛵ 🎶 | Les Copains d'abord | Georges Brassens | 1964 | années 60 | France | Très élevée | à valider par l'équipe locale |  |
| 48 | 2 | 💃 🎸 ✨ | La Bamba | Ritchie Valens | 1958 | années 50 | États-Unis (chanson traditionnelle mexicaine) | Très élevée | à valider par l'équipe locale |  |
| 48 | 3 | 🐦 🐦 🐦 😊 | Three Little Birds | Bob Marley | 1977 | années 70 | Jamaïque | Très élevée | à valider par l'équipe locale |  |
| 49 | 1 | 😴 💭 👩 ❤️ | J'ai encore rêvé d'elle | Il était une fois | 1975 | années 70 | France | Très élevée | à valider par l'équipe locale |  |
| 49 | 2 | 💃 🎸 🔥 🌴 | Bamboleo | Gipsy Kings | 1987 | années 80 | France | Très élevée | à valider par l'équipe locale |  |
| 49 | 3 | 🌅 🔄 👑 🐾 | Circle of Life | Elton John | 1994 | années 90 | Royaume-Uni (film Le Roi lion) | Très élevée | à valider par l'équipe locale |  |
| 50 | 1 | ☀️ 🍁 💛 🌅 | L'Été indien | Joe Dassin | 1975 | années 70 | France | Très élevée | à valider par l'équipe locale |  |
| 50 | 2 | 👣 👣 👏 | We Will Rock You | Queen | 1977 | années 70 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |
| 50 | 3 | 🌊 ⬇️ 🎤 🔥 | Rolling in the Deep | Adele | 2010 | années 2010 | Royaume-Uni | Très élevée | à valider par l'équipe locale |  |

## À regarder en priorité

- Premier Gaou (Magic System) : certitude élevée. Titre et artiste sûrs ; décennie discutable (1999 en Côte d'Ivoire, succès en 2002) : non affichée dans l'indice.
- Pata Pata (Miriam Makeba) : certitude élevée. Titre et artiste sûrs ; décennie discutable (enregistrée en 1957, succès mondial en 1967) : non affichée dans l'indice.
- La Mer (Charles Trenet) : certitude élevée. Sortie en 1946 (années 1940).
- Parce qu'on vient de loin (Corneille) : certitude élevée. Titre et artiste sûrs ; année 2002 ou 2003 selon la source, décennie 2000 dans les deux cas.
- Salut les amoureux (Joe Dassin) : certitude élevée. Titre et artiste sûrs ; année 1972 ou 1973 selon la source, décennie 1970 dans les deux cas.
- Tout le bonheur du monde (Sinsemilia) : certitude élevée. Sortie fin 1999 : décennie à la limite, non affichée dans l'indice.
- Je m'en vais (Vianney) : certitude élevée. 
- Tourner dans le vide (Indila) : certitude élevée. 
- Caravane (Raphaël) : certitude élevée. 
- Éblouie par la nuit (Zaz) : certitude élevée. 
- On va s'aimer (Gilbert Montagné) : certitude élevée. 
- Love Nwantiti (CKay) : certitude élevée. Sortie en 2019, succès mondial en 2021 : décennie non affichée dans l'indice.
- Fais comme l'oiseau (Michel Fugain) : certitude élevée. Avec le Big Bazar ; le nom de l'artiste seul est affiché.
- Rush (Ayra Starr) : certitude élevée. 
- Malaika (Miriam Makeba) : certitude élevée. Chanson swahili d'origine est-africaine, popularisée par Miriam Makeba ; la décennie de son enregistrement est discutable : non affichée dans l'indice.
- Johnny (Yemi Alade) : certitude élevée. 
- Sweet Mother (Prince Nico Mbarga) : certitude élevée. Avec Rocafil Jazz ; le nom de l'artiste principal est affiché.
- Petit Pays (Cesária Évora) : certitude élevée. Chanson en français de l'artiste cap-verdienne ; l'année exacte est discutable (années 90).
- Une chanson douce (Henri Salvador) : certitude élevée. Berceuse ; la décennie de sa parution est discutable : non affichée dans l'indice.
- Ya Rayah (Dahmane El Harrachi) : certitude élevée. Chanson de Dahmane El Harrachi, reprise et rendue célèbre par Rachid Taha en 1997 ; à vérifier quel interprète afficher.
