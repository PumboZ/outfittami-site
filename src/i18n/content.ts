export type Locale = 'en' | 'it';

export const locales = ['en', 'it'] as const;

export const meta = {
  en: {
    title: 'Outfittami — outfit ideas from the clothes you own',
    description:
      'Outfittami turns the clothes you already own into outfits that feel new. Photograph your closet, organise it automatically, and get outfit ideas made for your style.',
  },
  it: {
    title: 'Outfittami — idee outfit dai vestiti che già possiedi',
    description:
      'Outfittami trasforma i vestiti che già possiedi in outfit che sembrano nuovi. Fotografa il guardaroba, ordinalo automaticamente e ricevi idee su misura per il tuo stile.',
  },
};

export const nav = {
  en: { features: 'Features', privacy: 'Privacy', terms: 'Terms', get: 'Get an invite', switch: 'Italiano', switchLabel: 'Switch to Italian' },
  it: { features: 'Funzioni', privacy: 'Privacy', terms: 'Termini', get: 'Richiedi invito', switch: 'English', switchLabel: 'Passa all’italiano' },
};

export const a11y = {
  en: { skipToContent: 'Skip to content' },
  it: { skipToContent: 'Vai al contenuto' },
};

export const footer = {
  en: { rights: '© 2026 Outfittami', privacy: 'Privacy', terms: 'Terms', delete: 'Delete account' },
  it: { rights: '© 2026 Outfittami', privacy: 'Privacy', terms: 'Termini', delete: 'Elimina account' },
};

export const supportEmail = 'support@outfittami.com';

/**
 * Base URL of the Outfittami API. The site is static, so the beta waitlist
 * form posts here. Override at build time with PUBLIC_API_URL when the API
 * moves to a different host.
 */
export const apiBaseUrl = (
  (import.meta.env.PUBLIC_API_URL as string | undefined) || 'https://outfittami.viewdns.net'
).replace(/\/+$/, '');
export const waitlistEndpoint = `${apiBaseUrl}/api/waitlist`;

