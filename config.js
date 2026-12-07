/* Instellingen van de trainingstool. Dit is het enige bestand dat je hoeft aan te passen. */
window.TRAINING_CONFIG = {
  /* Supabase: Project Settings > API. De URL en de anon/publishable key zijn bedoeld om openbaar in een webpagina te staan. */
  supabaseUrl: "https://rhlbyzctemwsfctfmnep.supabase.co",
  supabaseAnonKey: "sb_publishable_JRCXp-8KdmmvC5CphI61Eg_HWSvJhXU",

  /* Wie zich met precies deze naam aanmeldt, krijgt automatisch de trainersmodus. */
  trainers: ["Nick Praas", "Thijs Bruins"],

  /* Trainingen, sessies (datum JJJJ-MM-DD, dagdeel "overdag" of "avond") en onderdelen.
     Per onderdeel mogelijk: titel, duur (minuten), intro, punten [..], afas [menupaden], tip.
     Wijzig een id niet meer zodra er feedback op is gegeven. */
  trainingen: [
    {
      "id": "finance",
      "titel": "Finance",
      "doelgroep": "Voor de financiële administratie",
      "concept": false,
      "sessies": [
        {
          "id": "finance",
          "datum": "2026-12-10",
          "dagdeel": "overdag"
        }
      ],
      "onderdelen": [
        {
          "id": "f1",
          "titel": "Werken in Profit: administraties en dagboeken",
          "duur": 15,
          "intro": "In Profit werk je altijd in één administratie tegelijk. Eerst de basis: welke administratie open staat, welke dagboeken er zijn en hoe je een journaalpost terugvindt.",
          "punten": [
            "Controleer in de statusbalk welke administratie open staat en wissel waar nodig van administratie",
            "Zeven administraties: SUPERP TC, Interdobs, Powerdobs, SynTouch, Blueberry ICT, SUPERP Holdco en TTM Topco",
            "Naast de standaarddagboeken zijn er intercompany-dagboeken (inkoop en verkoop) en intercompany handmatig (inkoop en verkoop)",
            "Het memoriaal kent geen beoordeling via een workflow",
            "Een journaalpost terugvinden via het dagboek of de grootboekrekening"
          ],
          "afas": [
            "Financieel / Grootboek / Dagboek",
            "Financieel / Grootboek / Grootboekrekening"
          ],
          "tip": "Een boeking in de verkeerde administratie komt ook in de verkeerde btw-aangifte terecht. Kijk dus eerst naar de statusbalk voordat je boekt."
        },
        {
          "id": "f2",
          "titel": "Inkoopfacturen boeken vanuit de e-factuurweergave",
          "duur": 25,
          "intro": "Inkoopfacturen komen per administratie binnen via een eigen mailadres. Scan & herken leest de pdf uit en maakt er een e-factuur van. Jij controleert de herkende gegevens in Profit en boekt de factuur; daarna start de workflow inkoopfactuur in InSite.",
          "punten": [
            "De weergave Openstaande e-facturen en de statussen: nieuw, onbekende crediteur, dubbel ontvangen, verwerkt",
            "Herkende crediteur, factuurnummer en bedragen controleren tegen de pdf",
            "Onbekende crediteur: eerst de inkooprelatie aanmaken, dan de crediteur opnieuw laten bepalen",
            "Boeken via de actie Boeken journaalpost: grootboekrekening, btw-code en kostenplaats (as 1)",
            "Na het boeken start de workflow; de beoordeling zelf gebeurt in InSite",
            "Nog niet definitief: de mailadressen per administratie en het MUBL-profiel"
          ],
          "afas": [
            "Financieel / Crediteur / E-factuur"
          ],
          "tip": "Herkent Scan & herken een veld niet goed, geef dan in de eigenschappen van de e-factuur aan waar het op de pdf staat. Profit gebruikt dat bij volgende facturen van dezelfde crediteur."
        },
        {
          "id": "f3",
          "titel": "Procuratie: hoe je codering de beoordelaar bepaalt",
          "duur": 15,
          "intro": "Wie een inkoopfactuur beoordeelt, volgt uit het procuratieschema. Profit kijkt daarvoor naar de kostenplaats (as 1) en de grootboekrekening die je bij het boeken invult.",
          "punten": [
            "Grondslag voor de beoordelaar: kostenplaats (as 1) en grootboekrekening",
            "Grensbedragen: tot 250 euro, tot 750 euro en boven 750 euro",
            "Een verkeerde kostenplaats of rekening levert een verkeerde beoordelaar op",
            "Het vier-ogenprincipe: als budgethouder en beoordelaar dezelfde persoon zijn, volgt een extra beoordeling",
            "Casus: één leasefactuur met meerdere budgethouders"
          ],
          "afas": [
            "Financieel / Crediteur / E-factuur"
          ],
          "tip": "Het volledige procuratieschema staat in de bijlage bij de SIMPLR-taak. Controleer vóór de training of de aangepaste volgorde van de workflow live staat."
        },
        {
          "id": "f4",
          "titel": "Crediteuren betalen met een betaalopdracht",
          "duur": 20,
          "intro": "Met een betaalopdracht selecteer je de openstaande inkoopfacturen die betaald moeten worden. Via de bankkoppeling gaat de opdracht naar de bank, waar je hem alleen nog signeert.",
          "punten": [
            "Nieuwe betaalopdracht: bankrekening kiezen, peildatum en betaalwijze controleren",
            "De facturen in de opdracht nalopen en uitsluiten wat niet mee mag",
            "Verwerken betaalopdracht: de opdracht wordt definitief en gaat via de bankkoppeling naar de bank",
            "Signeren in internetbankieren",
            "Factuur komt niet mee: controleer de peildatum, de betaalwijze van de crediteur en of de factuur al in een andere opdracht zit",
            "Voert de bank de opdracht niet uit, dan storneer je de opdracht"
          ],
          "afas": [
            "Financieel / Crediteur / Betaalopdracht",
            "Financieel / Crediteur / Crediteur"
          ],
          "tip": "Een factuur van een crediteur met een nog niet beoordeelde bankrekening gaat niet mee in de betaalopdracht. Laat nieuwe bankrekeningen dus op tijd beoordelen."
        },
        {
          "id": "f5",
          "titel": "Bankafschriften verwerken en afletteren",
          "duur": 25,
          "intro": "Via de bankkoppeling met Rabobank, ING en ABN AMRO komen de afschriften automatisch in Profit. Profit lettert zoveel mogelijk zelf af tegen openstaande posten; de rest verwerk je handmatig.",
          "punten": [
            "Bankafschriften ophalen en openen",
            "Automatisch verwerken: Profit koppelt regels aan openstaande posten van debiteuren en crediteuren of aan een grootboekrekening",
            "Niet-herkende regels handmatig afletteren",
            "Betalingen lopen via de tussenrekening Betalingen onderweg; die hoort na verwerking op nul te staan",
            "Terugbetalingen aan debiteuren worden handmatig via de bank verwerkt",
            "Geen afschrift binnen: controleer de communicatieservice"
          ],
          "afas": [
            "Financieel / Boeken / Bankafschrift",
            "Algemeen / Communicatieservice / Verzenden en ontvangen"
          ],
          "tip": "De spaarrekeningen bij ING hebben geen eigen IBAN en zijn nog niet ingericht. Daar loopt nog een uitzoekpunt."
        },
        {
          "id": "f6",
          "titel": "Verkoopfacturen, creditfacturen en debiteuren",
          "duur": 20,
          "intro": "Facturen voor uren en declaraties komen uit Flex en worden automatisch gejournaliseerd. Financieel bewaakt de openstaande posten en handelt af wat buiten Flex om gaat.",
          "punten": [
            "Waar de facturen uit Flex in Financieel terechtkomen",
            "Handmatige facturen, bijvoorbeeld voor licenties of de verkoop van een auto uit de activa",
            "Een creditfactuur tegen de oorspronkelijke factuur afletteren via een memoriaal",
            "Openstaande posten van debiteuren raadplegen",
            "Terugbetalen aan een debiteur gaat handmatig via de bank"
          ],
          "afas": [
            "Financieel / Debiteur / Overzicht / Openstaande posten",
            "Financieel / Boeken / Dagboek"
          ],
          "tip": "Voor het factureren van licenties zijn nog geen artikelen aangemaakt (bevinding van 17 november). Die journalisering is dus nog niet getest."
        },
        {
          "id": "f7",
          "titel": "Memoriaal, rekening-courant en intercompany",
          "duur": 25,
          "intro": "Wat niet in een inkoop-, verkoop- of bankboek past, boek je in het memoriaal. Met zeven administraties boek je daarnaast regelmatig tussen administraties: via rekening-courant of via intercompany.",
          "punten": [
            "Memoriaal boeken: per journaalpost moeten debet en credit in evenwicht zijn",
            "Rekening-courant: een factuur in de ene administratie boeken met de kostenregel in de andere, via het subboekingsscherm",
            "De bijlage van zo'n factuur is alleen zichtbaar in de administratie waar de factuur geboekt is",
            "De rekening-courantsaldi van twee administraties moeten tegen elkaar wegvallen",
            "Intercompany-facturen uit Flex komen in de intercompany-dagboeken; controleer of ze op de juiste rekening landen",
            "Nog open: de journalisering bij inhuur van een zzp'er via een andere administratie (agendapunt stuurgroep)"
          ],
          "afas": [
            "Financieel / Boeken / Dagboek"
          ],
          "tip": "Er zijn geen nieuwe rekening-courantverhoudingen nodig: de standaardverhoudingen tussen de administraties worden gebruikt, met grootboekrekeningen per administratie."
        },
        {
          "id": "f8",
          "titel": "Verbijzondering en rapportage",
          "duur": 20,
          "intro": "Sturing gebeurt vooral per Craft, met daaronder een kostenplaats per medewerker. Daarvoor moeten de verbijzonderingsassen bij het boeken goed gevuld zijn.",
          "punten": [
            "De vier assen: 1 Cost Center/Profit Center, 2 Direct/Indirect, 3 Medewerker, 4 NEN/Niet-NEN",
            "Bij het boeken van kosten en omzet altijd as 1 invullen",
            "Saldi per as raadplegen en doorklikken naar de mutaties",
            "Rapporten zoals de verbijzonderde kolommenbalans en het verbijzonderd exploitatieoverzicht",
            "Kolommenbalans voor één administratie, alle administraties of een administratieset"
          ],
          "afas": [
            "Financieel / Verbijzondering / Verbijzondering per as",
            "Financieel / Verbijzondering / Code verbijzondering",
            "Financieel / Grootboek / Overzicht / Kolommenbalans",
            "Financieel / Uitvoer / Rapport"
          ],
          "tip": "Nog open uit de test: per administratie staat het aantal assen op 2, en bij journaliseren vanuit Flex wordt nu alleen as 1 gevuld. Benoem dit als aandachtspunt voor de eerste maandrapportage."
        },
        {
          "id": "f9",
          "titel": "Vaste activa",
          "duur": 15,
          "intro": "Activa leg je vast in de juiste activagroep. Profit berekent de commerciële afschrijving en journaliseert die per periode, verdicht per activagroep.",
          "punten": [
            "Activagroepen: Verbouwingen, Inventaris, Computerapparatuur, Vervoermiddelen en Goodwill",
            "Een actief toevoegen met aanschafwaarde, begindatum en looptijd",
            "Afschrijvingen journaliseren per periode",
            "Een actief verkopen of buiten gebruik stellen"
          ],
          "afas": [
            "Financieel / Vaste activa / Actief",
            "Financieel / Vaste activa / Activagroep",
            "Financieel / Vaste activa / Journaliseren"
          ],
          "tip": "Voeg je een actief toe met een begindatum in een geblokkeerde periode, dan maakt Profit een inhaalafschrijving in de eerste open periode."
        },
        {
          "id": "f10",
          "titel": "Btw- en icp-aangifte",
          "duur": 20,
          "intro": "De btw-aangifte maak je in Profit en verstuur je ook vanuit Profit naar de Belastingdienst. Holdco en SUPERP TC doen als fiscale eenheid maandelijks aangifte, de andere administraties per kwartaal.",
          "punten": [
            "Aangiften in chronologische volgorde aanmaken",
            "De aangifte controleren tegen de btw-rekeningen",
            "Definitief maken, klaarzetten en verzenden",
            "De status volgen: rood is afgekeurd, groen is ontvangen",
            "Bij de aangifte maakt Profit automatisch een openstaande post voor de Belastingdienst aan",
            "De icp-aangifte loopt in hetzelfde tijdvak mee"
          ],
          "afas": [
            "Financieel / Btw/icp / Btw/icp-aangifte",
            "Financieel / Beheer / Instellingen administratie"
          ],
          "tip": "Verzenden lukt pas als het communicatieprofiel (CIS) is ingericht. Dat staat nog open."
        },
        {
          "id": "f11",
          "titel": "Loonjournaalpost controleren",
          "duur": 10,
          "intro": "Na elke salarisverwerking komt de loonjournaalpost per werkgever in Financieel. Financieel controleert of alles op de juiste rekeningen en kostenplaatsen landt.",
          "punten": [
            "Waar de loonjournaalpost in Financieel terechtkomt",
            "Controleren of de looncomponenten op de juiste grootboekrekeningen landen",
            "Aansluiten met de salarisbetaling via de bank",
            "Ontbrekende rekeningen melden: na de schaduwverloning volgt een laatste controle"
          ],
          "afas": [
            "Financieel / Grootboek / Dagboek",
            "Financieel / Grootboek / Grootboekrekening"
          ],
          "tip": "De journaalstructuur is ingericht. Na de schaduwverloning in december wordt gecontroleerd of de journaalposten kloppen."
        },
        {
          "id": "f12",
          "titel": "Periode afsluiten",
          "duur": 20,
          "intro": "Aan het eind van een periode controleer je de administratie met de Finance Auditor en blokkeer je de periode, zodat er niet meer in geboekt kan worden.",
          "punten": [
            "Resultaten van de Finance Auditor bekijken en de meldingen opvolgen",
            "Afspreken wie de controle periodiek uitvoert",
            "Periode blokkeren op drie niveaus: periodetabel (hele omgeving), administratie of dagboek",
            "Deblokkeren door een bevoegde gebruiker",
            "Consolidatie volgt later: administratiesets voor Holdco en Topco met de eliminatieadministraties 11 en 12"
          ],
          "afas": [
            "Financieel / Finance Auditor / Resultaat",
            "Financieel / Beheer / Instellingen administratie",
            "Financieel / Grootboek / Dagboek",
            "Algemeen / Inrichting / Periode-instellingen / Periodetabel"
          ],
          "tip": "Een periode blokkeren in de periodetabel geldt voor alle administraties tegelijk. Blokkeer per administratie als je één administratie eerder wilt afsluiten."
        },
        {
          "id": "f13",
          "titel": "De eerste maand: overgang per 1 januari",
          "duur": 10,
          "intro": "De beginbalans per 1 januari 2027 komt via de conversie in Profit. Eén ding vraagt in januari extra aandacht: de uren van december worden pas in januari gefactureerd.",
          "punten": [
            "De beginbalans komt uit de conversie; controleer de saldibalans en de openstaande posten tegen de oude administratie",
            "Het onderhanden werk van december staat in de beginbalans",
            "Facturen over december-uren boek je in januari als journaalpost, met de onderhanden-werkrekening als tegenrekening",
            "Vóór livegang nog af: bankkoppeling, CIS-profiel, MUBL-profiel en het grootboek voor payroll"
          ],
          "afas": [
            "Financieel / Grootboek / Overzicht / Kolommenbalans"
          ]
        },
        {
          "id": "f14",
          "titel": "Vragen en afsluiting",
          "duur": 10,
          "intro": "Ruimte voor vragen, en een terugblik op de onderdelen die nog onduidelijk zijn."
        }
      ]
    },
    {
      "id": "hr",
      "titel": "HR",
      "doelgroep": "Voor HR-medewerkers",
      "concept": true,
      "sessies": [
        {
          "id": "hr",
          "datum": "2026-12-15",
          "dagdeel": "overdag"
        }
      ],
      "onderdelen": [
        {
          "id": "h1",
          "titel": "Werken in AFAS Profit en InSite"
        },
        {
          "id": "h2",
          "titel": "Medewerkerdossier en persoonsgegevens"
        },
        {
          "id": "h3",
          "titel": "In dienst, wijzigingen en uit dienst"
        },
        {
          "id": "h4",
          "titel": "Verlof en verzuim"
        },
        {
          "id": "h5",
          "titel": "Workflows en taken"
        },
        {
          "id": "h6",
          "titel": "Rapportages"
        }
      ]
    },
    {
      "id": "backoffice",
      "titel": "Backoffice",
      "doelgroep": "Voor de backoffice",
      "concept": true,
      "sessies": [
        {
          "id": "backoffice",
          "datum": "2026-12-17",
          "dagdeel": "overdag"
        }
      ],
      "onderdelen": [
        {
          "id": "b1",
          "titel": "Werken in AFAS Profit en InSite"
        },
        {
          "id": "b2",
          "titel": "Relaties en opdrachtgevers"
        },
        {
          "id": "b3",
          "titel": "Plaatsingen en opdrachten"
        },
        {
          "id": "b4",
          "titel": "Urenverwerking"
        },
        {
          "id": "b5",
          "titel": "Facturatie"
        },
        {
          "id": "b6",
          "titel": "Rapportages"
        }
      ]
    },
    {
      "id": "leidinggevenden",
      "titel": "Leidinggevenden",
      "doelgroep": "Voor leidinggevenden",
      "concept": true,
      "sessies": [
        {
          "id": "leidinggevenden-15dec",
          "datum": "2026-12-15",
          "dagdeel": "avond"
        },
        {
          "id": "leidinggevenden-17dec",
          "datum": "2026-12-17",
          "dagdeel": "avond"
        }
      ],
      "onderdelen": [
        {
          "id": "l1",
          "titel": "Je InSite-omgeving"
        },
        {
          "id": "l2",
          "titel": "Taken en signalen"
        },
        {
          "id": "l3",
          "titel": "Verlof en verzuim van je team"
        },
        {
          "id": "l4",
          "titel": "Uren en declaraties accorderen"
        },
        {
          "id": "l5",
          "titel": "Gegevens van je team inzien"
        }
      ]
    }
  ]
};
