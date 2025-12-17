/**
 * @fileoverview Internasjonalisering (i18n) konfigurasjon for Henteklar
 * Støtter norsk, engelsk, arabisk, polsk, somali og urdu
 * @module i18n
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  nb: {
    translation: {
      // Common
      appName: 'Henteklar',
      login: 'Logg inn',
      logout: 'Logg ut',
      back: 'Tilbake',
      search: 'Søk',
      save: 'Lagre',
      cancel: 'Avbryt',
      edit: 'Rediger',
      
      // Landing
      landing: {
        tagline: 'For barnehager',
        title: 'Hent barnet ditt på',
        titleHighlight: '1-2-3',
        subtitle: 'Erstatt det gamle Excel-arket med en moderne, sikker løsning. Foreldre og ansatte får full oversikt – på sekunder.',
        getStarted: 'Kom i gang',
        seeFeatures: 'Se funksjoner',
        featuresTitle: 'Alt du trenger, ingenting du ikke trenger',
        featuresSubtitle: 'Designet for å være så enkelt at selv besteforeldre klarer det uten opplæring.',
        ctaTitle: 'Klar til å forenkle hverdagen?',
        ctaSubtitle: 'Kom i gang på minutter. Ingen installasjon, ingen komplisert oppsett.',
        loginNow: 'Logg inn nå',
        copyright: '© 2024 FrostByte AS. Alle rettigheter reservert.',
      },
      
      // Features
      features: {
        quickCheckIn: 'Rask inn/utsjekking',
        quickCheckInDesc: 'Kryss barn inn og ut med ett trykk. Enkelt for både foreldre og ansatte.',
        secure: 'Trygt og sikkert',
        secureDesc: 'GDPR-godkjent løsning med sikker lagring av all informasjon.',
        everywhere: 'Fungerer overalt',
        everywhereDesc: 'Bruk mobil, nettbrett eller PC. Alltid tilgjengelig når du trenger det.',
        overview: 'Full oversikt',
        overviewDesc: 'Se hvem som er i barnehagen, kontaktinfo og historikk på ett sted.',
      },
      
      // Login
      loginPage: {
        subtitle: 'Logg inn for å fortsette',
        email: 'E-post',
        emailPlaceholder: 'din@epost.no',
        password: 'Passord',
        passwordPlaceholder: '••••••••',
        rememberMe: 'Husk meg',
        forgotPassword: 'Glemt passord?',
        loggingIn: 'Logger inn...',
        loginError: 'Feil e-post eller passord',
        fillAllFields: 'Vennligst fyll ut alle feltene',
        loginProblems: 'Problemer med innlogging?',
        contactKindergarten: 'Kontakt barnehagen',
      },
      
      // Dashboard
      dashboard: {
        title: 'Oversikt',
        totalChildren: 'Totalt barn',
        checkedIn: 'Inne nå',
        checkedOut: 'Hentet',
        allChildren: 'Alle barn',
        searchChildren: 'Søk etter barn...',
        noChildrenFound: 'Ingen barn funnet',
        inSince: 'Inne siden',
        pickedUp: 'Hentet',
        years: 'år',
      },
      
      // Check in/out
      checkInOut: {
        title: 'Sjekk inn / ut',
        subtitle: 'Trykk på et barn for å endre status',
        all: 'Alle',
        in: 'Inne',
        out: 'Hentet',
        checkIn: 'Sjekk inn',
        checkOut: 'Sjekk ut',
        checkedIn: 'ble sjekket inn kl.',
        checkedOut: 'ble sjekket ut kl.',
        noChildrenFound: 'Ingen barn funnet',
      },
      
      // Child profile
      childProfile: {
        notFound: 'Barn ikke funnet',
        backToOverview: 'Tilbake til oversikt',
        inSince: 'Inne siden',
        contactInfo: 'Kontaktinformasjon',
        primary: 'Primær',
        sendEmail: 'Send e-post',
        quickActions: 'Hurtighandlinger',
        editProfile: 'Rediger profil',
        viewHistory: 'Se historikk',
      },
      
      // Settings
      settings: {
        title: 'Innstillinger',
        subtitle: 'Administrer konto og preferanser',
        account: 'Konto',
        profile: 'Profil',
        profileDesc: 'Rediger navn og kontaktinfo',
        security: 'Sikkerhet',
        securityDesc: 'Passord og to-faktor autentisering',
        preferences: 'Preferanser',
        notifications: 'Varsler',
        notificationsDesc: 'Administrer varsler og påminnelser',
        language: 'Språk',
        languageDesc: 'Norsk (Bokmål)',
        appearance: 'Utseende',
        appearanceDesc: 'Lyst tema',
        staff: 'Ansatt',
        parent: 'Forelder',
        version: 'v2.0.0',
      },
      
      // Navigation
      nav: {
        overview: 'Oversikt',
        checkInOut: 'Sjekk inn/ut',
        calendar: 'Kalender',
        history: 'Historikk',
        settings: 'Innstillinger',
        myChild: 'Mitt barn',
        goToHome: 'Gå til forsiden',
      },
      
      // My Child (Parent view)
      myChild: {
        title: 'Mitt barn',
        hello: 'Hei',
        overviewSingle: 'Oversikt over barnet ditt',
        overviewMultiple: 'Oversikt over dine {{count}} barn',
        inKindergarten: 'I barnehagen siden',
        pickedUp: 'Hentet',
        quickActions: 'Hurtighandlinger',
        checkIn: 'Sjekk inn',
        checkOut: 'Sjekk ut',
        profile: 'Profil',
        otherGuardians: 'Andre foresatte',
        noChildren: 'Ingen barn registrert',
        noChildrenDesc: 'Kontakt barnehagen for å koble kontoen din til barna dine.',
        tips: 'Tips',
        tipsText: 'Du kan sjekke inn og ut barna dine direkte herfra, eller gå til "Sjekk inn/ut" for en fullstendig oversikt. Trykk på barnets kort for å se full profil.',
        years: 'år',
      },
      
      // Calendar
      calendar: {
        title: 'Kalender',
        subtitle: 'Hold oversikt over viktige datoer',
        addEvent: 'Legg til hendelse',
        noEvents: 'Ingen hendelser denne dagen',
        eventTypes: {
          meeting: 'Foreldremøte',
          trip: 'Turdag',
          holiday: 'Stengt/Ferie',
          event: 'Arrangement',
          general: 'Annet',
        },
      },
      
      // Add Child
      addChild: {
        title: 'Registrer nytt barn',
        subtitle: 'Fyll inn informasjon om barnet',
        childInfo: 'Barnets informasjon',
        childName: 'Navn',
        childNamePlaceholder: 'F.eks. Emma Hansen',
        childAge: 'Alder',
        childAgePlaceholder: '4',
        childGroup: 'Gruppe',
        childGroupPlaceholder: 'F.eks. Mauren',
        parentInfo: 'Foresatt informasjon',
        parentName: 'Navn på foresatt',
        parentNamePlaceholder: 'F.eks. Hege Hansen',
        parentRelation: 'Relasjon',
        parentRelationPlaceholder: 'F.eks. Mor',
        parentPhone: 'Telefon',
        parentPhonePlaceholder: '912 34 567',
        parentEmail: 'E-post',
        parentEmailPlaceholder: 'forelder@example.com',
        save: 'Lagre barn',
        success: 'Barn registrert!',
        successMessage: '{{name}} har blitt registrert i systemet.',
        errors: {
          nameRequired: 'Navn må fylles ut',
          ageRequired: 'Alder må fylles ut',
          ageInvalid: 'Alder må være et gyldig tall',
          parentNameRequired: 'Navn på foresatt må fylles ut',
          phoneInvalid: 'Ugyldig telefonnummer',
          emailInvalid: 'Ugyldig e-postadresse',
        },
      },
      
      // History
      history: {
        title: 'Historikk',
        activities: 'Aktiviteter',
        events: 'hendelser',
        checkIns: 'Innsjekkinger',
        checkOuts: 'Utsjekkinger',
        noEvents: 'Ingen hendelser for denne dagen',
        checkedIn: '{{name}} ble sjekket inn kl. {{time}}',
        checkedOut: '{{name}} ble sjekket ut kl. {{time}}',
        created: '{{name}} ble registrert',
        updated: '{{name}} ble oppdatert',
        deleted: '{{name}} ble slettet',
      },
      
      // Common
      loading: 'Laster...',
      ok: 'OK',
      
      // Relations
      relations: {
        mother: 'Mor',
        father: 'Far',
        guardian: 'Foresatt',
      },
    },
  },
  en: {
    translation: {
      // Common
      appName: 'Henteklar',
      login: 'Log in',
      logout: 'Log out',
      back: 'Back',
      search: 'Search',
      save: 'Save',
      cancel: 'Cancel',
      edit: 'Edit',
      
      // Landing
      landing: {
        tagline: 'For kindergartens',
        title: 'Pick up your child in',
        titleHighlight: '1-2-3',
        subtitle: 'Replace the old Excel sheet with a modern, secure solution. Parents and staff get a complete overview – in seconds.',
        getStarted: 'Get started',
        seeFeatures: 'See features',
        featuresTitle: 'Everything you need, nothing you don\'t',
        featuresSubtitle: 'Designed to be so simple that even grandparents can use it without training.',
        ctaTitle: 'Ready to simplify your day?',
        ctaSubtitle: 'Get started in minutes. No installation, no complicated setup.',
        loginNow: 'Log in now',
        copyright: '© 2024 FrostByte AS. All rights reserved.',
      },
      
      // Features
      features: {
        quickCheckIn: 'Quick check-in/out',
        quickCheckInDesc: 'Check children in and out with one tap. Simple for both parents and staff.',
        secure: 'Safe and secure',
        secureDesc: 'GDPR-compliant solution with secure storage of all information.',
        everywhere: 'Works everywhere',
        everywhereDesc: 'Use on mobile, tablet or PC. Always available when you need it.',
        overview: 'Full overview',
        overviewDesc: 'See who\'s in the kindergarten, contact info and history in one place.',
      },
      
      // Login
      loginPage: {
        subtitle: 'Log in to continue',
        email: 'Email',
        emailPlaceholder: 'your@email.com',
        password: 'Password',
        passwordPlaceholder: '••••••••',
        rememberMe: 'Remember me',
        forgotPassword: 'Forgot password?',
        loggingIn: 'Logging in...',
        loginError: 'Wrong email or password',
        fillAllFields: 'Please fill in all fields',
        loginProblems: 'Problems logging in?',
        contactKindergarten: 'Contact the kindergarten',
      },
      
      // Dashboard
      dashboard: {
        title: 'Overview',
        totalChildren: 'Total children',
        checkedIn: 'Checked in',
        checkedOut: 'Picked up',
        allChildren: 'All children',
        searchChildren: 'Search for children...',
        noChildrenFound: 'No children found',
        inSince: 'In since',
        pickedUp: 'Picked up',
        years: 'years',
      },
      
      // Check in/out
      checkInOut: {
        title: 'Check in / out',
        subtitle: 'Tap on a child to change status',
        all: 'All',
        in: 'In',
        out: 'Out',
        checkIn: 'Check in',
        checkOut: 'Check out',
        checkedIn: 'was checked in at',
        checkedOut: 'was checked out at',
        noChildrenFound: 'No children found',
      },
      
      // Child profile
      childProfile: {
        notFound: 'Child not found',
        backToOverview: 'Back to overview',
        inSince: 'In since',
        contactInfo: 'Contact information',
        primary: 'Primary',
        sendEmail: 'Send email',
        quickActions: 'Quick actions',
        editProfile: 'Edit profile',
        viewHistory: 'View history',
      },
      
      // Settings
      settings: {
        title: 'Settings',
        subtitle: 'Manage account and preferences',
        account: 'Account',
        profile: 'Profile',
        profileDesc: 'Edit name and contact info',
        security: 'Security',
        securityDesc: 'Password and two-factor authentication',
        preferences: 'Preferences',
        notifications: 'Notifications',
        notificationsDesc: 'Manage notifications and reminders',
        language: 'Language',
        languageDesc: 'English',
        appearance: 'Appearance',
        appearanceDesc: 'Light theme',
        staff: 'Staff',
        parent: 'Parent',
        version: 'v2.0.0',
      },
      
      // Navigation
      nav: {
        overview: 'Overview',
        checkInOut: 'Check in/out',
        calendar: 'Calendar',
        history: 'History',
        settings: 'Settings',
        myChild: 'My child',
        goToHome: 'Go to home',
      },
      
      // My Child (Parent view)
      myChild: {
        title: 'My child',
        hello: 'Hi',
        overviewSingle: 'Overview of your child',
        overviewMultiple: 'Overview of your {{count}} children',
        inKindergarten: 'In kindergarten since',
        pickedUp: 'Picked up',
        quickActions: 'Quick actions',
        checkIn: 'Check in',
        checkOut: 'Check out',
        profile: 'Profile',
        otherGuardians: 'Other guardians',
        noChildren: 'No children registered',
        noChildrenDesc: 'Contact the kindergarten to link your account to your children.',
        tips: 'Tips',
        tipsText: 'You can check your children in and out directly from here, or go to "Check in/out" for a complete overview. Tap the child\'s card to see the full profile.',
        years: 'years',
      },
      
      // Calendar
      calendar: {
        title: 'Calendar',
        subtitle: 'Keep track of important dates',
        addEvent: 'Add event',
        noEvents: 'No events on this day',
        eventTypes: {
          meeting: 'Parent meeting',
          trip: 'Trip day',
          holiday: 'Closed/Holiday',
          event: 'Event',
          general: 'Other',
        },
      },
      
      // Add Child
      addChild: {
        title: 'Register new child',
        subtitle: 'Fill in information about the child',
        childInfo: 'Child information',
        childName: 'Name',
        childNamePlaceholder: 'E.g. Emma Hansen',
        childAge: 'Age',
        childAgePlaceholder: '4',
        childGroup: 'Group',
        childGroupPlaceholder: 'E.g. The Ant',
        parentInfo: 'Parent information',
        parentName: 'Parent name',
        parentNamePlaceholder: 'E.g. Hege Hansen',
        parentRelation: 'Relation',
        parentRelationPlaceholder: 'E.g. Mother',
        parentPhone: 'Phone',
        parentPhonePlaceholder: '912 34 567',
        parentEmail: 'Email',
        parentEmailPlaceholder: 'parent@example.com',
        save: 'Save child',
        success: 'Child registered!',
        successMessage: '{{name}} has been registered in the system.',
        errors: {
          nameRequired: 'Name must be filled in',
          ageRequired: 'Age must be filled in',
          ageInvalid: 'Age must be a valid number',
          parentNameRequired: 'Parent name must be filled in',
          phoneInvalid: 'Invalid phone number',
          emailInvalid: 'Invalid email address',
        },
      },
      
      // History
      history: {
        title: 'History',
        activities: 'Activities',
        events: 'events',
        checkIns: 'Check-ins',
        checkOuts: 'Check-outs',
        noEvents: 'No events for this day',
        checkedIn: '{{name}} was checked in at {{time}}',
        checkedOut: '{{name}} was checked out at {{time}}',
        created: '{{name}} was registered',
        updated: '{{name}} was updated',
        deleted: '{{name}} was deleted',
      },
      
      // Common
      loading: 'Loading...',
      ok: 'OK',
      
      // Relations
      relations: {
        mother: 'Mother',
        father: 'Father',
        guardian: 'Guardian',
      },
    },
  },
  // Arabisk (العربية)
  ar: {
    translation: {
      appName: 'Henteklar',
      login: 'تسجيل الدخول',
      logout: 'تسجيل الخروج',
      back: 'رجوع',
      search: 'بحث',
      save: 'حفظ',
      cancel: 'إلغاء',
      edit: 'تعديل',
      loading: 'جاري التحميل...',
      ok: 'حسناً',
      nav: {
        overview: 'نظرة عامة',
        checkInOut: 'تسجيل الدخول/الخروج',
        calendar: 'التقويم',
        history: 'السجل',
        settings: 'الإعدادات',
        myChild: 'طفلي',
        goToHome: 'الذهاب للرئيسية',
      },
      myChild: {
        title: 'طفلي',
        hello: 'مرحباً',
        overviewSingle: 'نظرة عامة على طفلك',
        overviewMultiple: 'نظرة عامة على أطفالك الـ {{count}}',
        inKindergarten: 'في الروضة منذ',
        pickedUp: 'تم الاستلام',
        quickActions: 'إجراءات سريعة',
        checkIn: 'تسجيل الدخول',
        checkOut: 'تسجيل الخروج',
        profile: 'الملف الشخصي',
        otherGuardians: 'أولياء أمور آخرون',
        noChildren: 'لا يوجد أطفال مسجلين',
        noChildrenDesc: 'تواصل مع الروضة لربط حسابك بأطفالك.',
        tips: 'نصائح',
        tipsText: 'يمكنك تسجيل دخول وخروج أطفالك مباشرة من هنا.',
        years: 'سنوات',
      },
      dashboard: {
        title: 'نظرة عامة',
        totalChildren: 'إجمالي الأطفال',
        checkedIn: 'في الروضة',
        checkedOut: 'تم الاستلام',
        allChildren: 'جميع الأطفال',
        searchChildren: 'البحث عن أطفال...',
        noChildrenFound: 'لم يتم العثور على أطفال',
        years: 'سنوات',
      },
      checkInOut: {
        title: 'تسجيل الدخول/الخروج',
        subtitle: 'اضغط على طفل لتغيير الحالة',
        checkIn: 'تسجيل الدخول',
        checkOut: 'تسجيل الخروج',
      },
      settings: {
        title: 'الإعدادات',
        language: 'اللغة',
        languageDesc: 'العربية',
      },
      relations: {
        mother: 'الأم',
        father: 'الأب',
        guardian: 'ولي الأمر',
      },
    },
  },
  // Polsk (Polski)
  pl: {
    translation: {
      appName: 'Henteklar',
      login: 'Zaloguj się',
      logout: 'Wyloguj się',
      back: 'Wstecz',
      search: 'Szukaj',
      save: 'Zapisz',
      cancel: 'Anuluj',
      edit: 'Edytuj',
      loading: 'Ładowanie...',
      ok: 'OK',
      nav: {
        overview: 'Przegląd',
        checkInOut: 'Zamelduj/Wymelduj',
        calendar: 'Kalendarz',
        history: 'Historia',
        settings: 'Ustawienia',
        myChild: 'Moje dziecko',
        goToHome: 'Idź do strony głównej',
      },
      myChild: {
        title: 'Moje dziecko',
        hello: 'Cześć',
        overviewSingle: 'Przegląd Twojego dziecka',
        overviewMultiple: 'Przegląd Twoich {{count}} dzieci',
        inKindergarten: 'W przedszkolu od',
        pickedUp: 'Odebrane',
        quickActions: 'Szybkie akcje',
        checkIn: 'Zamelduj',
        checkOut: 'Wymelduj',
        profile: 'Profil',
        otherGuardians: 'Inni opiekunowie',
        noChildren: 'Brak zarejestrowanych dzieci',
        noChildrenDesc: 'Skontaktuj się z przedszkolem, aby powiązać konto z dziećmi.',
        tips: 'Wskazówki',
        tipsText: 'Możesz zameldować i wymeldować dzieci bezpośrednio stąd.',
        years: 'lat',
      },
      dashboard: {
        title: 'Przegląd',
        totalChildren: 'Wszystkich dzieci',
        checkedIn: 'Obecne',
        checkedOut: 'Odebrane',
        allChildren: 'Wszystkie dzieci',
        searchChildren: 'Szukaj dzieci...',
        noChildrenFound: 'Nie znaleziono dzieci',
        years: 'lat',
      },
      checkInOut: {
        title: 'Zamelduj / Wymelduj',
        subtitle: 'Dotknij dziecko aby zmienić status',
        checkIn: 'Zamelduj',
        checkOut: 'Wymelduj',
      },
      settings: {
        title: 'Ustawienia',
        language: 'Język',
        languageDesc: 'Polski',
      },
      relations: {
        mother: 'Matka',
        father: 'Ojciec',
        guardian: 'Opiekun',
      },
    },
  },
  // Somali (Soomaali)
  so: {
    translation: {
      appName: 'Henteklar',
      login: 'Gal',
      logout: 'Ka bax',
      back: 'Dib u noqo',
      search: 'Raadi',
      save: 'Kaydi',
      cancel: 'Jooji',
      edit: 'Wax ka beddel',
      loading: 'Waa la soo rarayaa...',
      ok: 'OK',
      nav: {
        overview: 'Guud ahaan',
        checkInOut: 'Geli/Ka saar',
        calendar: 'Kalandarka',
        history: 'Taariikhda',
        settings: 'Dejinta',
        myChild: 'Ilmahayga',
        goToHome: 'Aad bogga hore',
      },
      myChild: {
        title: 'Ilmahayga',
        hello: 'Salaan',
        overviewSingle: 'Guud ahaan ilmahaaga',
        overviewMultiple: 'Guud ahaan {{count}} carruurta',
        inKindergarten: 'Xanaanada tan iyo',
        pickedUp: 'La qaaday',
        quickActions: 'Ficilada degdegga ah',
        checkIn: 'Geli',
        checkOut: 'Ka saar',
        profile: 'Bogga shakhsi',
        otherGuardians: 'Masuuliyiin kale',
        noChildren: 'Caruur lama diiwaan gelin',
        noChildrenDesc: 'La xiriir xanaanada si aad u xidhiidho akoonkaaga carruurta.',
        tips: 'Tilmaamaha',
        tipsText: 'Waxaad si toos ah uga gelin kartaa ama ka saari kartaa carruurta halkan.',
        years: 'sano',
      },
      dashboard: {
        title: 'Guud ahaan',
        totalChildren: 'Wadarta carruurta',
        checkedIn: 'Ku jira',
        checkedOut: 'La qaaday',
        allChildren: 'Dhammaan carruurta',
        searchChildren: 'Raadi carruurta...',
        noChildrenFound: 'Caruur lama helin',
        years: 'sano',
      },
      checkInOut: {
        title: 'Geli / Ka saar',
        subtitle: 'Taabo ilmo si aad u beddesho xaalada',
        checkIn: 'Geli',
        checkOut: 'Ka saar',
      },
      settings: {
        title: 'Dejinta',
        language: 'Luqadda',
        languageDesc: 'Soomaali',
      },
      relations: {
        mother: 'Hooyo',
        father: 'Aabbe',
        guardian: 'Mas\'uulka',
      },
    },
  },
  // Urdu (اردو)
  ur: {
    translation: {
      appName: 'Henteklar',
      login: 'لاگ ان',
      logout: 'لاگ آؤٹ',
      back: 'واپس',
      search: 'تلاش',
      save: 'محفوظ کریں',
      cancel: 'منسوخ',
      edit: 'ترمیم',
      loading: 'لوڈ ہو رہا ہے...',
      ok: 'ٹھیک ہے',
      nav: {
        overview: 'جائزہ',
        checkInOut: 'چیک ان/آؤٹ',
        calendar: 'کیلنڈر',
        history: 'تاریخ',
        settings: 'ترتیبات',
        myChild: 'میرا بچہ',
        goToHome: 'ہوم پیج پر جائیں',
      },
      myChild: {
        title: 'میرا بچہ',
        hello: 'ہیلو',
        overviewSingle: 'اپنے بچے کا جائزہ',
        overviewMultiple: 'اپنے {{count}} بچوں کا جائزہ',
        inKindergarten: 'نرسری میں موجود از',
        pickedUp: 'لے گئے',
        quickActions: 'فوری اقدامات',
        checkIn: 'چیک ان',
        checkOut: 'چیک آؤٹ',
        profile: 'پروفائل',
        otherGuardians: 'دوسرے سرپرست',
        noChildren: 'کوئی بچہ رجسٹرڈ نہیں',
        noChildrenDesc: 'اپنا اکاؤنٹ بچوں سے جوڑنے کے لیے نرسری سے رابطہ کریں۔',
        tips: 'تجاویز',
        tipsText: 'آپ یہاں سے براہ راست اپنے بچوں کو چیک ان اور آؤٹ کر سکتے ہیں۔',
        years: 'سال',
      },
      dashboard: {
        title: 'جائزہ',
        totalChildren: 'کل بچے',
        checkedIn: 'موجود',
        checkedOut: 'لے گئے',
        allChildren: 'تمام بچے',
        searchChildren: 'بچوں کو تلاش کریں...',
        noChildrenFound: 'کوئی بچہ نہیں ملا',
        years: 'سال',
      },
      checkInOut: {
        title: 'چیک ان / آؤٹ',
        subtitle: 'حیثیت تبدیل کرنے کے لیے بچے کو چھوئیں',
        checkIn: 'چیک ان',
        checkOut: 'چیک آؤٹ',
      },
      settings: {
        title: 'ترتیبات',
        language: 'زبان',
        languageDesc: 'اردو',
      },
      relations: {
        mother: 'ماں',
        father: 'باپ',
        guardian: 'سرپرست',
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'nb', // Standard språk
    fallbackLng: 'nb',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