export const home = {
  en: {
    eyebrow: 'From closet to outfit',
    title: 'Your personal',
    titleEm: 'stylist.',
    intro:
      'Outfittami turns the clothes you already own into outfits that feel new. Snap a photo, let it organise your closet, and get suggestions made for your style.',
    play: 'Request an invite',
    secondary: 'See how it works',
    stats: [
      { value: 'Private', label: 'by default' },
      { value: 'Free', label: 'to start' },
      { value: 'Android', label: 'in closed beta' },
    ],
    featuresEyebrow: 'What it does',
    featuresTitle: 'A wardrobe that thinks with you.',
    featuresIntro:
      'Snap each piece once. Outfittami sorts your closet for you, then builds outfits from what you already own.',
    features: [
      {
        n: '01',
        icon: 'camera',
        title: 'Snap & sort',
        body: 'Photograph any item and it lands in the right category. Your closet builds itself in minutes.',
      },
      {
        n: '02',
        icon: 'sparkle',
        title: 'Outfits on demand',
        body: 'Get full looks generated from pieces you already love — for work, evenings, or a slow Sunday.',
      },
      {
        n: '03',
        icon: 'shield',
        title: 'Private by design',
        body: 'Your photos are yours. Stored on our own servers, never sold, and deletable whenever you want.',
      },
    ],
    ctaTitle: 'Your next favourite outfit is already in your closet.',
    ctaBody:
      'Outfittami is in closed beta on Android. Leave your Google email and we’ll send you a Play invite when your spot opens.',
    waitlist: {
      label: 'Google email',
      placeholder: 'you@gmail.com',
      button: 'Request an invite',
      submitting: 'Sending…',
      note: 'Android only for now. We’ll only email you about your beta invite.',
      privacy: 'Privacy Policy',
      invalid: 'Enter a valid email address.',
      error: 'Something went wrong. Please try again, or email support@outfittami.com.',
      rateLimited: 'Too many requests. Please try again in a minute.',
      noJs: 'This form needs JavaScript. Email support@outfittami.com and we’ll add you to the beta.',
      successTitle: 'You’re on the list.',
      successBody: 'We’ll send your Play invite here when your spot opens. Use the same Google account to accept it.',
      successNote: 'Invites go out in batches, so it can take a few days.',
      stepsLabel: 'How the closed beta works',
      steps: [
        {
          title: 'Leave your Google email',
          body: 'Use the account you’ll sign in to Outfittami with.',
        },
        {
          title: 'Get your Play invite',
          body: 'We email invites in batches, so it can take a few days.',
        },
        {
          title: 'Install and sign in',
          body: 'Accept the invite, install the app and continue with Google.',
        },
      ],
    },
  },
  it: {
    eyebrow: 'Dal guardaroba all’outfit',
    title: 'Il tuo stilista',
    titleEm: 'personale.',
    intro:
      'Outfittami trasforma i vestiti che già possiedi in outfit che sembrano nuovi. Fotografa un capo, lascia che organizzi il guardaroba e ricevi suggerimenti su misura per il tuo stile.',
    play: 'Richiedi un invito',
    secondary: 'Scopri come funziona',
    stats: [
      { value: 'Privato', label: 'per impostazione predefinita' },
      { value: 'Gratis', label: 'per iniziare' },
      { value: 'Android', label: 'in beta chiusa' },
    ],
    featuresEyebrow: 'Cosa fa',
    featuresTitle: 'Un guardaroba che ragiona con te.',
    featuresIntro:
      'Fotografa ogni capo una volta. Outfittami ordina il tuo guardaroba e crea outfit con quello che hai già.',
    features: [
      {
        n: '01',
        icon: 'camera',
        title: 'Fotografa e ordina',
        body: 'Fotografa un capo e finirà nella categoria giusta. Il tuo guardaroba si costruisce in pochi minuti.',
      },
      {
        n: '02',
        icon: 'sparkle',
        title: 'Outfit su richiesta',
        body: 'Look completi generati dai capi che già ami — per il lavoro, la sera o una domenica lenta.',
      },
      {
        n: '03',
        icon: 'shield',
        title: 'Privato per design',
        body: 'Le tue foto sono tue. Archiviate sui nostri server, mai vendute e cancellabili quando vuoi.',
      },
    ],
    ctaTitle: 'Il tuo prossimo outfit preferito è già nel tuo guardaroba.',
    ctaBody:
      'Outfittami è in beta chiusa su Android. Lascia la tua email Google e ti invieremo il link per partecipare appena si libera un posto.',
    waitlist: {
      label: 'Email Google',
      placeholder: 'nome@gmail.com',
      button: 'Richiedi un invito',
      submitting: 'Invio…',
      note: 'Per ora solo Android. Ti scriveremo solo per l’invito alla beta.',
      privacy: 'Informativa sulla privacy',
      invalid: 'Inserisci un indirizzo email valido.',
      error: 'Qualcosa è andato storto. Riprova o scrivi a support@outfittami.com.',
      rateLimited: 'Troppe richieste. Riprova tra un minuto.',
      noJs: 'Il modulo richiede JavaScript. Scrivi a support@outfittami.com e ti aggiungiamo alla beta.',
      successTitle: 'Sei in lista.',
      successBody: 'Ti invieremo qui il link per partecipare alla beta appena si libera un posto. Accedi con lo stesso account Google.',
      successNote: 'Gli inviti partono a gruppi, quindi può volerci qualche giorno.',
      stepsLabel: 'Come funziona la beta chiusa',
      steps: [
        {
          title: 'Lascia la tua email Google',
          body: 'Usa l’account con cui accederai a Outfittami.',
        },
        {
          title: 'Ricevi l’invito Play',
          body: 'Inviamo gli inviti a gruppi, quindi può volerci qualche giorno.',
        },
        {
          title: 'Installa e accedi',
          body: 'Accetta l’invito, installa l’app e continua con Google.',
        },
      ],
    },
  },
};

