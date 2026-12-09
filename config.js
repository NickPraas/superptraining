/* Instellingen van de trainingstool. Dit is het enige bestand dat je hoeft aan te passen. */
window.TRAINING_CONFIG = {
  /* Supabase: Project Settings > API. De URL en de anon/publishable key zijn bedoeld om openbaar in een webpagina te staan. */
  supabaseUrl: "https://rhlbyzctemwsfctfmnep.supabase.co",
  supabaseAnonKey: "sb_publishable_JRCXp-8KdmmvC5CphI61Eg_HWSvJhXU",

  /* Wie zich met precies deze naam aanmeldt, krijgt automatisch de trainersmodus. */
  trainers: ["Nick Praas", "Thijs Bruins"],

  /* Meekijkers: zien alle trainingen, feedback en het trainersoverzicht, maar kunnen niets wijzigen en geven geen feedback. */
  meekijkers: ["Jacco Schaap", "Gerwin van den Bos"],

  /* Trainingen, sessies (datum JJJJ-MM-DD, dagdeel "overdag" of "avond", start "UU:MM") en onderdelen.
     Deelnemers kunnen een sessie openen vanaf de starttijd tot het eind van die dag. Trainers altijd.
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
          "dagdeel": "overdag",
          "start": "09:00"
        }
      ],
      "onderdelen": [
        {
          "id": "fo1",
          "titel": "Opdracht 1 · Inkoopfactuur inboeken (samen)",
          "intro": "Stroom: inkoop. Doel: een inkoopfactuur inboeken en controleren dat de beoordelingsworkflow start en volgens procuratie bij de juiste beoordelaar uitkomt.",
          "punten": [
            "Testgegevens: een voorbeeldfactuur van een bestaande crediteur",
            "Procuratie bij SUPERP: alles boven € 250 gaat naar de CFO, die voor de hele groep beoordeelt",
            "Procuratie bij de andere bedrijven: tot € 250 de budgethouder, tot € 750 de CFO, daarboven de CEO",
            "Stap 1: boek de voorbeeldfactuur in bij de juiste crediteur",
            "Stap 2: controleer factuurdatum, bedrag en btw",
            "Stap 3: kies de grootboekrekening en vul de verbijzondering: cost center, direct of indirect, en waar nodig de medewerker",
            "Stap 4: stuur de factuur in",
            "Stap 5: controleer of de workflow start en bij wie de taak terechtkomt",
            "Verwachte uitkomst: de workflow start en de taak staat bij de beoordelaar volgens procuratie"
          ],
          "tip": "De grootboekrekening en de verbijzondering op as 1 bepalen samen wie de beoordelaar is."
        },
        {
          "id": "fo2",
          "titel": "Opdracht 2 · Regie factureren via het factuurvoorstel",
          "intro": "Stroom: regie. Doel: een goedgekeurde declaratie via het factuurvoorstel factureren en de boekingsgang controleren.",
          "punten": [
            "Testgegevens: declaratie van Test Coppens, klantovereenkomst Training – Uur*tarief (000007)",
            "Stap 1: open Te factureren declaraties uitgebreid",
            "Stap 2: selecteer de declaratie van Test Coppens en genereer; er ontstaat een factuurvoorstel",
            "Stap 3: controleer het voorstel op uren, tarief en klant",
            "Stap 4: maak de factuur, verstrek hem en journaliseer",
            "Stap 5: zoek de journaalpost op in de financiële mutaties",
            "Verwachte uitkomst: de journaalpost bevat debiteur, 3300 Nog te factureren omzet en 1510 Btw te betalen; het saldo van 3300 is voor deze declaratie weer nul"
          ],
          "tip": "Noteer het factuurnummer: die factuur wordt in opdracht 7 gecorrigeerd."
        },
        {
          "id": "fo3",
          "titel": "Opdracht 3 · Intercompany: verkoopfactuur en IC-factuur",
          "intro": "Stroom: intercompany. Doel: een declaratie factureren van een medewerker die bij een andere administratie in dienst is, daarna de IC-factuur genereren en beide kanten controleren.",
          "punten": [
            "Testgegevens: declaratie van Lotte van den Ouweland, klantovereenkomst Training – Uur*tarief (000007), IC-bedrag € 1.920",
            "Stap 1: factureer de declaratie van Lotte van den Ouweland zoals in opdracht 2",
            "Stap 2: open Te factureren intercompanydeclaraties en genereer de IC-factuur",
            "Stap 3: journaliseer",
            "Stap 4: zoek de IC-verkoop op in de administratie van de werkgever en de IC-inkoop bij SUPERP TC",
            "Verwachte uitkomst: de IC-opbrengst bij de werkgever is gelijk aan 7110 Inkoop inhuur IC bij SUPERP TC; de IC-debiteur en de IC-crediteur sluiten op elkaar aan"
          ],
          "tip": "De IC-regel verschijnt pas nadat de verkoopfactuur is gemaakt."
        },
        {
          "id": "fo4",
          "titel": "Opdracht 4 · Inkoop genereren uit declaraties",
          "intro": "Stroom: inkoop (inhuur). Doel: de inkoopfactuur genereren uit een goedgekeurde declaratie en de tussenrekening controleren.",
          "punten": [
            "Testgegevens: declaratie van Lotte van den Ouweland, inkooprelatie AFAS Software (50000)",
            "Stap 1: open Te genereren inkoop",
            "Stap 2: selecteer de regel en genereer de inkoop",
            "Stap 3: controleer de inkoopfactuur op crediteur, uren en bedrag",
            "Stap 4: journaliseer en zoek de journaalpost op",
            "Verwachte uitkomst: 3400 Nog te factureren inkoopdeclaraties en 1500 Btw te vorderen staan tegen de crediteur; het saldo van 3400 is voor deze declaratie weer nul"
          ],
          "tip": "De inkoopkosten zijn al bij de goedkeuring geboekt (D 7100 / C 3400). Het genereren boekt alleen 3400 af tegen de crediteur."
        },
        {
          "id": "fo5",
          "titel": "Opdracht 5 · Fixed price: termijnen factureren",
          "intro": "Stroom: fixed price. Doel: termijnen gereed melden en factureren, en de tussenrekening per project begrijpen.",
          "punten": [
            "Testgegevens: Training – Fixed price overeenkomst (000009), twee termijnen van € 5.000; termijn 1 is al gereed gemeld",
            "Stap 1: open Alle factuurtermijnen",
            "Stap 2: factureer termijn 1",
            "Stap 3: meld termijn 2 gereed en factureer hem",
            "Stap 4: verstrek en journaliseer beide facturen",
            "Stap 5: bekijk 3310 Nog te factureren termijnen voor project 000009",
            "Verwachte uitkomst: elke factuur boekt debiteur, 3310 en 1510; het saldo van 3310 per project is de geïmporteerde omzet min de gefactureerde termijnen"
          ],
          "tip": "De omzet komt uit de uren. Die wordt elke maand geïmporteerd als D 3310 / C 8200, per medewerker en met het projectnummer. Een creditsaldo op 3310 betekent vooruit gefactureerd, een debetsaldo nog te factureren."
        },
        {
          "id": "fo6",
          "titel": "Opdracht 6 · Licentie, kickbackfee en handmatige factuur (samen)",
          "intro": "Stroom: handmatige facturatie. Doel: handmatige projectfacturen maken en verwerken, en controleren dat de omzet op de juiste rekening landt.",
          "punten": [
            "Testgegevens: projecten Training – Licentie en Training – Kickbackfee (000010)",
            "Stap 1: maak samen een handmatige factuur op het licentieproject",
            "Stap 2: maak de kickbackfee-factuur",
            "Stap 3: maak een handmatige factuur voor een losse doorbelasting",
            "Stap 4: verstrek de facturen via Niet verwerkte projectfacturen en journaliseer",
            "Verwachte uitkomst: de omzet staat op de juiste rekening (8300 Omzet verkoop licenties, 8101 Omzet inhuur kickback fee), en cost center en medewerker zijn gevuld"
          ],
          "tip": "De omzetrekening volgt uit de kostensoort op de factuurregel. Noteer één factuurnummer: die factuur wordt in opdracht 7 gecrediteerd."
        },
        {
          "id": "fo7",
          "titel": "Opdracht 7 · Correcties: declaratie en factuur corrigeren",
          "intro": "Stroom: correcties. Doel: een gefactureerde declaratie corrigeren, de correctie factureren en een handmatige factuur crediteren.",
          "punten": [
            "Testgegevens: de factuur van Test Coppens uit opdracht 2 en de handmatige factuur uit opdracht 6",
            "Stap 1: corrigeer de gefactureerde declaratie van Test Coppens met 8 uur minder",
            "Stap 2: keur de correctiedeclaratie goed en zet hem klaar voor facturatie",
            "Stap 3: factureer de correctiedeclaratie en journaliseer",
            "Stap 4: crediteer de handmatige factuur uit opdracht 6",
            "Verwachte uitkomst: het saldo van 3300 is voor de declaratie weer nul en de omzet komt overeen met het nieuwe aantal uren"
          ],
          "tip": "De crediteringsmethode op de klantovereenkomst bepaalt hoe de correctiefactuur eruitziet. Regie staat in de testomgeving op gesaldeerde correctiefactuur: één factuur met alleen het verschil."
        },
        {
          "id": "fo8",
          "titel": "Opdracht 8 · Maandafsluiting: een saldo verklaren",
          "intro": "Stroom: maandafsluiting. Doel: het saldo van een tussenrekening uitsplitsen en per post verklaren, zoals bij de maandelijkse controle.",
          "punten": [
            "Testgegevens: de saldi van 3300 Nog te factureren omzet en 3310 Nog te factureren termijnen in de testomgeving, na opdracht 2 tot en met 7",
            "Stap 1: bekijk het saldo van 3300 of 3310 in de testomgeving",
            "Stap 2: splits het saldo uit naar declaratie (3300) of project (3310)",
            "Stap 3: zoek per post de reden: nog te factureren, vooruit gefactureerd, of een post die is blijven liggen",
            "Verwachte uitkomst: elk deel van het saldo heeft een verklaring en iemand die het oppakt"
          ],
          "tip": "Bij 3310 filter je op het projectnummer in het vrije veld. Bespreek na afloop welke posten je in een echte maand zou doorzetten naar de backoffice."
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
          "dagdeel": "overdag",
          "start": "09:00"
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
          "dagdeel": "overdag",
          "start": "09:00"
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
          "dagdeel": "avond",
          "start": "18:00"
        },
        {
          "id": "leidinggevenden-17dec",
          "datum": "2026-12-17",
          "dagdeel": "avond",
          "start": "18:00"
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
