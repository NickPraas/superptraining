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
      "doelgroep": "Voor de financiële administratie, 10:00 tot 15:00",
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
          "id": "f01",
          "titel": "Wat er verandert voor finance",
          "duur": 10,
          "intro": "10:00 · Omzet en inkoop uit Flex komen straks automatisch in het grootboek. Finance boekt daardoor minder zelf, maar moet beter begrijpen wat het systeem boekt.",
          "punten": [
            "Nu: rapporteren via financiële mutaties en een vertaaltabel in Excel; straks: één omgeving en één rekeningschema voor alle labels",
            "Intercompany op regie gaat automatisch; vaste doorbelastingen lopen via abonnementen",
            "Marge per medewerker komt direct uit de verbijzondering",
            "Doelen van vandaag: elke boeking herleiden, correcties volgen en maandelijks controleren"
          ],
          "tip": "De automatisering werkt alleen als de bron klopt. Een verkeerd item of een ontbrekende kostenplaats komt direct in het grootboek terecht."
        },
        {
          "id": "f02",
          "titel": "Eén omgeving, meerdere administraties",
          "duur": 10,
          "intro": "Alle administraties delen dezelfde inrichting: grootboekschema, items en integratierekeningen.",
          "punten": [
            "Werkmaatschappijen: SUPERP TC, SynTouch, Interdobs (Powerdobs is gefuseerd) en Blueberry ICT",
            "Holdings: SUPERP Holdco, TTM Topco en Syngroup",
            "Eliminatieadministraties 11 en 12 zijn alleen voor de consolidatie, met de administratiesets Holdco en Topco",
            "Btw: fiscale eenheid met Holdco als hoofdadministratie en SUPERP TC als subadministratie, maandaangifte"
          ]
        },
        {
          "id": "f03",
          "titel": "Rekeningschema en integratierekeningen",
          "duur": 15,
          "intro": "Eén rekeningschema voor alle labels, gebaseerd op de AFAS-template. De integratierekeningen bepalen op welke rekening een boeking uit Flex landt.",
          "punten": [
            "Omzet: 8000 eigen personeel, 8010 eigen personeel IC, 8100 inhuur, 8101 kickbackfee, 8110 inhuur IC, 8200 fixed fee, 8300 licenties",
            "Inkoop: 7100 inhuur, 7110 inhuur IC",
            "Balans: 3300, 3310 en 3400 (de tussenrekeningen), 1500 btw te vorderen, 1510 btw te betalen",
            "Een integratierekening bestaat uit boekingssoort, omschrijving en grootboekrekening",
            "Welke omschrijving geldt, volgt uit de integratiegroep van het item of de kostensoort"
          ],
          "tip": "Een verkeerd item op een plaatsing geeft direct een verkeerde omzetrekening. Let de eerste maanden extra op de rekeningkeuze: het schema is voor iedereen nieuw."
        },
        {
          "id": "f04",
          "titel": "Vier verbijzonderingsassen",
          "duur": 15,
          "intro": "De grootboekrekening bepaalt per as of er verbijzonderd moet worden. Een omzetrekening vraagt dus andere assen dan een kostenrekening.",
          "punten": [
            "As 1 Cost center / Profit center: omzet, kosten en loonkosten, de basis voor sturing op Craft",
            "As 2 Direct / Indirect: kosten en loonkosten",
            "As 3 Medewerker: omzet, kosten en loonkosten, voor de marge per medewerker",
            "As 4 NEN / Niet-NEN: omzet"
          ],
          "afas": [
            "Financieel / Verbijzondering / Verbijzondering per as"
          ],
          "tip": "De kostenplaats per medewerker moet bestaan vóór de eerste boeking, ook voor een losse inkoopfactuur zoals lease. Voor de controle is er een kostenplaatscontrole-dashboard."
        },
        {
          "id": "f05",
          "titel": "Dagboeken en perioden",
          "duur": 10,
          "intro": "Aan de dagboekcode zie je in de financiële mutaties direct uit welk proces een boeking komt.",
          "punten": [
            "Standaard per administratie: verkoop, inkoop, bank en memoriaal; het memoriaal heeft geen beoordelingsworkflow",
            "Automatische en handmatige IC-facturen hebben elk een eigen dagboek",
            "Voorbeeld: dagboek 71 Verkoopboek projecten bij de kickbackfee",
            "Periode blokkeren kan op drie niveaus: dagboek, administratie en de hele omgeving"
          ],
          "afas": [
            "Financieel / Grootboek / Dagboek"
          ]
        },
        {
          "id": "f06",
          "titel": "Drie boekmomenten en drie tussenrekeningen",
          "duur": 15,
          "intro": "11:00 · Boekingsgangen. Elke stroom uit Flex boekt op dezelfde drie momenten, met drie tussenrekeningen als spil van de maandcontrole.",
          "punten": [
            "Moment 1, declaratie goedgekeurd: omzet naar 3300 en de omzetrekening; bij inhuur ook 7100 en 3400",
            "Moment 2, verkoopfactuur gejournaliseerd: debiteur ontstaat, 3300 wordt afgeboekt, btw naar 1510",
            "Moment 3, selfbilling-factuur: crediteur ontstaat, 3400 wordt afgeboekt, btw naar 1500",
            "3300 Nog te factureren omzet: loopt naar nul als alles gefactureerd is",
            "3310 Nog te factureren termijnen: voortgang min gefactureerde termijnen per project; credit is vooruit gefactureerd",
            "3400 Nog te factureren inkoopdeclaraties: loopt naar nul na inkoop genereren"
          ],
          "tip": "De omzet staat in de periode van goedkeuring, niet in de periode van facturatie. Een saldo op een tussenrekening is normaal, zolang je het kunt verklaren."
        },
        {
          "id": "f07",
          "titel": "Stroom 1 · Regie eigen personeel",
          "duur": 10,
          "intro": "De basisstroom: 40 uur à € 120 bij een externe klant. Alle andere stromen zijn hier een variatie op.",
          "punten": [
            "Declaratie goedgekeurd: D 3300 € 4.800 / C 8000 € 4.800",
            "Verkoopfactuur: D debiteur € 5.808 / C 3300 € 4.800 / C 1510 € 1.008",
            "Verbijzondering: cost center en medewerker komen van de medewerker; NEN of niet-NEN volgt uit de plaatsing",
            "Na facturatie staat 3300 voor deze declaratie weer op nul"
          ]
        },
        {
          "id": "f08",
          "titel": "Stroom 2 · Regie zzp met selfbilling",
          "duur": 15,
          "intro": "Verkoop € 120 en inkoop € 90 per uur, 40 uur. Verkoop en inkoop ontstaan los van elkaar uit dezelfde declaratieregels.",
          "punten": [
            "Declaratie goedgekeurd: D 3300 / C 8100 € 4.800 en D 7100 / C 3400 € 3.600",
            "Verkoopfactuur: D debiteur € 5.808 / C 3300 € 4.800 / C 1510 € 1.008",
            "Selfbilling-factuur: D 3400 € 3.600 en D 1500 € 756 / C crediteur € 4.356",
            "De marge van € 1.200 (8100 min 7100) staat al bij goedkeuring in het grootboek"
          ],
          "tip": "Omdat de inkoopkosten al bij goedkeuring via 3400 worden geboekt, klopt de marge in de periode zelf, ook als de selfbilling-factuur later volgt."
        },
        {
          "id": "f09",
          "titel": "Stroom 3 · Intercompany",
          "duur": 15,
          "intro": "Een medewerker van SUPERP werkt op een project van SynTouch. De IC-facturen ontstaan automatisch zodra de medewerker bij een andere bv in dienst is dan de bv die factureert.",
          "punten": [
            "SynTouch, goedkeuring: D 3300 / C 8010 € 4.800",
            "SynTouch, factuur aan de klant: D debiteur € 5.808 / C 3300 € 4.800 / C 1510 € 1.008",
            "SynTouch, IC-inkoopfactuur: D 7110 € 4.800 en D 1500 € 1.008 / C crediteur SUPERP € 5.808",
            "SUPERP, IC-verkoopfactuur: D debiteur SynTouch € 5.808 / C 8010 € 4.800 / C 1510 € 1.008",
            "Het IC-tarief is gelijk aan het verkooptarief: de marge komt bij de werkgever",
            "Bij een zzp'er via intercompany komt de IC-opbrengst op 8110"
          ]
        },
        {
          "id": "f10",
          "titel": "Opdracht 1 · Herleid een journaalpost",
          "duur": 20,
          "intro": "15 minuten in de testomgeving, daarna klassikaal één voorbeeld per stroom bespreken.",
          "punten": [
            "Open de financiële mutaties en kies een journaalpost van een verkoopfactuur",
            "Open via de mutatie de factuur en bekijk de onderliggende declaratie",
            "Zoek de journaalpost van de goedkeuring van diezelfde declaratie",
            "Verklaar per regel: rekening, bedrag en verbijzondering"
          ],
          "tip": "Resultaat: per regel weet je uit welke stap hij komt, en 3300 sluit voor deze declaratie. Gebruik een regie-, zzp- of IC-voorbeeld."
        },
        {
          "id": "f11",
          "titel": "Stroom 4 · Fixed price",
          "duur": 15,
          "intro": "12:45 · Na de lunch. Bij fixed price wordt omzet geboekt op voortgang en gefactureerd op termijn.",
          "punten": [
            "Maandelijks wordt de voortgang uit de nacalculatie geïmporteerd: D 3310 / C 8200 per medewerker",
            "Termijnfactuur, voorbeeld Roba Metals: D debiteur € 30.250 / C 3310 € 25.000 / C 1510 € 5.250",
            "Per project controleren: het projectnummer staat in een vrij veld",
            "Omzet en termijnen samen mogen niet boven de aanneemsom uitkomen",
            "Intercompany gaat hier niet automatisch: die IC-factuur maak je als handmatige factuur"
          ],
          "tip": "De import is maandelijks handwerk. Leg het vast in een werkinstructie en beleg het bij meer dan één persoon."
        },
        {
          "id": "f12",
          "titel": "Stroom 5 · Handmatige factuur",
          "duur": 10,
          "intro": "Voor alles wat los staat van uren: licenties, los doorbelasten van uren of kosten, en handmatige intercompany zoals bij fixed price.",
          "punten": [
            "Licentiefactuur: D debiteur € 151.250 / C 8300 € 125.000 / C 1510 € 26.250",
            "De omzetrekening volgt uit de kostensoort op de regel, via de integratiegroep",
            "Het cost center vul je op de regel",
            "Bespreekpunt: hoe verdelen we licentie-omzet over de looptijd?"
          ]
        },
        {
          "id": "f13",
          "titel": "Stroom 6 · Kickbackfee",
          "duur": 5,
          "intro": "De kickbackfee heeft een eigen omzetrekening en telt mee in de marge per medewerker.",
          "punten": [
            "Rekening 8101 Omzet inhuur kickback fee, via boekingssoort Omzet",
            "Voorbeeld: D debiteur € 605 / C 8101 € 500 / C 1510 € 105",
            "Verbijzondering op medewerker is gevuld",
            "Herkennen: dagboek 71 Verkoopboek projecten, omschrijving begint met [pro]"
          ],
          "tip": "De kickbackfee wordt niet ingekocht, maar hoort wel in de kosten mee te tellen. In rapportages wordt die nu nog weleens vergeten."
        },
        {
          "id": "f14",
          "titel": "Stroom 7 · Reversed billing en brokers",
          "duur": 10,
          "intro": "Bij brokers geldt: eerst vergelijken, dan factureren. Een verschil los je op vóór de factuur, zonder creditnota.",
          "punten": [
            "Uren goedgekeurd: omzet op 3300, zoals bij regie",
            "Declaratiefactuurvoorstel: pro-forma, nog geen boeking; vergelijken met de factuur van de broker",
            "Pas na akkoord de factuur maken (niet verstrekt)",
            "De verkooprelatie op de klantovereenkomst is de broker; de organisatie is de eindklant"
          ],
          "tip": "AFAS signaleert een verschil niet zelf. Gebeurt de vergelijking niet, dan blijft een te lage brokerfactuur onopgemerkt."
        },
        {
          "id": "f15",
          "titel": "Correcties: route en creditering",
          "duur": 10,
          "intro": "13:25 · Correcties. Welke route je neemt, hangt af van de status van de declaratie. SUPERP crediteert volledig.",
          "punten": [
            "Nog niet goedgekeurd: declaratie wijzigen of afkeuren naar de medewerker",
            "Goedgekeurd, nog niet gefactureerd: goedkeuren ongedaan maken, wijzigen, opnieuw goedkeuren",
            "Gefactureerd of omzet gejournaliseerd: corrigeren, er ontstaat een correctiedeclaratie (hier ontstaan nieuwe boekingen)",
            "Tarief of plaatsing gewijzigd met terugwerkende kracht: correctievoorstel",
            "Methode SUPERP: volledige creditfactuur plus een nieuwe debetfactuur, zodat de klant een complete, juiste factuur krijgt"
          ],
          "tip": "Is de declaratie al geaccordeerd voor payroll, dan raakt de correctie ook de verloning. Stem dit af met de salarisadministratie."
        },
        {
          "id": "f16",
          "titel": "Correcties in het grootboek en per stroom",
          "duur": 15,
          "intro": "Voorbeeld: 40 uur à € 120 gefactureerd (€ 4.800), het moet 32 uur zijn (€ 3.840).",
          "punten": [
            "Correctiedeclaratie, oude regel terug: D 8000 / C 3300 € 4.800; nieuwe regel: D 3300 / C 8000 € 3.840",
            "Creditfactuur: D 3300 € 4.800 en D 1510 € 1.008 / C debiteur € 5.808",
            "Nieuwe factuur: D debiteur € 4.646,40 / C 3300 € 3.840 / C 1510 € 806,40",
            "De omzetcorrectie valt in de periode waarin de correctie is goedgekeurd",
            "Regie en zzp: correctiedeclaratie; bij zzp ook de selfbilling-inkoop corrigeren zodat 3400 sluit",
            "Intercompany: de IC-factuur volgt de verkoopcorrectie; controleer beide administraties",
            "Fixed price: verwerken in de volgende import op 3310; handmatig en kickbackfee: creditfactuur op de handmatige factuur"
          ],
          "tip": "De backoffice handelt de correctie af (corrigeren, goedkeuren, factureren, inkoop genereren, journaliseren). Daarna controleert finance of 3300 en 3400 weer op nul staan."
        },
        {
          "id": "f17",
          "titel": "Opdracht 2 · Volg een correctie",
          "duur": 10,
          "intro": "10 minuten in de testomgeving, met een correctie die vooraf is klaargezet.",
          "punten": [
            "Zoek de creditfactuur en de nieuwe factuur van een gecorrigeerde declaratie",
            "Zoek de journaalpost van de correctiedeclaratie",
            "Tel 3300 op voor deze declaratie: van de eerste goedkeuring tot de nieuwe factuur"
          ],
          "tip": "Resultaat: 3300 sluit op nul en de omzet is gelijk aan het nieuwe bedrag."
        },
        {
          "id": "f18",
          "titel": "Inkooprelaties en bankrekeningen",
          "duur": 10,
          "intro": "14:00 · Inkoopkant. Nieuwe crediteuren en bankrekeningen worden altijd door een tweede persoon beoordeeld.",
          "punten": [
            "Inkooprelatie: aangemaakt door de instuurder, beoordeeld door financieel management (goedkeuren, terugsturen of afkeuren)",
            "Bankrekening: toegevoegd door de instuurder, goedgekeurd door financieel management, maar nooit de eigen wijziging",
            "Verkooprelaties worden alleen door de backoffice geregistreerd",
            "Bij een betaaltermijn langer dan 30 dagen beoordeelt de CFO; tot die tijd kan er niet gefactureerd worden"
          ],
          "tip": "Vier ogen op bankrekeningen beschermt tegen betalingen naar een verkeerd of gewijzigd rekeningnummer."
        },
        {
          "id": "f19",
          "titel": "Inkoopfacturen, procuratie en betalen",
          "duur": 20,
          "intro": "Van mailbox tot betaling: binnenkomen, beoordelen, boeken en betalen.",
          "punten": [
            "Binnenkomen via Scan & herken met het MUBL-profiel, met een mailadres per administratie",
            "Beoordelen: eerst de beoordelaar van de crediteur, daarna de verantwoordelijke volgens procuratie",
            "Procuratie: tot € 250 de budgethouder, tot € 750 de CFO, boven € 750 de CEO",
            "Bij Interdobs, SynTouch en Syngroup is er een extra eerste stap vanaf € 0,01 door een autorisatiegroep",
            "Boeken met verbijzondering: as 1 en de grootboekrekening bepalen de beoordelaar",
            "Betalen met een betaalopdracht via de bankkoppeling met Rabobank, ING en ABN AMRO",
            "Terugbetalingen aan debiteuren gaan handmatig via de bank"
          ],
          "afas": [
            "Financieel / Crediteur / E-factuur",
            "Financieel / Crediteur / Betaalopdracht"
          ],
          "tip": "Procuratie werkt pas bij de inkoopfactuur, niet bij de bestelling. Blijven taken bij de directie liggen, dan wordt er niet betaald."
        },
        {
          "id": "f20",
          "titel": "Vaste controles per maand",
          "duur": 5,
          "intro": "14:30 · Maandafsluiting. Deze controles doe je elke maand vóór je een periode afsluit.",
          "punten": [
            "3300: alleen recente, goedgekeurde en nog niet gefactureerde omzet",
            "3310 per project: voortgang min termijnen verklaard, niet boven de aanneemsom",
            "3400: geen goedgekeurde inkoop zonder selfbilling-factuur uit vorige perioden",
            "Kostenplaatsen: geen mutaties zonder of met een verkeerde kostenplaats (kostenplaatscontrole-dashboard)",
            "Reversed billing: voorstel en brokerfactuur gelijk",
            "IC-abonnementen: run uitgevoerd, bedragen per labelpaar sluiten aan"
          ],
          "afas": [
            "Financieel / Grootboek / Overzicht / Kolommenbalans"
          ]
        },
        {
          "id": "f21",
          "titel": "Intercompany aansluiten en elimineren",
          "duur": 5,
          "intro": "Voor de consolidatie worden intercompany-omzet en -posities tegen elkaar weggeboekt.",
          "punten": [
            "IC-opbrengst bij de werkgever elimineren tegen 7110 bij de projectadministratie",
            "IC-debiteur elimineren tegen IC-crediteur, zolang de IC-factuur niet is afgewikkeld",
            "Btw (1500 en 1510) niet elimineren: dat zijn echte posities tegenover de Belastingdienst",
            "Eliminatieboekingen in het memoriaal van administratie 11 en 12, met de sets Holdco en Topco"
          ],
          "tip": "Handmatige IC-facturen, zoals bij fixed price, sluiten niet vanzelf aan. Controleer die eerst."
        },
        {
          "id": "f22",
          "titel": "Afronden van de periode",
          "duur": 5,
          "intro": "Pas als alle controles rond zijn, rond je de periode af.",
          "punten": [
            "Btw en icp: maandaangifte voor de fiscale eenheid Holdco en SUPERP TC; bij de aangifte ontstaat een openstaande post",
            "Finance Auditor draaien en de meldingen verklaren; leg vast wie dit elke maand doet",
            "Periode blokkeren per dagboek, administratie of omgeving"
          ],
          "afas": [
            "Financieel / Btw/icp / Btw/icp-aangifte",
            "Financieel / Finance Auditor / Resultaat"
          ],
          "tip": "Een correctie na het blokkeren valt in de volgende periode."
        },
        {
          "id": "f23",
          "titel": "Opdracht 3 · Verklaar een saldo",
          "duur": 10,
          "intro": "10 minuten in de testomgeving.",
          "punten": [
            "Bekijk het saldo van 3300 of 3310",
            "Splits het saldo naar declaratie of project",
            "Zoek bij elke post de reden: nog te factureren, vooruit gefactureerd of iets dat is blijven liggen"
          ],
          "tip": "Bij 3310 filter je op het projectnummer in het vrije veld. Resultaat: elk deel van het saldo heeft een verklaring en een eigenaar."
        },
        {
          "id": "f24",
          "titel": "Go-live: waar je in januari op let",
          "duur": 5,
          "intro": "Op 1 januari 2027 gaat de nieuwe omgeving live. Daarna is er ruimte voor vragen.",
          "punten": [
            "Beginbalans: saldi en openstaande posten per 1-1-2027 komen mee in de conversie",
            "Uren van december: het onderhanden werk staat in de beginbalans; facturen daarvoor boek je in januari als journaalpost tegen die rekening, niet als factuur",
            "De eerste maanden extra letten op rekeningkeuze en kostenplaatsen"
          ]
        }
      ]
    },
    {
      "id": "hr",
      "titel": "HR",
      "doelgroep": "Voor HR en personeelsadministratie",
      "concept": false,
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
          "titel": "Werken in Profit HRM: werkgevers en organigram",
          "duur": 15,
          "intro": "Alle werkgevers van de groep staan in één omgeving. Het organigram bepaalt wie de leidinggevende van een medewerker is, en daarmee bij wie verlof- en verzuimtaken terechtkomen.",
          "punten": [
            "De werkgevers: SUPERP Technical Consultants (Associates gaat per 1 januari 2027 op in TC), TTM Topco, SynTouch, Interdobs, Powerdobs en Blueberry",
            "Het organigram: 0 Holding, 1 Directie Groep/CEO, 2 Directie Groep, 4 Craft, 7 Team, 9 Medewerkers",
            "De leidinggevende wordt automatisch bepaald uit het organigram",
            "Medewerkers onder een organisatorische eenheid raadplegen",
            "Wie maakt een nieuwe eenheid aan als er een team of teamlead bijkomt?"
          ],
          "afas": [
            "HRM / Organisatie / Werkgever",
            "HRM / Organisatie / Organigram",
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "Rapportage en sturing gebeuren op Craft-niveau. Een medewerker in de verkeerde eenheid komt dus ook in de verkeerde rapportage terecht."
        },
        {
          "id": "h2",
          "titel": "Het medewerkerdossier in Profit",
          "duur": 25,
          "intro": "Contract, functie, rooster en salaris leg je vast met een ingangsdatum. Een wijziging binnen het dienstverband is een nieuwe regel, geen nieuw dienstverband.",
          "punten": [
            "Tabbladen Contract, Functie en Rooster: een nieuwe regel toevoegen met ingangsdatum",
            "Functies zijn per werkgever ingericht; de functie bepaalt ook de tekst op de loonstrook",
            "Type functie Consultant, Overhead of Sales bepaalt welke declaraties iemand mag doen",
            "Dienstbetrekkingen: vaste uren, stagiair, zzp, inleen extern en inleen intern",
            "Arbeidsvoorwaarde per label, zoals SynTouch, Superp, Superp (voor 2012 in dienst), Interdobs, Powerdobs en Blueberry",
            "Bij een nieuwe contract-, functie- of roosterregel maakt Profit automatisch een nieuwe salarisregel aan"
          ],
          "afas": [
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "Zie je een functie niet in de keuzelijst, dan is die niet gekoppeld aan de werkgever van de medewerker."
        },
        {
          "id": "h3",
          "titel": "Instroom: onboarden",
          "duur": 25,
          "intro": "HR start het onboarden in InSite. De nieuwe medewerker levert zijn gegevens aan via het portaal, HR beoordeelt die, en na akkoord van de CFO staat de medewerker in Profit.",
          "punten": [
            "Profielen: onboarden vaste medewerker, stagiair, zzp en externe inleen",
            "De sollicitant krijgt automatisch een mail om BSN, ID-bewijs en IBAN in het portaal aan te leveren",
            "HR-admin beoordeelt de persoonlijke gegevens en voert de controle identiteitsverificatie uit (geen Valicare)",
            "De contactpersoon in noodgevallen en de verklaring loonheffing worden automatisch goedgekeurd",
            "Daarna volgen de beoordeling door de CFO en het genereren van de overeenkomst",
            "Controleer het resultaat in Profit: contract, functie, rooster en salaris",
            "Consultants altijd vanuit HRM onboarden, niet vanuit het Flex-portaal"
          ],
          "afas": [
            "InSite / HRM: onboarden starten en taken beoordelen",
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "Als er nog een lopend dienstverband is, beëindigt de workflow dat automatisch en start de uitdienst-workflow."
        },
        {
          "id": "h4",
          "titel": "Doorstroom: rooster, functie en contractverlenging",
          "duur": 25,
          "intro": "Wijzigingen voor een medewerker lopen via een workflow in InSite. HR-admin beoordeelt, de HR-lead controleert het document en de CFO geeft akkoord. Daarna volgt de ondertekening en staat de wijziging in Profit.",
          "punten": [
            "Contract verlengen start vanuit het signaal einde contract: de taak Beoordelen aflopend contract",
            "Rooster wijzigen: bij een gelijk aantal uren wordt automatisch goedgekeurd, bij alleen andere thuiswerkdagen beoordeelt de leidinggevende, bij een urenwijziging volgt de volledige flow",
            "Functie wijzigen: dezelfde route als contractverlenging",
            "Ondertekening door de Craft Leader en de medewerker",
            "Na afronding de nieuwe regel in Profit controleren",
            "Nog open: de documenten voor deze drie processen zijn nog niet ingericht"
          ],
          "afas": [
            "InSite / HRM: taken Personeelsadministratie",
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "De HR-lead staat ook in de groep Personeelsadministratie, zodat taken niet blijven liggen bij ziekte of verlof."
        },
        {
          "id": "h5",
          "titel": "Uitstroom: uit dienst, exitgesprek en transitievergoeding",
          "duur": 20,
          "intro": "Uit dienst gaat via een workflow die de teamleader, de medewerker zelf of HR kan starten. Aan het eind krijgt HR een taak om het exitgesprek te voeren.",
          "punten": [
            "Workflow: beoordelen teamleader (alleen als de medewerker zelf start), HR-admin, controle document HR-lead, CFO, ondertekening Craft Leader en medewerker",
            "Reden uit dienst kiezen; bij reden Overig is de toelichting verplicht",
            "Exitgesprek: HR start het profiel, uploadt het verslag en de medewerker krijgt het ter info",
            "Transitievergoeding: HR start of de uitdienst-workflow start hem, daarna CFO en salarisverwerking",
            "In Profit kan uit dienst ook via de Uit dienst-wizard",
            "Nog open: het document voor uit dienst"
          ],
          "afas": [
            "InSite / HRM: uit dienst melden",
            "HRM / Medewerker / Uit dienst"
          ],
          "tip": "Een verkeerde datum uit dienst kun je niet direct wijzigen. Haal de datum uit dienst weg op het laatste contract, herstel de einddatum en meld de medewerker opnieuw uit dienst."
        },
        {
          "id": "h6",
          "titel": "Verlof: aanvragen, saldi en correcties",
          "duur": 25,
          "intro": "Medewerkers vragen verlof aan in InSite of de Pocket-app en de leidinggevende keurt het goed. HR beheert in Profit de saldi, de correcties en de bijzondere regelingen.",
          "punten": [
            "Verlofsoorten: vakantie, bijzonder verlof, geboorteverlof, aanvullend geboorteverlof, betaald en onbetaald ouderschapsverlof",
            "Ouderschapsverlof beoordeelt HR; het hangt af van het kind dat de medewerker zelf heeft toegevoegd",
            "ADV-saldo gaat mee naar het volgende jaar",
            "Kwaaldagen: 5 per jaar (pro rata), bij ziekte afgeboekt met een verlofcorrectie; het restant gaat aan het eind van het jaar naar bovenwettelijk verlof",
            "De dag na Hemelvaart is een collectieve verlofboeking die per medewerker verwijderd kan worden",
            "10 extra verlofdagen vanaf 64 jaar",
            "Verlofcorrectie toevoegen, eventueel met verrekening in de salarisverwerking"
          ],
          "afas": [
            "HRM / Medewerker / Medewerker (tabblad Verlofcorrectie)",
            "InSite / Mijn InSite / Verlofportaal"
          ],
          "tip": "Uit de test: de collectieve verlofboeking ging niet door, en verlof kopen en verkopen was nog zichtbaar. Controleer beide vóór de training."
        },
        {
          "id": "h7",
          "titel": "Verzuim: ziek- en betermelden",
          "duur": 20,
          "intro": "Een ziekmelding wordt direct in Profit vastgelegd; de leidinggevende en HR krijgen hem ter info. Wijzigingen in het verzuimverloop doe je in Profit of via HRM in InSite.",
          "punten": [
            "Ziekmelden, betermelden en het ziekteverloop aanpassen",
            "Zwangerschapsverlof: let op de bewaarplicht richting UWV",
            "Pleeg- en adoptieverlof beoordeelt HR",
            "Gedeeltelijk herstel en een verpleegadres vastleggen",
            "Kwaaldagen afboeken bij ziekte (zie het onderdeel Verlof)",
            "Nog open: welke verzuimsignalen (Wet poortwachter) in AFAS komen"
          ],
          "afas": [
            "HRM / Medewerker / Medewerker (tabblad Verzuim)",
            "InSite / HRM / Verzuim / Ziekteverloop"
          ],
          "tip": "Wijzigt het rooster tijdens het verzuim, dan moet je het aantal uren in de verzuimmelding zelf aanpassen."
        },
        {
          "id": "h8",
          "titel": "Selfservice-verzoeken die bij HR binnenkomen",
          "duur": 15,
          "intro": "De meeste wijzigingen die medewerkers zelf doen, worden automatisch goedgekeurd. Een paar komen als taak bij HR binnen.",
          "punten": [
            "Adreswijziging: HR beoordeelt, en herinnert aan wijzigingen bij arbodienst, lease, verzekeraar en pensioen",
            "Personalia, bankrekening, contactpersoon in noodgevallen en familie: automatisch goedgekeurd",
            "Werkgeversverklaring: bij een tijdelijk contract beoordeelt eerst de leidinggevende, daarna vult HR of salarisverwerking het document aan",
            "Bij livegang mogelijk eenmalig een taak voor iedereen om noodcontacten vast te leggen"
          ],
          "afas": [
            "InSite / HRM: taken Personeelsadministratie"
          ],
          "tip": "Een gewijzigde bankrekening raakt de salarisbetaling. Controleer bij twijfel of de wijziging goed is doorgekomen."
        },
        {
          "id": "h9",
          "titel": "Dossier, documenten en signalen",
          "duur": 15,
          "intro": "Documenten en verslagen bewaar je in het digitale dossier van de medewerker. Signalen helpen om op tijd actie te nemen.",
          "punten": [
            "Dossieritems toevoegen en raadplegen bij de medewerker",
            "Vertrouwelijke dossieritems: wie mag wat zien",
            "Signaal einde contract: start de beoordeling van een aflopend contract",
            "Signaal verlofsaldo vervalt binnen 90 dagen",
            "Wens: een signaal 6 maanden voor de AOW-leeftijd",
            "Nog open: de inrichting van de vertrouwelijke dossieritems"
          ],
          "afas": [
            "HRM / Medewerker / Medewerker (tabblad Dossier, controleren)"
          ],
          "tip": "Gegenereerde documenten, zoals een arbeidsovereenkomst, komen automatisch als dossieritem bij de medewerker."
        },
        {
          "id": "h10",
          "titel": "Mobiliteit en declaraties",
          "duur": 10,
          "intro": "Leasemaatschappijen zijn per werkgever vastgelegd. Declaraties beoordelen de leidinggevende en de CFO, maar welke declaraties iemand mag doen, hangt af van de werkgever en het functietype.",
          "punten": [
            "Leasemaatschappijen per werkgever",
            "Kosten leaseauto buitenland: onbelast voor TC, Interdobs en Powerdobs, met bijtelling voor SynTouch en Blueberry",
            "Parkeerkosten zonder leaseauto alleen voor TC",
            "Een ontbrekend functietype kan declareren blokkeren"
          ],
          "afas": [
            "HRM / Medewerker / Medewerker"
          ]
        },
        {
          "id": "h11",
          "titel": "Vragen en afsluiting",
          "duur": 10,
          "intro": "Ruimte voor vragen, en een terugblik op de onderdelen die nog onduidelijk zijn."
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