export const phone = {
  en: {
    title: 'Closet',
    tabs: ['All', 'Knitwear', 'Trousers', 'Shoes'],
    categories: [
      { name: 'Knitwear' },
      { name: 'Trousers' },
      { name: 'Shoes' },
    ],
    add: 'Add item',
  },
  it: {
    title: 'Guardaroba',
    tabs: ['Tutti', 'Maglioni', 'Pantaloni', 'Scarpe'],
    categories: [
      { name: 'Maglioni' },
      { name: 'Pantaloni' },
      { name: 'Scarpe' },
    ],
    add: 'Aggiungi capo',
  },
};

export const outfits = {
  en: {
    title: 'Outfits',
    tabs: ['Today', 'Saved'],
    looks: [
      { name: 'Soft layers', affinity: '82% affinity' },
      { name: 'Weekend blues', affinity: '76% affinity' },
      { name: 'City neutral', affinity: '74% affinity' },
    ],
    generate: 'Generate',
  },
  it: {
    title: 'Outfit',
    tabs: ['Oggi', 'Salvati'],
    looks: [
      { name: 'Strati morbidi', affinity: 'Affinità 82%' },
      { name: 'Blu del weekend', affinity: '76% affinità' },
      { name: 'Neutro urbano', affinity: '74% affinità' },
    ],
    generate: 'Genera',
  },
};

export type LegalSection = { title: string; body: string[]; bullets?: string[] };export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] };

const updated = '10 December 2026';
const aggiornata = '10 dicembre 2026';
const privacyUpdated = '27 December 2026';
const privacyUpdatedIt = '27 dicembre 2026';

