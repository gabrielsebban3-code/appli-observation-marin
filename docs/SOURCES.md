# Sources de la liste d'espèces et des statuts

Vérifications faites le **1er décembre 2026**.

## Noms scientifiques : WoRMS

Les 60 noms scientifiques de `js/species.js` ont été vérifiés un par un dans le
**World Register of Marine Species (WoRMS)**, la référence mondiale des noms
d'espèces marines : https://www.marinespecies.org

- Chaque espèce porte son identifiant WoRMS (`aphia`), exporté dans la colonne
  `scientificNameID` sous la forme `urn:lsid:marinespecies.org:taxname:<AphiaID>`.
  Les chercheurs peuvent ainsi relier chaque fiche au bon taxon sans ambiguïté.
- Deux noms ont été corrigés pour suivre WoRMS :
  - *Oblada melanura* → **Oblada melanurus** (nom accepté, AphiaID 1577363) ;
  - *Penaeus kerathurus* → nom valide **Penaeus (Melicertus) kerathurus**
    (AphiaID 1809195 ; l'appli affiche « Penaeus kerathurus »).

## Espèces non indigènes (badge « Non indigène »)

Marquées seulement si WoRMS les note « Alien » en Méditerranée dans ses données
de distribution : *Callinectes sapidus* (crabe bleu), *Portunus segnis*,
*Percnon gibbesi*, *Pterois miles*, *Siganus luridus*, *Lagocephalus sceleratus*,
*Fistularia commersonii*.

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

- **Liste complète** : 60 espèces seulement, choisies parmi les plus courantes
  en plongée et à la pêche. Le brief visait 100 à 150. À compléter et valider
  avec un biologiste ou une association (ex. un labo partenaire).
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
3. Ajouter une ligne dans `js/species.js` (groupe, forme pour un poisson, indice).
4. Si elle est protégée : ajouter `protected` **seulement** avec une source
   officielle, et la noter ici.
5. Augmenter `CACHE_VERSION` dans `sw.js` pour que les téléphones se mettent à jour.
