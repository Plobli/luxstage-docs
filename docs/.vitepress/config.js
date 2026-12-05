export default {
  ignoreDeadLinks: true,
  vite: {
    server: {
      allowedHosts: ['docs.luxstage.app']
    }
  },
  title: 'LuxStage Docs',
  description: 'Professionelles Beleuchtungsmanagement für das Theater',

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/img/logo.png' }],
    ['script', { defer: '', src: 'https://umami.moschu.net/script.js', 'data-website-id': 'ab4c6ea3-8423-4402-a3b3-a54149f5bb04' }],
    ['script', { defer: '', src: 'https://umami.moschu.net/recorder.js', 'data-website-id': 'ab4c6ea3-8423-4402-a3b3-a54149f5bb04' }]
  ],

  locales: {
    de: {
      label: 'Deutsch',
      lang: 'de-DE',
      link: '/de/',
      themeConfig: {
        siteTitle: 'LuxStage Docs',
        logo: '/img/logo.png',

        nav: [
          { text: 'Übersicht', link: '/de/guide/' },
          { text: 'Web-App', link: '/de/webapp/' },
          { text: 'iOS-App', link: '/de/ios/' },
          { text: 'FAQ', link: '/de/faq' },
          {
            text: 'Rechtliches',
            items: [
              { text: 'Datenschutz', link: 'https://luxstage.app/datenschutz.html' },
              { text: 'Impressum', link: 'https://luxstage.app/impressum.html' },
            ]
          },
        ],

        sidebar: {
          '/de/guide/': [
            {
              text: 'Erste Schritte',
              items: [
                { text: 'Übersicht & Konzept', link: '/de/guide/' },
                { text: 'Glossar', link: '/de/glossar' },
                { text: 'Alle Features', link: '/de/features' },
                { text: 'Wer trägt wo ein?', link: '/de/guide/datenfluss' },
              ]
            },
          ],

          '/de/webapp/': [
            {
              text: 'Web-App',
              items: [
                { text: 'Übersicht', link: '/de/webapp/' },
                { text: 'Glossar', link: '/de/glossar' },
              ]
            },
            {
              text: 'Shows',
              items: [
                { text: 'Anmeldung', link: '/de/webapp/login' },
                { text: 'Handy verbinden', link: '/de/webapp/handy-verbinden' },
                { text: 'Shows', link: '/de/webapp/shows' },
                { text: 'Kreise', link: '/de/webapp/kanaele' },
                { text: 'Setup — Gassentürme', link: '/de/webapp/setup-gestelle' },
                { text: 'Setup — Obermaschinerie', link: '/de/webapp/setup-zugstangen' },
                { text: 'Setup — Standorte', link: '/de/webapp/setup-standorte' },
                { text: 'Aufbaunotizen, Raum & Hinweise', link: '/de/webapp/info' },
                { text: 'Fotos', link: '/de/webapp/fotos' },
                { text: 'Zeichnung', link: '/de/webapp/grundriss' },
                { text: 'Versionsverlauf', link: '/de/webapp/versionsverlauf' },
                { text: 'Netzwerk', link: '/de/webapp/netzwerk' },
              ]
            },
            {
              text: 'Daten',
              items: [
                { text: 'Aus EOS importieren', link: '/de/webapp/import-eos' },
                { text: 'CSV importieren', link: '/de/webapp/import-csv' },
                { text: 'Kreisliste scannen', link: '/de/webapp/scan-kreisliste' },
                { text: 'PDF exportieren', link: '/de/webapp/export-pdf' },
                { text: 'CSV exportieren', link: '/de/webapp/export-csv' },
              ]
            },
            {
              text: 'Verwaltung',
              items: [
                { text: 'Archiv', link: '/de/webapp/archiv' },
                { text: 'Bühnen-Vorlage anlegen', link: '/de/webapp/spielstaette-vorlage' },
                { text: 'Farben verwalten', link: '/de/webapp/farben' },
                { text: 'Geräte', link: '/de/webapp/geraete' },
                { text: 'Einstellungen', link: '/de/webapp/einstellungen' },
              ]
            },
            {
              text: 'Referenz',
              items: [
                { text: 'Desktop-App', link: '/de/webapp/desktop-app' },
                { text: 'Tastaturkürzel', link: '/de/webapp/tastaturkuerzel' },
                { text: 'Was tun bei Problemen?', link: '/de/webapp/troubleshooting' },
              ]
            },
          ],

          '/de/ios/': [
            {
              text: 'iOS-App',
              items: [
                { text: 'Übersicht', link: '/de/ios/' },
                { text: 'Shows', link: '/de/ios/shows' },
                { text: 'Aufbau', link: '/de/ios/aufbau' },
                { text: 'Bereiche', link: '/de/ios/bereiche' },
                { text: 'Kreisliste', link: '/de/ios/einleuchten' },
                { text: 'Bearbeiten', link: '/de/ios/bearbeiten' },
                { text: 'OSC', link: '/de/ios/osc' },
                { text: 'Cues', link: '/de/ios/cues' },
                { text: 'Einstellungen', link: '/de/ios/einstellungen' },
                { text: 'Glossar', link: '/de/glossar' },
                { text: 'Alle Features', link: '/de/features' },
              ]
            },
          ],
        },

        footer: {
          message: 'Open Source · Version ' + (process.env.APP_VERSION || 'dev'),
          copyright: '<a href="https://discord.gg/H8ZMSXyJC">Discord</a> · <a href="https://luxstage.app/datenschutz.html">Datenschutz</a> · <a href="https://luxstage.app/impressum.html">Impressum</a> · LuxStage © 2026'
        },

        outline: {
          level: [2, 3],
          label: 'Auf dieser Seite'
        },

        lastUpdated: false
      }
    },

    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        siteTitle: 'LuxStage Docs',
        logo: '/img/logo.png',

        nav: [
          { text: 'Overview', link: '/en/guide/' },
          { text: 'Web App', link: '/en/webapp/' },
          { text: 'iOS App', link: '/en/ios/' },
          { text: 'FAQ', link: '/en/faq' },
          {
            text: 'Legal',
            items: [
              { text: 'Privacy Policy', link: 'https://luxstage.app/privacy.html' },
              { text: 'Legal Notice', link: 'https://luxstage.app/impressum.html' },
            ]
          },
        ],

        sidebar: {
          '/en/guide/': [
            {
              text: 'Getting Started',
              items: [
                { text: 'Overview & Concept', link: '/en/guide/' },
                { text: 'Glossary', link: '/en/glossary' },
                { text: 'All Features', link: '/en/features' },
                { text: 'Who enters what?', link: '/en/guide/data-flow' },
              ]
            },
          ],

          '/en/webapp/': [
            {
              text: 'Web App',
              items: [
                { text: 'Overview', link: '/en/webapp/' },
                { text: 'Glossary', link: '/en/glossary' },
              ]
            },
            {
              text: 'Shows',
              items: [
                { text: 'Login', link: '/en/webapp/login' },
                { text: 'Connect phone', link: '/en/webapp/connect-phone' },
                { text: 'Shows', link: '/en/webapp/shows' },
                { text: 'Channels', link: '/en/webapp/channels' },
                { text: 'Setup — Lighting Towers', link: '/en/webapp/setup-gestelle' },
                { text: 'Setup — Fly System', link: '/en/webapp/setup-zugstangen' },
                { text: 'Setup — Locations', link: '/en/webapp/setup-standorte' },
                { text: 'Setup Notes, Room & Notices', link: '/en/webapp/info' },
                { text: 'Photos', link: '/en/webapp/photos' },
                { text: 'Drawing', link: '/en/webapp/floor-plan' },
                { text: 'Version History', link: '/en/webapp/version-history' },
                { text: 'Network', link: '/en/webapp/network' },
              ]
            },
            {
              text: 'Data',
              items: [
                { text: 'Import from EOS', link: '/en/webapp/import-eos' },
                { text: 'Import CSV', link: '/en/webapp/import-csv' },
                { text: 'Scan Channel List', link: '/en/webapp/scan-channel-list' },
                { text: 'Export PDF', link: '/en/webapp/export-pdf' },
                { text: 'Export CSV', link: '/en/webapp/export-csv' },
              ]
            },
            {
              text: 'Management',
              items: [
                { text: 'Archive', link: '/en/webapp/archive' },
                { text: 'Venue Template', link: '/en/webapp/venue-template' },
                { text: 'Managing Colors', link: '/en/webapp/colors' },
                { text: 'Fixtures', link: '/en/webapp/fixtures' },
                { text: 'Settings', link: '/en/webapp/settings' },
              ]
            },
            {
              text: 'Reference',
              items: [
                { text: 'Desktop App', link: '/en/webapp/desktop-app' },
                { text: 'Keyboard Shortcuts', link: '/en/webapp/keyboard-shortcuts' },
                { text: 'Troubleshooting', link: '/en/webapp/troubleshooting' },
              ]
            },
          ],

          '/en/ios/': [
            {
              text: 'iOS App',
              items: [
                { text: 'Overview', link: '/en/ios/' },
                { text: 'Shows', link: '/en/ios/shows' },
                { text: 'Setup', link: '/en/ios/setup' },
                { text: 'Focus', link: '/en/ios/focus' },
                { text: 'OSC', link: '/en/ios/osc' },
                { text: 'Cues', link: '/en/ios/cues' },
                { text: 'Photos & Drawing', link: '/en/ios/more' },
                { text: 'Editing', link: '/en/ios/editing' },
                { text: 'Settings', link: '/en/ios/settings' },
                { text: 'Glossary', link: '/en/glossary' },
                { text: 'All Features', link: '/en/features' },
              ]
            },
          ],
        },

        footer: {
          message: 'Open source · Version ' + (process.env.APP_VERSION || 'dev'),
          copyright: '<a href="https://discord.gg/H8ZMSXyJC">Discord</a> · <a href="https://luxstage.app/privacy.html">Privacy Policy</a> · <a href="https://luxstage.app/impressum.html">Legal Notice</a> · LuxStage © 2026'
        },

        outline: {
          level: [2, 3],
          label: 'On this page'
        },

        lastUpdated: false
      }
    }
  }
}