export const privacy: Record<Locale, LegalDoc> = {
  en: {
    title: 'Privacy Policy',
    updated: privacyUpdated,
    intro:
      'This Privacy Policy explains how Outfittami (“we”, “us”) collects, uses, stores and shares your information when you use the Outfittami app and this website (the “Service”).',
    sections: [
      {
        title: 'Who we are',
        body: [
          'Outfittami is an independent app that helps you organise your wardrobe and generate outfit suggestions. In this policy, “Outfittami”, “we” and “us” refer to the operator of the app. You can contact us at support@outfittami.com.',
          'This policy applies to the Outfittami app for Android and to this website.',
        ],
      },
      {
        title: 'Information we collect',
        body: ['We collect the following categories of information:'],
        bullets: [
          'Google account data. When you sign in with Google, we receive your name, email address, profile picture and a Google account identifier. We use these to create and authenticate your account.',
          'Waitlist email. If you request a beta invite on this website, we collect the email address you enter, together with the site language, the page you signed up from and the time of your request. Use the Google account you will sign in with when you join the app.',
          'Closet content. Photos of clothing items that you take or choose, the categories and notes you add, and the outfits you create.',
          'Purchase data. If you buy a subscription, Google Play provides purchase status and a purchase token so we can unlock your plan. We never receive your card or bank details.',
          'Diagnostics. App version, platform, and error or event data. Telemetry is stored locally by default and is only sent to us if you enable diagnostics.',
        ],
      },
      {
        title: 'How we use your information',
        body: ['We use your information to:'],
        bullets: [
          'Provide the Service: store and sync your closet, generate outfit suggestions, and show your saved looks.',
          'Authenticate you and keep your account secure.',
          'Process subscriptions and verify purchases with Google Play.',
          'Send your beta invite and related messages when you ask to join the closed beta on this website.',
          'Respond to support requests and improve the app.',
          'Comply with legal obligations and prevent abuse.',
        ],
      },
      {
        title: 'Google user data',
        body: [
          'We only request the basic Google profile and email information needed to sign you in. We do not use Google user data for advertising, and we do not sell it.',
          'Outfittami’s use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.',
        ],
      },
      {
        title: 'AI processing',
        body: [
          'To generate outfit suggestions, we send the photos you add and basic item details — such as category and colour — to Google’s Gemini API. Google processes this data to return the suggested outfits and handles it under its Gemini API terms.',
          'We do not use your photos to train our own AI models. Suggestions are generated automatically and may be imperfect. You can delete any item or outfit, and deleting your account removes the associated data from our servers.',
        ],
      },
      {
        title: 'How we share information',
        body: ['We do not sell your personal information. We share it only with:'],
        bullets: [
          'Service providers that host our servers and storage, provide AI processing for outfit suggestions, or help us operate the app. They may process data only on our instructions.',
          'Google Play, to process and verify subscriptions.',
          'Authorities or other parties when required by law, or to protect our rights and users.',
          'A successor entity if the app is transferred or merged, subject to this policy.',
        ],
      },
      {
        title: 'Storage, security and retention',
        body: [
          'Your account data and the photos you sync are stored on our servers. We protect data in transit with HTTPS and use reasonable technical and organisational measures to keep it secure. No method of transmission or storage is completely secure.',
          'We keep your information while your account is active. When you delete your account, we delete or anonymize the associated data, except where we must keep records for legal, tax or fraud-prevention reasons. Backups may take a short period to expire.',
          'Waitlist details are kept until the closed beta ends or until you ask us to remove you, whichever comes first. You can ask us to delete your waitlist entry at any time by emailing support@outfittami.com.',
        ],
      },
      {
        title: 'Your choices and rights',
        body: [
          'If you asked to join the beta on our website, you can ask us to remove your email from the waitlist at any time by emailing support@outfittami.com.',
          'You can delete your account and its data at any time from Settings in the app, or by following the instructions on our Delete account page. You can also control camera and photo permissions in your device settings.',
          'If you are in the European Economic Area or the UK, you have the right to access, correct, delete or export your data, to object to or restrict certain processing, and to withdraw consent. To exercise these rights, email support@outfittami.com. You may also complain to your local data protection authority (in Italy, the Garante per la protezione dei dati personali).',
        ],
      },
      {
        title: 'Children',
        body: [
          'The Service is not directed to children under 13 (or the minimum age required in your country). We do not knowingly collect personal information from children. If you believe a child has provided us data, contact us and we will delete it.',
        ],
      },
      {
        title: 'International transfers',
        body: [
          'Our service providers may process data outside the country where you live. Where required, we rely on appropriate safeguards such as standard contractual clauses for these transfers.',
        ],
      },
      {
        title: 'Changes to this policy',
        body: [
          'We may update this policy from time to time. We will post the new version here and update the date above. If changes are material, we will notify you in the app or by email.',
        ],
      },
      {
        title: 'Contact',
        body: ['Questions about this policy? Email support@outfittami.com.'],
      },
    ],
  },
  it: {
    title: 'Informativa sulla privacy',
    updated: privacyUpdatedIt,
    intro:
      'La presente Informativa sulla privacy spiega come Outfittami (“noi”) raccoglie, utilizza, conserva e condivide le tue informazioni quando usi l’app Outfittami e questo sito web (il “Servizio”).',
    sections: [
      {
        title: 'Chi siamo',
        body: [
          'Outfittami è un’app indipendente che ti aiuta a organizzare il guardaroba e a generare suggerimenti di outfit. In questa informativa, “Outfittami”, “noi” e “ci” indicano il gestore dell’app. Puoi contattarci all’indirizzo support@outfittami.com.',
          'Questa informativa si applica all’app Outfittami per Android e a questo sito web.',
        ],
      },
      {
        title: 'Informazioni che raccogliamo',
        body: ['Raccogliamo le seguenti categorie di informazioni:'],
        bullets: [
          'Dati dell’account Google. Quando accedi con Google, riceviamo nome, indirizzo email, immagine del profilo e un identificativo dell’account Google. Li usiamo per creare e autenticare il tuo account.',
          'Email per la beta. Se richiedi un invito alla beta su questo sito, raccogliamo l’indirizzo email che inserisci, insieme alla lingua del sito, alla pagina da cui invii la richiesta e all’orario della richiesta. Usa l’account Google con cui accederai all’app.',
          'Contenuti del guardaroba. Foto dei capi che scatti o scegli, categorie e note che aggiungi e outfit che crei.',
          'Dati sugli acquisti. Se acquisti un abbonamento, Google Play ci fornisce lo stato dell’acquisto e un token di acquisto per sbloccare il piano. Non riceviamo mai i dati della tua carta o del tuo conto.',
          'Diagnostica. Versione dell’app, piattaforma e dati su errori o eventi. La telemetria è archiviata localmente per impostazione predefinita e ci viene inviata solo se abiliti la diagnostica.',
        ],
      },
      {
        title: 'Come utilizziamo le informazioni',
        body: ['Utilizziamo le tue informazioni per:'],
        bullets: [
          'Fornire il Servizio: archiviare e sincronizzare il guardaroba, generare suggerimenti di outfit e mostrare i look salvati.',
          'Autenticarti e mantenere sicuro il tuo account.',
          'Gestire gli abbonamenti e verificare gli acquisti con Google Play.',
          'Inviarti l’invito alla beta e i messaggi correlati quando chiedi di partecipare alla beta chiusa su questo sito.',
          'Rispondere alle richieste di assistenza e migliorare l’app.',
          'Rispettare obblighi legali e prevenire abusi.',
        ],
      },
      {
        title: 'Dati utente Google',
        body: [
          'Richiediamo solo le informazioni di base del profilo Google e l’email necessarie per l’accesso. Non utilizziamo i dati utente Google per pubblicità e non li vendiamo.',
          'L’uso e il trasferimento a qualsiasi altra app delle informazioni ricevute dalle API di Google da parte di Outfittami saranno conformi alla Google API Services User Data Policy, compresi i requisiti di utilizzo limitato (Limited Use).',
        ],
      },
      {
        title: 'Elaborazione AI',
        body: [
          'Per generare suggerimenti di outfit, inviamo le foto che aggiungi e alcuni dettagli di base dei capi — come categoria e colore — all’API Gemini di Google. Google elabora questi dati per restituire gli outfit suggeriti e li gestisce secondo i termini dell’API Gemini.',
          'Non utilizziamo le tue foto per addestrare nostri modelli di AI. I suggerimenti sono generati automaticamente e possono essere imperfetti. Puoi eliminare qualsiasi capo o outfit e, eliminando l’account, rimuovi i dati associati dai nostri server.',
        ],
      },
      {
        title: 'Come condividiamo le informazioni',
        body: ['Non vendiamo i tuoi dati personali. Li condividiamo solo con:'],
        bullets: [
          'Fornitori di servizi che ospitano i nostri server e archivi, forniscono elaborazione AI per i suggerimenti di outfit o ci aiutano a gestire l’app. Possono trattare i dati solo su nostra istruzione.',
          'Google Play, per gestire e verificare gli abbonamenti.',
          'Autorità o altre parti quando richiesto dalla legge, o per proteggere i nostri diritti e quelli degli utenti.',
          'Un’entità successoria in caso di trasferimento o fusione dell’app, nel rispetto della presente informativa.',
        ],
      },
      {
        title: 'Conservazione, sicurezza e periodo di conservazione',
        body: [
          'I dati del tuo account e le foto sincronizzate sono archiviati sui nostri server. Proteggiamo i dati in transito con HTTPS e adottiamo misure tecniche e organizzative ragionevoli per mantenerli sicuri. Nessun metodo di trasmissione o archiviazione è completamente sicuro.',
          'Conserviamo le informazioni finché il tuo account è attivo. Quando elimini l’account, cancelliamo o anonimizziamo i dati associati, salvo i casi in cui dobbiamo conservare registrazioni per motivi legali, fiscali o di prevenzione frodi. I backup possono richiedere un breve periodo per scadere.',
          'I dati della lista d’attesa sono conservati fino al termine della beta chiusa o fino a quando non ci chiedi di cancellarli, a seconda di quale avvenga prima. Puoi chiederci di rimuovere la tua richiesta in qualsiasi momento scrivendo a support@outfittami.com.',
        ],
      },
      {
        title: 'Le tue scelte e i tuoi diritti',
        body: [
          'Se hai chiesto di partecipare alla beta sul nostro sito, puoi chiederci di rimuovere la tua email dalla lista d’attesa in qualsiasi momento scrivendo a support@outfittami.com.',
          'Puoi eliminare il tuo account e i relativi dati in qualsiasi momento da Impostazioni nell’app, oppure seguendo le istruzioni nella pagina Elimina account. Puoi anche gestire i permessi di fotocamera e foto dalle impostazioni del dispositivo.',
          'Se ti trovi nello Spazio Economico Europeo o nel Regno Unito, hai il diritto di accedere, correggere, cancellare o esportare i tuoi dati, di opporti o limitare determinati trattamenti e di revocare il consenso. Per esercitare questi diritti, scrivi a support@outfittami.com. Puoi anche proporre reclamo all’autorità di protezione dei dati competente (in Italia, il Garante per la protezione dei dati personali).',
        ],
      },
      {
        title: 'Minori',
        body: [
          'Il Servizio non è rivolto a minori di 13 anni (o all’età minima richiesta nel tuo paese). Non raccogliamo consapevolmente dati personali di minori. Se ritieni che un minore ci abbia fornito dati, contattaci e li elimineremo.',
        ],
      },
      {
        title: 'Trasferimenti internazionali',
        body: [
          'I nostri fornitori di servizi possono trattare dati al di fuori del paese in cui vivi. Ove richiesto, ci basiamo su garanzie adeguate, come le clausole contrattuali standard, per questi trasferimenti.',
        ],
      },
      {
        title: 'Modifiche alla presente informativa',
        body: [
          'Possiamo aggiornare questa informativa di tanto in tanto. Pubblicheremo la nuova versione qui e aggiorneremo la data sopra. In caso di modifiche sostanziali, te lo comunicheremo nell’app o via email.',
        ],
      },
      {
        title: 'Contatti',
        body: ['Domande su questa informativa? Scrivi a support@outfittami.com.'],
      },
    ],
  },
};

