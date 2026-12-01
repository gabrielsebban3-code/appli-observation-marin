# Sources de la liste d'espèces et des statuts

Vérifications faites le **1er décembre 2026**.

## Noms scientifiques : WoRMS

Les 150 noms scientifiques de `js/species.js` ont été vérifiés dans le
**World Register of Marine Species (WoRMS)**, la référence mondiale des noms
d'espèces marines : https://www.marinespecies.org

- Chaque espèce porte son identifiant WoRMS (`aphia`), exporté dans la colonne
  `scientificNameID` sous la forme `urn:lsid:marinespecies.org:taxname:<AphiaID>`.
  Les chercheurs peuvent ainsi relier chaque fiche au bon taxon sans ambiguïté.
- Deux noms ont été corrigés pour suivre WoRMS :
  - *Oblada melanura* → **Oblada melanurus** (nom accepté, AphiaID 1577363) ;
  - *Penaeus kerathurus* → nom valide **Penaeus (Melicertus) kerathurus**
    (AphiaID 1809195 ; l'appli affiche « Penaeus kerathurus »).
- Deuxième lot (93 espèces ajoutées le même jour, vérifiées par lots avec le
  service AphiaRecordsByNames de WoRMS). Noms corrigés pour suivre WoRMS :
  - *Symphodus melanocercus* → **Centrolabrus melanocercus** (AphiaID 1022907) ;
  - *Liocarcinus depurator* → **Polybius depurator** (AphiaID 1750291) ;
  - *Marsupenaeus japonicus* : affiché **Penaeus japonicus** (AphiaID 1809214),
    comme pour la caramote.

## Espèces non indigènes (badge « Non indigène »)

Marquées seulement si WoRMS les note « Alien » en Méditerranée dans ses données
de distribution : *Callinectes sapidus* (crabe bleu), *Portunus segnis*,
*Percnon gibbesi*, *Pterois miles*, *Siganus luridus*, *Lagocephalus sceleratus*,
*Fistularia commersonii*.

Deuxième lot : statut tiré de la littérature sur les espèces lessepsiennes
(arrivées de la mer Rouge par le canal de Suez) ou introduites, **pas encore
vérifié dans WoRMS** (champ `alienSource` dans `js/species.js`) : *Siganus
rivulatus*, *Sargocentron rubrum*, *Parupeneus
forsskali*, *Stephanolepis diaspros*, *Torquigener flavimaculosus*, *Pterois
volitans*, *Penaeus japonicus*. À confirmer.

## Espèces protégées (badge « Protégée », jamais de points)

Marquées seulement après vérification dans une source officielle :

- **Mérou brun** (*Epinephelus marginatus*) : moratoire sur la pêche des mérous
  en Méditerranée française. Source : DIRM Méditerranée, note de présentation
  du projet d'arrêté (2023), reconduction des mesures pour 10 ans —
  https://www.dirm.mediterranee.developpement-durable.gouv.fr/IMG/pdf/note_de_presentation_merou_2023.pdf
- **Corb** (*Sciaena umbra*) : moratoire sur la pêche du corb, reconduit pour
  10 ans (communiqué de l'État, préfecture de Corse, « Reconduction des
  moratoires sur la pêche du corb et du mérou pour 10 ans »).

L'appli **n'affiche aucune règle de pêche détaillée** (tailles, engins,
périodes, zones). Elle dit seulement « espèce protégée, ne la prélevez pas ».

## Ce qui reste à valider (honnêtement)

- **Liste complète** : 150 espèces, choisies parmi les plus courantes en
  plongée et à la pêche, plus les principales espèces non indigènes. Le choix
  des espèces n'a pas été fait par un biologiste : à valider avec un labo ou
  une association partenaire.
- **Espèces écartées volontairement** : hippocampes, mérous autres que le
  mérou brun, requins et raies, grande nacre, datte de mer… Leur statut de
  protection n'a pas été vérifié dans une source officielle ; elles seront
  ajoutées avec le bon statut une fois vérifié. En attendant, l'utilisateur
  peut écrire leur nom dans « autre espèce ».
- **Espèces retirées faute de photo libre** : *Pempheris rhomboidea*
  (poisson-hachette), *Pisa chiragra* (crabe lisse), *Scyllarus pygmaeus*
  (cigale naine). Sans photo de référence, le risque de mauvaise
  identification est trop grand ; elles passent par « autre espèce ».
- **Pterois volitans / Pterois miles** : très difficiles à distinguer sur photo.
  Les deux sont dans la liste ; la fiche invite à faire départager par un
  spécialiste.
- **Noms français et indices d'identification** : rédigés pour l'appli, pas tirés
  d'une base officielle. À relire par un spécialiste. L'INPN
  (https://inpn.mnhn.fr) donne les noms vernaculaires de référence en France.
- **Autres statuts** non vérifiés, donc non affichés : par exemple la grande
  cigale (*Scyllarides latus*), la langouste rouge (*Palinurus elephas*) ou les
  autres mérous (badèche, mérou royal…, absents de la liste pour l'instant).
- **Présence en Méditerranée française** de chaque espèce : non vérifiée espèce
  par espèce (certaines, comme *Pterois miles*, sont surtout signalées en
  Méditerranée orientale).

## Ajouter une espèce

1. Chercher le nom sur https://www.marinespecies.org et vérifier qu'il est
   « accepted ».
2. Copier son AphiaID.
3. Ajouter une ligne dans `js/species.js` (groupe, forme pour un poisson ou un
   céphalopode, indice).
4. Ajouter sa photo (voir `docs/PHOTOS.md`).
5. Si elle est protégée : ajouter `protected` **seulement** avec une source
   officielle, et la noter ici.
6. Augmenter `CACHE_VERSION` dans `sw.js` pour que les téléphones se mettent à jour.
