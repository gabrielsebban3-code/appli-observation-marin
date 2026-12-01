/*
 * Photos de référence (Wikimedia Commons), une par espèce.
 * Licence et auteur vérifiés un par un via l'API Commons le 2026-12-01
 * (voir docs/PHOTOS.md). Chargées depuis Wikimedia quand le téléphone
 * est en ligne, puis gardées en cache pour la mer.
 */
const PHOTOS = {
 "dicentrarchus-labrax": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Dicentrarchus_labrax_177025102.jpg/500px-Dicentrarchus_labrax_177025102.jpg",
  "author": "Julien Renoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dicentrarchus_labrax_177025102.jpg"
 },
 "sparus-aurata": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Sparus_aurata_-_Goldbrasse_167478208.jpg/500px-Sparus_aurata_-_Goldbrasse_167478208.jpg",
  "author": "Julien Renoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sparus_aurata_-_Goldbrasse_167478208.jpg"
 },
 "diplodus-sargus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Sargo_com%C3%BAn_(Diplodus_sargus),_Madeira,_Portugal,_2019-05-31,_DD_29.jpg/500px-Sargo_com%C3%BAn_(Diplodus_sargus),_Madeira,_Portugal,_2019-05-31,_DD_29.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sargo_com%C3%BAn_(Diplodus_sargus),_Madeira,_Portugal,_2019-05-31,_DD_29.jpg"
 },
 "diplodus-vulgaris": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Diplodus_vulgaris.jpg/500px-Diplodus_vulgaris.jpg",
  "author": "Anders Finn Jørgensen from Copenhagen, Denmark",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Diplodus_vulgaris.jpg"
 },
 "diplodus-puntazzo": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Diplodus_puntazzo_Italy.jpg/500px-Diplodus_puntazzo_Italy.jpg",
  "author": "Anders Finn Jørgensen",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Diplodus_puntazzo_Italy.jpg"
 },
 "oblada-melanurus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Oblada_(Oblada_melanura),_%C4%8Airkewwa,_Malta,_Malta,_2021-08-24,_DD_26.jpg/500px-Oblada_(Oblada_melanura),_%C4%8Airkewwa,_Malta,_Malta,_2021-08-24,_DD_26.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Oblada_(Oblada_melanura),_%C4%8Airkewwa,_Malta,_Malta,_2021-08-24,_DD_26.jpg"
 },
 "sarpa-salpa": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Salema_(Sarpa_salpa),_Catania,_Sicilia,_Italia,_2025-04-04,_DD_90.jpg/500px-Salema_(Sarpa_salpa),_Catania,_Sicilia,_Italia,_2025-04-04,_DD_90.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Salema_(Sarpa_salpa),_Catania,_Sicilia,_Italia,_2025-04-04,_DD_90.jpg"
 },
 "boops-boops": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Boga_(Boops_boops),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_99.jpg/500px-Boga_(Boops_boops),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_99.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Boga_(Boops_boops),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_99.jpg"
 },
 "pagellus-erythrinus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Pagellus_erythrinus_48205315.jpg/500px-Pagellus_erythrinus_48205315.jpg",
  "author": "Julien Renoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pagellus_erythrinus_48205315.jpg"
 },
 "lithognathus-mormyrus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Mormora.jpg/500px-Mormora.jpg",
  "author": "Marrabbio2",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mormora.jpg"
 },
 "spondyliosoma-cantharus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Spondyliosoma_cantharum.png/500px-Spondyliosoma_cantharum.png",
  "author": "Roberto Merciai",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Spondyliosoma_cantharum.png"
 },
 "dentex-dentex": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Dentex_dentex_Canary.jpg/500px-Dentex_dentex_Canary.jpg",
  "author": "michael_bommerer",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dentex_dentex_Canary.jpg"
 },
 "mullus-surmuletus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Mullus_surmuletus.jpg/500px-Mullus_surmuletus.jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mullus_surmuletus.jpg"
 },
 "serranus-scriba": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Serranus_scriba_Greece.jpg/500px-Serranus_scriba_Greece.jpg",
  "author": "shaharchaikin",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Serranus_scriba_Greece.jpg"
 },
 "serranus-cabrilla": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Pez_cabra_(Serranus_cabrilla),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-09,_DD_52.jpg/500px-Pez_cabra_(Serranus_cabrilla),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-09,_DD_52.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pez_cabra_(Serranus_cabrilla),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-09,_DD_52.jpg"
 },
 "epinephelus-marginatus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Mero_(Epinephelus_marginatus),_Madeira,_Portugal,_2019-05-31,_DD_24.jpg/500px-Mero_(Epinephelus_marginatus),_Madeira,_Portugal,_2019-05-31,_DD_24.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mero_(Epinephelus_marginatus),_Madeira,_Portugal,_2019-05-31,_DD_24.jpg"
 },
 "scorpaena-scrofa": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Red_Scorpionfish.jpg/500px-Red_Scorpionfish.jpg",
  "author": "Vicmicallef",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Red_Scorpionfish.jpg"
 },
 "symphodus-tinca": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Tordo_(Symphodus_tinca),_Catania,_Sicilia,_Italia,_2025-04-05,_DD_26.jpg/500px-Tordo_(Symphodus_tinca),_Catania,_Sicilia,_Italia,_2025-04-05,_DD_26.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tordo_(Symphodus_tinca),_Catania,_Sicilia,_Italia,_2025-04-05,_DD_26.jpg"
 },
 "coris-julis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Coris_julis_24-05-07_male.jpg/500px-Coris_julis_24-05-07_male.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Coris_julis_24-05-07_male.jpg"
 },
 "thalassoma-pavo": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Pez_verde_(Thalassoma_pavo),_Madeira,_Portugal,_2019-05-31,_DD_33.jpg/500px-Pez_verde_(Thalassoma_pavo),_Madeira,_Portugal,_2019-05-31,_DD_33.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pez_verde_(Thalassoma_pavo),_Madeira,_Portugal,_2019-05-31,_DD_33.jpg"
 },
 "chromis-chromis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Hal_-_Chromis_chromis_-_1.jpg/500px-Hal_-_Chromis_chromis_-_1.jpg",
  "author": "Emőke Dénes",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Hal_-_Chromis_chromis_-_1.jpg"
 },
 "sciaena-umbra": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Corvinas_negras_(Sciaena_umbra),_Cabo_de_Palos,_Espa%C3%B1a,_2022-07-14,_DD_52.jpg/500px-Corvinas_negras_(Sciaena_umbra),_Cabo_de_Palos,_Espa%C3%B1a,_2022-07-14,_DD_52.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Corvinas_negras_(Sciaena_umbra),_Cabo_de_Palos,_Espa%C3%B1a,_2022-07-14,_DD_52.jpg"
 },
 "muraena-helena": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Morena_del_Mediterr%C3%A1neo_(Muraena_helena),_Regga,_Gozo,_Malta,_2021-08-23,_DD_14.jpg/500px-Morena_del_Mediterr%C3%A1neo_(Muraena_helena),_Regga,_Gozo,_Malta,_2021-08-23,_DD_14.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Morena_del_Mediterr%C3%A1neo_(Muraena_helena),_Regga,_Gozo,_Malta,_2021-08-23,_DD_14.jpg"
 },
 "conger-conger": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/European_conger.jpg/500px-European_conger.jpg",
  "author": "West Brom 4ever",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:European_conger.jpg"
 },
 "seriola-dumerili": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Seriola_dumerili_Minorca.jpg/500px-Seriola_dumerili_Minorca.jpg",
  "author": "Roberto Pillon",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Seriola_dumerili_Minorca.jpg"
 },
 "sarda-sarda": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Sarda_sarda_1.jpg/500px-Sarda_sarda_1.jpg",
  "author": "Etrusko25",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sarda_sarda_1.jpg"
 },
 "scomber-scombrus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Scomber_scombrus.jpg/500px-Scomber_scombrus.jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Scomber_scombrus.jpg"
 },
 "trachurus-trachurus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Trachurus_trachurus_France_1.jpg/500px-Trachurus_trachurus_France_1.jpg",
  "author": "jujurenoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Trachurus_trachurus_France_1.jpg"
 },
 "mugil-cephalus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Mugil_cephalus_Minorca_(cropped).jpg/500px-Mugil_cephalus_Minorca_(cropped).jpg",
  "author": "Roberto Pillon",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mugil_cephalus_Minorca_(cropped).jpg"
 },
 "labrus-merula": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Labrus_merula_03-12-06_(Stefano_Guerrieri).jpg/500px-Labrus_merula_03-12-06_(Stefano_Guerrieri).jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Labrus_merula_03-12-06_(Stefano_Guerrieri).jpg"
 },
 "trachinus-draco": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Trachinus_draco_Stefano_Guerrieri.jpg/500px-Trachinus_draco_Stefano_Guerrieri.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Trachinus_draco_Stefano_Guerrieri.jpg"
 },
 "sphyraena-viridensis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Bicuda_(Sphyraena_viridensis),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_40.jpg/500px-Bicuda_(Sphyraena_viridensis),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_40.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Bicuda_(Sphyraena_viridensis),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_40.jpg"
 },
 "pterois-miles": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Pterois_miles_red_sea.JPG/500px-Pterois_miles_red_sea.JPG",
  "author": "Alan Slater Photo2222",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Pterois_miles_red_sea.JPG"
 },
 "siganus-luridus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Sigano_nebuloso_(Siganus_luridus),_mar_Rojo,_Egipto,_2023-04-18,_DD_155.jpg/500px-Sigano_nebuloso_(Siganus_luridus),_mar_Rojo,_Egipto,_2023-04-18,_DD_155.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sigano_nebuloso_(Siganus_luridus),_mar_Rojo,_Egipto,_2023-04-18,_DD_155.jpg"
 },
 "lagocephalus-sceleratus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Silver_puffer_(Lagocephalus_sceleratus)_(48272090586).jpg/500px-Silver_puffer_(Lagocephalus_sceleratus)_(48272090586).jpg",
  "author": "Rickard Zerpe",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Silver_puffer_(Lagocephalus_sceleratus)_(48272090586).jpg"
 },
 "fistularia-commersonii": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Fistularia_commersonii1.jpg/500px-Fistularia_commersonii1.jpg",
  "author": "Matthias Kleine --> Mkleine",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Fistularia_commersonii1.jpg"
 },
 "callinectes-sapidus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Blue_crab_(black_background).jpg/500px-Blue_crab_(black_background).jpg",
  "author": "",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Blue_crab_(black_background).jpg"
 },
 "portunus-segnis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Portunus_segnisCCO.jpg/500px-Portunus_segnisCCO.jpg",
  "author": "Andrew Deacon",
  "license": "CC0",
  "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Portunus_segnisCCO.jpg"
 },
 "carcinus-aestuarii": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Carcinus_aestuarii_2009_G1.jpg/500px-Carcinus_aestuarii_2009_G1.jpg",
  "author": "George Chernilevsky",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Carcinus_aestuarii_2009_G1.jpg"
 },
 "maja-squinado": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Centolles_del_cantabrico.jpg/500px-Centolles_del_cantabrico.jpg",
  "author": "Amasuela",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Centolles_del_cantabrico.jpg"
 },
 "eriphia-verrucosa": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Cangrejo_verrugoso_(Eriphia_verrucosa),_Set%C3%BAbal,_Portugal,_2020-08-01,_DD_14.jpg/500px-Cangrejo_verrugoso_(Eriphia_verrucosa),_Set%C3%BAbal,_Portugal,_2020-08-01,_DD_14.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Cangrejo_verrugoso_(Eriphia_verrucosa),_Set%C3%BAbal,_Portugal,_2020-08-01,_DD_14.jpg"
 },
 "pachygrapsus-marmoratus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Pachygrapsus_marmoratus_2009_G3.jpg/500px-Pachygrapsus_marmoratus_2009_G3.jpg",
  "author": "George Chernilevsky",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Pachygrapsus_marmoratus_2009_G3.jpg"
 },
 "dromia-personata": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Dromia_personata_(habitus).jpg/500px-Dromia_personata_(habitus).jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dromia_personata_(habitus).jpg"
 },
 "calappa-granulata": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Le_crabe_granuleux_ou_carbe_honteux_ou_encore_crabe_timide_(Calappa_granulata)_(Ifremer_00633-74493).jpg/500px-Le_crabe_granuleux_ou_carbe_honteux_ou_encore_crabe_timide_(Calappa_granulata)_(Ifremer_00633-74493).jpg",
  "author": "Isabelle Cheret",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Le_crabe_granuleux_ou_carbe_honteux_ou_encore_crabe_timide_(Calappa_granulata)_(Ifremer_00633-74493).jpg"
 },
 "percnon-gibbesi": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Percnon_gibbesi_Linosa_053.jpg/500px-Percnon_gibbesi_Linosa_053.jpg",
  "author": "tato grasso",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Percnon_gibbesi_Linosa_053.jpg"
 },
 "palaemon-serratus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Palaemon_serratus_Croazia.jpg/500px-Palaemon_serratus_Croazia.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Palaemon_serratus_Croazia.jpg"
 },
 "palaemon-elegans": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Palaemon_elegans,_costa_brava.jpg/500px-Palaemon_elegans,_costa_brava.jpg",
  "author": "Cisamarc",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Palaemon_elegans,_costa_brava.jpg"
 },
 "lysmata-seticaudata": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Lysmata_seticaudata.jpg/500px-Lysmata_seticaudata.jpg",
  "author": "Miguelverdu",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Lysmata_seticaudata.jpg"
 },
 "aristeus-antennatus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Crevette_rouge_(Aristeus_antennatus)_(Ifremer_00634-74588_-_29770).jpg/500px-Crevette_rouge_(Aristeus_antennatus)_(Ifremer_00634-74588_-_29770).jpg",
  "author": "Isabelle Cheret",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Crevette_rouge_(Aristeus_antennatus)_(Ifremer_00634-74588_-_29770).jpg"
 },
 "palinurus-elephas": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Langosta_com%C3%BAn_(Palinurus_elephas),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2023-07-27,_DD_12.jpg/500px-Langosta_com%C3%BAn_(Palinurus_elephas),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2023-07-27,_DD_12.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Langosta_com%C3%BAn_(Palinurus_elephas),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2023-07-27,_DD_12.jpg"
 },
 "homarus-gammarus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Homarus_gammarus_-_Astice.jpg/500px-Homarus_gammarus_-_Astice.jpg",
  "author": "No machine-readable author provided. Marco Busdraghi assumed (based on copyright claims).",
  "license": "CC BY 2.5",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
  "page": "https://commons.wikimedia.org/wiki/File:Homarus_gammarus_-_Astice.jpg"
 },
 "scyllarides-latus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Scyllarides_latus.jpg/500px-Scyllarides_latus.jpg",
  "author": "Peterkoelbl",
  "license": "CC BY-SA 2.5",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
  "page": "https://commons.wikimedia.org/wiki/File:Scyllarides_latus.jpg"
 },
 "scyllarus-arctus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Santiaguito_(Scyllarus_arctus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-09,_DD_16.jpg/500px-Santiaguito_(Scyllarus_arctus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-09,_DD_16.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Santiaguito_(Scyllarus_arctus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-09,_DD_16.jpg"
 },
 "nephrops-norvegicus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Nephrops_norvegicus.jpg/500px-Nephrops_norvegicus.jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Nephrops_norvegicus.jpg"
 },
 "squilla-mantis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Squilla_mantis.jpg/500px-Squilla_mantis.jpg",
  "author": "",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Squilla_mantis.jpg"
 },
 "dardanus-calidus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Calliactis_and_Dardanus_001.JPG/500px-Calliactis_and_Dardanus_001.JPG",
  "author": "H. Zell",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Calliactis_and_Dardanus_001.JPG"
 },
 "galathea-strigosa": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Galathea_strigosa_02_by_Line1.jpg/500px-Galathea_strigosa_02_by_Line1.jpg",
  "author": "Liné1",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Galathea_strigosa_02_by_Line1.jpg"
 }
};
