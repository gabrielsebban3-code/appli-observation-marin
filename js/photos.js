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
  "author": "Marco Busdraghi (auteur présumé)",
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
 },
 "sardina-pilchardus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sardina_pilchardus_Italy.jpg/500px-Sardina_pilchardus_Italy.jpg",
  "author": "margherita_bg",
  "license": "CC0",
  "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Sardina_pilchardus_Italy.jpg"
 },
 "engraulis-encrasicolus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Engraulis_encrasicolus_Portugal.jpg/500px-Engraulis_encrasicolus_Portugal.jpg",
  "author": "duarte",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Engraulis_encrasicolus_Portugal.jpg"
 },
 "spicara-maena": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Spicara_maena_449181333.jpg/500px-Spicara_maena_449181333.jpg",
  "author": "Julien Renoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Spicara_maena_449181333.jpg"
 },
 "spicara-smaris": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Spicara_smaris_2.jpg/500px-Spicara_smaris_2.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Spicara_smaris_2.jpg"
 },
 "chelon-labrosus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Chelon_labrosus.jpg/500px-Chelon_labrosus.jpg",
  "author": "Roberto Pillon",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Chelon_labrosus.jpg"
 },
 "chelon-auratus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Galupe_(Chelon_auratus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-23,_DD_19.jpg/500px-Galupe_(Chelon_auratus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-23,_DD_19.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Galupe_(Chelon_auratus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-23,_DD_19.jpg"
 },
 "atherina-hepsetus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Atherina_hepsetus_449181144.jpg/500px-Atherina_hepsetus_449181144.jpg",
  "author": "Julien Renoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Atherina_hepsetus_449181144.jpg"
 },
 "belone-belone": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Belone_belone1.jpg/500px-Belone_belone1.jpg",
  "author": "Krüger",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Belone_belone1.jpg"
 },
 "sphyraena-sphyraena": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Sphyraena_sphyraena_head.jpg/500px-Sphyraena_sphyraena_head.jpg",
  "author": "Etrusko25",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sphyraena_sphyraena_head.jpg"
 },
 "pomatomus-saltatrix": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Pomatomus_saltatrix.jpg/500px-Pomatomus_saltatrix.jpg",
  "author": "NOAA",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Pomatomus_saltatrix.jpg"
 },
 "lichia-amia": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Lichia_amia.jpg/500px-Lichia_amia.jpg",
  "author": "Frederick Hermanus Van der Bank, University of Johannesburg",
  "license": "Copyrighted free use",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Lichia_amia.jpg"
 },
 "trachinotus-ovatus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Trachinotus_ovatus_Alonissos.jpg/500px-Trachinotus_ovatus_Alonissos.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Trachinotus_ovatus_Alonissos.jpg"
 },
 "euthynnus-alletteratus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Euthynnus_alletteratus_Italy_01.JPG/500px-Euthynnus_alletteratus_Italy_01.JPG",
  "author": "Etrusko25",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Euthynnus_alletteratus_Italy_01.JPG"
 },
 "thunnus-thynnus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Bluefin-big.jpg/500px-Bluefin-big.jpg",
  "author": "Auteur inconnu",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Bluefin-big.jpg"
 },
 "coryphaena-hippurus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Female_Dolphin_Fish.jpg/500px-Female_Dolphin_Fish.jpg",
  "author": "Distad",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Female_Dolphin_Fish.jpg"
 },
 "auxis-rochei": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Auxis_rochei_rochei_in_Greece.jpg/500px-Auxis_rochei_rochei_in_Greece.jpg",
  "author": "Χρήστος Καραστέργιος",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Auxis_rochei_rochei_in_Greece.jpg"
 },
 "scomber-colias": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Lanzardo_2.jpg/500px-Lanzardo_2.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Lanzardo_2.jpg"
 },
 "merluccius-merluccius": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Merluccius_merluccius.002_-_Aquarium_Finisterrae.JPG/500px-Merluccius_merluccius.002_-_Aquarium_Finisterrae.JPG",
  "author": "Fernando Losada Rodríguez",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Merluccius_merluccius.002_-_Aquarium_Finisterrae.JPG"
 },
 "pagellus-acarne": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Pagellus_acarne_France.jpg/500px-Pagellus_acarne_France.jpg",
  "author": "jujurenoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pagellus_acarne_France.jpg"
 },
 "pagellus-bogaraveo": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Dorade_rose_(Pagellus_bogaraveo)_(Ifremer_00710-82225).jpg/500px-Dorade_rose_(Pagellus_bogaraveo)_(Ifremer_00710-82225).jpg",
  "author": "Isabelle Cheret (Ifremer)",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dorade_rose_(Pagellus_bogaraveo)_(Ifremer_00710-82225).jpg"
 },
 "pagrus-pagrus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Pagrus_pagrus_20-10-06.jpg/500px-Pagrus_pagrus_20-10-06.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Pagrus_pagrus_20-10-06.jpg"
 },
 "dentex-gibbosus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Dentex_gibbosus.jpg/500px-Dentex_gibbosus.jpg",
  "author": "AKIN KAPTAN",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dentex_gibbosus.jpg"
 },
 "diplodus-annularis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Diplodus_annularis_Minorca.jpg/500px-Diplodus_annularis_Minorca.jpg",
  "author": "Roberto Pillon",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Diplodus_annularis_Minorca.jpg"
 },
 "diplodus-cervinus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sargo_real_(Diplodus_cervinus),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-09,_DD_49.jpg/500px-Sargo_real_(Diplodus_cervinus),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-09,_DD_49.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sargo_real_(Diplodus_cervinus),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-09,_DD_49.jpg"
 },
 "anthias-anthias": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Anthias_anthias.jpg/500px-Anthias_anthias.jpg",
  "author": "Haplochromis",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Anthias_anthias.jpg"
 },
 "apogon-imberbis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pez_cardenal_(Apogon_imberbis),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_96.jpg/500px-Pez_cardenal_(Apogon_imberbis),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_96.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pez_cardenal_(Apogon_imberbis),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-08,_DD_96.jpg"
 },
 "siganus-rivulatus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Sigano_jaspeado_(Siganus_rivulatus),_Yeda,_Arabia_Saudita,_2025-05-19,_DD_86.jpg/500px-Sigano_jaspeado_(Siganus_rivulatus),_Yeda,_Arabia_Saudita,_2025-05-19,_DD_86.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sigano_jaspeado_(Siganus_rivulatus),_Yeda,_Arabia_Saudita,_2025-05-19,_DD_86.jpg"
 },
 "sargocentron-rubrum": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Sargocentron_rubrum.jpg/500px-Sargocentron_rubrum.jpg",
  "author": "Matthieu Sontag (Mirgolth)",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sargocentron_rubrum.jpg"
 },
 "scorpaena-notata": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Esc%C3%B3rpora_(Scorpaena_notata),_Catania,_Sicilia,_Italia,_2025-04-04,_DD_32.jpg/500px-Esc%C3%B3rpora_(Scorpaena_notata),_Catania,_Sicilia,_Italia,_2025-04-04,_DD_32.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Esc%C3%B3rpora_(Scorpaena_notata),_Catania,_Sicilia,_Italia,_2025-04-04,_DD_32.jpg"
 },
 "uranoscopus-scaber": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Uranoscopus.jpg/500px-Uranoscopus.jpg",
  "author": "Yuriy Kvach",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Uranoscopus.jpg"
 },
 "chelidonichthys-lucerna": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Chelidonichthys_lucernus.jpg/500px-Chelidonichthys_lucernus.jpg",
  "author": "Frank-Christian Baum",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Chelidonichthys_lucernus.jpg"
 },
 "mullus-barbatus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Mullus_barbatus_-_Julien_Renoult_-_585826858.jpeg/500px-Mullus_barbatus_-_Julien_Renoult_-_585826858.jpeg",
  "author": "Julien Renoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mullus_barbatus_-_Julien_Renoult_-_585826858.jpeg"
 },
 "gobius-cobitis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Gobius_cobitis_03-01-09_DSCF6562.jpg/500px-Gobius_cobitis_03-01-09_DSCF6562.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Gobius_cobitis_03-01-09_DSCF6562.jpg"
 },
 "gobius-bucchichi": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/1_-_Gobius_bucchichi_27-07-06_DSCF1288.jpg/500px-1_-_Gobius_bucchichi_27-07-06_DSCF1288.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:1_-_Gobius_bucchichi_27-07-06_DSCF1288.jpg"
 },
 "gobius-niger": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Gobius_niger_(Stefano_Guerrieri)_1.jpg/500px-Gobius_niger_(Stefano_Guerrieri)_1.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Gobius_niger_(Stefano_Guerrieri)_1.jpg"
 },
 "parablennius-gattorugine": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Parablennius_gattorugine_Nice.jpg/500px-Parablennius_gattorugine_Nice.jpg",
  "author": "jujurenoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Parablennius_gattorugine_Nice.jpg"
 },
 "parablennius-rouxi": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Parablennius_rouxi_16-09-07.jpg/500px-Parablennius_rouxi_16-09-07.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Parablennius_rouxi_16-09-07.jpg"
 },
 "tripterygion-delaisi": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Moma_amarilla_(Tripterygion_delaisi),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2022-07-29,_DD_32.jpg/500px-Moma_amarilla_(Tripterygion_delaisi),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2022-07-29,_DD_32.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Moma_amarilla_(Tripterygion_delaisi),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2022-07-29,_DD_32.jpg"
 },
 "lophius-piscatorius": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Seeteufel.jpg/500px-Seeteufel.jpg",
  "author": "Meocrisis",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Seeteufel.jpg"
 },
 "synodus-saurus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Synodus_saurus_France.jpg/500px-Synodus_saurus_France.jpg",
  "author": "jujurenoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Synodus_saurus_France.jpg"
 },
 "serranus-hepatus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Serranus_hepatus_France.jpg/500px-Serranus_hepatus_France.jpg",
  "author": "jujurenoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Serranus_hepatus_France.jpg"
 },
 "phycis-phycis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Br%C3%B3tola_de_roca_(Phycis_phycis),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2023-07-27,_DD_22.jpg/500px-Br%C3%B3tola_de_roca_(Phycis_phycis),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2023-07-27,_DD_22.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Br%C3%B3tola_de_roca_(Phycis_phycis),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2023-07-27,_DD_22.jpg"
 },
 "polyprion-americanus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Polyprion_americanus.jpg/500px-Polyprion_americanus.jpg",
  "author": "Auteur inconnu",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Polyprion_americanus.jpg"
 },
 "parupeneus-forsskali": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Parupeneus_forsskali_-_Libby_Keatley_-_602015885.jpeg/500px-Parupeneus_forsskali_-_Libby_Keatley_-_602015885.jpeg",
  "author": "Libby Keatley",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Parupeneus_forsskali_-_Libby_Keatley_-_602015885.jpeg"
 },
 "solea-solea": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Solea_solea_1.jpg/500px-Solea_solea_1.jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Solea_solea_1.jpg"
 },
 "bothus-podas": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Tapaculo_(Bothus_podas),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-05,_DD_64.jpg/500px-Tapaculo_(Bothus_podas),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-05,_DD_64.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tapaculo_(Bothus_podas),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-05,_DD_64.jpg"
 },
 "scophthalmus-rhombus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Scophthalmus_rhombus.jpg/500px-Scophthalmus_rhombus.jpg",
  "author": "MacGillivray (illustration)",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Scophthalmus_rhombus.jpg"
 },
 "symphodus-ocellatus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Symphodus_ocellatus_24-05-07_(Stefano_Guerrieri).jpg/500px-Symphodus_ocellatus_24-05-07_(Stefano_Guerrieri).jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Symphodus_ocellatus_24-05-07_(Stefano_Guerrieri).jpg"
 },
 "symphodus-mediterraneus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Vagueta_(Symphodus_mediterraneus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2022-07-19,_DD_60.jpg/500px-Vagueta_(Symphodus_mediterraneus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2022-07-19,_DD_60.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Vagueta_(Symphodus_mediterraneus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2022-07-19,_DD_60.jpg"
 },
 "symphodus-roissali": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Symphodus_roissali_17-04-06_(Stefano_Guerrieri).jpg/500px-Symphodus_roissali_17-04-06_(Stefano_Guerrieri).jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Symphodus_roissali_17-04-06_(Stefano_Guerrieri).jpg"
 },
 "centrolabrus-melanocercus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Centrolabrus_melanocercus_France.jpg/500px-Centrolabrus_melanocercus_France.jpg",
  "author": "donalddavesne",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Centrolabrus_melanocercus_France.jpg"
 },
 "symphodus-rostratus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Symphodus_rostratus_Stefano_Guerrieri.jpg/500px-Symphodus_rostratus_Stefano_Guerrieri.jpg",
  "author": "Etrusko25",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Symphodus_rostratus_Stefano_Guerrieri.jpg"
 },
 "labrus-viridis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Labrus_viridis_France.jpg/500px-Labrus_viridis_France.jpg",
  "author": "donalddavesne",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Labrus_viridis_France.jpg"
 },
 "xyrichtys-novacula": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Pez_peine_(Xyrichtys_novacula),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-09,_DD_33.jpg/500px-Pez_peine_(Xyrichtys_novacula),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-09,_DD_33.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pez_peine_(Xyrichtys_novacula),_franja_marina_Teno-Rasca,_Tenerife,_Espa%C3%B1a,_2022-01-09,_DD_33.jpg"
 },
 "sparisoma-cretense": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Sparisoma_cretense.jpg/500px-Sparisoma_cretense.jpg",
  "author": "Fernando Herranz Martín",
  "license": "CC BY-SA 2.5 es",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/es/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Sparisoma_cretense.jpg"
 },
 "ophisurus-serpens": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Ophisurus_serpens1.jpg/500px-Ophisurus_serpens1.jpg",
  "author": "Andrew Smith",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Ophisurus_serpens1.jpg"
 },
 "zeus-faber": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Zeus.faber.jpg/500px-Zeus.faber.jpg",
  "author": "Kleines.Opossum",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Zeus.faber.jpg"
 },
 "mola-mola": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Mola_mola.jpg/500px-Mola_mola.jpg",
  "author": "U.S. National Oceanic and Atmospheric Administration",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Mola_mola.jpg"
 },
 "balistes-capriscus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Pez_ballesta_(Balistes_capriscus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-10,_DD_11.jpg/500px-Pez_ballesta_(Balistes_capriscus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-10,_DD_11.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pez_ballesta_(Balistes_capriscus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2021-09-10,_DD_11.jpg"
 },
 "stephanolepis-diaspros": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Stephanolepis_diaspros_Pakistan.png/500px-Stephanolepis_diaspros_Pakistan.png",
  "author": "Hamid Badar Osmany",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Stephanolepis_diaspros_Pakistan.png"
 },
 "torquigener-flavimaculosus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Tetraod%C3%B3ntido_(Torquigener_flavimaculosus),_Pistol_Bay,_Pafos,_Chipre,_2021-12-12,_DD_11.jpg/500px-Tetraod%C3%B3ntido_(Torquigener_flavimaculosus),_Pistol_Bay,_Pafos,_Chipre,_2021-12-12,_DD_11.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tetraod%C3%B3ntido_(Torquigener_flavimaculosus),_Pistol_Bay,_Pafos,_Chipre,_2021-12-12,_DD_11.jpg"
 },
 "pterois-volitans": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Pterois_volitans_Manado-e_edit.jpg/500px-Pterois_volitans_Manado-e_edit.jpg",
  "author": "Jens Petersen (retouches : Olegiwit, Fir0002)",
  "license": "CC BY 2.5",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
  "page": "https://commons.wikimedia.org/wiki/File:Pterois_volitans_Manado-e_edit.jpg"
 },
 "necora-puber": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/N%C3%A9cora_(Necora_puber),_Set%C3%BAbal,_Portugal,_2020-08-01,_DD_08.jpg/500px-N%C3%A9cora_(Necora_puber),_Set%C3%BAbal,_Portugal,_2020-08-01,_DD_08.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:N%C3%A9cora_(Necora_puber),_Set%C3%BAbal,_Portugal,_2020-08-01,_DD_08.jpg"
 },
 "polybius-depurator": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Liocarcinus_depurator.jpg/500px-Liocarcinus_depurator.jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Liocarcinus_depurator.jpg"
 },
 "xantho-poressa": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Xantho_poressa_2008_G1.jpg/500px-Xantho_poressa_2008_G1.jpg",
  "author": "George Chernilevsky",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Xantho_poressa_2008_G1.jpg"
 },
 "maja-crispata": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Maja_crispata.jpg/500px-Maja_crispata.jpg",
  "author": "Massimiliano DE MARTINO",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Maja_crispata.jpg"
 },
 "herbstia-condyliata": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Herbstia_condyliata.jpg/500px-Herbstia_condyliata.jpg",
  "author": "Massimiliano DE MARTINO",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Herbstia_condyliata.jpg"
 },
 "ilia-nucleus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Ilia_nucleus_-_Finnish_Museum_of_Natural_History_-_DSC04683.JPG/500px-Ilia_nucleus_-_Finnish_Museum_of_Natural_History_-_DSC04683.JPG",
  "author": "Daderot",
  "license": "CC0",
  "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Ilia_nucleus_-_Finnish_Museum_of_Natural_History_-_DSC04683.JPG"
 },
 "goneplax-rhomboides": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Goneplax_rhomboides.jpg/500px-Goneplax_rhomboides.jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Goneplax_rhomboides.jpg"
 },
 "paromola-cuvieri": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Paromola_cuvieri.jpg/500px-Paromola_cuvieri.jpg",
  "author": "Govern de les Illes Balears",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Paromola_cuvieri.jpg"
 },
 "crangon-crangon": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Crangon_crangon_(dorsal).jpg/500px-Crangon_crangon_(dorsal).jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Crangon_crangon_(dorsal).jpg"
 },
 "stenopus-spinosus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Stenopus_spinosus_1.jpg/500px-Stenopus_spinosus_1.jpg",
  "author": "Pino Bucca",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Stenopus_spinosus_1.jpg"
 },
 "gnathophyllum-elegans": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Gnathophyllum_elegans_(MNHN-IU-2013-2464).jpeg/500px-Gnathophyllum_elegans_(MNHN-IU-2013-2464).jpeg",
  "author": "Corbari L.",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Gnathophyllum_elegans_(MNHN-IU-2013-2464).jpeg"
 },
 "periclimenes-amethysteus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Periclimenes_amethysteus.jpg/500px-Periclimenes_amethysteus.jpg",
  "author": "Pino Bucca",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Periclimenes_amethysteus.jpg"
 },
 "aristaeomorpha-foliacea": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Fish4525_-_Flickr_-_NOAA_Photo_Library.jpg/500px-Fish4525_-_Flickr_-_NOAA_Photo_Library.jpg",
  "author": "Brandi Noble (NOAA/NMFS/SEFSC)",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Fish4525_-_Flickr_-_NOAA_Photo_Library.jpg"
 },
 "plesionika-edwardsii": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Fish4555_-_Flickr_-_NOAA_Photo_Library.jpg/500px-Fish4555_-_Flickr_-_NOAA_Photo_Library.jpg",
  "author": "Brandi Noble (NOAA/NMFS/SEFSC)",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Fish4555_-_Flickr_-_NOAA_Photo_Library.jpg"
 },
 "penaeus-japonicus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Marsupenaeus_japonicus.jpg/500px-Marsupenaeus_japonicus.jpg",
  "author": "James P. McVey (NOAA)",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Marsupenaeus_japonicus.jpg"
 },
 "palinurus-mauritanicus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Langouste_rose_%28Palinurus_mauritanicus%29_%28Ifremer_00690-80211_-_32683%29.jpg/500px-Langouste_rose_%28Palinurus_mauritanicus%29_%28Ifremer_00690-80211_-_32683%29.jpg",
  "author": "Luisa Metral, Isabelle Cheret (Ifremer)",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Langouste_rose_(Palinurus_mauritanicus)_(Ifremer_00690-80211_-_32683).jpg"
 },
 "calcinus-tubularis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Calcinus_tubularis_1.jpg/500px-Calcinus_tubularis_1.jpg",
  "author": "Federico Stefanelli",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Calcinus_tubularis_1.jpg"
 },
 "paguristes-eremita": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Paguristes_eremita.jpg/500px-Paguristes_eremita.jpg",
  "author": "Massimiliano DE MARTINO",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Paguristes_eremita.jpg"
 },
 "pagurus-anachoretus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Pagurus_anachoretus.jpg/500px-Pagurus_anachoretus.jpg",
  "author": "Massimiliano DE MARTINO",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pagurus_anachoretus.jpg"
 },
 "munida-rugosa": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Munida_Rugosa_-_Grotta_di_Nereo_-_primo_piano.jpg/500px-Munida_Rugosa_-_Grotta_di_Nereo_-_primo_piano.jpg",
  "author": "Marco Busdraghi",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Munida_Rugosa_-_Grotta_di_Nereo_-_primo_piano.jpg"
 },
 "octopus-vulgaris": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Octopus_vulgaris2.jpg/500px-Octopus_vulgaris2.jpg",
  "author": "Beckmannjan",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Octopus_vulgaris2.jpg"
 },
 "eledone-moschata": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Eledone_moschata1.jpg/500px-Eledone_moschata1.jpg",
  "author": "Citron (illustration)",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Eledone_moschata1.jpg"
 },
 "eledone-cirrhosa": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Eledone_cirrhosa1.jpg/500px-Eledone_cirrhosa1.jpg",
  "author": "Auteur inconnu",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Eledone_cirrhosa1.jpg"
 },
 "sepia-officinalis": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Sepia_com%C3%BAn_(Sepia_officinalis),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_62.jpg/500px-Sepia_com%C3%BAn_(Sepia_officinalis),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_62.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Sepia_com%C3%BAn_(Sepia_officinalis),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_62.jpg"
 },
 "loligo-vulgaris": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Loligo_vulgaris.jpg/500px-Loligo_vulgaris.jpg",
  "author": "Hans Hillewaert",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Loligo_vulgaris.jpg"
 },
 "illex-coindetii": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Illex_coindetii.jpg/500px-Illex_coindetii.jpg",
  "author": "Citron (illustration)",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Illex_coindetii.jpg"
 },
 "todarodes-sagittatus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Todarodes_sagittatus.jpg/500px-Todarodes_sagittatus.jpg",
  "author": "Dariozo",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Todarodes_sagittatus.jpg"
 },
 "sepiola-rondeletii": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Sepiola_rondeleti_(Merculiano).jpg/500px-Sepiola_rondeleti_(Merculiano).jpg",
  "author": "Comingio Merculiano (illustration)",
  "license": "Public domain",
  "licenseUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Sepiola_rondeleti_(Merculiano).jpg"
 },
 "scorpaena-porcus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Pez_escorpi%C3%B3n_negro_(Scorpaena_porcus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-23,_DD_35.jpg/500px-Pez_escorpi%C3%B3n_negro_(Scorpaena_porcus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-23,_DD_35.jpg",
  "author": "Diego Delso",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pez_escorpi%C3%B3n_negro_(Scorpaena_porcus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-23,_DD_35.jpg"
 },
 "parapenaeus-longirostris": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Crevette_rose_du_large_(Parapenaeus_longirostris)_(Ifremer_00682-79444_-_32223).jpg/500px-Crevette_rose_du_large_(Parapenaeus_longirostris)_(Ifremer_00682-79444_-_32223).jpg",
  "author": "Isabelle Cheret (Ifremer)",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Crevette_rose_du_large_(Parapenaeus_longirostris)_(Ifremer_00682-79444_-_32223).jpg"
 },
 "penaeus-kerathurus": {
  "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Penaeus_kerathurus_France.jpg/500px-Penaeus_kerathurus_France.jpg",
  "author": "jujurenoult",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Penaeus_kerathurus_France.jpg"
 }
};