export const terms: Record<Locale, LegalDoc> = {
  en: {
    title: 'Terms of Service',
    updated,
    intro:
      'These Terms of Service govern your use of the Outfittami app and website (the “Service”).',
    sections: [
      {
        title: 'Acceptance',
        body: [
          'By using the Service, you agree to these Terms. If you do not agree, do not use the Service.',
        ],
      },
      {
        title: 'Eligibility',
        body: [
          'You must be at least 13 years old (or the minimum age in your country) and able to enter into a binding agreement to use the Service.',
        ],
      },
      {
        title: 'Accounts',
        body: [
          'You sign in with a Google account. You are responsible for activity under your account and for keeping your Google account secure. Tell us promptly if you believe your account has been compromised.',
        ],
      },
      {
        title: 'Your content and licence',
        body: [
          'You keep ownership of the photos, notes and outfits you add. You grant us a non-exclusive, worldwide, royalty-free licence to store, process, display and sync that content only as needed to provide the Service. You confirm that you have the rights to the content you upload.',
        ],
      },
      {
        title: 'Acceptable use',
        body: ['You agree not to:'],
        bullets: [
          'Use the Service for unlawful, harmful or abusive activity.',
          'Upload content that infringes someone else’s rights or contains malware.',
          'Attempt to access other users’ data, reverse engineer the Service, or disrupt its operation.',
          'Use the Service to send spam or harass others.',
        ],
      },
      {
        title: 'Subscriptions and purchases',
        body: [
          'Some features may require a paid subscription. Subscriptions are sold and billed through Google Play and renew automatically unless you cancel at least 24 hours before the end of the current period. You manage and cancel subscriptions in Google Play. Prices, taxes and refunds are handled under Google Play’s terms. One-off or consumable purchases may be subject to separate terms shown at checkout.',
        ],
      },
      {
        title: 'Availability and changes',
        body: [
          'We may add, change or remove features, and may suspend the Service for maintenance. We try to keep the Service available but do not guarantee uninterrupted access.',
        ],
      },
      {
        title: 'Disclaimers',
        body: [
          'The Service is provided “as is” and “as available”. To the extent permitted by law, we disclaim all warranties, express or implied, including fitness for a particular purpose and non-infringement. Outfit suggestions are generated automatically and are for informational purposes; use your own judgement.',
        ],
      },
      {
        title: 'Limitation of liability',
        body: [
          'To the fullest extent permitted by law, we are not liable for indirect, incidental, special or consequential damages, or for loss of data, profits or goodwill, arising from your use of the Service. Nothing in these Terms limits rights you have as a consumer under mandatory law.',
        ],
      },
      {
        title: 'Termination',
        body: [
          'You may stop using the Service and delete your account at any time. We may suspend or terminate your access if you breach these Terms or if we are required to do so by law.',
        ],
      },
      {
        title: 'Governing law',
        body: [
          'These Terms are governed by the laws of Italy, without prejudice to mandatory consumer protections in your country of residence. Disputes may be brought before the competent courts under applicable law.',
        ],
      },
      {
        title: 'Changes to these Terms',
        body: [
          'We may update these Terms. We will post the new version here and update the date above. Continued use after the changes means you accept the updated Terms.',
        ],
      },
      {
        title: 'Contact',
        body: ['Questions about these Terms? Email support@outfittami.com.'],
      },
    ],
  },
  it: {
    title: 'Termini di servizio',
    updated: aggiornata,
    intro:
      'I presenti Termini di servizio regolano l’utilizzo dell’app e del sito Outfittami (il “Servizio”).',
    sections: [
      {
        title: 'Accettazione',
        body: [
          'Utilizzando il Servizio, accetti questi Termini. Se non li accetti, non utilizzare il Servizio.',
        ],
      },
      {
        title: 'Requisiti',
        body: [
          'Devi avere almeno 13 anni (o l’età minima prevista nel tuo paese) e la capacità di stipulare un accordo vincolante per utilizzare il Servizio.',
        ],
      },
      {
        title: 'Account',
        body: [
          'Accedi con un account Google. Sei responsabile delle attività svolte tramite il tuo account e di mantenere sicuro il tuo account Google. Comunicaci tempestivamente se ritieni che il tuo account sia stato compromesso.',
        ],
      },
      {
        title: 'I tuoi contenuti e la licenza',
        body: [
          'Mantieni la proprietà delle foto, delle note e degli outfit che aggiungi. Ci concedi una licenza non esclusiva, mondiale e gratuita per archiviare, elaborare, mostrare e sincronizzare tali contenuti solo nella misura necessaria a fornire il Servizio. Confermi di avere i diritti sui contenuti che carichi.',
        ],
      },
      {
        title: 'Uso consentito',
        body: ['Accetti di non:'],
        bullets: [
          'Utilizzare il Servizio per attività illecite, dannose o abusive.',
          'Caricare contenuti che violino i diritti altrui o contengano malware.',
          'Tentare di accedere ai dati di altri utenti, decodificare il Servizio o interromperne il funzionamento.',
          'Utilizzare il Servizio per inviare spam o molestare altre persone.',
        ],
      },
      {
        title: 'Abbonamenti e acquisti',
        body: [
          'Alcune funzionalità possono richiedere un abbonamento a pagamento. Gli abbonamenti sono venduti e fatturati tramite Google Play e si rinnovano automaticamente salvo disdetta almeno 24 ore prima della fine del periodo in corso. Gestisci e annulli gli abbonamenti in Google Play. Prezzi, imposte e rimborsi sono gestiti secondo i termini di Google Play. Gli acquisti una tantum o di beni di consumo possono essere soggetti a termini separati mostrati al momento dell’acquisto.',
        ],
      },
      {
        title: 'Disponibilità e modifiche',
        body: [
          'Possiamo aggiungere, modificare o rimuovere funzionalità e sospendere il Servizio per manutenzione. Cerchiamo di mantenere il Servizio disponibile ma non garantiamo un accesso ininterrotto.',
        ],
      },
      {
        title: 'Esclusione di garanzie',
        body: [
          'Il Servizio è fornito “così com’è” e “come disponibile”. Nella misura consentita dalla legge, escludiamo ogni garanzia, esplicita o implicita, compresa l’idoneità a uno scopo particolare e la non violazione di diritti altrui. I suggerimenti di outfit sono generati automaticamente e hanno scopo informativo; usa il tuo giudizio.',
        ],
      },
      {
        title: 'Limitazione di responsabilità',
        body: [
          'Nella misura massima consentita dalla legge, non siamo responsabili per danni indiretti, incidentali, speciali o consequenziali, né per perdita di dati, profitti o avviamento, derivanti dall’uso del Servizio. Nessuna disposizione dei presenti Termini limita i diritti che ti spettano come consumatore in base a norme inderogabili.',
        ],
      },
      {
        title: 'Risoluzione',
        body: [
          'Puoi smettere di utilizzare il Servizio ed eliminare il tuo account in qualsiasi momento. Possiamo sospendere o revocare il tuo accesso se violi questi Termini o se siamo tenuti a farlo per legge.',
        ],
      },
      {
        title: 'Legge applicabile',
        body: [
          'I presenti Termini sono regolati dalla legge italiana, ferme restando le tutele inderogabili per i consumatori nel tuo paese di residenza. Le controversie possono essere portate davanti ai tribunali competenti secondo la legge applicabile.',
        ],
      },
      {
        title: 'Modifiche ai presenti Termini',
        body: [
          'Possiamo aggiornare questi Termini. Pubblicheremo la nuova versione qui e aggiorneremo la data sopra. L’uso continuato dopo le modifiche implica l’accettazione dei Termini aggiornati.',
        ],
      },
      {
        title: 'Contatti',
        body: ['Domande su questi Termini? Scrivi a support@outfittami.com.'],
      },
    ],
  },
};

