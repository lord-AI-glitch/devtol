/**
 * Body prose for the /vs/* comparison pages in the eight locales that PR2a gave
 * a localized title and description but no article copy. English and Arabic keep
 * their literals in `VsCompare.page.vue` and `scripts/prerender-seo-pages.js`;
 * this module is the single source both consumers read, so the served HTML and
 * the hydrated DOM publish the same sentences.
 *
 * `{comp}` is filled from `src/data/vs-comparisons.js`. `{focus}` stays available to the
 * interpolator for the English and Arabic literals, but no localized template uses it: the
 * catalog value is English prose and would land untranslated inside a localized heading.
 */
export const vsLocalizedCopy = {
  de: {
    introHeading: 'Warum Ingenieurteams DevTol statt {comp} wählen',
    introBody: '<strong>DevTol</strong> ist die kostenlose, offene und zu 100 % clientseitige Alternative zu <strong>{comp}</strong> – gebaut für Software-Ingenieure, DevOps-Teams und Organisationen, die Datenhoheit verlangen. Während klassische Utilities Dokumente in fremde Clouds hochladen, Tageslimits erzwingen oder bezahlte Abos voraussetzen, führt DevTol jede Umwandlung lokal in deinem Browser aus: natives WebAssembly (WASM), HTML5 Canvas und die Web Crypto API. Dein Quellcode, JWT-Tokens, Produktions-Zugangsdaten und vertrauliche PDF-Verträge verlassen das Gerät nie.',
    tableHeaders: ['Funktion & Sicherheitsmerkmal', 'DevTol (devtol.online)'],
    rows: [
      { metric: 'Datenschutz & Ausführungsmodell', devtol: '100 % clientseitig im Browser-RAM (keine Server-Uploads)', competitor: 'Cloud-Upload oder Verarbeitung durch Dritte ist üblich' },
      { metric: 'Preise & tägliche Aufgabenlimits', devtol: 'Dauerhaft 100 % kostenlos – unbegrenzte Aufgaben & Stapelverarbeitung', competitor: 'Freemium-Paywalls, Task-Timer oder kostenpflichtige Desktop-Lizenzen' },
      { metric: 'Offline-Betrieb (PWA)', devtol: 'Voller Offline-Betrieb als Progressive Web App', competitor: 'Meist aktive Internetverbindung oder OS-spezifische Binary nötig' },
      { metric: 'Breite der Werkzeugkette', devtol: '122 Developer-, Crypto-, Netzwerk-, Daten- & PDF-Tools', competitor: 'Fokus auf eine einzige Utility-Kategorie' },
    ],
    faqHeading: 'Häufig gestellte Fragen',
    faqs: [
      { question: 'Ist DevTol eine komplett kostenlose und private Alternative zu {comp}?', answer: 'Ja. DevTol ist zu 100 % kostenlos – ohne Tageslimits, Registrierung oder Paywalls – und läuft vollständig in deinem Browser über WebAssembly, deine Daten verlassen dabei nie dein Gerät.' },
      { question: 'Wie schützt DevTol sensible Dateien im Vergleich zu {comp}?', answer: 'Statt Dokumente zur Verarbeitung auf fremde Server zu laden, bearbeitet DevTol alle Dateien und Tokens lokal im Browser-RAM – ohne Server-Telemetrie.' },
    ],
    cta: {
      lead: 'Die DevTol-Alternative jetzt testen:',
      suffix: 'kostenlos, privat und ohne Registrierung.',
      labels: {
        'default': 'DevTol – 122 kostenlose Tools',
        'pdf-tools': 'Kostenlose PDF-Tools',
        'encryption': 'Verschlüsselung & Entschlüsselung',
        'jwt-parser': 'JWT-Parser',
        'json-prettify': 'JSON-Formatter',
        'regex-tester': 'Regex-Tester',
        'base64-string-converter': 'Base64-Konverter',
      },
    },
    notFound: { heading: 'Vergleich nicht gefunden', back: 'Zurück zur Startseite' },
  },
  es: {
    introHeading: 'Por qué la ingeniería elige DevTol en lugar de {comp}',
    introBody: '<strong>DevTol</strong> es la alternativa gratuita, abierta y 100 % del lado del cliente frente a <strong>{comp}</strong>, pensada para ingenieros de software, equipos de DevOps y organizaciones preocupadas por la privacidad. Mientras las utilidades tradicionales suben documentos a nubes ajenas, imponen límites diarios o exigen suscripciones, DevTol ejecuta cada conversión localmente en tu navegador con WebAssembly (WASM), HTML5 Canvas y la API Web Crypto. Tu código, tus tokens JWT, tus credenciales de producción y tus contratos PDF confidenciales nunca salen del dispositivo.',
    tableHeaders: ['Capacidad y criterio de seguridad', 'DevTol (devtol.online)'],
    rows: [
      { metric: 'Privacidad de datos y modelo de ejecución', devtol: '100 % del lado del cliente en la RAM del navegador (sin subidas)', competitor: 'Es habitual subir a la nube o procesar con terceros' },
      { metric: 'Precio y cuotas diarias de tareas', devtol: '100 % gratis para siempre — tareas y lotes sin límites', competitor: 'Muros freemium, temporizadores de tareas o licencias de escritorio' },
      { metric: 'Funcionamiento sin conexión (PWA)', devtol: 'Compatibilidad total con Progressive Web App sin conexión', competitor: 'Suele exigir conexión activa o un binario del sistema' },
      { metric: 'Amplitud de la cadena de herramientas', devtol: '122 herramientas de desarrollo, criptografía, red, datos y PDF', competitor: 'Enfoque en una sola categoría de utilidades' },
    ],
    faqHeading: 'Preguntas frecuentes',
    faqs: [
      { question: '¿Es DevTol una alternativa a {comp} totalmente gratuita y privada?', answer: 'Sí. DevTol es 100 % gratis, sin límites diarios, registros ni muros de pago, y se ejecuta por completo en tu navegador mediante WebAssembly, por lo que tus datos nunca salen del dispositivo.' },
      { question: '¿Cómo protege DevTol los archivos sensibles frente a {comp}?', answer: 'A diferencia de las herramientas en la nube que suben documentos a servidores remotos, DevTol procesa todos los archivos y tokens en la RAM del navegador, sin telemetría en servidores.' },
    ],
    cta: {
      lead: 'Prueba ahora la alternativa de DevTol:',
      suffix: 'gratis, privado y sin registro.',
      labels: {
        'default': 'DevTol — 122 herramientas gratis',
        'pdf-tools': 'Herramientas PDF gratis',
        'encryption': 'Cifrado y descifrado',
        'jwt-parser': 'Analizador JWT',
        'json-prettify': 'Formateador JSON',
        'regex-tester': 'Probador de regex',
        'base64-string-converter': 'Conversor Base64',
      },
    },
    notFound: { heading: 'Comparación no encontrada', back: 'Volver al inicio' },
  },
  fr: {
    introHeading: 'Pourquoi les ingénieurs choisissent DevTol plutôt que {comp}',
    introBody: '<strong>DevTol</strong> est l’alternative gratuite, ouverte et 100 % côté client face à <strong>{comp}</strong>, conçue pour les ingénieurs logiciels, les équipes DevOps et les organisations soucieuses de confidentialité. Là où les utilitaires classiques téléversent vos documents dans un cloud tiers, imposent des quotas quotidiens ou exigent un abonnement, DevTol exécute chaque transformation localement dans votre navigateur via WebAssembly (WASM), HTML5 Canvas et la Web Crypto API. Votre code source, vos jetons JWT, vos identifiants de production et vos contrats PDF confidentiels ne quittent jamais votre appareil.',
    tableHeaders: ['Capacité et critère de sécurité', 'DevTol (devtol.online)'],
    rows: [
      { metric: 'Confidentialité et mode d’exécution', devtol: '100 % côté client dans la RAM du navigateur (zéro téléversement)', competitor: 'Téléversement cloud ou traitement par un tiers fréquent' },
      { metric: 'Tarifs et quotas quotidiens', devtol: '100 % gratuit pour toujours — tâches et traitement par lot illimités', competitor: 'Paywalls freemium, minuterie de tâches ou licence desktop payante' },
      { metric: 'Fonctionnement hors ligne (PWA)', devtol: 'Prise en charge complète du hors ligne (Progressive Web App)', competitor: 'Nécessite souvent une connexion active ou un binaire système' },
      { metric: 'Étendue de la chaîne d’outils', devtol: '122 outils développement, chiffrement, réseau, données et PDF', competitor: 'Se concentre sur une seule catégorie d’utilitaires' },
    ],
    faqHeading: 'Questions fréquentes',
    faqs: [
      { question: 'DevTol est-il une alternative à {comp} entièrement gratuite et privée ?', answer: 'Oui. DevTol est gratuit à 100 %, sans quota quotidien, inscription ni paywall, et s’exécute entièrement dans votre navigateur via WebAssembly : vos données ne quittent jamais votre appareil.' },
      { question: 'Comment DevTol protège-t-il les fichiers sensibles par rapport à {comp} ?', answer: 'Contrairement aux outils cloud qui téléversent les documents sur des serveurs distants, DevTol traite tous les fichiers et jetons localement dans la RAM du navigateur, sans télémétrie serveur.' },
    ],
    cta: {
      lead: 'Essayez maintenant l’alternative DevTol :',
      suffix: 'gratuit, privé et sans inscription.',
      labels: {
        'default': 'DevTol — 122 outils gratuits',
        'pdf-tools': 'Outils PDF gratuits',
        'encryption': 'Chiffrement et déchiffrement',
        'jwt-parser': 'Analyseur JWT',
        'json-prettify': 'Formateur JSON',
        'regex-tester': 'Testeur de regex',
        'base64-string-converter': 'Convertisseur Base64',
      },
    },
    notFound: { heading: 'Comparaison introuvable', back: 'Retour à l’accueil' },
  },
  no: {
    introHeading: 'Hvorfor ingeniører velger DevTol fremfor {comp}',
    introBody: '<strong>DevTol</strong> er det gratis, åpne og 100 % klientbaserte alternativet til <strong>{comp}</strong>, bygget for programvareingeniører, DevOps-team og organisasjoner som krever personvern. Mens tradisjonelle verktøy laster dokumenter opp til en ekstern sky, håndhever daglige kvoter eller krever abonnement, utfører DevTol alle operasjoner lokalt i nettleseren din med WebAssembly (WASM), HTML5 Canvas og Web Crypto API. Kildekoden din, JWT-token, produksjonslegitimasjoner og konfidensielle PDF-avtaler forlater aldri enheten.',
    tableHeaders: ['Ytelse og sikkerhetskriterium', 'DevTol (devtol.online)'],
    rows: [
      { metric: 'Datapersonvern og utføringsmodell', devtol: '100 % klientbasert i nettleserens minne (ingen opplastinger)', competitor: 'Skyopplasting eller ekstern behandling er vanlig' },
      { metric: 'Pris og daglige oppgavekvoter', devtol: '100 % gratis for alltid – ubegrensede oppgaver og batchbehandling', competitor: 'Freemium-sperrer, oppgavetimerer eller betalte desktoplisenser' },
      { metric: 'Frakoblet drift (PWA)', devtol: 'Full støtte for frakoblet Progressive Web App', competitor: 'Krever som regel aktiv nettforbindelse eller plattformspesifikk binær' },
      { metric: 'Bredde i verktøykjeden', devtol: '122 verktøy for utvikling, kryptografi, nettverk, data og PDF', competitor: 'Fokus på én enkelt verktøykategori' },
    ],
    faqHeading: 'Ofte stilte spørsmål',
    faqs: [
      { question: 'Er DevTol et helt gratis og privat alternativ til {comp}?', answer: 'Ja. DevTol er 100 % gratis uten daglige grenser, registrering eller betalingsmurer, og kjører hele tiden i nettleseren din via WebAssembly, slik at dataene aldri forlater enheten.' },
      { question: 'Hvordan beskytter DevTol følsomme filer sammenlignet med {comp}?', answer: 'I motsetning til skyverktøy som laster dokumenter opp til eksterne servere, behandler DevTol alle filer og token lokalt i nettleserens minne uten telemetri på server.' },
    ],
    cta: {
      lead: 'Prøv DevTol-alternativet nå:',
      suffix: 'gratis, privat og uten registrering.',
      labels: {
        'default': 'DevTol – 122 gratis verktøy',
        'pdf-tools': 'Gratis PDF-verktøy',
        'encryption': 'Kryptering og dekryptering',
        'jwt-parser': 'JWT-analysator',
        'json-prettify': 'JSON-formaterer',
        'regex-tester': 'Regex-tester',
        'base64-string-converter': 'Base64-konverter',
      },
    },
    notFound: { heading: 'Sammenligningen finnes ikke', back: 'Tilbake til forsiden' },
  },
  pt: {
    introHeading: 'Por que a engenharia escolhe o DevTol em vez do {comp}',
    introBody: '<strong>DevTol</strong> é a alternativa gratuita, aberta e 100% do lado do cliente em relação ao <strong>{comp}</strong>, criada para engenheiros de software, times de DevOps e organizações preocupadas com privacidade. Enquanto utilitários tradicionais enviam documentos para nuvens de terceiros, impõem limites diários ou exigem assinatura paga, o DevTol executa cada transformação localmente no seu navegador com WebAssembly (WASM), HTML5 Canvas e a Web Crypto API. Seu código-fonte, tokens JWT, credenciais de produção e contratos PDF confidenciais nunca saem do dispositivo.',
    tableHeaders: ['Recurso e critério de segurança', 'DevTol (devtol.online)'],
    rows: [
      { metric: 'Privacidade de dados e modelo de execução', devtol: '100% do lado do cliente na RAM do navegador (zero envios)', competitor: 'Envio para nuvem ou processamento por terceiros é comum' },
      { metric: 'Preços e cotas diárias de tarefas', devtol: '100% grátis para sempre — tarefas e lote sem limites', competitor: 'Barreiras freemium, temporizadores ou licença desktop paga' },
      { metric: 'Funcionamento offline (PWA)', devtol: 'Suporte completo a Progressive Web App offline', competitor: 'Geralmente exige conexão ativa ou binário do sistema' },
      { metric: 'Amplitude da cadeia de ferramentas', devtol: '122 ferramentas de desenvolvimento, criptografia, rede, dados e PDF', competitor: 'Foco em uma única categoria de utilitários' },
    ],
    faqHeading: 'Perguntas frequentes',
    faqs: [
      { question: 'O DevTol é uma alternativa ao {comp} totalmente gratuita e privada?', answer: 'Sim. O DevTol é 100% gratuito, sem limites diários, cadastros ou paywalls, e roda inteiramente no seu navegador via WebAssembly, então seus dados nunca saem do dispositivo.' },
      { question: 'Como o DevTol protege arquivos sensíveis em comparação ao {comp}?', answer: 'Diferente das ferramentas em nuvem que enviam documentos a servidores remotos, o DevTol processa todos os arquivos e tokens na RAM do navegador, sem telemetria no servidor.' },
    ],
    cta: {
      lead: 'Experimente agora a alternativa do DevTol:',
      suffix: 'grátis, privado e sem cadastro.',
      labels: {
        'default': 'DevTol — 122 ferramentas grátis',
        'pdf-tools': 'Ferramentas PDF grátis',
        'encryption': 'Criptografia e descriptografia',
        'jwt-parser': 'Analisador JWT',
        'json-prettify': 'Formatador JSON',
        'regex-tester': 'Testador de regex',
        'base64-string-converter': 'Conversor Base64',
      },
    },
    notFound: { heading: 'Comparação não encontrada', back: 'Voltar ao início' },
  },
  uk: {
    introHeading: 'Чому інженери обирають DevTol замість {comp}',
    introBody: '<strong>DevTol</strong> — це безкоштовна, відкрита й на 100% клієнтська альтернатива <strong>{comp}</strong> для розробників ПЗ, DevOps-команд та організацій, які цінують конфіденційність. Тоді як традиційні утиліти вивантажують документи в чужу хмару, обмежують щоденну кількість операцій чи вимагають платної підписки, DevTol виконує кожне перетворення локально у вашому браузері завдяки WebAssembly (WASM), HTML5 Canvas та Web Crypto API. Ваш код, JWT-токени, робочі облікові дані та конфіденційні PDF-договори ніколи не покидають пристрій.',
    tableHeaders: ['Можливість і критерій безпеки', 'DevTol (devtol.online)'],
    rows: [
      { metric: 'Конфіденційність даних і модель виконання', devtol: '100% у браузері, в оперативній пам’яті (без вивантажень)', competitor: 'Звичне вивантаження в хмару або обробка третіми сторонами' },
      { metric: 'Ціна й щоденні ліміти операцій', devtol: '100% безкоштовно назавжди — задачі та пакетна обробка без обмежень', competitor: 'Freemium-обмеження, таймери задач або платні десктоп-ліцензії' },
      { metric: 'Робота офлайн (PWA)', devtol: 'Повна підтримка Progressive Web App без мережі', competitor: 'Зазвичай потрібне активне з’єднання або платформний бінарний файл' },
      { metric: 'Широта інструментарію', devtol: '122 інструменти для розробки, криптографії, мереж, даних і PDF', competitor: 'Фокус на одній категорії утиліт' },
    ],
    faqHeading: 'Поширені запитання',
    faqs: [
      { question: 'Чи DevTol — це повністю безкоштовна й приватна альтернатива {comp}?', answer: 'Так. DevTol на 100% безкоштовний, без щоденних лімітів, реєстрації та платних стін, і працює цілком у вашому браузері через WebAssembly, тому ваші дані не покидають пристрій.' },
      { question: 'Як DevTol захищає чутливі файли порівняно з {comp}?', answer: 'На відміну від хмарних інструментів, що вивантажують документи на віддалені сервери, DevTol обробляє всі файли й токени локально в оперативній пам’яті браузера без телеметрії на сервері.' },
    ],
    cta: {
      lead: 'Спробуйте альтернативу DevTol просто зараз:',
      suffix: 'безкоштовно, приватно й без реєстрації.',
      labels: {
        'default': 'DevTol — 122 безкоштовні інструменти',
        'pdf-tools': 'Безкоштовні PDF-інструменти',
        'encryption': 'Шифрування та дешифрування',
        'jwt-parser': 'Аналізатор JWT',
        'json-prettify': 'Форматувальник JSON',
        'regex-tester': 'Тестер regex',
        'base64-string-converter': 'Конвертер Base64',
      },
    },
    notFound: { heading: 'Порівняння не знайдено', back: 'На головну' },
  },
  vi: {
    introHeading: 'Vì sao kỹ sư chọn DevTol thay vì {comp}',
    introBody: '<strong>DevTol</strong> là giải pháp thay thế miễn phí, mã nguồn mở và chạy 100% phía khách hàng so với <strong>{comp}</strong>, được thiết kế cho kỹ sư phần mềm, đội DevOps và những tổ chức coi trọng quyền riêng tư. Trong khi các tiện ích truyền thống tải tài liệu lên đám mây bên thứ ba, giới hạn số thao tác mỗi ngày hoặc buộc trả phí, DevTol thực hiện mọi bước biến đổi ngay trong trình duyệt của bạn bằng WebAssembly (WASM), HTML5 Canvas và Web Crypto API. Mã nguồn, token JWT, thông tin đăng nhập production và hợp đồng PDF bảo mật của bạn không bao giờ rời khỏi thiết bị.',
    tableHeaders: ['Năng lực và tiêu chí bảo mật', 'DevTol (devtol.online)'],
    rows: [
      { metric: 'Quyền riêng tư dữ liệu và mô hình xử lý', devtol: '100% phía trình duyệt trong RAM (không tải lên máy chủ)', competitor: 'Thường phải tải lên đám mây hoặc bên thứ ba xử lý' },
      { metric: 'Giá và hạn mức thao tác hằng ngày', devtol: 'Miễn phí 100% mãi mãi — không giới hạn thao tác và xử lý hàng loạt', competitor: 'Rào cản freemium, hẹn giờ tác vụ hoặc giấy phép desktop trả phí' },
      { metric: 'Chạy ngoại tuyến (PWA)', devtol: 'Hỗ trợ Progressive Web App ngoại tuyến đầy đủ', competitor: 'Thường cần kết nối mạng hoặc tệp nhị phân riêng cho hệ điều hành' },
      { metric: 'Độ bao phủ của bộ công cụ', devtol: '122 công cụ phát triển, mã hóa, mạng, dữ liệu và PDF', competitor: 'Chỉ tập trung vào một nhóm tiện ích' },
    ],
    faqHeading: 'Câu hỏi thường gặp',
    faqs: [
      { question: 'DevTol có phải giải pháp thay thế {comp} hoàn toàn miễn phí và riêng tư không?', answer: 'Có. DevTol miễn phí 100%, không giới hạn hằng ngày, không buộc đăng ký và chạy hoàn toàn trong trình duyệt của bạn qua WebAssembly, nên dữ liệu không rời khỏi thiết bị.' },
      { question: 'DevTol bảo vệ tệp nhạy cảm khác {comp} như thế nào?', answer: 'Khác với công cụ đám mây phải tải tài liệu lên máy chủ từ xa, DevTol xử lý mọi tệp và token ngay trong RAM của trình duyệt, không có telemetry ở máy chủ.' },
    ],
    cta: {
      lead: 'Hãy thử giải pháp thay thế DevTol ngay:',
      suffix: 'miễn phí, riêng tư và không cần đăng ký.',
      labels: {
        'default': 'DevTol — 122 công cụ miễn phí',
        'pdf-tools': 'Công cụ PDF miễn phí',
        'encryption': 'Mã hóa và giải mã',
        'jwt-parser': 'Trình phân tích JWT',
        'json-prettify': 'Trình định dạng JSON',
        'regex-tester': 'Trình thử regex',
        'base64-string-converter': 'Bộ chuyển đổi Base64',
      },
    },
    notFound: { heading: 'Không tìm thấy bảng so sánh', back: 'Về trang chủ' },
  },
  zh: {
    introHeading: '工程师为何选择 DevTol 而不是 {comp}',
    introBody: '<strong>DevTol</strong> 是 <strong>{comp}</strong> 的免费、开源且 100% 客户端替代方案，专为软件工程师、DevOps 团队和重视隐私的组织打造。传统工具往往要把文档上传到第三方云端、限制每日处理次数，或要求付费订阅；DevTol 则借助 WebAssembly（WASM）、HTML5 Canvas 和 Web Crypto API，让每一次转换都在你的浏览器本地完成。你的源代码、JWT 令牌、生产环境凭据与机密 PDF 合同绝不会离开你的设备。',
    tableHeaders: ['功能与安全指标', 'DevTol (devtol.online)'],
    rows: [
      { metric: '数据隐私与执行方式', devtol: '100% 客户端，在浏览器内存中处理（零服务器上传）', competitor: '通常需要上传云端或由第三方处理' },
      { metric: '价格与每日任务配额', devtol: '永久 100% 免费 — 任务数与批量处理不设上限', competitor: 'Freemium 付费墙、任务计时或需购买桌面版授权' },
      { metric: '离线可用（PWA）', devtol: '完整的离线渐进式 Web 应用支持', competitor: '多数操作需联网，或依赖特定系统的二进制程序' },
      { metric: '工具链广度', devtol: '122 款开发、加密、网络、数据与 PDF 工具', competitor: '只聚焦单一类别的工具' },
    ],
    faqHeading: '常见问题',
    faqs: [
      { question: 'DevTol 是 {comp} 完全免费且注重隐私的替代方案吗？', answer: '是的。DevTol 100% 免费，没有每日限额、无需注册、没有付费墙，全部通过 WebAssembly 在你的浏览器内运行，数据不会离开你的设备。' },
      { question: '与 {comp} 相比，DevTol 如何保护敏感文件？', answer: '云端工具需要把文档上传到远程服务器处理，DevTol 则在浏览器内存中本地处理所有文件与令牌，服务器端不留任何遥测数据。' },
    ],
    cta: {
      lead: '立即体验 DevTol 替代方案：',
      suffix: '免费、私密、无需注册。',
      labels: {
        'default': 'DevTol — 122 款免费工具',
        'pdf-tools': '免费 PDF 工具',
        'encryption': '加密与解密',
        'jwt-parser': 'JWT 解析器',
        'json-prettify': 'JSON 格式化',
        'regex-tester': '正则表达式测试',
        'base64-string-converter': 'Base64 编解码',
      },
    },
    notFound: { heading: '未找到该对比页', back: '返回主页' },
  },
};

/** Locales whose /vs/ body copy lives in this module; en and ar keep their literals. */
export const vsCopyLocales = Object.keys(vsLocalizedCopy);

export function vsCopyFor(lang) {
  return vsLocalizedCopy[lang] || null;
}

/**
 * Fills `{comp}` and `{focus}` in a copy template. Pass already-escaped values
 * when the template is HTML (the comparison intro), raw values for text fields.
 */
export function interpolateVs(template, vars) {
  return String(template)
    .replace(/\{comp\}/g, vars.comp ?? '')
    .replace(/\{focus\}/g, vars.focus ?? '');
}

/** Same entity order as `escapeHtml` in scripts/prerender-seo-pages.js. */
export function escapeVsHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** CTA link text for a tool slug, falling back to the suite-wide label. */
export function vsToolLabel(copy, toolSlug) {
  if (!copy) {
    return '';
  }
  const labels = copy.cta.labels;
  return Object.prototype.hasOwnProperty.call(labels, toolSlug) ? labels[toolSlug] : labels.default;
}
