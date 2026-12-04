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
      "concept": true,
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
          "titel": "Werken in AFAS Profit en InSite"
        },
        {
          "id": "f2",
          "titel": "Inkoopfacturen: verwerken en accorderen"
        },
        {
          "id": "f3",
          "titel": "Verkoopfacturen en debiteurenbeheer"
        },
        {
          "id": "f4",
          "titel": "Bankafschriften en afletteren"
        },
        {
          "id": "f5",
          "titel": "Memoriaal en periodeafsluiting"
        },
        {
          "id": "f6",
          "titel": "Rapportages"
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