export const deletion = {
  en: {
    title: 'Delete your account',
    intro:
      'You can delete your Outfittami account and the data associated with it at any time.',
    appTitle: 'Delete it in the app',
    appSteps: [
      'Open Outfittami.',
      'Tap the gear icon to open Settings.',
      'Choose Delete account and confirm.',
    ],
    webTitle: 'Delete it without the app',
    webBody:
      'Email support@outfittami.com from the Google account you use with Outfittami, with the subject “Delete my account”. We will verify the request and delete your account within 30 days.',
    dataTitle: 'What gets deleted',
    data: [
      'Your account and the link to your Google sign-in.',
      'The closet items, categories and photos stored on our servers.',
      'Saved outfits and preferences tied to your account.',
      'Local app data is removed when you delete in-app; you can also clear the app’s storage from Android settings.',
    ],
    retainTitle: 'What may be kept',
    retain: [
      'Purchase or transaction records that Google Play or tax law requires us to keep.',
      'Aggregated or anonymized data that cannot identify you.',
    ],
    contact: 'Questions? Email support@outfittami.com.',
    back: 'Back to home',
  },
  it: {
    title: 'Elimina il tuo account',
    intro:
      'Puoi eliminare il tuo account Outfittami e i dati associati in qualsiasi momento.',
    appTitle: 'Eliminalo dall’app',
    appSteps: [
      'Apri Outfittami.',
      'Tocca l’icona a ingranaggio per aprire Impostazioni.',
      'Scegli Elimina account e conferma.',
    ],
    webTitle: 'Eliminalo senza l’app',
    webBody:
      'Scrivi a support@outfittami.com dall’account Google che usi con Outfittami, con oggetto “Elimina il mio account”. Verificheremo la richiesta ed elimineremo il tuo account entro 30 giorni.',
    dataTitle: 'Cosa viene eliminato',
    data: [
      'Il tuo account e il collegamento all’accesso Google.',
      'I capi, le categorie e le foto archiviati sui nostri server.',
      'Gli outfit salvati e le preferenze legate al tuo account.',
      'I dati locali dell’app vengono rimossi quando elimini dall’app; puoi anche cancellare i dati dell’app dalle impostazioni Android.',
    ],
    retainTitle: 'Cosa può essere conservato',
    retain: [
      'I registri di acquisto o transazione che Google Play o la normativa fiscale ci impongono di conservare.',
      'Dati aggregati o anonimizzati che non consentono di identificarti.',
    ],
    contact: 'Domande? Scrivi a support@outfittami.com.',
    back: 'Torna alla home',
  },
};
