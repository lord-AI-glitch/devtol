/**
 * Per-competitor body copy for the eight /vs/* comparison pages, in the two locales
 * that write their own prose (English and Arabic).
 *
 * The shared comparison block — intro, four metric rows, CTA, two boilerplate FAQs —
 * lives in `vs-copy-locales.js` for the eight translated locales and as literals in
 * `VsCompare.page.vue` plus `scripts/prerender-seo-pages.js` for en and ar. That
 * template alone is around 196 words and reads identically on every page, so a crawler
 * comparing /vs/ilovepdf with /vs/smallpdf sees the same document twice.
 *
 * This module is the opposite half: what the named product actually does, where its
 * real limits sit, when it is the better pick, and questions only that matchup raises.
 * Facts here are attributed to the vendor's own published pages, and anything the
 * vendor does not state is described as unstated rather than estimated.
 *
 * Both consumers read this file, so the served HTML and the hydrated DOM publish the
 * same sentences. Shape: one entry per `pathSlug`, each with `en` and `ar` blocks of
 * `deepDive` (heading, paragraphs, bullets), `verdict` (heading, two leads, two item
 * lists) and `faqs`.
 */
export const vsCompetitorCopy = {
  'vs/ilovepdf': {
    en: {
      deepDive: {
        heading: 'What iLovePDF actually runs, and where its free tier stops',
        paragraphs: [
          'iLovePDF is a document service organised around an upload. A tool page asks you to drop files, shows a transfer meter, and hands the job to a processing worker — the site\'s own configuration publishes a pool of them, listed as api1 through api113 — after which the result waits on a download link. The case for it is reach. The menu covers organising, compression, repair and optical recognition, conversions in both directions with Word, PowerPoint, Excel, JPG and HTML, a PDF/A output path, editing with crop, watermarks and page numbers, security work including redaction and comparison, and a newer artificial-intelligence group for summarising, translating and turning documents into Markdown.',
          'The limits are printed per tool and per account state rather than as one allowance, and the same configuration carries separate tables for non-registered, registered and premium users. On the free tier a merge task accepts twenty-five files or 100 MB, compression takes two files up to 200 MB, split and the editor one file at 100 MB, optical recognition one file of 15 MB across at most 50 pages, and signing three files at 50 MB; the paid tier raises merge to 500 files and 4 GB. Pricing markup on the tool pages reads $7 monthly, $48 a year, which is $4 a month billed annually. Their security documentation is unusually specific for a free product: uploaded files and their outputs are deleted within two hours, originals and results are never backed up or replicated, processing stays in the European Economic Area by default, transit uses TLS 1.2 or better, storage uses AES-256, and an ISO/IEC 27001:2022 certificate valid to November 2029 is published as a downloadable PDF.',
          'What the architecture means in practice is worth spelling out, because the marketing copy does not. A document service with per-tool ceilings, an account-state matrix and a European processing default behaves like infrastructure. A procurement form will ask which sub-processor touched the file, whether the transfer crossed the boundary, and what the activity log keeps after the two-hour purge; the answers exist, but you assemble them from three different pages. The same structure explains the odd behaviour a first visitor meets. A link to a finished merge is a worker artefact, so it has a lifetime of its own; a signature job keeps its audit trail for half a decade because the eIDAS rules demand durable evidence; the free tier carries a leaderboard advert because advertising is one of the four revenue lines the security page names; and when the status board reports a degraded conversion cluster, work in the tab stops even though nothing is wrong with the browser. Their own documentation points at the Desktop application for the strictest cases, which is the clearest statement of the boundary: this product is strongest when a heavy server engine is doing the work, and weakest when the requirement is that no byte may leave the machine.',
          'Read the menu rather than the hero and the product comes into focus. Beyond the everyday organising tasks the catalogue carries repair for damaged documents, a PDF/A output path for archives, redaction and comparison for security review, and an artificial-intelligence group that summarises, translates and exports Markdown, which is the newest section of the shelf and the reason the free column marks it Limited. There is also a developer product beside the site: document pipelines sold through an application programming interface, with a public status page reporting availability per service, so an outage is announced rather than discovered. The account-state tables matter as much as the headline price, because a visitor, a registered user and a subscriber meet three different ceilings for the same task, and the difference stays invisible until the dialog appears. A realistic workflow is therefore four decisions rather than one: may this file be transmitted, is the operation inside the free ceiling for my account state, does the result need to survive the two-hour window, and is the Desktop application the correct answer because the document is a contract, a payslip or a record.',
          'Write down the numbers you intend to rely on, because a per-tool table is exactly the kind of document that changes without an announcement. The figures this comparison depends upon are the ones printed on the vendor pages: a merge that accepts twenty-five files or 100 MB on a free account against 500 files or 4 GB on a subscription, compression of two files up to 200 MB, a single 100 MB file for splitting and for the editor, recognition limited to 15 MB and fifty pages, signing across three files of 50 MB, deletion of originals and results within two hours with an immediate control offered instead, processing held inside the European Economic Area by default, transport under TLS 1.2 or newer, storage under AES-256, an ISO/IEC 27001:2022 certificate published with an expiry in November 2029, and the retention of signed documents plus their audit trail for five years under eIDAS. Capture those with the date you read them and the comparison stops being a matter of opinion: if a workflow breaks the day a ceiling moves, that workflow was never documented, whatever tool it depended on.',
        ],
        bullets: [
          { label: 'What leaves the machine', text: 'Every task is an upload. The documentation states the file travels to a worker, is processed for the request you made, and disappears within two hours unless you press the immediate delete control first.' },
          { label: 'Free ceilings, published per tool', text: 'Merge is capped at 25 files or 100 MB, compression at 2 files or 200 MB, recognition at 15 MB and 50 pages, signing at 3 files or 50 MB — numbers the tool pages carry in their own configuration.' },
          { label: 'Three account states', text: 'The limit tables differ for visitors, registered users and subscribers, so the wall you hit depends on whether you are signed in at the time.' },
          { label: 'The signature exception', text: 'Signed documents and their audit trail are retained for five years because the law requires them to stay verifiable evidence, under EU eIDAS rules.' },
          { label: 'How the free tier is funded', text: 'The security page names four income lines — Premium, Business, API and advertising — and the tool pages load a Google ad leaderboard slot for people who are not paying.' },
          { label: 'Beyond the browser', text: 'Installers exist for macOS, Windows, iPhone and Android, and there is a separate developer product for document pipelines, with a public status page reporting per-service availability.' },
          { label: 'Result links are temporary', text: 'A finished job lives on a worker rather than in your account, so the address that delivers a merged file is a session artifact with its own expiry. The durable bookmark is the tool page, which is also where the ceiling for that task is printed.' },
          { label: 'What a reviewer has to assemble', text: 'The certificate with its expiry date, the European default, the deletion interval and the five-year signing exception are all published, but they sit across the security documentation, the pricing grid and the terms rather than inside one compliance packet.' },
          { label: 'Where the shelf is widest', text: 'Repair, archival PDF/A output, redaction, comparison and the assistant group for summarising, translating and Markdown export are the rows an engineer least expects from a conversion site, and the rows most likely to read Limited without an account.' },
          { label: 'The status board is part of the product', text: 'Because conversion runs on remote workers, availability is a property of the service rather than of your machine, and the operator publishes status per service; a utility that lives in a tab has no comparable incident to wait out.' },
          { label: 'Formats a browser cannot reach', text: 'Office conversion in both directions, archival output for records and optical recognition of a scan are the three reasons this category exists. A tab does not reproduce a word-processing engine, which is why the verdict puts those jobs on the other side of the line.' },
          { label: 'Numbers worth copying into a ticket', text: 'Twenty-five files or 100 MB for a free merge, two files or 200 MB for compression, 15 MB and fifty pages for recognition, three files or 50 MB for signing, and a two-hour deletion window: the ceilings a reviewer will ask you to name.' },
          { label: 'What the certificate does and does not cover', text: 'An ISO/IEC 27001:2022 certificate with a stated expiry, AES-256 at rest, TLS 1.2 or better in transit and a European default region describe how the service is operated. None of them changes the category, because the document is still uploaded.' },
        ],
      },
      verdict: {
        heading: 'Choosing between DevTol and iLovePDF',
        devtol: {
          lead: 'Reach for DevTol when:',
          items: [
            'the document is sensitive enough that the upload itself is the decision you would have to defend',
            'you want the utility to keep answering on a plane, a train, or a machine with no network at all',
            'the job is really a text task — JSON, regex, hashing, encoding, identifiers — that a PDF site has no reason to host',
            'you would rather paste one stable tool address into a ticket than a session link that dies within hours',
          ],
        },
        competitor: {
          lead: 'Reach for iLovePDF when:',
          items: [
            'you need genuine Word, PowerPoint or Excel conversion, where a server engine outperforms anything a tab can attempt',
            'a scan needs optical recognition, or an archive needs PDF/A, and both want machinery heavier than client-side code',
            'the job is large but ordinary: dozens of files and hundreds of megabytes, inside the ceilings they publish',
            'you want a repeatable document pipeline through their API, or their Desktop app, which keeps processing on your machine',
          ],
        },
      },
      faqs: [
        {
          question: 'Does iLovePDF keep my files after I download the result?',
          answer: 'Their own security page commits to deletion within two hours for both the original and the output, offers a button that deletes immediately instead, and states that user files are never backed up or replicated at all. What is retained is an activity record — which tool ran and what the file was called — rather than the content. There is one deliberate exception: a document you sign, together with its audit trail, is kept for five years so that it remains legally valid evidence.',
        },
        {
          question: 'Is iLovePDF a client-side tool in the same sense as DevTol?',
          answer: 'No, and that distinction is the whole comparison. iLovePDF ships bytes to a worker, which is precisely what buys server-grade conversion of Office formats and heavy optical recognition. DevTol never sends your input anywhere, which is what makes it usable offline and safe for material that should not be transmitted. One architecture is not nobler than the other; they solve different problems, and the question you actually have to answer is whether this particular file may leave the machine.',
        },
        {
          question: 'Why did a small file get rejected by an upload limit?',
          answer: 'Because the caps are not one global quota but a table per operation, and the tool you chose may be the strict one on the page. Merge tolerates 100 MB, compression 200 MB, but conversion from Office formats stops at 15 MB, and recognition additionally stops at 50 pages. The interface reports these as file-count or file-size exceeded messages. If a job fails, read the number attached to that specific tool rather than assuming the document is too large for the service in general.',
        },
        {
          question: 'Which one costs more?',
          answer: 'DevTol is free and publishes no subscription, so this matchup has no price floor on one side. iLovePDF is also free to use, but the free tier is advertising-supported and metered per tool, and the figures printed on their pages are $7 for a monthly plan or $48 for a year, which works out at $4 a month. Paying removes the ads and raises the ceilings. Whether that money buys you anything depends entirely on how often you need the heavier conversions.',
        },
        {
          question: 'Is it safe for contracts, payslips or medical records?',
          answer: 'Their documentation says yes under the same deletion rules, and then gives the more interesting answer: for a file that must never leave the device, use the Desktop application, because it processes locally instead of uploading. That recommendation is the honest boundary of any web-based converter, including how DevTol is built. If the strictest handling is what the document demands, the choice is between an installed local program and a tool that runs in your tab — not between two cloud services.',
        },
        {
          question: 'Can a supplier questionnaire be answered from what iLovePDF publishes?',
          answer: 'Largely, and the gaps are visible rather than hidden. An ISO/IEC 27001:2022 certificate with an expiry date is downloadable, the default processing region is stated as the European Economic Area, the deletion promise is two hours with a control that deletes immediately, and the retention exception for signed documents is explained on the same page. What a reviewer still has to ask about is the list of processors behind the advertising slot and the analytics beacons, because those are third parties named only in passing. DevTol answers the same questionnaire by subtraction: there is no transfer to describe, so the questions collapse into which code runs in the tab and whether a reader can inspect it.',
        },
        {
          question: 'What happens to a file between upload and download?',
          answer: 'The sequence is published. The browser hands the document to the service, the page shows a transfer meter, and a worker from the pool the configuration names from api1 to api113 runs the operation, with processing kept in the European Economic Area by default, transit under TLS 1.2 or better, storage under AES-256, and both the original and the result deleted within two hours and never backed up or replicated. An activity record outlives the content, and a signed document plus its audit trail is kept five years because the law requires durable evidence. DevTol has no equivalent sequence to describe: the engine reads the bytes from the field or the file input inside the same tab, and the only copy is the one already on the disk.',
        },
        {
          question: 'What is the free tier actually funding?',
          answer: 'Advertising is one of the four income lines the documentation names, alongside the paid plan, the business tier and the application programming interface, and the tool pages load a leaderboard slot for people who are not paying customers. The $7 monthly or $48 yearly figure removes that slot and raises the ceilings: a merge grows from twenty-five files and 100 MB toward 500 files and 4 GB. What no plan changes is the data path, because a subscription buys capacity rather than a different architecture. If the file may be transmitted, the paid tier is a reasonable purchase; if it may not, neither column helps and an installed or in-tab tool is the only answer.',
        },
        {
          question: 'Which figures should be re-checked before the service is recommended internally?',
          answer: 'The four that decide whether a job fits today. The file count and size ceiling for the specific operation, since merge, compress, split, recognise and sign each carry a different number; the deletion interval, which is two hours and therefore not an archive; the retention exception for signed documents, which runs five years; and the account state you are actually in, because visitor, registered and premium rows do not share a limit. Read them from the tool page rather than from memory, and date the note. A runbook that cites api1 through api113, AES-256 and TLS 1.2 as its security story is accurate as far as it goes, and still has not answered the only question a data classification asks, which is whether the bytes were allowed to travel.',
        },
      ],
    },
    ar: {
      deepDive: {
        heading: 'ما هو iLovePDF في الواقع، وأين تتوقّف خطّته المجانية',
        paragraphs: [
          'iLovePDF خدمة مستندات تقوم على الرفع: صفحة الأداة تطلب منك إفلات الملفات، تعرض شريطاً للرفع، ثم تسلّم المهمة إلى خادم معالجة — الصفحة نفسها تنشر قائمة بعاملات المعالجة تحت أسماء api1 حتى api113 — والنتيجة بعد ذلك تنتظرك على رابط تنزيل. الحجة الحقيقية لصالحه هي الاتساع: القائمة تشمل إعادة التنظيم وضغط الملفات وإصلاحها والتعرّف الضوئي على الحروف، وتحويلات في الاتجاهين مع Word و PowerPoint و Excel و JPG و HTML، ومساراً لإخراج PDF/A، وتحريراً يقتطع الصفحات ويضيف علامات مائية وأرقاماً، وأعمال أمن مثل الإخفاء والمقارنة، ومجموعة أحدث للذكاء الاصطناعي للتلخيص والترجمة وتحويل المستند إلى Markdown.',
          'أما الحدود فمطبوعة لكل أداة على حدة وبحسب حالة الحساب، لا كسقف واحد؛ نفس الإعداد يحمل ثلاث جداول غير مُسجَّل ومُسجَّل واشتراك. في المجاني تقبل مهمة الدمج 25 ملفاً أو 100 ميغابايت، ويقبل الضغط ملفين حتى 200 ميغابايت، والتقسيم والمحرّر ملفاً واحد بـ100 ميغابايت، والتعرّف الضوئي ملفاً بحجم 15 ميغابايت وبحدّ 50 صفحة، والتوقيع ثلاثة ملفات بـ50 ميغابايت، بينما يرفع الاشتراك الدمج إلى 500 ملف و4 غيغابايت. الأسعار المكتوبة في صفحات الأدوات 7 دولارات شهرياً أو 48 دولاراً سنوياً، ما يعادل 4 دولارات شهرياً. وما توثّقه صفحة الأمن عندهم غير معتاد في منتج مجاني: الملفات الأصلية والناتجة تُحذف خلال ساعتين، ولا تُنسخ احتياطياً إطلاقاً، والمعالجة تتم في المنطقة الاقتصادية الأوروبية افتراضياً، والنقل بـ TLS 1.2 أو أحدث، والتخزين بـ AES-256، مع شهادة ISO/IEC 27001:2022 صالحة حتى نوفمبر 2029 منشورة كملف يمكن تنزيله والاطلاع عليه.',
        ],
        bullets: [
          { label: 'ما الذي يغادر الجهاز', text: 'كل مهمة هي رفع للملف. التوثيق يقول إن الملف ينتقل إلى عامل معالجة ويُستخدم للطلب الذي أطلقته ثم يختفي خلال ساعتين، إلا إذا ضغطت زر الحذف الفوري أولاً.' },
          { label: 'أسقف مجانية معلنة لكل أداة', text: 'الدمج محدود بـ25 ملفاً أو 100 ميغابايت، والضغط بملفين أو 200 ميغابايت، والتعرّف الضوئي بـ15 ميغابايت و50 صفحة، والتوقيع بثلاثة ملفات أو 50 ميغابايت؛ هذه الأرقام موجودة في إعداد صفحات الأدوات نفسها.' },
          { label: 'ثلاث حالات للحساب', text: 'جداول الحدود تختلف بين زائر غير مسجّل ومستخدم مسجّل ومشترك مدفوع، فالسقف الذي تصطدم به يعتمد على هل أنت داخل حسابك لحظة التنفيذ أم لا.' },
          { label: 'استثناء المستندات الموقّعة', text: 'المستند الموقّع وسجلّ التدقيق الخاص به يحتفظان لمدة خمس سنوات لأن القانون يتطلب بقائهما دليلًا صالحاً للاعتداد، وفق لائحة eIDAS الأوروبية.' },
          { label: 'من أين يأتي مال المجاني', text: 'صفحة الأمن تسمّي أربعة مصادر للدخل: بيزنس و API واشتراك فردي وإعلانات، وصفحات الأدوات تحمّل مساحة إعلانية من Google لمن لا يدفع.' },
          { label: 'أبعد من المتصفح', text: 'تطبيقات جاهزة لنظام macOS و Windows و iPhone و Android، ومنتج مستقل للمطوّرين لخطوط معالجة المستندات، وصفحة حالة عامة تعرض التوافر لكل خدمة.' },
        ],
      },
      verdict: {
        heading: 'بين DevTol و iLovePDF: لمن تكون الأفضلية',
        devtol: {
          lead: 'اختر DevTol عندما:',
          items: [
            'المستند حسّاس لدرجة أن عملية الرفع نفسها هي القرار الذي ستضطر للدفاع عنه',
            'تريد الأداة ما زالت تعمل في طائرة أو قطار أو جهاز لا اتصال له بالإنترنت',
            'المهمة في أصلها نصية — JSON أو تعبيرات نمطية أو بصمات أو ترميز أو معرّفات — ولا شأن لموقع PDF بها',
            'تفضّل لصق رابط أداة ثابت في تذكرة على رابط جلسة ينتهي خلال ساعات',
          ],
        },
        competitor: {
          lead: 'اختر iLovePDF عندما:',
          items: [
            'تحتاج تحويلاً حقيقياً من أو إلى Word أو PowerPoint أو Excel، ومحرك الخادم يتفوّق فيه على ما يستطيع التبويب',
            'الأمر يتعلّق بمسح ضوئي يحتاج تعرّفاً ضوئياً للحروف أو أرشيف يحتاج PDF/A، وكلاهما يطلب آلة أثقل من كود المتصفح',
            'المهمة كبيرة لكن عادية: عشرات الملفات ومئات الميغابايت، داخل الأسقف التي ينشرونها',
            'تريد خط معالجة مستندات متكرراً عبر API الخاص بهم، أو تطبيقهم المكتبي الذي تُجري المعالجة على جهازك',
          ],
        },
      },
      faqs: [
        {
          question: 'هل يحتفظ iLovePDF بملفاتي بعد تنزيل النتيجة؟',
          answer: 'صفحة الأمن عندهم تلتزم بالحذف خلال ساعتين للأصل والناتج معاً، وتوفّر زرّاً يحذف فوراً بدل الانتظار، وتنصّ على أن ملفات المستخدمين لا تُنسخ احتياطياً ولا تُنقل إلى أي مكان. ما يبقى هو سجل نشاط — أي أداة استُخدمت وما اسم الملف — لا محتوى الملف. الاستثناء المقصود الوحيد: المستند الذي توقّعه، وسجلّ تدقيقه، يُحفظان خمس سنوات كي يبقيا دليلًا قانونياً صالحاً.',
        },
        {
          question: 'هل iLovePDF أداة تعمل في المتصفح مثل DevTol؟',
          answer: 'لا، وهذا الفرق هو أصل المقارنة. iLovePDF يرسل البايتات إلى عامل معالجة، وهذا بالضبط ما يشتغل لك تحويل صيغ المكتب بجودة عالية والتعرّف الضوئي الثقيل. أما DevTol فلا يرسل مدخلاتك إلى أي مكان، وهذا ما يجعله صالحاً للعمل بدون إنترنت ولما لا ينبغي إرساله. ليست عمارة أفضل من الأخرى؛ كل منهما يحل مسألة مختلفة، والسؤال الذي عليك جوابه هو هل هذا الملف بعينه مسموح له أن يغادر الجهاز.',
        },
        {
          question: 'لماذا رُفض ملفي رغم أن حجمه بضع ميغابايتات فقط؟',
          answer: 'لأن الأسقف ليست حصّة واحدة بل جدول لكل عملية، وقد تكون الأداة التي اخترتها هي الأضيق في الصفحة. الدمج يتحمّل 100 ميغابايت والضغط 200، لكن التحويل من صيغ المكتب يتوقف عند 15 ميغابايت، والتعرّف الضوئي يضيف حداً عند 50 صفحة. والواجهة تعرض رسائل تجاوز عدد الملفات أو حجمها. إذا فشلت مهمة، اقرأ الرقم الملحق بتلك الأداة بعينها لا أن تفترض أن الموقع كله يرفض هذا الحجم.',
        },
        {
          question: 'أيهما أغلى ثمناً؟',
          answer: 'DevTol مجاني ولا يعلن أي اشتراك، فليس لهذا السؤال حدّ أدنى على أحد الطرفين. و iLovePDF مجاني الاستخدام أيضاً، لكن مجانيه مدعوم بالإعلانات ومقنّن لكل أداة، والأرقام المنشورة عندهم 7 دولارات شهرياً أو 48 دولاراً للسنة، ما يعادل 4 دولارات شهرياً. الدفع يزيل الإعلانات ويعلو بالأسقف. وهل هذا المال يشتري شيئاً يعتمد كلياً على كم تحتاج التحويلات الثقيلة فعلاً.',
        },
        {
          question: 'هل هو آمن للعقود وقسائم الرواتب والسجلات الطبية؟',
          answer: 'توثيقهم يقول نعم وفق قواعد الحذف نفسها، ثم يعطي الجواب الأدق: للملف الذي يجب ألا يغادر الجهاز استخدم التطبيق المكتبي لأنه يُجري المعالجة محلياً بدل الرفع. هذا التوصيف هو الحدّ الأمين لأي محوّل يعمل من المتصفح، وهو أيضاً المعيار الذي بُني عليه DevTol. حين تكون المعالجة الأشدّ هي المطلوبة، فالمسألة ليست بين خدمتين سحابيتين بل بين برنامج مثبّت محلي وأداة تعمل داخل تبويبك.',
        },
      ],
    },
  },
  'vs/smallpdf': {
    en: {
      deepDive: {
        heading: 'How Smallpdf meters a free day, and what that changes for you',
        paragraphs: [
          'Smallpdf is a Swiss company — the schema on its pricing pages names Smallpdf AG at Steinstrasse 21 in Zurich — and the product reads like a shop of individually branded tasks rather than a suite. Its own comparison grid is organised into Convert, Organize, Edit and Secure groups, and inside them sit rows you may already know by name: PDF to Word, PDF to Excel, Split, Rotate, Delete Pages, Extract Pages, Annotator, Reader, Number Pages, Crop, Redact, Watermark, Sign, Protect, Unlock, Flatten, plus Basic and Strong Compression and PDF OCR. Above that grouping the company stacks its assistant features — Chat with PDF, an AI summariser, Translate PDF and a question generator — each of which the grid marks Limited for somebody who is not paying.',
          'The commercial shape is the part worth understanding before you rely on the site. Three columns exist, Free, Pro and Team, and every ordinary task in the Free column is described with the same two phrases rather than a figure: Daily download limit, or Daily task limit for the mobile rows. For the assistant rows the grid is more generous and prints an actual quota — up to four documents per day, with twenty to thirty prompts per day — which tells you where the company is willing to be specific. When you exhaust the rest, the interface says so in plain language, You\'re out of free downloads, and then offers a choice: unlock everything by paying, or wait out a countdown the page fills in for you. A paid trial is offered for seven days, cancellable, and dropping out of it returns the account to the Free column.',
          'The daily shape of the meter changes how the product should be read. A ceiling expressed as a tally per day is generous on a quiet week and abrupt on the afternoon a client sends four annexes, and the interface is honest about that: the wall arrives as a plain sentence about exhausted downloads, followed by a countdown the page fills in for you. Because the company publishes an explicit quota only for its assistant family, four documents and twenty to thirty prompts, the ordinary rows have to be learned by running into them, which is a commercial design rather than an oversight. Two further published details complete the picture. The configuration attached to the site carries a maximum upload size of 5368709120 bytes, exactly five gibibytes, so the constraint you meet is arithmetic rather than capacity; and the compliance panel stacks ISO/IEC 27001 next to GDPR, CCPA and the Swiss nFADP, which is what a Zurich company selling into regulated offices is expected to show. Neither line appears on a browser-only utility, because neither applies to one.',
          'The row names are the product, and they are worth listing because searching for one of them is exactly how an office arrives at this site: PDF to Word, Word to PDF, PDF to Excel, Split, Rotate, Delete Pages, Extract Pages, Annotator, Reader, Number Pages, Crop, Redact, Watermark, Sign, Protect, Unlock, Flatten, Basic Compression, Strong Compression and PDF OCR. Stacked above that grouping sits the assistant family, Chat with PDF, a summariser, Translate PDF and a question generator, and it is the only group whose free quota the grid writes as numbers rather than words. The commercial ladder has three rungs, Free, Pro and Team; payment runs through PayPal, Visa or Mastercard; the trial lasts seven days, can be cancelled without charge, and returns the account to the Free column instead of a penalty box. The mobile rows publish a Daily task limit rather than a download count. Windows and macOS installers exist alongside the apps, and the company advertises a round trip with OneDrive and Google Drive phrased as needing no upload or download, which is convenient and quietly places a second remote system on the path a document travels.',
          'The published vocabulary is worth collecting in one place, because the useful facts here are names and numbers rather than adjectives. The operator is Smallpdf AG at Steinstrasse 21 in Zurich, and the compliance panel sets ISO/IEC 27001 beside GDPR, CCPA and the Swiss nFADP, with transport under TLS and automatic deletion promised after processing. The plan columns read Free, Pro and Team; the free column marks ordinary rows as a Daily download limit, or a Daily task limit on mobile, and writes an actual quota only for the assistant rows, up to four documents per day with twenty to thirty prompts. Configuration shipped with the interface sets a maximum upload size of 5368709120 bytes, five gibibytes exactly. Payment goes through PayPal, Visa or Mastercard, the trial lasts seven days, can be cancelled without charge, and hands the account back to Free. Rows carrying their own names include PDF to Word, Word to PDF, PDF to Excel, Split, Rotate, Delete Pages, Extract Pages, Annotator, Reader, Number Pages, Crop, Redact, Watermark, Sign, Protect, Unlock, Flatten, the compression pair and OCR, with Chat with PDF, a summariser, translation and a question generator stacked above them, and installers for Windows and macOS alongside a round trip with OneDrive and Google Drive.',
        ],
        bullets: [
          { label: 'A daily wall, not a monthly one', text: 'The grid\'s free column reads Daily download limit and Daily task limit, and the out-of-quota dialog adds a countdown, so a busy afternoon can end your access while a quiet week never touches it.' },
          { label: 'Numbers the company does publish', text: 'The artificial-intelligence rows carry an explicit free quota of four documents a day and twenty to thirty prompts, which is the clearest limit statement anywhere on that page.' },
          { label: 'A very large upload ceiling', text: 'Configuration shipped with the page sets a maximum upload size of 5368709120 bytes, exactly five gibibytes, so bulk documents are not the constraint — the daily tally is.' },
          { label: 'Registration has two different jobs', text: 'An account is what converts a temporary task into a shareable document; the site asks you to create a free account to share, and separately sells Pro with a seven-day trial and no card up front.' },
          { label: 'Where the paperwork lives', text: 'The compliance panel lists ISO/IEC 27001 certification alongside GDPR, CCPA and Swiss nFADP alignment, with transport protected by TLS and automatic deletion promised for uploaded documents.' },
          { label: 'Installed and cloud-tied options', text: 'Windows and macOS installers are published, mobile apps alongside them, and there is a direct round trip with OneDrive and Google Drive that the company markets as needing no upload or download at all.' },
          { label: 'Where the specificity stops', text: 'The grid prints real numbers for the assistant rows and the words Daily download limit for everything else, so the free allowance for a conversion is discovered at the moment it runs out instead of being read in advance.' },
          { label: 'The address in the paperwork', text: 'Smallpdf AG at Steinstrasse 21 in Zurich appears in the structured data of the pricing pages, which is the sort of detail a policy form asks for and most free tools never publish.' },
          { label: 'Every row is a landing page', text: 'Annotator, Flatten, Redact, Unlock and the two compression tiers are individually named and individually marketed, which is why the site answers a task-shaped question better than a generic converter does.' },
          { label: 'Branded tasks, one address each', text: 'Every row is marketed under its own name, so the site answers a document-shaped question head-on, which is a search behaviour a general-purpose toolbox cannot imitate honestly.' },
          { label: 'The share step needs an account', text: 'Turning a finished task into something a colleague can open is an account action, so the anonymous path stops at your own download instead of at a link.' },
          { label: 'Signature paperwork', text: 'Signing is sold as a named feature with an audit trail a counterparty recognises, which is a compliance artifact rather than a formatting job, and the reason legal teams keep the bookmark.' },
          { label: 'The five-gibibyte line', text: 'A maximum upload of 5368709120 bytes appears in the shipped configuration, so the ceiling you will actually collide with is the daily tally rather than the capacity of a single file.' },
          { label: 'Four assistant rows with counts', text: 'Chat with PDF, the summariser, translation and the question generator are marked Limited and given four documents a day with twenty to thirty prompts, the only free quotas written as numbers.' },
        ],
      },
      verdict: {
        heading: 'Choosing between DevTol and Smallpdf',
        devtol: {
          lead: 'Reach for DevTol when:',
          items: [
            'your working day is unpredictable and a meter that resets at midnight is the wrong shape of limit',
            'the file is a draft contract, a payslip or a client annex that ought not to be transmitted to a Zurich-hosted processor',
            'you want a bookmark that still opens on a laptop with the radio switched off',
            'the task list is really about text — hashes, tokens, cron, colours, UUIDs, encoders — and not documents at all',
          ],
        },
        competitor: {
          lead: 'Reach for Smallpdf when:',
          items: [
            'you want a named feature for a specific document job, with an editor, annotator, redactor and signer in one brand',
            'a countdown is cheaper than engineering: one or two conversions a day stays inside the free column comfortably',
            'you need a document to circulate with legally meaningful signatures and an audit trail your counterparty recognises',
            'the paid plans, Pro and Team, are already an expense line and the extra rows unlock batch and unlimited outputs',
          ],
        },
      },
      faqs: [
        {
          question: 'How many tasks does Smallpdf allow without paying?',
          answer: 'Not a number that the pricing grid publishes. The free column marks each ordinary row as a Daily download limit, or a Daily task limit for mobile features, without printing a count, and the interface only makes the size of the allowance visible at the moment you run out — the dialog explains that unlimited downloads come with a plan, or that you can wait a stated interval. The exception is the assistant family, where four documents and twenty to thirty prompts a day are written into the table itself.',
        },
        {
          question: 'Does Smallpdf process files inside my browser?',
          answer: 'No. The service is built around a transfer: you choose a document, it travels to the platform over TLS, the engine there produces the result, and the company states that uploaded material is deleted automatically afterwards. Whether that is acceptable is a policy question rather than a technical one, and their own compliance panel exists to answer it, listing ISO/IEC 27001 certification and alignment with GDPR, CCPA and the Swiss nFADP. DevTol takes the opposite position: the bytes never leave the tab, so no third party\'s certification is involved.',
        },
        {
          question: 'Is the seven-day trial a trap?',
          answer: 'It behaves like an ordinary subscription trial. The pricing page answers the question directly in its own FAQ: the trial can be cancelled at any time without being charged, and cancelling returns the account to the Free plan when the seven-day window ends. Payment is handled through PayPal, Visa or Mastercard. What you should still do, as with any trial, is put the renewal date in your own calendar rather than trusting a reminder from the vendor.',
        },
        {
          question: 'Why does the site push OneDrive and Google Drive at me?',
          answer: 'Because it turns the upload step into an integration. The company advertises saving to or opening from either cloud directly, phrased as needing no upload or download, which is convenient when your document already lives there and your team expects a link back. Note what it also means: the file now passes through two remote systems instead of one. If a draft is not yet permitted in either place, a local utility in a browser tab keeps it on the machine you are sitting at.',
        },
        {
          question: 'Which is a better fit for a developer\'s daily toolbox?',
          answer: 'For code-adjacent work, DevTol, without hesitation: the things an engineer reaches for between commits are regular expressions, JSON shaping, JWT inspection, base64, hashing, colour and identifier generation, and each has its own address to paste into a ticket. Smallpdf answers a different call — it is excellent exactly when the artifact is a document with pages that must be converted, compressed, annotated or signed, and a countdown against that is a fair price for the machinery behind it.',
        },
        {
          question: 'Is the countdown a good deal or a bad one?',
          answer: 'It depends on the shape of your week. A reader who converts one document on Tuesday and none until the following Thursday will never notice the wall, and a five-gibibyte upload ceiling means bulk files are not the trigger either. An office that batches work at month end will hit it repeatedly and then faces the choice the dialog presents: pay, or wait for the timer. DevTol removes the question by carrying no meter at all, which is the better answer for an erratic schedule and the worse one for anyone who needs a heavyweight Office conversion engine behind the task.',
        },
        {
          question: 'Where does the company publish a real number, and where does it not?',
          answer: 'Real numbers appear in three places: the assistant quota of four documents and twenty to thirty prompts a day, a maximum upload size of 5368709120 bytes in the configuration shipped with the page, and a seven-day trial window. What is never printed is the count of ordinary tasks or downloads allowed per day; the grid writes Daily download limit and Daily task limit and leaves the figure to be discovered by running into it. If a schedule depends on that allowance, measure it on a busy afternoon rather than assuming. DevTol publishes no number of the same kind because it meters nothing: no daily tally, no download ceiling, no countdown and no plan columns to compare.',
        },
        {
          question: 'How should an engineer decide in a normal working week?',
          answer: 'Sort it by the artifact rather than by the feature list. If the object has pages, margins and a recipient, this is the right kind of site: the conversions are branded, the editors are named, the signing path produces evidence, and a meter you hit twice a month is a fair price for machinery that is not in your laptop. If the object is text, the document product is the wrong shape entirely: a token to read, a payload to shape, an expression to prove, a checksum to compute and an identifier to generate are each answered better by a page with its own address, free, offline after the first load, with nothing transmitted. Most weeks contain far more of the second kind than the first, which is the honest reason both bookmarks survive.',
        },
        {
          question: 'What belongs in the record if a team standardises on this site?',
          answer: 'Four things, every one of them published. That the processor is Smallpdf AG in Zurich, so the company and its jurisdiction are named rather than implied. That documents travel and are deleted automatically afterwards, with ISO/IEC 27001, GDPR, CCPA and nFADP listed on the compliance panel. That the free allowance is a daily tally expressed as a limit rather than a figure, and becomes visible only when it runs out. And that an account is what converts a finished task into something a colleague can open. A utility that runs inside a browser tab answers three of those four with one sentence, which is the practical difference between the two architectures rather than a line of marketing copy.',
        },
      ],
    },
    ar: {
      deepDive: {
        heading: 'كيف يقيس Smallpdf يومك المجاني، وما الذي يتغيّر بسببه',
        paragraphs: [
          'Smallpdf شركة سويسرية؛ البيانات المهيكلة في صفحات أسعارها تذكر Smallpdf AG في عنوان Steinstrasse 21 بمدينة زيورخ، والمنتج نفسه يبدو دكان مهام مستقلة كل واحدة بعلامة، لا مجموعة واحدة مترابطة. جدول المقارنة عندهم منقسم إلى مجموعات Convert و Organize و Edit و Secure، وداخلها صفوف تعرف أسماءها غالباً: PDF إلى Word، و PDF إلى Excel، و Split، و Rotate، وحذف الصفحات، واستخراجها، و Annotator، و Reader، وترقيم الصفحات، و Crop، و Redact، و Watermark، و Sign، و Protect، و Unlock، و Flatten، مع ضغط أساسي وآخر قوي وتعرّف ضوئي على نصوص PDF. وفوق هذه التقسيمات تراصف الشركة مساعداتها: الدردشة مع المستند وملخّص وترجمة ومولّد أسئلة، وكل صف منها مكتوب في العمود المجاني كلمة Limited لمن لا يدفع.',
          'الشكل التجاري هو ما يستحق الفهم قبل الاتّكال على الموقع. هناك ثلاثة أعمدة: Free و Pro و Team، وكل مهمة عادية في العمود المجاني توصيفها عبارتان ثابتتان بدل رقم: Daily download limit، أو Daily task limit في صفوف الهاتف. أما صفوف المساعدات فهي أكثر وضوحاً وتطبع حصة صريحة: حتى أربعة مستندات في اليوم وعشرين إلى ثلاثين طلباً، وهذا يوضّح أين تقبل الشركة التحديد بالأرقام. وحين ينفد الباقي تقول الواجهة ذلك بجملة مباشرة: لقد استنفدت التنزيلات المجانية، ثم تمنحك خياراً: افتح كل شيء بالدفع، أو انتظر عدّاداً يحسبه الموقع. ويوجد إصدار تجريبي مدفوع مدّته سبعة أيام يمكن إلغاؤه، ومن يلغيه يرجع إلى العمود المجاني.',
        ],
        bullets: [
          { label: 'جدار يومي لا شهري', text: 'عمود Free في جدولهم مكتوب فيه Daily download limit و Daily task limit، وحوار النفاد يضيف عدّاً تنازلياً، أي أن بعد ظهر مشغولاً يستطيع أن ينهي وصولك بينما أسبوع هادئ لا يلمس الحد أصلاً.' },
          { label: 'أرقام منشورة فعلاً', text: 'صفوف المساعدات تحمل حصة مجانية صريحة: أربعة مستندات في اليوم وعشرون إلى ثلاثين طلباً، وهي أوضح عبارة حدّ مكتوبة في تلك الصفحة.' },
          { label: 'سقف رفع ضخم', text: 'الإعداد المنشور مع الصفحة يحدّ أقصى حجم رفع بـ 5368709120 بايت، أي خمسة جيجبايت بالضبط، فالملفات الكبيرة ليست هي المشكلة — المشكلة هي العدّاد اليومي.' },
          { label: 'للتسجيل وظيفتان مختلفتان', text: 'الحساب هو ما يحوّل مهمة عابرة إلى مستند قابل للمشاركة؛ الموقع يطلب حساباً مجانياً للمشاركة، ويبيع Pro بتجربة سبعة أيام بدون بطاقة مسبقة.' },
          { label: 'أين تقف الأوراق النظامية', text: 'لوحة الالتزام عندهم تذكر شهادة ISO/IEC 27001 مع GDPR و CCPA ومواءمة نFADP السويسرية، والنقل محمي بـ TLS، والحذف التلقائي موعود به لكل ما يُرفع.' },
          { label: 'خيارات مثبّتة وسحابية', text: 'توجد حزم تنزيل لنظامي Windows و macOS وتطبيقات للهاتف، بالإضافة إلى مسار مباشر مع OneDrive و Google Drive تروّجه الشركة بلا رفع ولا تنزيل.' },
        ],
      },
      verdict: {
        heading: 'بين DevTol و Smallpdf: أيهما لمن',
        devtol: {
          lead: 'اختر DevTol عندما:',
          items: [
            'يومك غير منتظم، ومقنّن يُصفَّر عند منتصف الليل شكل حدّ لا يناسبك',
            'الملف مسوّدة عقد أو قسيمة راتب أو ملحق عميل لا ينبغي إرساله إلى معالجة تستضيفها شركة في زيورخ',
            'تريد إشارة مرجعية تظل تفتح على حاسوب اللاسلكي فيه مطفأ',
            'قائمة مهامك في جوهرها عن النص — بصمات، توكنات، cron، ألوان، UUIDs، محوّلات ترميز — لا عن المستندات',
          ],
        },
        competitor: {
          lead: 'اختر Smallpdf عندما:',
          items: [
            'تريد ميزة باسمها لمهمة مستند بعينها، مع محرّر وشاحظ ومخفي وموقّع تحت علامة واحدة',
            'الانتظار أرخص من الهندسة: تحويل أو اثنان في اليوم يظلان داخل العمود المجاني بلا عناء',
            'يلزمك مستند يتداول بتوقيعات معتدّ بها قانوناً وسجل تدقيق يعرفه الطرف الآخر',
            'خطط Pro و Team أصلاً بند في الميزانية، والصفوف الإضافية تفتح الدفعات والتنزيلات غير المحدودة',
          ],
        },
      },
      faqs: [
        {
          question: 'كم مهمة يسمح Smallpdf مجاناً؟',
          answer: 'ليس رقماً ينشره جدول الأسعار. عمود Free يصف كل صف عادي بأنه Daily download limit، أو Daily task limit في ميزات الهاتف، بدون بيان عدد، وحجم الحصّة لا يظهر إلا لحظة النفاد: الحوار يشرح أن التنزيلات غير المحدودة تأتي مع خطة مدفوعة، أو أنك تستطيع الانتظار مدة يذكرها. الاستثناء عائلة المساعدات، فحصة يومية من أربعة مستندات وعشرين إلى ثلاثين طلباً مكتوبة في الجدول نفسه.',
        },
        {
          question: 'هل يتم معالجة الملفات في متصفحي؟',
          answer: 'لا. الخدمة مبنية على نقل: تختار المستند، فينتقل إلى المنصة عبر TLS، وينفّذ المحرك هناك العمل، وتقول الشركة إن ما رُفع يُحذف تلقائياً بعد ذلك. قبول هذا أو رفضه قرار سياسي أكثر منه تقنياً، ولوحة الالتزام عندهم موجودة للجواب عليه: شهادة ISO/IEC 27001 ومواءمة GDPR و CCPA و nFADP السويسرية. DevTol يأخذ الموقع المعاكس: البايتات لا تغادر التبويب، فلا يدخل تقييم جهة ثالثة في الحساب.',
        },
        {
          question: 'هل التجربة المجانية لسبعة أيام فخّ؟',
          answer: 'تتصرّف كأي اشتراك تجريبي اعتيادي. صفحة الأسعار تجيب عن السؤال مباشرة في أسئلتها الخاصة: يمكن إلغاء التجربة في أي وقت بدون خصم، ومن يُلغيا يرجع حسابه إلى خطة Free عند انتهاء مدة الأيام السبعة. الدفع يتم عبر PayPal أو Visa أو Mastercard. ما يبقى عليك مع ذلك — كما في أي تجربة — هو أن تسجّل تاريخ التجديد في تقويمك بنفسك بدل أن تثق بتذكير البائع.',
        },
        {
          question: 'لماذا يصرّ الموقع على OneDrive و Google Drive؟',
          answer: 'لأن ذلك يحوّل خطوة الرفع إلى تكامل. تروّج الشركة للفتح والحفظ مباشرة من أيٍّ من هذين المخزنين بوصف أنه لا يحتاج رفعاً ولا تنزيلاً، وهو مريح حين يكون المستند ساكناً هناك أصلاً وحين يتوقّع فريقك رابطاً يعود إليه. ولاحظ ما يعنيه ذلك أيضاً: الملف الآن يمرّ عبر نظمين بعيدين لا نظماً واحداً. وإن لم يكن المسوّدة مسموحاً بها في أيهما، فأداة محلية داخل تبويب تُبقيه على الجهاز الذي تجلس أمامه.',
        },
        {
          question: 'أيهما أصلح لصندوق أدوات المطوّر اليومي؟',
          answer: 'للأعمال المحيطة بالشفرة، DevTol بلا تردّد: ما يمدّ له المهندس يده بين عمليت إيداع هو التعبيرات النمطية وتنسيق JSON وتفكيك JWT و base64 والبصمات والألوان وتوليد المعرّفات، ولكل واحدة منها عنوان تلصقه في تذكرة. أما Smallpdf فيلبي نداءً آخر — إنه ممتاز حين يكون المحصول مستنداً ذا صفحات يجب تحويلها أو ضغطها أو حشوها أو توقيعها، وعدّاد تنازلي أمام هذا ثمن معقول للآلة التي تشغّله.',
        },
      ],
    },
  },
  'vs/cyberchef': {
    en: {
      deepDive: {
        heading: 'What CyberChef really is, and where the comparison gets decided',
        paragraphs: [
          'CyberChef is GCHQ\'s analysis workbench, and it behaves like a different species from a tool directory. Hundreds of operations stack into a recipe, Auto Bake re-runs the whole chain on every keystroke, Breakpoints walk a pipeline one step at a time, and the address bar itself carries both the recipe and the input, so sending a link to a colleague reproduces their exact chain. The project is Apache 2.0 software under Crown Copyright, the hosted application has no server-side component, and the maintainers publish the entire web app as a ZIP, a Docker image and a Node build so a team can run it on an internal host or an air-gapped laptop.',
          'Two details settle most DevTol-versus-CyberChef arguments. The first is reach: the official page states that input and recipe data go nowhere because nothing is uploaded, yet it also names three operations that do leave the tab — Show on map pulls Wikimedia tiles, DNS over HTTPS queries Google or Cloudflare, and HTTP request performs a call you asked for. The second is ergonomics. A nine-operation recipe is superb for unwinding a captured payload and heavy for someone who only wants to hash a string; output beyond the default one-mebibyte ceiling arrives as a file rather than a field; saved recipes sit in local storage and never sync; and a downloaded copy never updates itself, which matters on a managed estate.',
          'Choosing between the two is mostly a question of which failure you would rather manage. CyberChef fails forward: an operation exists for almost any encoding you can name, and if it does not, the chain can usually be assembled from ones that do, with the recipe travelling to a colleague inside the address bar. Its costs are operational rather than technical. A nine-step recipe on a phone is not a usable interface; a saved chain lives in one browser profile and disappears with that profile; a self-hosted copy stays frozen at the version you downloaded until somebody schedules the upgrade; and three named operations will reach a map tile, a public resolver or a remote endpoint while you are looking at something else. DevTol fails the other way. A niche transformation may simply not have a page, and a long chain is expressed by hopping between tools rather than stacking them, but there is no recipe state to lose, nothing to patch on a sealed host, and no operation whose documentation has to warn you that it makes a call.',
          'The recipe model is the thing to understand before dismissing it as overkill. Operations are searched by name, dragged into an ordered chain, and re-evaluated on every keystroke through Auto Bake, so a chain that decodes, decompresses, unescapes and hashes produces its answer while you type; breakpoints and stepping then stop the run between operations so the intermediate value can be inspected, which is how a corrupted transformation gets found instead of guessed. Because the recipe and the input both serialise into the address, the link is the analysis: no account, no cloud library, no sync, and nothing to revoke when a colleague leaves the team. The counterweights are equally concrete. Output past the default one-mebibyte ceiling is handed over as a file, which is sound engineering and poor ergonomics for a digest you wanted to copy. Saved chains live in local storage, so another browser or a cleared profile loses them. Three operations reach outside the tab and the documentation lists them by name. And the hosted page loads a third-party analytics tag while publishing no privacy policy of its own, which is a fair arrangement for an open-source demonstration page but not something a compliance form can simply ignore.',
        ],
        bullets: [
          { label: 'Who publishes it', text: 'GCHQ, under the Apache Licence 2.0 and Crown Copyright, with release v11.7.0 listed after v11.6.0 and v11.5.0.' },
          { label: 'Where it computes', text: 'Entirely in your browser. The project states the hosted app carries no server-side component at all.' },
          { label: 'The three exceptions', text: 'Show on map, DNS over HTTPS and HTTP request call outside services, and the documentation names each one.' },
          { label: 'Offline and self-hosted', text: 'A complete ZIP archive, a public container image, or a source build for Node.js, with no configuration needed.' },
          { label: 'Recipe model', text: 'Chained operations, shareable by URL, stored locally; there is no account and no cloud library to log into.' },
          { label: 'Interface weight', text: 'Operation search, drag-and-drop, Auto Bake and stepping — a workbench rather than a single-purpose field.' },
          { label: 'Sharing model', text: 'A link carries the recipe and often the input, which is brilliant for reproducing an analysis and dangerous for a captured payload, because the URL is the artifact and URLs get pasted into chats, tickets and screenshots.' },
          { label: 'Maintenance story', text: 'The hosted application moves whenever the maintainers release; a ZIP or a container you installed does not move until somebody moves it, which turns a security decision into a calendar task for whoever owns the internal host.' },
          { label: 'What the URL carries', text: 'A shared link contains the operation order and frequently the input as well, which makes reproducing an analysis trivial and makes accidental disclosure of a captured string equally trivial.' },
          { label: 'Depth of the operation library', text: 'Ciphers, protobuf, compression, message formats, network and arithmetic operations form the long tail that gives the workbench its reputation. A curated shelf deliberately does not attempt that tail, and each page says what it does cover.' },
        ],
      },
      verdict: {
        heading: 'Choosing between DevTol and CyberChef',
        devtol: {
          lead: 'Reach for DevTol when:',
          items: [
            'you want one purpose-built tool per job, each with its own address to paste into a runbook or a ticket',
            'you are on a phone or a shared terminal, where steering a recipe canvas is a poor use of ten fingers',
            'the same tab also needs PDF work, formatting, colour, ID generation and encoding, not only crypto primitives',
            'you want no operation that can reach a map tile, a public resolver or a remote endpoint by accident',
          ],
        },
        competitor: {
          lead: 'Reach for CyberChef when:',
          items: [
            'you are unwinding a captured payload through a chain of transformations and need every step visible and reorderable',
            'you must locate the operation that corrupts data, which is what breakpoints and stepping are for',
            'your team wants one pinned internal copy, self-hosted on Apache 2.0 terms, with no external dependency',
            'you need the long tail — ciphers, protobuf, compression, message formats — a curated list will never carry',
          ],
        },
      },
      faqs: [
        {
          question: 'Is CyberChef more private than DevTol?',
          answer: 'On the axis that matters most they agree, because both do the arithmetic inside your tab and CyberChef states plainly that the hosted app has no server-side component. The difference is what else the tool can do. CyberChef names three operations that reach outside the browser — map tiles, DNS over HTTPS and an HTTP request — and the hosted page loads a Google Analytics tag without publishing a privacy policy on the app itself. DevTol publishes no outbound operation that needs a third-party service to convert your data.',
        },
        {
          question: 'Can CyberChef be used without an internet connection?',
          answer: 'Yes, and that is one of its strongest properties. The project ships the complete web application as a downloadable ZIP, as a container image and as a source build for Node.js, so a machine with no network at all can run it without configuration. DevTol takes the other route: it is a Progressive Web App, so the shell and any tool already cached on a previous visit keep working offline, but the site is fetched from the internet first rather than installed from an archive. The trade-off is freshness — a downloaded copy never updates itself.',
        },
        {
          question: 'Why does CyberChef hand me a file instead of an answer?',
          answer: 'Its own documentation explains that once a result grows past the default limit of roughly one mebibyte, the output becomes a file download rather than an inline value, because a browser struggles to render and hold a huge result comfortably. DevTol keeps short answers — a digest, a converted string, a decoded token — in an editable field you can select and copy, and reserves downloads for artifacts that genuinely are files, such as a generated PDF or an encoded image.',
        },
        {
          question: 'Does CyberChef have an account, a subscription or advertising?',
          answer: 'None of the three appears on the hosted application. There is no sign-up control, no paid tier, no sponsor area and no advertising; recipes are saved into your own browser storage and travel as URLs that already contain the chain. That makes this matchup about workflow rather than money, since DevTol is free in the same way, and it pushes the real decision onto interface cost, device coverage and whether you need a pipeline or a single tool with a name and a URL.',
        },
        {
          question: 'Is CyberChef still maintained in 2026?',
          answer: 'Yes. The releases page lists v11.7.0 published in December, following v11.6.0 in November and v11.5.0 in September, and the repository continues to carry a live issue and pull-request queue under the GCHQ organisation. The nuance for a team is versioning strategy: a self-hosted ZIP or image stays exactly where you installed it until someone upgrades it deliberately, while a hosted application moves on its own schedule. Neither answer is wrong, but an air-gapped copy is a decision you have to maintain.',
        },
        {
          question: 'Should a security team replace this shelf with CyberChef, or keep both?',
          answer: 'Keep both, and be explicit about which one answers which need. CyberChef is the instrument for an investigation: hundreds of operations, stepping, breakpoints, a chain you can hand to a colleague, and an Apache 2.0 codebase you can host yourself. DevTol is the shelf of short tools around everyday work: a document to compress, a token to read, a payload to shape, an identifier to generate, each with its own address, no outbound operation, and a tab that still opens with the network switched off. The mistake is treating a workbench as a bookmark, or a bookmark as an audit trail.',
        },
        {
          question: 'Is running CyberChef internally easier than using a hosted tool shelf?',
          answer: 'For a sealed network, yes. The project ships the complete application as a ZIP archive, as a container image and as a source build for Node.js, under the Apache Licence 2.0 with Crown Copyright, and the hosted application has no server-side component to trust. The cost is ownership: an installed copy stays exactly where you put it, so somebody has to schedule the upgrade when the release ladder moves, and the recent history of v11.5.0 in September, v11.6.0 in November and v11.7.0 in December shows a cadence worth following. DevTol needs no internal host at all, because the application is already served and the tab caches it as a Progressive Web App, which gives offline coverage without a deployment, at the price of a version you cannot pin yourself.',
        },
        {
          question: 'Does the browser shelf do anything the workbench cannot?',
          answer: 'Yes, and the list is short but real. Each capability has its own stable address to paste into a runbook, so a reviewer opens a hashing page rather than being handed a nine-operation recipe. The layout survives a phone, which a canvas of side panels does not. There is no operation that reaches a map tile, a public resolver or an arbitrary endpoint, so nothing has to be disabled before use on a restricted network. And the document pipeline, colour work, identifier generation and timestamp arithmetic sit in the same place as the crypto primitives. None of that is a substitute for an investigation: to unwind a captured payload step by step, with breakpoints and a reorderable chain, the workbench is the better instrument and this page would be dishonest to claim otherwise.',
        },
      ],
    },
    ar: {
      deepDive: {
        heading: 'ما هو CyberChef في الحقيقة، وكيف تُحسَم المقارنة',
        paragraphs: [
          'CyberChef هو منضدة عمل تحليلية من وكالة GCHQ، ويتصرّف كنوع مختلف تماماً عن دليل الأدوات. مئات العمليات تُرصّ في وصفة متسلسلة، وميزة Auto Bake تُعيد تنفيذ السلسلة كلها مع كل ضغطة مفتاح، ونقاط التوقف تمشي داخل الوصفة عمليةً عملية، ورابط الصفحة نفسه يحمل الوصفة والمدخلات، فإرسال الرابط لزميل يعيد إنتاج سلسلته حرفياً. المشروع مرخّص Apache 2.0 تحت Crown Copyright، والتطبيق المستضاف لا يحتوي أي مكوّن على الخادم، وينشر القائمون على المشروع التطبيق كاملاً كملف ZIP وصورة Docker وبناء من المصدر، فيمكن تشغيله على خادم داخلي أو جهاز معزول تماماً عن الشبكة.',
          'تفصيلان يحسمان أغلب النقاش بين DevTol و CyberChef. الأول نطاق الاتصال: الصفحة الرسمية تقول إن المدخلات والوصفة لا تُرسل لأي مكان لأنها لا تُرفع أصلاً، لكنها في الوقت نفسه تسمّي ثلاث عمليات تخرج من التبويب فعلياً — Show on map يجلب بلاطات الخرائط من Wikimedia، و DNS over HTTPS يستعلم من Google أو Cloudflare، و HTTP request ينفّذ طلباً تطلبه أنت. الثاني هيكل الاستخدام: وصفة من تسع عمليات أداة ممتازة لفكّ حمولة ملتقطة، وثقيلة على من يريد حساب بصمة لسطر واحد؛ والمخرج الذي يتجاوز حاجز الميبيبايت الافتراضي يصل كملف لا كحقل، والوصفات المحفوظة تبقى في تخزين المتصفح ولا تُزامَن، والنسخة المنزّلة لا تُحدّث نفسها أبداً، وهو اعتبار مهم على الأجهزة المُدارة.',
        ],
        bullets: [
          { label: 'من ينشره', text: 'وكالة GCHQ برخصة Apache 2.0 وتحت Crown Copyright، والإصدار v11.7.0 معلن بعد v11.6.0 ثم v11.5.0.' },
          { label: 'مكان المعالجة', text: 'داخل متصفحك بالكامل؛ المشروع ينصّ على أن النسخة المستضافة لا تحتوي أي مكوّن يعمل على الخادم.' },
          { label: 'الاستثناءات الثلاثة', text: 'Show on map و DNS over HTTPS و HTTP request تتصل بخدمات خارجية، والتوثيق يسمّي كل واحدة منها.' },
          { label: 'العمل بدون شبكة', text: 'أرشيف ZIP كامل وصورة حاوية جاهزة وبناء من المصدر بـ Node.js، كل ذلك بدون أي إعداد.' },
          { label: 'نموذج الوصفات', text: 'عمليات متسلسلة تُشارك بالرابط وتُحفظ محلياً، بلا حساب ولا مكتبة سحابية.' },
          { label: 'ثقل الواجهة', text: 'بحث عن العمليات، سحب وإفلات، Auto Bake، وتنفّذ خطوة بخطوة: منضدة عمل لا حقل واحد.' },
        ],
      },
      verdict: {
        heading: 'بين DevTol و CyberChef: متى تختار كل منهما',
        devtol: {
          lead: 'اختر DevTol عندما:',
          items: [
            'تريد أداة واحدة مخصّصة لكل مهمة، لكل منها رابط مستقل تلصقه في دليل تشغيل أو تذكرة',
            'تعمل من هاتف أو طرفية مشتركة، فيها تحريك لوحة الوصفات قرار سيئ',
            'نفس التبويب يحتاج أيضاً أعمال PDF والتنسيق والألوان وتوليد المعرّفات وليس التشفير وحده',
            'تريد عملية لا تخرج إلى بلاطات خرائط أو محلّل عام أو نقطة نهاية بعيدة بالخطأ',
          ],
        },
        competitor: {
          lead: 'اختر CyberChef عندما:',
          items: [
            'تفكّ حمولة ملتقطة عبر سلسلة تحويلات وتحتاج كل خطوة ظاهرة وقابلة لإعادة الترتيب',
            'يجب تحديد العملية التي تُفسد البيانات، وهذا بالضبط ما تُقدّمه نقاط التوقف والتنفّذ التدريجي',
            'فريقك يريد نسخة داخلية مثبّتة على إصدار بعينه، مُستضافة ذاتياً بشروط Apache 2.0',
            'تحتاج الذيل الطويل من عمليات التشفير و protobuf والضغط وصيغ الرسائل التي لا قائمة منسّقة تحمله',
          ],
        },
      },
      faqs: [
        {
          question: 'هل CyberChef أكثر خصوصية من DevTol؟',
          answer: 'على المحور الذي يهمّ فعلاً يتفق الطرفان، لأن كليهما يجري الحساب داخل التبويب، و CyberChef يعلن صراحة أن النسخة المستضافة بلا مكوّن على الخادم. الاختلاف في ما تفعله الأداة بخلاف ذلك: المشروع يسمّي ثلاث عمليات تخرج من المتصفح — بلاطات الخرائط و DNS over HTTPS و HTTP request — والصفحة المستضافة تحمّل وسم Google Analytics بدون سياسة خصوصية منشورة على التطبيق. أما DevTol فلا ينشر أي عملية تحتاج خدمة خارجية ليحوّل بياناتك.',
        },
        {
          question: 'هل يمكن استخدام CyberChef بدون إنترنت؟',
          answer: 'نعم، وهي من أقوى خصائصه. ينشر المشروع التطبيق كاملاً كملف ZIP يمكن فتحه محلياً، وكصورة حاوية، وشجرة مصدر تُبنى بـ Node.js، فيستطيع جهاز بلا شبكة تشغيله بدون أي إعداد. DevTol يسلك الطريق المعاكس: إنه Progressive Web App، لذلك الهيكل وأي أداة خُزّنت في زيارة سابقة يكمّلان العمل بدون اتصال، لكن الموقع يُجلب من الإنترنت أولاً ولا يُثبَّت من أرشيف. الثمن هو التحديث: النسخة المنزّلة لا تُحدّث نفسها.',
        },
        {
          question: 'لماذا يعطيني CyberChef ملفاً بدل النتيجة؟',
          answer: 'توثيقه نفسه يشرح الأمر: حين يتجاوز المخرج الحد الافتراضي البالغ نحو ميبيبايت واحدة، يحوّله إلى تنزيل ملف بدل عرضه داخل الصفحة، لأن متصفحاً لا يستطيع حمل نتيجة ضخمة وعرضها باطمئنان. DevTol يحتفظ بالنتائج القصيرة — بصمة، سطر محوّل، توكن مفكوك — في حقل قابل للتحديد والنسخ، ويترك التنزيل للمخرجات التي هي ملفات فعلاً، مثل PDF مُولّد أو صورة مُرمّزة.',
        },
        {
          question: 'هل في CyberChef حساب أو اشتراك أو إعلانات؟',
          answer: 'لا يظهر شيء من هذا في التطبيق المستضاف: لا زر تسجيل، لا خطة مدفوعة، لا مساحة رعاة، لا إعلانات، والوصفات تُحفظ في تخزين متصفحك وتسافر كرابط يحمل السلسلة كاملة. لذلك هذه المقارنة ليست مسألة مال، لأن DevTol مجاني بنفس الطريقة، وتنتقل المسألة إلى كلفة الواجهة وتغطية الأجهزة وحاجتك إلى مسار معالجة كامل أو أداة واحدة لها اسم ورابط.',
        },
        {
          question: 'هل CyberChef ما زال يُطوَّر في 2026؟',
          answer: 'نعم. صفحة الإصدارات تذكر v11.7.0 الصادر في ديسمبر بعد v11.6.0 في نوفمبر و v11.5.0 في سبتمبر، والمستمر يحمل طابور قضايا وطلبات دمج نشطاً تحت تنظيم GCHQ. النقطة التي تهمّ الفرق هي استراتيجية الإصدارات: أرشيف ZIP أو صورة مثبّتة داخلية تبقى حيث نُصّت حتى يرفعها أحد عمداً، بينما التطبيق المستضاف يتحرّك وفق جدول صاحبه. لا جواب خاطئ هنا، لكن النسخة المعزولة التزام صيانة.',
        },
      ],
    },
  },
  'vs/devutils': {
    en: {
      deepDive: {
        heading: 'What DevUtils really is, and what it costs to get it',
        paragraphs: [
          'DevUtils is a native macOS application rather than a website. It ships as a disk image from its own site, as a Homebrew formula, and through the Mac App Store, and every one of those channels says the same thing about the platform: macOS 10.13 or later, Intel and Apple Silicon, Mac only. Inside that window sits a curated bench of more than 47 developer utilities — timestamp and timezone conversion, JSON formatting, base64, JWT inspection, hashing, URL and colour work — wired into the operating system with clipboard auto-detection, a status-bar entry, a global hotkey, a Finder action that inspects the selected file, and hooks for Raycast, Alfred and custom URL schemes. Because it is a process on your machine, everything you paste stays there; the vendor states outright that it works entirely offline and that pasted data never leaves the computer.',
          'The commercial shape of the product is where a browser suite diverges most cleanly. DevUtils sells a one-time perpetual licence: the pricing page quotes $29 for Basic on one device, $39 for Personal on two, and $24 per device on the Team tier from three devices, with a year of updates folded into the purchase and renewal priced at 60 percent of it afterwards. The App Store lists a different ladder that starts at $29.99 for one device and runs to $899.99 for fifty, and the build downloadable there exposes three tools before the key: a Unix time converter, JSON format and validate, and base64 encode and decode. There is no Windows executable, no Linux package, and no browser tab in the product at all, and the most recent version both channels advertise is 1.17.0, dated April 2023.',
          'The interesting comparison is not price but surface area, and the figures on the vendor page make it concrete. A perpetual licence buys a bench of more than 47 utilities on one Mac, wired into that operating system: clipboard auto-detection, a menu-bar entry, a global hotkey, a Finder action on the selected file, and launchers for Raycast and Alfred. None of that can exist inside a tab, and it is the reason a native application is worth a key. The same facts read differently across an estate. There is no Windows build, no Linux package and no browser route, so a utility that lives in one product on one platform cannot be the address a support ticket points at; the store build exposes three tools before payment; and the newest version advertised on both channels is 1.17.0 from April 2023, which means the update cadence rather than the feature list is what a reviewer should question. This suite carries no desktop integration at all, and in exchange every capability has a link that opens on the machine in front of you, whatever that machine runs.',
          'Inside the paid window the bench is arranged as categories rather than a search box: date and timezone conversion, JSON formatting and validation, base64 and URL encoding, hashing and checksums, token inspection, colour and identifier work, and the case-conversion utilities an engineer repeats hourly. Clipboard detection is the real differentiator, because a copied value can arrive in the correct tool without anybody choosing the tool; the global hotkey, the menu-bar item, the Finder action on a selected file and the launcher hooks for Raycast and Alfred extend that same idea. Distribution is three channels repeating one requirement: a disk image from the site, a Homebrew formula and the store build, each stating macOS 10.13 or later on Intel and Apple Silicon. The two price ladders disagree, the site quoting $29, $39 and $24 per device on the Team tier against a store range from $29.99 for one device to $899.99 for fifty, and the store build is the more restrictive pair of the two, exposing three tools before a key. Then the fact that dates the whole comparison: 1.17.0, from April 2023.',
        ],
        bullets: [
          { label: 'Platform reach', text: 'macOS 10.13 upward, on Intel and Apple Silicon. Nothing here runs on Windows, Linux, ChromeOS, Android or iOS.' },
          { label: 'Licence ladder', text: 'A one-time purchase: $29 Basic, $39 Personal, $24 per device on Team, each with one year of updates included.' },
          { label: 'Free tier', text: 'Three tools on the App Store build — Unix time, JSON, and base64 — while the paid app carries the rest of the bench.' },
          { label: 'Data path', text: 'A local process with no network dependency, so the payloads you inspect do not need to leave the machine.' },
          { label: 'Release age', text: 'The newest version advertised by both the site and the store is 1.17.0, dated April 2023.' },
          { label: 'Advertising', text: 'None. A paid native app has no reason to carry ad slots, and no sponsor area appears on its pages.' },
          { label: 'Integration you cannot fake', text: 'Global hotkeys, menu-bar residency and a right-click into the Finder are operating-system privileges rather than web features, and they are the strongest argument for paying for a native utility.' },
          { label: 'Licence arithmetic', text: 'One-time pricing with a bundled year of updates and a 60 percent renewal is cheaper than a subscription over time, but it remains per device, so the cost scales with hardware rather than with usage.' },
          { label: 'How it is installed', text: 'Disk image, Homebrew formula and a store listing, each requiring macOS 10.13 or later, so a locked-down corporate endpoint without installer rights sits outside the product entirely.' },
          { label: 'Where the bench stops', text: 'A fixed set of tools on one platform is a ceiling as well as a floor: breadth across document handling, network inspection and text work has to come from a second product, because it will not arrive in a Mac binary.' },
          { label: 'Channels, in full', text: 'A disk image from the vendor site, a Homebrew formula and a Mac App Store listing are the three official ways in, and all three repeat the same macOS 10.13 requirement for Intel and Apple Silicon.' },
          { label: 'The store ladder', text: 'Beyond the site figures of $29 and $39, the store range runs from $29.99 for one device to $899.99 for fifty, so fleet arithmetic has to be read from that second table rather than from the marketing page.' },
        ],
      },
      verdict: {
        heading: 'Choosing between DevTol and DevUtils',
        devtol: {
          lead: 'Reach for DevTol when:',
          items: [
            'your team is mixed across Windows, Linux and macOS, because a URL goes where a Mac-only binary cannot',
            'you need breadth rather than a Mac bench: 122 utilities spanning PDF, crypto, encoding, network and data',
            'procurement is the obstacle — no key, no device unlinking, no renewal invoice, no seat count to police',
            'someone is on a locked-down corporate machine where installing a disk image or a cask is not permitted',
          ],
        },
        competitor: {
          lead: 'Reach for DevUtils when:',
          items: [
            'you live inside native apps and want a global hotkey, a menu-bar item and clipboard auto-detection',
            'your environment is genuinely air-gapped and you need an installed binary that never dials out',
            'Finder integration matters, because right-clicking a file straight into an inspector is not a web workflow',
            'a one-time perpetual licence is easier for your accounting than trusting a free site',
          ],
        },
      },
      faqs: [
        {
          question: 'Is DevUtils available for Windows or Linux?',
          answer: 'No. Every official channel — the disk image on its site, the Homebrew formula, and the Mac App Store listing — describes a macOS 10.13-or-later application for Intel and Apple Silicon, and no Windows or Linux build is offered anywhere. That is the structural difference from a browser suite: DevTol loads in whichever engine the operating system already has, and its Progressive Web App can be installed onto the same machine without an installer or an administrator.',
        },
        {
          question: 'Does DevTol work offline the way DevUtils does?',
          answer: 'Partly, and by a different mechanism. DevTol is a Progressive Web App, so after a first visit the shell caches and the tools that do their work in JavaScript — hashing, base64, JSON, regex, formatting — keep answering on an airplane or inside a sealed network. Anything whose module has not been cached yet still needs one connection to arrive. DevUtils needs none, because the code is already on disk. If your requirement is a tool that provably cannot reach a network at all, an installed binary is the honest answer.',
        },
        {
          question: 'Is DevUtils open source?',
          answer: 'The published product does not present itself that way, and it would be wrong to claim otherwise. Its site links an end-user licence agreement, terms and a privacy policy, and the repository path most search results suggest returns a 404, so there is no official source tree a reviewer can audit today. DevTol makes a narrower and checkable promise: the conversion happens inside your own tab, visible to your own developer tools, and nothing is sent anywhere to be computed.',
        },
        {
          question: 'Which one is cheaper for a team?',
          answer: 'DevUtils is priced per device: $24 a seat on its Team tier at three devices or more, $29 for a single Basic licence, and a renewal at 60 percent of the purchase price once the bundled year of updates ends. The App Store route starts at $29.99 for one device and reaches $899.99 for fifty. DevTol asks for nothing — no licence, no seat count, no renewal — and covers the PDF pipeline and the network utilities that DevUtils does not carry. For a Mac-only shop that wants hotkey-driven workflows the licence may still earn its keep; for fleet coverage, neither the paid tier nor the three free App Store tools will get you there.',
        },
        {
          question: 'Can DevTol do the JSON, base64 and JWT checks that DevUtils does?',
          answer: 'Yes, with more surface around them. DevTol carries a JSON formatter and validator, a base64 encoder and decoder for both text and files, a JWT parser that separates header, payload and signature, plus hashing, UUID generation, timestamp conversion and colour utilities in the same tab. DevUtils covers a comparable spread across its 47-plus tools, but only on a Mac, and the free store build shows you three of them before asking for a key.',
        },
        {
          question: 'Is a native Mac application obsolete now that a browser suite exists?',
          answer: 'No, and it would be dishonest to imply it. An installed binary can provably make no network calls, can react to a paste without a tab in front of you, and can act on a file selected in the Finder; a Progressive Web App can approximate none of those three. What the browser route buys back is reach and price: the same address opens on Windows, Linux and ChromeOS, costs nothing, and needs no installer on a managed machine. If your work is one laptop and the keyboard is your interface, the licence is defensible. If your work is a team, a phone and a jump host, it is the wrong shape of tool.',
        },
        {
          question: 'If a utility has to work on every machine in the office, does a paid Mac bench qualify?',
          answer: 'Not on its own. There is no Windows executable, no Linux package and no browser tab, so the address an engineer pastes into a ticket will not open for a colleague on a Chromebook or a contractor on a library terminal. A web-based shelf answers that with a link that opens in whichever engine the operating system already has, at no cost and with no installer on a managed endpoint. What it cannot answer is the desktop half: no global hotkey, no menu-bar residency, no right-click from the Finder on a file you have not opened. The honest split is platform breadth against desktop depth. Buy the licence when the team is entirely Mac and lives in the keyboard; use the tab when the team is mixed, or when the person debugging at two in the morning is not sitting at your machine.',
        },
        {
          question: 'Is the free store build a fair trial of the paid bench?',
          answer: 'Only of the interface. The downloadable store build exposes three utilities before asking for a key, a Unix timestamp converter, JSON formatting and validation, and base64 encoding and decoding, so what you evaluate in that mode is the feel of the window, the clipboard behaviour and the launcher, not the 47-plus spread that the licence actually buys. Against that, a browser shelf asks for no key at any point, covers the same three jobs plus document and network work, and opens on machines the Mac application cannot reach. The comparison is fairer if you trial both for a week and count which tasks you actually performed: if the hotkey fired constantly, the licence earned its price; if you mostly pasted a token or checked JSON, the tab was the whole product.',
        },
        {
          question: 'What would make the browser shelf the wrong recommendation?',
          answer: 'Three honest cases. A laboratory or restricted facility that needs code provably resident on disk, where an installed binary has no network path at all while a cached application still required one fetch to arrive. A workflow driven from the keyboard, where a global hotkey and automatic clipboard inspection remove the step of opening anything, and a right-click from the Finder has no web equivalent. And a team that already owns the licence, because then the integrations are paid for and sitting unused. Against those, keep the dates and the deltas in view: 1.17.0 is dated April 2023, no Windows or Linux build exists, the store build shows three utilities before a key, and a per-device licence with a 60 percent renewal is an administrative object that a URL simply does not create.',
        },
      ],
    },
    ar: {
      deepDive: {
        heading: 'ما هو DevUtils في الحقيقة، وكم يكلّف الحصول عليه',
        paragraphs: [
          'DevUtils تطبيق أصلي لنظام macOS وليس موقعاً إلكترونياً. يُوزَّع كصورة قرص من موقعه، وكصيغة Homebrew، ومن خلال Mac App Store، وكل قناة من هذه القنوات تقول الكلام نفسه عن المنصّة: macOS 10.13 أو أحدث، مع دعم Intel و Apple Silicon، وعلى أجهزة Mac فقط. داخل تلك النافذة ترصّف منسّق لأكثر من 47 أداة للمطورين — تحويل الوقت الزمنيوني ومناطق الوقت، وتنسيق JSON، و base64، وفحص JWT، والبصمات، وأعمال الروابط والألوان — موصولة بالنظام عبر التعرّف التلقائي على الحافظة، وأيقونة في شريط الحالة، واختصار عام، وأمر من Finder يفحص الملف المحدد، وخطّافات لـ Raycast و Alfred ومخطّطات العناوين المخصّصة. ولأنه عملية على جهازك، ما تلصقه يبقى هناك؛ فالمورّد يذكر بصراحة أن التطبيق يعمل بالكامل بدون اتصال وأن البيانات لا تغادر الجهاز.',
          'أما الشكل التجاري للمنتج فهو أوضح نقطة افتراق عن حزمة تعمل في المتصفح. يبيع DevUtils رخصة دائمة تُدفع مرة واحدة: صفحة الأسعار تنصّ على 29 دولاراً لفئة Basic على جهاز واحد، و 39 دولاراً لفئة Personal على جهازين، و 24 دولاراً لكل جهاز في فئة Team عند ثلاثة أجهزة أو أكثر، مع سنة تحديثات مشمولة بالشراء وتجديد بسعر 60 بالمئة من قيمتها بعدها. متجر التطبيقات يعرض سلّماً مختلفاً يبدأ من 29.99 دولاراً لجهاز واحد ويصل إلى 899.99 دولاراً لخمسين جهازاً، والبناء القابل للتنزيل هناك يُظهر ثلاث أدوات قبل طلب المفتاح: محوّل الوقت الزمنيوني، وتنسيق والتحقق من JSON، وترميز وفك base64. لا يوجد ملف تنفيذي لويندوز ولا حزمة لنظام لينكس ولا تبويب متصفح في المنتج أصلاً، وأحدث إصدار يُروِّج له الموقع والمتجر معاً هو 1.17.0 المؤرَّخ في أبريل 2023.',
        ],
        bullets: [
          { label: 'نطاق المنصّة', text: 'macOS 10.13 فأحدث على Intel و Apple Silicon. لا شيء هنا يعمل على ويندوز أو لينكس أو ChromeOS أو الهواتف.' },
          { label: 'سلّم الترخيص', text: 'شراء لمرة واحدة: 29 دولاراً لـ Basic و 39 لـ Personal و 24 لكل جهاز في Team، مع سنة تحديثات مشمولة.' },
          { label: 'النسخة المجانية', text: 'ثلاث أدوات في بناء متجر التطبيقات — الوقت الزمنيوني و JSON و base64 — بينما بقية المنضدة خلف مفتاح الترخيص.' },
          { label: 'مسار البيانات', text: 'عملية محلية بلا اعتماد على الشبكة، فالملفات التي تفحصها لا تحتاج إلى مغادرة الجهاز.' },
          { label: 'قدم الإصدار', text: 'أحدث نسخة يُعلنها الموقع والمتجر هي 1.17.0 المؤرَّخة في أبريل 2023.' },
          { label: 'الإعلانات', text: 'لا وجود لها؛ تطبيق أصلي مدفوع لا يحتاج مساحات إعلانية، ولا تظهر أي منطقة رعاة في صفحاته.' },
        ],
      },
      verdict: {
        heading: 'بين DevTol و DevUtils: متى تختار كل منهما',
        devtol: {
          lead: 'اختر DevTol عندما:',
          items: [
            'فريقك موزَّع بين ويندوز ولينكس و macOS، فالرابط يذهب إلى أماكن لا يصل إليها ثنائي خاص بأجهزة Mac',
            'تحتاج اتساعاً بدل منضدة على جهاز واحد: 122 أداة تغطي PDF والتشفير والترميز والشبكات والبيانات',
            'العقبة هي المشتريات — بلا مفتاح ولا فصل أجهزة ولا فاتورة تجديد ولا عدد مقاعد تتابعه',
            'أحدهم على جهاز مؤسسي مقيَّد إذن تثبيت صورة قرص أو صيغة Homebrew ليس ممكناً',
          ],
        },
        competitor: {
          lead: 'اختر DevUtils عندما:',
          items: [
            'تعيش داخل تطبيقات أصلية وتريد اختصاراً عاماً وأيقونة في شريط الحالة وتعرّفاً تلقائياً على الحافظة',
            'بيئتك معزولة فعلاً عن الشبكة وتحتاج ثنائياً مثبتاً لا يتصل بشيء إطلاقاً',
            'تكامل Finder مهمّ عندك، لأن فحص ملف من زر الفتح الأيمن ليس سير عمل متاحاً لموقع',
            'رخصة دائمة تُدفع مرة واحدة أوضح لحسابات شركتك من الوثوق بموقع مجاني',
          ],
        },
      },
      faqs: [
        {
          question: 'هل DevUtils متوفر لويندوز أو لينكس؟',
          answer: 'لا. كل قناة رسمية — صورة القرص على موقعه وصيغة Homebrew وقائمة متجر تطبيقات Mac — تصف تطبيقاً لـ macOS 10.13 فأحدث على Intel و Apple Silicon، ولا يُعرض أي بناء لويندوز أو لينكس في مكان. هذا هو الفارق البنيوي عن حزمة تعمل بالمتصفح: DevTol يُحمَّل بأي محرّك موجود أصلاً على النظام، ويمكن تثبيت Progressive Web App الخاص به على الجهاز نفسه بدون مثبّت أو صلاحية مدير.',
        },
        {
          question: 'هل يعمل DevTol بدون إنترنت كما يفعل DevUtils؟',
          answer: 'جزئياً، وبآلية مختلفة. DevTol تطبيق ويب تقدّمي، أي أنه بعد أول زيارة يُخزَّن الهيكل وتظل الأدوات التي تعمل بلغة JavaScript — البصمات و base64 و JSON والتعبيرات النمطية والتنسيق — تستجيب في طائرة أو داخل شبكة مغلقة. أما ما لم يُخزَّن وحدةِ بعد فيحتاج اتصالاً واحداً ليصل. DevUtils لا يحتاج أي اتصال لأن الشيفرة على القرص أصلاً. إن كان شرطك أداة لا تستطيع الشبكة الوصول إليها إطلاقاً، فثنائي مثبَّت هي الإجابة الصادقة.',
        },
        {
          question: 'هل DevUtils مفتوح المصدر؟',
          answer: 'المنتج المنشور لا يقدّم نفسه بهذه الطريقة، ومن الخطأ أن ندّعي غير ذلك. موقعه يربط اتفاقية ترخيص مستخدم نهائي وشروط وسياسة خصوصية، ومسار المستودع الذي تقترحه أغلب نتائج البحث يرجع خطأ 404، فلا توجد شجرة مصدر رسمية يمكن لمراجع تدقيقها اليوم. أما وعد DevTol فأضيق وقابل للتحقق: التحويل يجري في تبويبك أنت، ومرئي لأدوات المطوّر عندك، ولا يُرسَل أي شيء ليُحسب في مكان آخر.',
        },
        {
          question: 'أيهما أرخص لفريق؟',
          answer: 'DevUtils مُسعَّر لكل جهاز: 24 دولاراً للمقعد في فئة Team عند ثلاثة أجهزة أو أكثر، و 29 دولاراً لرخصة Basic مفردة، وتجديد بسعر 60 بالمئة من سعر الشراء بعد سنة التحديثات المشمولة. ومسار متجر التطبيقات يبدأ من 29.99 دولاراً لجهاز ويصل إلى 899.99 لخمسين. DevTol لا يطلب شيئاً — لا رخصة ولا مقاعد ولا تجديد — ويغطي مسار PDF وأدوات الشبكات التي لا يحملها DevUtils. لمتجر أجهزة Mac يريد سير عمل يقوده اختصار عام، قد تظل الرخصة مُجدية؛ أما لتغطية أسطول مختلط فلا الفئة المدفوعة ولا الأدوات الثلاث المجانية توصلك.',
        },
        {
          question: 'هل يستطيع DevTol ما يفعله DevUtils في JSON و base64 و JWT؟',
          answer: 'نعم، بسطح أوسع حولها. يحمل DevTol منسّقاً ومدقّقاً لـ JSON، ومُرمِّزاً ومُفكّكاً لـ base64 للنصوص والملفات معاً، وقارئ JWT يفصل الترويسة عن الحمولة عن التوقيع، إلى جانب البصمات وتوليد UUID وتحويل الوقت والألوان في التبويب نفسه. DevUtils يغطي نطاقاً مشابهاً عبر أكثر من 47 أداة، لكن على أجهزة Mac فقط، والبناء المجاني في المتجر يُريك ثلاثاً منها قبل أن يطلب مفتاحاً.',
        },
      ],
    },
  },
  'vs/jwt-io': {
    en: {
      deepDive: {
        heading: 'What jwt.io gives you, and what it does not claim',
        paragraphs: [
          'jwt.io is the decoder most engineers paste a token into first. It is presented by Auth0, the copyright line belongs to Okta, and the tool does one job in plain sight: split a JSON Web Token into header, payload and signature, render the registered claims with human-readable explanations, and offer a verification panel that accepts a shared secret or a public key. Around that debugger sits a catalogue of signing and verification libraries, and the algorithm families listed on the libraries page run from HMAC with SHA-256, 384 and 512 through the RSA, ECDSA and RSASSA-PSS families to EdDSA and the ML-DSA parameter sets, with minimum-version warnings that link back to Auth0\'s own account of broken token libraries.',
          'The privacy picture is narrower than the reputation, and a fair comparison has to say so. The verification field states that the key you type never leaves your browser, which is a specific and useful claim about that field; the page does not publish an equivalent sentence covering the rest of the tab, and no statement about server-side logging of tokens appears either. Nothing asks you to register, and no price hangs on the debugger, but the page carries Auth0 product promotion, and its own consent text says personal information may be shared with third-party advertising partners, through cookies or by supplying lists of prospective customer addresses. There is a network edge inside the feature too: choosing a JWKS source by location makes the tool fetch that document, so inspecting a token can trigger an outbound request to whatever address was pasted.',
          'The deeper point about jwt.io is that it is documentation with an input box attached, and that framing decides where it wins. The claims panel explains issuer, subject, audience and expiry in sentences, which is why onboarding guides link it; the libraries page enumerates signing packages by language with minimum versions, including entries the maintainers flag as archived, read-only and no longer maintained, and links to the vendor account of broken token libraries; and the algorithm families now include the post-quantum ML-DSA parameter sets, which is a statement about where the ecosystem is heading. Those are editorial acts, performed by a company selling an identity platform, which is also where the promotional banners and the consent text about advertising partners come from. None of it makes the debugger unsafe. It does mean the honest reading is that the site is a very good guide written by a vendor, that the privacy sentence published on the page is scoped to the key field rather than to the token, and that choosing a remote key set turns a read-only inspection into an outbound request.',
          'Set the debugger beside the catalogue and the real shape of the site appears. The verification panel accepts a key in several spellings, SPKI, PKCS#1, an X.509 certificate or a JWK, and offers a key set source either as the document itself or as a URI the tool will fetch, which is what makes a rotating identity provider easy to check and what converts reading into a request to an address taken out of the token. The libraries page lists signing and verification packages by language with minimum versions, marks some as archived, read-only or no longer maintained, and links to the vendor narrative about broken token implementations. The algorithm families enumerated there run from HMAC with SHA-256, 384 and 512 through the RSA set, the elliptic-curve family and RSASSA-PSS to EdDSA and the ML-DSA post-quantum sizes. Auth0 presents the tool, Okta holds the copyright, and the consent text permits sharing with advertising partners and supplying lists of prospective customer addresses. None of that is a scandal; it is a free reference site operated by a vendor, and the fair way to read the page is as exactly that rather than as a neutral decoder.',
          'Collect the published specifics, because that is what a review actually needs. The debugger splits a JSON Web Token into header, payload and signature and expands the registered claims, so issuer, subject, audience, expiry and the two timestamp fields arrive with sentences attached rather than bare integers. The verification field takes a shared secret or a public key spelled as SPKI, PKCS#1, an X.509 certificate or a JWK, and can retrieve a key set document from a URI you supply, with the page stating that the key you enter never leaves your browser. The algorithm list spans HMAC with the three SHA families, the RSA set, the elliptic-curve family, RSASSA-PSS, EdDSA and the ML-DSA post-quantum parameter sets, and the accompanying catalogue carries minimum versions plus entries marked archived, read-only and unmaintained. Auth0 presents the tool, Okta holds the copyright, no account is requested in order to decode, and no price is printed on the debugger, while the consent text permits sharing with advertising partners and supplying lists of prospective customer addresses. Every sentence above comes from the vendor pages, and not one of them says the token stays in the tab.',
        ],
        bullets: [
          { label: 'Who runs it', text: 'Auth0 presents the tool and Okta holds the copyright, while the debugger itself is free and open to use without an account.' },
          { label: 'What the page actually claims', text: 'The key typed into the verifier never leaves your browser; no broader statement about token handling is published on the page.' },
          { label: 'Remote key sets', text: 'The signature panel takes a JWKS URI as well as a literal key, so verification can reach the network during an inspection.' },
          { label: 'Claims tutoring', text: 'Registered claims such as issuer, subject, audience and expiry are expanded in plain language, which is why onboarding guides link it.' },
          { label: 'Library catalogue', text: 'Signing packages by language with minimum versions, including entries the page marks as archived, read-only and unmaintained.' },
          { label: 'Monetisation', text: 'No display network is visible, yet consent copy allows ad-partner sharing and promotional banners for the vendor platform sit on the page.' },
          { label: 'Editorial value', text: 'The glossary and the library table are maintained documents with version guidance and warnings, which is a different service from decoding, and one a neutral toolbox does not attempt.' },
          { label: 'Where the claim stops', text: 'The published sentence covers the key you type into the verification field. Nothing on the page makes the equivalent statement about the token in the upper box, or about server-side logs, so a reviewer has to read the scope as written.' },
          { label: 'Key formats, in the panel', text: 'SPKI, PKCS#1, X.509 and JWK spellings are all accepted when verifying a signature, which is the practical reason an engineer opens the page instead of writing a script.' },
          { label: 'Who the page is written for', text: 'The catalogue and the glossary address someone choosing or learning an implementation, and that editorial labour is why provider documentation links here instead of to a neutral decoder.' },
          { label: 'What the promotion implies', text: 'Vendor banners and an invitation to open a free account surround the debugger, because the page is a doorway into an identity platform. That does not make the tool wrong; it explains the consent copy.' },
          { label: 'Claims with sentences', text: 'Issuer, subject, audience, expiry and the timestamp fields are explained rather than merely displayed, which is what makes the page useful to somebody meeting a token for the first time.' },
          { label: 'The gap in the published text', text: 'A statement about the key field, no statement about the encoded payload, and nothing about logging: the honest summary is that the page describes part of its data path and leaves the remainder to inference.' },
        ],
      },
      verdict: {
        heading: 'Choosing between DevTol and jwt.io',
        devtol: {
          lead: 'Reach for DevTol when:',
          items: [
            'you are mid-incident on a live token and want no outbound lookup of any kind, including a key-set fetch',
            'the token is only step one, and the same tab also needs hashing, encoding, formatting and text work',
            'the payload is something your policy says cannot be sent anywhere, and you want that stated as the default behaviour',
            'you need a URL per capability to paste into a ticket instead of one shared debugger page',
          ],
        },
        competitor: {
          lead: 'Reach for jwt.io when:',
          items: [
            'you want the canonical claims glossary that most provider documentation already links to',
            'you are choosing a signing library and need its version and maintenance status in one table',
            'your team circulates pasted token links as the artifact of an authentication review',
            'you want asymmetric verification against a published key set without assembling the certificate chain yourself',
          ],
        },
      },
      faqs: [
        {
          question: 'Does jwt.io upload my token?',
          answer: 'The site answers that question for one part of the interface. The verification area states that the key you enter never leaves your browser, which is precise, but there is no published sentence saying the token itself stays inside the tab, and no statement about whether decoded content is logged. DevTol makes the broader claim about its own parser: the string you paste is split and rendered in your browser and nothing is transmitted to be computed. When the token came from a production session, that difference in what is asserted is the part worth checking before you paste.',
        },
        {
          question: 'Can jwt.io verify a signature against a public key?',
          answer: 'Yes, and this is the strongest corner of the tool. The signature panel accepts a public key in SPKI, PKCS#1, X.509 certificate or JWK form, and the JWKS option takes either the document itself or a URI that points to it. Fetching by URI is what makes rotating identity providers easy to check, and it is also the moment token inspection touches the network. DevTol keeps verification entirely local, so an issuer you would rather not contact from this machine is not contacted merely because you wanted to read a header.',
        },
        {
          question: 'Is jwt.io free to use?',
          answer: 'There is no price on the debugger and no login standing in front of it. The calls to action point toward creating a free account with the vendor platform that surrounds the tool, not toward paying for decoding. That means this matchup is not about money, because DevTol costs nothing and asks for no registration either; it is about the data path, the outbound key-set behaviour, and whether you want one decoder or a suite of tools around it.',
        },
        {
          question: 'Why does the algorithm list not match what my token shows?',
          answer: 'Because the two live on different pages. The decoded header shows whichever algorithm the token was actually signed with, while the supported families — HMAC, RSA, the elliptic-curve set, RSASSA-PSS, EdDSA and the post-quantum ML-DSA sizes — are enumerated on the libraries page. That page is also where maintenance status appears, including entries flagged as archived and no longer maintained. The practical reading is that jwt.io is excellent for selecting a library and risky as evidence that a library is current.',
        },
        {
          question: 'Does DevTol decode a JWT the same way?',
          answer: 'It separates the same three sections and adds the context a debugging session needs. The parser shows header, payload and signature apart from one another, turns timestamps into readable dates, and sits beside the hash generators, encoders and formatters the rest of the ticket requires, with a stable address you can paste into a note. It is deliberately narrower than the vendor page: no library catalogue, no claims essay, and no route to a remote key set, because the goal is reading a token, not choosing an implementation.',
        },
        {
          question: 'What should an incident responder actually do with a live token?',
          answer: 'Read it somewhere that cannot reach out. During an incident the useful properties are that the string is not transmitted, that no key set is fetched from an address found inside the payload, and that the decoded claims stay in the history of the machine you control. That is the default behaviour stated here. The competitor remains the better teacher: if you are trying to understand why an audience claim is rejected, or which library version introduced a vulnerability, the explanation and the catalogue on that page save hours. Paste a production token into either field only when the data path is acceptable for that token, which is a judgement rather than a habit.',
        },
        {
          question: 'Does the page say what happens to the token pasted into the box?',
          answer: 'It says something about the key and nothing about the token. The verification area states that the key you type never leaves your browser, which is a precise and useful claim about one field; no equivalent sentence covers the encoded string in the upper field, and no statement about server-side logging of decoded content is published. A key set chosen by URI will be fetched, so an inspection can reach a network address that came from the payload, and the same document carries product promotion plus consent copy allowing sharing with advertising partners. The conclusion is not that the string is being resold; it is that the page makes no promise to the contrary. A tool that states no transfer at all, and whose network panel stays empty while it runs, answers the policy question without requiring an inference.',
        },
        {
          question: 'When is one address per capability better than one famous debugger?',
          answer: 'Whenever the reading has to be recorded. An incident note, a ticket comment and an audit trail all want a link that means the same thing next month, and a shared debugger page means whatever its operator decides next quarter. A page per capability also keeps the artefact small: the token is parsed locally, no key set is fetched, and nothing about the session depends on a vendor library catalogue. There is a genuine counter-case, and it is the reason the site is worth having bookmarked: when you are learning what a claim means, comparing signing packages, or checking which library version introduced a flaw, the written material on that page saves hours that no decoder here attempts to replace.',
        },
        {
          question: 'Is the criticism here simply that a vendor writes the page?',
          answer: 'No, and the reverse is true: a company that sells identity has every reason to maintain a claims glossary, a library table with version warnings, and an algorithm list that has noticed post-quantum parameter sets, which is exactly why provider documentation points at the debugger instead of at a neutral parser. The observation is narrower than that. The same document promotes a platform, its consent text permits advertising-partner sharing, and its privacy sentence covers the key field alone. When the string in front of you is a live session token, the question is not whether the guide is trustworthy but whether the payload should be typed anywhere a vendor operates. A parser in your own tab, with an empty network panel while it runs, keeps the teaching and the guarantee in separate places.',
        },
      ],
    },
    ar: {
      deepDive: {
        heading: 'ما الذي يقدّمه jwt.io، وما لا يقوله صراحة',
        paragraphs: [
          'jwt.io هو المفكّك الذي يلصق فيه أغلب المهندسين التوكن أولاً. تقدّمه شركة Auth0، وسطر الحقوق يعود إلى Okta، والأداة تقوم بمهمة واحدة أمام عينيك: تقسيم JSON Web Token إلى ترويسة وحمولة وتوقيع، وعرض المطالب المُسجَّلة بشرح مبسّط، مع لوحة تحقّق تقبل سراً مشتركاً أو مفتاحاً عاماً. وحول هذه الأداة قائمة بمكتبات التوقيع والتحقّق، وعائلات الخوارزميات المذكورة في صفحة المكتبات تمتد من HMAC بأحجام SHA-256 و 384 و 512 إلى عائلات RSA و ECDSA و RSASSA-PSS ثم EdDSA ومقاسات ML-DSA، مع تنبيهات أقل إصدار مدعوم تربط إلى مقال Auth0 نفسه عن مكتبات التوكن المعطوبة.',
          'أما صورة الخصوصية أضيق من السمعة، والمقارنة العادلة يجب أن تقول ذلك. حقل التحقق ينصّ على أن المفتاح الذي تكتبه لا يغادر متصفحك — وهذا قول دقيق وخاصّ بذلك الحقل — لكن الصفحة لا تنشر جملة مكافئة تغطي بقية التبويب، ولا يوجد بيان بشأن تسجيل محتوى التوكنات. لا أحد يطلب تسجيل حساب، ولا سعر معلَن على الأداة، غير أن الصفحة تحمل ترويجاً لمنتجات Auth0، ونصّ الموافقة لديها يقول إن المعلومات الشخصية قد تُشارَك مع شركاء إعلان خارجيين، سواء عبر ملفات تعريف الارتباط أو بتزويد قوائم بعناوين عملاء محتملين. وهناك جانب شبكي داخل الميزة نفسها: اختيار مصدر JWKS بالعنوان يجعل الأداة تجلب ذلك المستند، ففحص توكن قد يطلق طلباً خارجياً إلى العنوان الذي لصقته.',
        ],
        bullets: [
          { label: 'من يشغّله', text: 'Auth0 تقدّم الأداة و Okta تحمل الحقوق، بينما المفكّك نفسه مجاني ولا يطلب حساباً.' },
          { label: 'ما تقوله الصفحة فعلاً', text: 'المفتاح المكتوب في لوحة التحقق لا يغادر متصفحك؛ لا يوجد نصّ أوسع يغطّي بقية التبويب.' },
          { label: 'مفاتيح بعيدة', text: 'لوحة التوقيع تقبل عنوان JWKS كما تقبل المفتاح الحرفي، فقد يلامس التحقّق الشبكة أثناء الفحص.' },
          { label: 'شرح المطالب', text: 'الissuer والsubject والaudience والexp تُعرض بلغة مفهومة، ولهذا تربطها أدلة التكامل.' },
          { label: 'فهرس المكتبات', text: 'مكتبات توقيع لكل لغة مع أقل إصدار، ومنها إدخالات معلَّمة كمؤرشفة للقراءة فقط وغير صيانة.' },
          { label: 'نموذج الدخل', text: 'لا تظهر شبكة إعلانات، لكن نصّ الموافقة يسمح بالمشاركة مع شركاء إعلانيين، وفي الصفحة لافتات ترويجية للمنتج الأم.' },
        ],
      },
      verdict: {
        heading: 'بين DevTol و jwt.io: متى تختار كل منهما',
        devtol: {
          lead: 'اختر DevTol عندما:',
          items: [
            'أنت داخل حادث تشغيلي على توكن حيّ وتريد صفراً من الطلبات الخارجية، بما فيها جلب مجموعة مفاتيح',
            'التوكن مجرد الخطوة الأولى، ونفس التبويب يحتاج البصمات والترميز والتنسيق وأعمال النصوص',
            'الحمولة شيء تمنع سياستك إرساله، وتريد هذا مكتوباً كسلوك افتراضي لا كحقل بعينه',
            'تحتاج رابطاً ثابتاً لكل قدرة تلصقه في تذكرة، بدل صفحة مشتركة واحدة',
          ],
        },
        competitor: {
          lead: 'اختر jwt.io عندما:',
          items: [
            'تريد قاموس المطالب المرجعي الذي تربط إليه أغلب وثائق مزوّدي الهوية',
            'تختار مكتبة توقيع وتحتاج حالتها وإصدارها الأدنى في جدول واحد',
            'فريقك يتبادل روابط توكنات ملصقة كأثر لمراجعة أمنية',
            'تريد تحقّقاً بمفتاح عام من نقطة JWKS منشورة بدون تركيب سلسلة الشهادات بنفسك',
          ],
        },
      },
      faqs: [
        {
          question: 'هل يرفع jwt.io التوكن الخاص بي؟',
          answer: 'الموقع يجيب عن هذا السؤال لجزء واحد من الواجهة: منطقة التحقق تنصّ على أن المفتاح الذي تُدخله لا يغادر متصفحك، وهو قول دقيق لكنه خاص بالمفتاح. لا توجد جملة منشورة تقول إن التوكن نفسه يبقى داخل التبويب، ولا بيان بشأن تسجيله في الخادم. DevTol يطرح الادّعاء الأوسع على أداته: السطر الذي تلصقه يُقسَّم ويُعرض داخل متصفحك ولا يُرسَل لأي مكان ليُحسَب. وإن كان التوكن من جلسة إنتاج، فهذا الفرق في صياغة الالتزام هو ما يستحق التحقق قبل اللصق.',
        },
        {
          question: 'هل يستطيع jwt.io التحقق من التوقيع بمفتاح عام؟',
          answer: 'نعم، وهذه أقوى زاوية في الأداة. لوحة التوقيع تقبل مفتاحاً عاماً بصيغة SPKI أو PKCS#1 أو شهادة X.509 أو JWK، وخيار JWKS يقبل المستند نفسه أو عنواناً يشير إليه. الجلب بالعنوان هو ما يجعل التحقق من مزوّد يدوّر مفاتيحه أمراً سهلاً، وهو أيضاً اللحظة التي يلامس فيها فحص التوكن الشبكة. DevTol يُبقي التحقق محلياً بالكامل، فالمزوّد الذي تفضّل ألا تتصل به من هذا الجهاز لا يُتصَل به لمجرد أنك أردت قراءة ترويسة.',
        },
        {
          question: 'هل استخدام jwt.io مجاني؟',
          answer: 'لا يوجد سعر على الأداة ولا بوابة تسجيل أمامها. أزرار الدعوة تتجه إلى إنشاء حساب مجاني في منصة الشركة التي تحيط بالأداة، لا إلى دفع مقابل فكّ التوكن. لذلك هذه المقارنة ليست مسألة مال — DevTol مجاني بنفس الطريقة ولا يطلب تسجيلاً — بل هي مسألة مسار البيانات، وسلوك جلب المفاتيح الخارجي، وحاجتك إلى مفكّك واحد أو مجموعة أدوات تحيط به.',
        },
        {
          question: 'لماذا لا تطابق قائمة الخوارزميات ما تعرضه ترويسة توكني؟',
          answer: 'لأن كل واحدة على صفحة أخرى. ترويسة التوكن المفكوك تُظهر الخوارزمية استُخدمت فعلاً للتوقيع، بينما العائلات المدعومة — HMAC و RSA و منحنيات ECDSA و RSASSA-PSS و EdDSA وأحجام ML-DSA — مذكورة في صفحة المكتبات. وهناك أيضاً يظهرحالة الصيانة، ومنها إدخالات معلَّمة كمؤرشفة لا تُصان. القراءة العملية: jwt.io مكان ممتاز لاختيار مكتبة، وضعيف كدليل على أن تلك المكتبة ما زالت محدَّثة.',
        },
        {
          question: 'هل يفكّ DevTol الـ JWT بنفس الطريقة؟',
          answer: 'يفصل الأقسام الثلاثة نفسها ويضيف السياق الذي تحتاجه جلسة تنقيح. يعرض القارئ الترويسة والحمولة والتوقيع منفصلة، ويحوّل الطوابع الزمنية إلى تواريخ مقروءة، ويجاور مولّدات البصمات والأدوات الترميزية والتنسيقية التي يقتضيها بقية العمل في التبويب نفسه، برابط ثابت تلصقه في ملاحظتك. وهو أضيق عمداً من صفحة الشركة: لا فهرس مكتبات، ولا مقال شرح للمطالب، ولا طريق إلى مجموعة مفاتيح بعيدة، لأن الغاية قراءة توكن لا اختيار تطبيق.',
        },
      ],
    },
  },
  'vs/jsonlint': {
    en: {
      deepDive: {
        heading: 'What JSONLint is today, and the two mechanics that decide this matchup',
        paragraphs: [
          'JSONLint calls itself the free online validator, formatter and beautifier for JSON, and the copy on the page is unusually candid about the grammar it enforces: keys wrapped in double quotes, no comma after the final member, the literals true, false and null in lower case, numbers written without a leading zero, and the plain admission that dates have no adequate representation of their own. Its failure messages are the vocabulary of a classic parser, so an extra brace produces Expecting \'STRING\' and the page shows both shapes that trigger it, an object ending in a comma and an array that does. Underneath, validation is powered by an open-source package the maintainers name in the credits, described as a single-pass engine that reports every error and warning together rather than quitting at the first one, and installable from the registry into your own build.',
          'Two mechanics settle most of the argument. The first is how a document may arrive without being pasted: the tips on the page tell you to hand it a link and it will scrape that address for JSON, and separately to pass the content itself in a query parameter so the document becomes part of the URL you are sharing. Those are features, and both carry weight — one is a fetch performed by their side of the wire, the other places your payload where browser history, proxies and server access logs are in the habit of keeping strings. The second is that this is a funded website: the layout reserves two advertising zones from a sponsor network plus a native placement that loads on a delay, a third-party analytics beacon fires from the head, and the same header sells a browser extension and a Mac application. None of that is improper, but it distinguishes the experience from an ad-free utility that works with the network switched off.',
          'What the credits and the package registry make unusually clear is that the website is a front end, not an engine. The validator that answers in the browser is published as an installable library, described by its own maintainers as a single-pass implementation that reports every error and warning together instead of halting at the first, and the site names that dependency rather than hiding it. A team can therefore do the sensible thing and put the same grammar inside continuous integration, where a pull request fails on diagnostics a developer already saw locally. Everything else is packaging around that core: a repair route for dialect drift, converters that push a structure into a spreadsheet or a set of statements, learning pages long enough to rank on their own, and small reference datasets. The commercial layer sits beside it, two reserved sponsor zones, a native unit that loads late, an analytics beacon, an extension and a Mac application, which is simply what a free, funded reference site looks like. The comparison turns on one habit: whether pasting a payload into that page is a decision you would be comfortable defending in an incident report.',
          'The grammar the page prints is the most useful part of it, because it is quoted rather than inferred: keys wrapped in double quotes, no comma after the final member, the literals true, false and null only in lower case, numbers written without a leading zero, and the frank admission that dates have no adequate representation of their own. The failure vocabulary is classic parser output, so a stray brace produces the message Expecting STRING, and the page illustrates both triggers, an object that ends in a comma and an array that does. A tip on the same page warns that text carrying only line-feed breaks may be declared valid erroneously when pasted on Windows, because the parser can be expecting a carriage return as well, which is a specific, odd concession that tells you the engine is a hand-written grammar rather than a thin wrapper. Maintenance is credited by name, with Todd Garland listed, Douglas Crockford thanked for JSON and JS Lint, and Zach Carter credited for the pure-JavaScript parser that served the site for years. Hosting and monetisation are visible in the same document: sponsor placements, a native unit that loads late, an analytics beacon, and an extension and a Mac application sold in the header.',
        ],
        bullets: [
          { label: 'Who stands behind it', text: 'The credits name Todd Garland as maintainer, thank Douglas Crockford for JSON and JS Lint, and credit Zach Carter for the original pure-JavaScript parser that served the site for years.' },
          { label: 'The engine is a package', text: 'Validation runs on an open-source single-pass library published for installation from the registry, so a team can fail a build on the same diagnostics the website shows.' },
          { label: 'Two ways in that are not a paste', text: 'A URL parameter makes the service retrieve a document, and a content parameter places the JSON itself in the page address, which the page documents as a convenience.' },
          { label: 'A newline caveat, in their words', text: 'The page warns that text carrying only line-feed breaks may be declared valid erroneously when pasted on Windows, because the parser may be expecting a carriage return too.' },
          { label: 'A wide shelf around the validator', text: 'Format, repair, minify, compare, path query, schema validation, tree viewer and converters aimed at spreadsheets, SQL, YAML, XML and programming languages all hang off one navigation bar.' },
          { label: 'Reading material and sample data', text: 'The site publishes long guides on syntax, parse errors, JSON Lines and JSON versus XML, plus small datasets such as status codes, file extensions and configuration templates.' },
          { label: 'The same grammar you can install', text: 'Because validation is a published package, the diagnostics in the browser and the diagnostics in a build step can be identical, which is a genuine engineering advantage over a bespoke checker written for one site.' },
          { label: 'Reference material with weight', text: 'Guides on syntax, parse errors, JSON Lines and the comparison against markup formats, plus small datasets such as status codes and file extensions, are the reason the domain is hard to displace.' },
          { label: 'A grammar quoted, not inferred', text: 'Double-quoted keys, no trailing comma, lower-case literals, no leading zero in numbers, and an explicit note that dates have no native representation: the page states the rules it enforces, which is more than most validators say.' },
        ],
      },
      verdict: {
        heading: 'Choosing between DevTol and JSONLint',
        devtol: {
          lead: 'Reach for DevTol when:',
          items: [
            'the blob is a session token, an internal settings dump or a customer export that has no business landing on a page with sponsor placements',
            'you keep several formats open at once and want them readable tomorrow on a machine with no connection',
            'the payload is large enough that one pass through a parser in your own tab is quicker than a round trip',
            'you want the answer above the fold, with no ad slot waiting to shift the layout while you scroll',
          ],
        },
        competitor: {
          lead: 'Reach for JSONLint when:',
          items: [
            'you want the exact grammar that will later run in continuous integration, because the same engine is published as a package',
            'a public endpoint must be checked and its scrape-by-link route saves you downloading and re-uploading anything',
            'the real job is transformation, and turning the structure into rows for a spreadsheet or statements for a database is quicker than scripting it',
            'you are teaching the format itself and want the long explanations and sample files that sit beside the editor',
          ],
        },
      },
      faqs: [
        {
          question: 'Does JSONLint put my document somewhere I did not intend?',
          answer: 'Only along the routes the page itself advertises. Typing or pasting feeds the parser in the editor. Passing a link makes their service retrieve that address before checking it, which the tips present as a convenience. Putting the content into the query string means the document now travels inside a URL, and URLs are the one place browsers, proxies and web servers routinely log. If none of that suits the material in front of you, a validator confined to the tab removes the question entirely.',
        },
        {
          question: 'Why does it reject a file my editor is happy with?',
          answer: 'Because most files that look like JSON are a dialect of it. A configuration with explanatory comments, a trailing comma left by a friendly formatter, or an unquoted key is valid to many editors and invalid to the strict grammar this site enforces, and the error text will point at a position instead of naming the dialect. The site has a repair route for exactly this mess, and knowing the difference between the interchange format and JSON-with-comments is the faster fix.',
        },
        {
          question: 'Is there a paid tier, an account or a wall?',
          answer: 'The validator is described on the page as free, and nothing in the navigation asks you to register before using the editor. The commercial layer sits elsewhere: the header offers a browser extension and a Mac application, and the body reserves advertising positions from a sponsor network. So this is not a metered product where a counter runs out; it is a free service that pays for itself with placements and companion apps, which is a different trade to evaluate.',
        },
        {
          question: 'What should a team standardise on?',
          answer: 'Two answers can live together. If the goal is a check that fails a pipeline, install the open-source engine the site runs on and put it in the build, so a developer sees the same diagnostic locally that the merge job will produce. If the goal is a place to look at an unfamiliar payload quickly, an installed command-line step or a browser tab that keeps its work inside the machine both avoid the traffic that an online editor may generate. Standardising on a page that shows adverts is the option that needs the most explaining later.',
        },
        {
          question: 'Does it go beyond checking syntax?',
          answer: 'Well beyond, and that breadth is its strongest card. Around the validator sit pretty printing, minification, comparison between two documents, a path query, schema validation, a tree view, size analysis, and a set of converters aimed at tabular files, databases, markup formats and generated code in several programming languages. DevTol covers the same territory with separate pages, each with its own address, which suits pasting a link into a ticket; JSONLint keeps it in one workspace, which suits exploring a document from several angles at once.',
        },
        {
          question: 'Is an advert-supported validator a security problem?',
          answer: 'It is a data-path question, not a moral one. Adverts and analytics do not read the editor contents; what matters is the traffic the page generates around them, and this site publishes two routes that move your document: retrieving a link you supply, and accepting the payload as a query parameter so the content becomes part of the address. Browsers, proxies and servers log addresses as a matter of course. For a public sample the convenience is worth it. For a customer export, the cleaner answer is a check that runs entirely inside the tab, plus a build step that runs the same library with no network in the picture.',
        },
        {
          question: 'Could a team install what the site uses and skip the website entirely?',
          answer: 'For the engine, yes, and that is the most actionable fact on the page. Validation is powered by an open-source package published for installation from the registry and described by its authors as single-pass, reporting every error and warning together instead of stopping at the first, so a build step and a browser tab can disagree about nothing. What the package does not include is the shelf around it: repair for dialect drift, minification, comparison of two documents, path queries, schema checks, tree views, size analysis and the converters into tabular, markup and code shapes. DevTol supplies that shelf as separate pages that run in the tab; an installed library supplies determinism inside a pipeline. Most teams end up with both, and the one wrong choice is treating a browser page as the authority for what continuous integration rejects.',
        },
      ],
    },
    ar: {
      deepDive: {
        heading: 'ما الذي يقدّمه JSONLint الآن، وما الذي يحسم المقارنة معه',
        paragraphs: [
          'يصف JSONLint نفسه بأنه المدقّق المجاني عبر الإنترنت لصيغة JSON والمنسّق والمجمّل لها، ونصّ الصفحة صادق بشكل غير معتاد في القواعد التي يفرضها: المفاتيح بين قوسين اقتباسيين مزدوجين، ولا فاصلة بعد العنصر الأخير، والحروف true و false و null بأحرف صغيرة، والأرقام بلا صفر بادئ، مع إقرار صريح بأن التواريخ لا تمثّل تمثيلاً لائقاً في هذه الصيغة. ورسائل الخطأ عندهم معجم محلل كلاسيكي: فاصلة زائدة تُنتج Expecting \'STRING\'، والصفحة تعرض الشكلين اللذين يسببانها، كائن ينتهي بفاصلة ومصفوفة تنتهي بفاصلة. وفي الباطن يعمل التدقيق على حزمة مفتوحة المصدر يذكرها صفحة الأمانة، وتوصف بأنها محرك أحادي المرور يُبلّغ عن كل الأخطاء والتحذيرات دفعة واحدة بدل أن يتوقف عند أولها، ويمكن تنزيلها من المستودع إلى مشروعك.',
          'هناك آليتان تحسمان أغلب النقاش. الأولى هي كيف يصل المستند دون لصق: النصائح المنشورة تقول أعطينا رابطاً وسنستجلب منه JSON، وتقول أيضاً مرّر المحتوى نفسه في معامل الاستعلام ليصير جزءاً من العنوان الذي تشاركه. هاتان ميزتان، وكلتاهما له كلفة: الأولى طلب تنفيذي من ناحيتهم، والثانية تضع حمولتك في المكان الذي اعتادت المتصفحات والوسطاء وسجلات الخوادم الاحتفاظ بنصوصه. الثانية أن الموقع مشروع تجاري: التصميم يخصص موضعين إعلانيين من شبكة رعاة بالإضافة إلى موضع أصلي يُحمّل بتأخير، ووسم تحليلات طرف ثالث ينطلق من رأس الصفحة، وفي نفس الشريط تطبيق للامتداد وتطبيق لـ macOS. لا شيء في هذا معيب، لكنه يجعل التجربة مختلفة عن أداة بلا إعلانات تعمل والشبكة مطفأة.',
        ],
        bullets: [
          { label: 'من يقف خلفه', text: 'صفحة الأمانة تذكر Todd Garland مسؤولاً عن الصيانة، وتشكر Douglas Crockford على JSON و JS Lint، وتنسب المحلّل الأصلي المكتوب بـ JavaScript خالصاً إلى Zach Carter، وهو الذي خدم الموقع سنوات.' },
          { label: 'المحرك حزمة قابلة للتركيب', text: 'التدقيق يعمل على مكتبة مفتوحة المصدر أحادية المرور يمكن تنزيلها من المستودع، فيستطيع الفريق أن يفشل البناء على نفس التشخيصات التي يعرضها الموقع.' },
          { label: 'طريقان للدخول ليسا اللصق', text: 'معامل الرابط يجعل الخدمة تجلب مستنداً، ومعامل المحتوى يضع JSON نفسه داخل عنوان الصفحة، وكلاهما موثّق في الصفحة على أنه تسهيل.' },
          { label: 'تحذير عن فواصل الأسطر، من كلامهم', text: 'تنصّ الصفحة على أن نصاً لا يحمل غير حرف السطر قد يُعلن صحيحاً بالخطأ عند اللصق على Windows، لأن المحلّل قد يكون متوقّعاً حرف العودة أيضاً.' },
          { label: 'مكتبة واسعة حول المدقّق', text: ' التنسيق والإصلاح والتقليص والمقارنة واستعلام المسار وتدقيق المخطط وعرض الشجرة وحاسبة الحجم ومحوّلات إلى الجداول وقواعد البيانات ولغات البرمجة كلها تحت شريط تنقّل واحد.' },
          { label: 'قراءات وبيانات جاهزة', text: 'ينشر الموقع شروحاً مطوّلة عن الصيغة وأخطاء التحليل و JSON Lines ومقارنة JSON بـ XML، إضافة إلى مصغّرات جاهزة مثل رموز الحالة وامتدادات الملفات وقوالب الإعداد.' },
        ],
      },
      verdict: {
        heading: 'بين DevTol و JSONLint: أيهما للمهمة',
        devtol: {
          lead: 'اختر DevTol عندما:',
          items: [
            'الحزمة جلسة توكن أو تفريغ إعدادات داخلي أو تصدير عملاء لا يجوز أن يظهر على صفحة فيها مساحات رعاة',
            'تفتح أكثر من صيغة في وقت واحد وتريد قراءتها غداً على جهاز لا اتصال لديه',
            'الحجم كبير ومرور واحد عبر محلّل داخل تبويبك أسرع من رحلة ذهاب وعودة إلى الشبكة',
            'تريد النتيجة فوق الطيّة، بلا موضع إعلاني ينتظر ليزحزح التصميم أثناء التمرير',
          ],
        },
        competitor: {
          lead: 'اختر JSONLint عندما:',
          items: [
            'تحتاج القواعد نفسها التي ستعمل لاحقاً في خطّ التسليم، لأن المحرك منشور كحزمة',
            'إن كنت تفحص نقطة نهاية عامة، فطريقة الاستجلاب بالرابط توفّر عليك التنزيل وإعادة الرفع',
            'المطلوب تحويلاً لا تدقيقاً: تحويل البنية إلى صفوف جدول أو عبارات قاعدة بيانات أسرع من كتابة سكربت',
            'تُعلّم أحداً الصيغة نفسها وتريد الشروح الطويلة والعيّنات الجاهزة الملاصقة للمحرّر',
          ],
        },
      },
      faqs: [
        {
          question: 'هل يرسل JSONLint مستندي إلى مكان لا أقصده؟',
          answer: 'في الحدود التي تعلنها الصفحة نفسها. الكتابة أو اللصق يمرّان على المحلّل داخل المحرّر، وومنحهم رابطاً يجعل خدمتهم تجلبه قبل تدقيقه، وهو ما تسمّيه صفحة الأدوات تسهيلة. أما تمرير المحتوى في معامل الاستعلام فيعني أن المستند صار داخل عنوان تشاركه، والعنوان هو المكان الذي تسجّله المتصفحات والوسطاء وسجلات الخوادم عادة. وإن كان شيء من هذا لا يناسب المادة التي أمامك، فمدقّق محصور في التبويب يلغي السؤال من أصله.',
        },
        {
          question: 'لماذا يُرفض ملف أظنّه صحيحاً؟',
          answer: 'لأن كثيراً مما يُظنّ JSON ليس إلا لهجة منه. ملف إعداد بتعليقات توضيحية، أو فاصلة أخيرة تركها منسّق ودود، أو مفتاح بلا اقتباس — كلها سليم لدى كثير من المحرّرات وسقيم لدى القواعد الصارمة التي يفرضها هذا الموقع، ورسالة الخطأ تشير إلى موضع ولا تسمّي اللهجة. وفي الموقع نفسه أداة إصلاح لهذا الخلط بالتحديد، ومعرفة الفرق بين JSON الخالص و JSON المعلّق بالتعليقات هي الإصلاح الأسرع.',
        },
        {
          question: 'هل فيه مدفوع أو حساب أو جدار؟',
          answer: 'المدقّق موصوف في الصفحة بالمجاني، ولا شيء في شريط التنقّل يطلب تسجيلاً قبل استعمال المحرّر. الطبقة التجارية موضوعة في مكان آخر: الشريط يعرض امتداداً للمتصفح وتطبيقاً لـ macOS، والجسم يخصّص مواضع إعلانات من شبكة رعاة. إذن ليست مسألة عدّاد ينفد، بل خدمة مجانية تدفع تكلفتها من المواضع الإعلانية والتطبيقات المرافقة، وهذه مقايضة مختلفة تُقيَّم على حدة.',
        },
        {
          question: 'بماذا يتفق الفريق؟',
          answer: 'جوابان يعيشان معاً. إن كان الهدف فحصاً يُفشل خطّ التسليم، فثبّت المحرك مفتوح المصدر الذي يقوم عليه الموقع وضعه في البناء، ليرى المطوّر التشخيص المحلي نفسه الذي ستنتجه مهمة الدمج. وإن كان الهدف نظرة سريعة على حزمة غير مألوفة، فسطر أوامر مثبّت، أو تبويب يُبقي عمله داخل الجهاز، يتجنّب المرور الذي قد يحدث على محرّر على الإنترنت. أما الاتفاق على صفحة تعرض إعلانات فهو الخيار الذي يحتاج أكبر تبرير لاحقاً.',
        },
        {
          question: 'هل يتوقف عند فحص النحو؟',
          answer: 'يتجاوزه كثيراً، وهذا الاتساع أقوى أوراقه. حول المدقّق تجلس الطباعة الجميلة والتقليص والمقارنة بين مستندين واستعلام المسار وتدقيق المخطط وعرض الشجرة وحاسبة الحجم، ومجموعة محوّلات تستهدف الجداول وقواعد البيانات وصيغ الوسوم والشيفرة المولّدة بعدة لغات. DevTol يغطي المساحة نفسها بصفحات منفصلة، لكل واحدة عنوان، وهو ما يناسب لصق رابط في تذكرة؛ و JSONLint يجمعها في مساحة عمل واحدة، وهو ما يناسب النظرة من زوايا متعددة على مستند واحد.',
        },
      ],
    },
  },
  'vs/regex101': {
    en: {
      deepDive: {
        heading: 'Ten engines behind one page, and the buttons that say Pro',
        paragraphs: [
          'Regex101 sells itself as an online tester, builder, converter and debugger, and the breadth is the product. The flavour selector names ten engines on the page you land on: PCRE2 for PHP, JavaScript, Python, Golang, Java, .NET, Rust, POSIX ERE, POSIX BRE for grep and sed, and a legacy PCRE. Around the pattern field sit four modes — matching, substitution, extraction and unit tests — and a rail of tools: a debugger that traces how a match was found, a railroad diagram, a converter between dialects, a benchmark runner and a formatter. Explanations are token by token, groups and quantifiers included, matches export as plain text, CSV, JSON or newline-delimited JSON, and a quick-reference panel lists the tokens people forget.',
          'What is interesting for a comparison is how much the delivered page reveals about its own economics. Several of those tools carry a Pro suffix in the interface, an upgrade control offers Pro and Enterprise, and the state bundled with the application labels an ordinary visitor as free with a seven-day trial available. The same configuration prints numbers a browser-only tester never has to think about: an execution ceiling of two seconds for a pattern run, a benchmark measured over ten seconds, and static analysis for catastrophic backtracking switched on from low severity upward. It also sets the default mode for a saved entry to public, and disables the assistant for people who are not signed in, with usage counted per day and per month. That is a serious tool with a business model attached, and the honest way to read it is that saving, publishing and asking the assistant are actions with remote consequences, unlike typing a pattern into a field.',
          'What makes the site hard to replace is that it treats an expression as an object with a lifecycle. A pattern can be matched, substituted, extracted and exported as unit tests in one workspace; a debugger replays the search so you can watch the engine back out of a quantifier; a railroad diagram turns an unreadable line into a picture a colleague can argue with; a converter moves syntax between dialects; a benchmark measures cost; and a static audit reports catastrophic backtracking from a low severity upward, with the shipped configuration printing an execution ceiling of two seconds and a benchmark window of ten. Those are engineering affordances, and they are also why the interface is heavy. Explanations arrive token by token, exports arrive as plain text, CSV, JSON or line-delimited JSON, and a saved entry defaults to public, which is the first setting to change before storing anything. The commercial boundary is drawn in the interface rather than in a pricing table: several tools carry a Pro suffix, an upgrade control offers Pro and Enterprise, the assistant is restricted to signed-in accounts with usage counted by day and by month, and no figure at all is printed on the page.',
          'Enumerate the selectors and the scope stops looking like one text box. The flavour list names PCRE2 for PHP, JavaScript, Python, Golang, Java, .NET, Rust, POSIX ERE, POSIX BRE for grep and sed, and a legacy PCRE, so a single expression can be watched under ten engines; the mode list offers matching, substitution, extraction and unit tests; and the tool rail holds a debugger, a railroad diagram exportable as SVG or PNG, a converter between dialects, a benchmark runner and a formatter, several of them carrying a Pro suffix in the interface. The community library is submitted by users and moderated, and there is a quiz, which is how the site doubles as a teaching resource. On the account side, the state bundled with the application classifies an anonymous visitor as free with a seven-day trial available, sets the save mode to public, restricts the assistant to signed-in accounts, counts assistant usage by day and by month, caps one execution at two seconds, and prints no price anywhere on the page. The operator appears in the site data as a limited liability company registered as regex101 ApS. None of this is hidden; it is simply the contract, published in the interface for anyone who reads it.',
        ],
        bullets: [
          { label: 'Engine coverage', text: 'Ten flavours are named on the page, from PCRE2 and JavaScript to Java, .NET, Rust and the two POSIX dialects that grep and sed actually speak.' },
          { label: 'Learning aids', text: 'Token-level explanation, an interactive railroad diagram that exports as vector or raster art, and a debugger that walks the backtracking that produced a match.' },
          { label: 'Engineering aids', text: 'Generated unit tests, a text pipeline for extraction and substitution, benchmarks, and a ReDoS audit that scores a pattern before you ship it.' },
          { label: 'Output shapes', text: 'Matches export to plain text, CSV, JSON or JSON Lines, which is what makes the site usable as a one-off extraction desk rather than a toy.' },
          { label: 'Defaults that matter', text: 'The shipped settings mark a saved entry as public, give the AI assistant only to signed-in accounts, and cap a single pattern execution at two seconds.' },
          { label: 'Community and account', text: 'There is a user-submitted library with moderation, a quiz, and tiers named Pro and Enterprise above the free class the page assigns to an anonymous visitor.' },
          { label: 'A lifecycle, not a field', text: 'Authoring, explaining, debugging, diagramming, benchmarking, testing and exporting are one product here, which is precisely what a single-purpose box for one short string is not.' },
          { label: 'Defaults to change first', text: 'The shipped state marks a saved pattern public, restricts the assistant to accounts, and caps one execution at two seconds; the first two are privacy settings, and the third turns a bad quantifier into an error rather than a hung tab.' },
          { label: 'Ten engines, one document', text: 'Because the flavour is a selector rather than a separate site, an expression can be proven against the engine that will actually run it, which is the correct answer to a question a single-dialect box cannot ask.' },
        ],
      },
      verdict: {
        heading: 'Choosing between DevTol and Regex101',
        devtol: {
          lead: 'Reach for DevTol when:',
          items: [
            'the task is one pattern against one short string, and you want the answer in a field you copy rather than a workspace to learn',
            'you are composing the expression on a phone, where five side panels are not a usable layout',
            'the regex is derived from something confidential and you would rather nothing be saved, shared or counted',
            'the surrounding work is JSON, base64, hashing or identifiers, and a tab per job keeps the ticket readable',
          ],
        },
        competitor: {
          lead: 'Reach for Regex101 when:',
          items: [
            'portability is the point: the pattern must behave the same in PHP, Go, Rust, Java and grep, and dialect conversion is a feature',
            'a pattern matched when it should not, and only a backtracking trace will show why',
            'you are inheriting someone else\'s monster and want an explanation of every token plus a diagram to argue from',
            'the expression needs tests and a performance figure before it goes into a hot loop',
          ],
        },
      },
      faqs: [
        {
          question: 'Do my patterns and test data leave the browser?',
          answer: 'Some actions plainly do, and the page is not coy about which. Saving an entry, publishing to the community library and using the assistant are account features, and the configuration the site ships marks saving as public by default and refuses the assistant to anonymous visitors. Typing a pattern and a string into the editor is a different matter — that is what the browser is for. If your input is a production payload rather than a synthetic example, the safe reading is to keep the testing local and use the heavyweight analysis deliberately.',
        },
        {
          question: 'Why does the page say Pro on half the buttons?',
          answer: 'Because the site is run as a company — the licence data embedded in the page names a limited company behind it — and it splits features by plan. Diagram, converter, benchmark and format controls arrive with a Pro marker, the header offers Pro and Enterprise, and an anonymous session is labelled free with a seven-day trial. No price appears on that page, so the cost has to be read where they publish it rather than guessed.',
        },
        {
          question: 'Is a two-second execution limit a real constraint?',
          answer: 'It is the number shipped in the application settings, and it exists because a nested quantifier over long input can consume a browser happily for minutes. That ceiling, combined with an analysis pass for catastrophic backtracking that is switched on from low severity, is the difference between a tester that protects you and one that hangs the tab. When you hit it, the fix is almost never a longer timeout: it is rewriting the pattern so it cannot branch exponentially.',
        },
        {
          question: 'Which engine should I actually choose?',
          answer: 'The one your code will run, not the one that feels familiar. POSIX ERE and BRE have no look-around at all, so a pattern you wrote in JavaScript will simply not parse in grep; .NET and PCRE2 disagree about how repetition and captures behave; and a flavour that supports atomic groups may let you express something the others cannot. A single-engine tester quietly teaches you a language that breaks the moment it is pasted into your runtime.',
        },
        {
          question: 'Does it belong in the same category as DevTol?',
          answer: 'Overlapping, not identical. Regex101 is one deep instrument: ten engines, explanations, tests, benchmarks and a library, aimed at someone living inside a hard pattern. DevTol is a shelf of shallow, fast ones, each with its own address, aimed at whoever wants the answer and then wants to move on. Plenty of engineers keep both, and the honest advice is to paste a production string into neither.',
        },
        {
          question: 'Does the two-second ceiling make the site unusable for real input?',
          answer: 'It makes it honest. A nested quantifier against a long string can search a combinatorial space, and a tab that hangs is worse than a run that fails, so the shipped configuration ends the attempt and reports why; the ten-second benchmark window and the backtracking audit from low severity upward exist for the same reason. If an expression legitimately needs longer, the page is telling you something about the expression rather than about your patience. For a quick check against a short string, all that machinery is absent here, which answers in a field you copy, keeps nothing on a server, and offers no equivalent of a substitution preview, a diagram or a generated test file.',
        },
        {
          question: 'Is the free class enough, or is an upgrade inevitable?',
          answer: 'Everything needed to author and prove an expression lives in the free class: ten engines, token-level explanation, match lists, substitution, extraction, generated unit tests, export as plain text, CSV, JSON or line-delimited JSON, and the community library. The Pro suffix appears on the diagram, the converter, the benchmark and the formatter, so a team that spends its week refactoring other people expressions will feel the wall, and a trial of seven days is offered against a state that labels an anonymous visitor free. What is not offered anywhere on the page is a figure: the cost arrives only in the upgrade dialog, so any budget quoted elsewhere is a guess. There is no unlock path in DevTol to compare against, because there is nothing gated: the box, the replacement preview and the copied result are the whole product, and a diagram or a benchmark is simply not what a shelf of short tools promises.',
        },
      ],
    },
    ar: {
      deepDive: {
        heading: 'عشرة محركات في صفحة واحدة، وأزرار مكتوب عليها Pro',
        paragraphs: [
          'يسوّق Regex101 نفسه مختبِراً وبانياً ومحوّلاً ومنقّحاً للتعبيرات النمطية عبر الإنترنت، والاتساع هو المنتج بعينه. قائمة المحركات في الصفحة الأولى عشرة أسماء بصيغتها الإنجليزية: PCRE2 لـ PHP و JavaScript و Python و Golang و Java و .NET و Rust و POSIX ERE و POSIX BRE الذي تتكلّم به grep و sed، وأخيراً PCRE القديم. حول حقل النمط أربعة أوضاع — مطابقة واستبدال واستخراج واختبارات وحدة — ومصفّ أدوات: منقّح يمشي بك داخل كيفية العثور على المطابقة، ومخطط سكك حديدي، ومحوّل بين اللهجات، ومشغّل قياس أداء، ومنسّق. والشروح رمز برمز تشمل المجموعات والمكرّرات، والمخرجات تُصدَّر نصاً أو CSV أو JSON أو JSON أسطرياً، ولوحة مرجع سريعة تسرد الرموز التي ينساها الناس.',
          'وما يهمّ في هذه المقارنة هو مقدار ما تكشفه الصفحة نفسها عن اقتصادها. بعض هذه الأدوات تحمل لاحقة Pro داخل الواجهة، وزر الترقية يعرض Pro و Enterprise، والحالة المضمّنة مع التطبيق تصف الزائر العادي بالمجاني مع تجربة سبعة أيام. ونفس الإعداد يطبع أرقاماً لا يضطر مختبِر يعمل بالمتصفح وحده إلى التفكير فيها: حدّ تنفيذ ثانيتان للنمط الواحد، وقياس أداء يُجرى على عشر ثوان، وفحص ثابت للعودة الكارثية مفعّل من شدة منخفضة وما فوق. ويجعل كذلك الوضع الافتراضي لأي مدخل محفوظ عاماً، ويمنع المساعد الذكي عمن ليس داخل حساب، مع عدّ الاستخدام باليوم وبالشهر. تلك أداة جدّية عليها نموذج عمل، وقراءتها الأمينة هي أن الحفظ والنشر والسؤال إلى المساعد أفعال لها أثر خارج الجهاز، بعكس كتابة نمط في حقل.',
        ],
        bullets: [
          { label: 'تغطية المحركات', text: 'عشر لهجات بأسمائها في الصفحة، من PCRE2 و JavaScript إلى Java و .NET و Rust و لهجتي POSIX اللتين تنفّذهما grep و sed فعلاً.' },
          { label: 'أدوات التعلم', text: 'شرح على مستوى الرمز، ومخطط سككي تفاعلي يُصدَّر كصورة متجهية أو نقطية، ومنقّح يمشي بك داخل رحلة البحث التي أنتجت المطابقة.' },
          { label: 'أدوات الهندسة', text: 'اختبارات وحدة مولّدة، ومسار نص للاستخراج والاستبدال، وقياس أداء، وفحص ReDoS يقيّم النمط قبل نشره.' },
          { label: 'أشكال المخرج', text: 'المطابقات تخرج نصاً أو CSV أو JSON أو JSON سطرياً، وهذا ما يجعل الموقع صالحاً كطاولة استخراج لمرة واحدة لا كمجرّب لعبة.' },
          { label: 'قيم افتراضية تعني شيئاً', text: 'الإعداد المرفق يجعل المحفوظ عاماً، ولا يعطي المساعد إلا للحسابات، ويحدّ تنفيذ النمط الواحد بثانيتين.' },
          { label: 'المجتمع والحساب', text: 'فيه مكتبة يملؤها المستخدمون ولها تعديل، واختبار مهارة، وفوق ذلك طبقتان اسمهما Pro و Enterprise، بينما يُصنَّف الزائر المجهول بالمجاني.' },
        ],
      },
      verdict: {
        heading: 'بين DevTol و Regex101: متى تلجأ لكل منهما',
        devtol: {
          lead: 'اختر DevTol عندما:',
          items: [
            'إن كان المطلوب نمطاً واحداً على سطر قصير، وتريد النتيجة في حقل تنسخه لا في مساحة عمل تتعلّمها',
            'تكتب التعبير من هاتف، حيث خمسة ألواح جانبية ليست تخطيطاً يستعمل بعشر أصابع',
            'النمط مشتق من مادة سرّية، وتفضّل ألّا يُحفظ شيء ولا يُنشر ولا يُعَدّ',
            'العمل المحيط هو JSON و base64 والبصمات والمعرّفات، وتبويب لكل مهمة يُبقي التذكرة مقروءة',
          ],
        },
        competitor: {
          lead: 'اختر Regex101 عندما:',
          items: [
            'الانتقال بين البيئات هو الغاية: النمط لا بد أن يتصرّف واحداً في PHP و Go و Rust و Java و grep، والتحويل بين اللهجات ميزة جاهزة',
            'النمط طابق في موضع لم تتوقّعه، ولا يشرح ذلك سوى تتبّع للعودة الخلفية',
            'ورثت وحشاً من غيرك وتريد شرحاً لكل رمز ومخطّطاً تستند إليه في النقاش',
            'التعبير يحتاج اختبارات ورقم أداء قبل أن يدخل حلقة ساخنة في شيفرتك',
          ],
        },
      },
      faqs: [
        {
          question: 'هل تخرج أنماطي وبيانات اختباري من المتصفح؟',
          answer: 'بعض الأفعال تخرج من المتصفح بوضوح، والصفحة نفسها لا تُخفي أيها. حفظ المدخل، والنشر إلى مكتبة المجتمع، واستعمال المساعد كلها ميزات حساب، والإعداد المرفق يجعل الحفظ عاماً افتراضياً ويحرم المجهول من المساعد. أما كتابة نمط وسطر في المحرّر فمسألة أخرى، لأن هذا هو عمل المتصفح. وإن كانت مداخلاتك حمولة إنتاج حقيقية لا مثالاً مؤلّفاً، فالأمانة في القراءة أن تجعل الاختبار محلياً وتستعمل التحليل الثقيل عن قصد.',
        },
        {
          question: 'لماذا كُتب Pro على نصف الأزرار؟',
          answer: 'لأن الموقع تديره شركة — ذكرت بيانات الترخيص المضمّنة في الصفحة شركةً محدودة المسؤولية خلفها — وهو يقسّم الميزات على الخطط. المخطط والمحوّل وقياس الأداء والتنسيق تأتي بعلامة Pro، والشريط يعرض Pro و Enterprise، وجلسة بلا تسجيل تُوصف بالمجانية مع تجربة سبعة أيام. ولا يظهر أي سعر في تلك الصفحة، فالثمن يُقرأ من المكان الذي ينشره صاحبه لا من التخمين.',
        },
        {
          question: 'هل حدّ الثانيتين قيد حقيقي؟',
          answer: 'هو الرقم المرفق مع إعدادات التطبيق، ووجوده لأن مكرّراً متداخلاً على مدخل طويل يستطيع أن يجمّد متصفّحك دقائق طويلة. هذا السقف، مع فحص للعودة الكارثية مفعّل من الشدة المنخفضة، هو الفرق بين مختبِر يحميك وآخر يعلّق التبويب. وحين تصطدم به فالإصلاح نادراً ما يكون مهلة أطول، بل إعادة كتابة النمط بحيث لا يتفرّع تتابعياً.',
        },
        {
          question: 'أي محرك أختار فعلاً؟',
          answer: 'المحرك الذي سيشغّل شيفرتك، لا الذي تألفه يدك. لهجتا POSIX خاليتان تماماً من العودة الخلفية، فما كتبته في JavaScript لن يُقرأ في grep أصلاً؛ و .NET و PCRE2 يختلفان في سلوك التكرار والمجموعات الملتقطة؛ ولهجة تدعم المجموعات الذرّية قد تسمح لك بتعبير تعجز عنه البقية. ومختبِر بمحرك واحد يعلّمك بصمت لغة تنكسر لحظة لصقها في بيئتك.',
        },
        {
          question: 'هل هو في نفس فئة DevTol؟',
          answer: 'متداخلان، لا متطابقان. Regex101 آلة عميقة واحدة: عشرة محركات وشروح واختبارات وقياس أداء ومكتبة، لمن يعيش داخل نمط صعب. و DevTol رفّ من آلات قصيرة سريعة، لكل واحدة عنوانها، لمن يريد الجواب ثم يمضي. وكثيرون من المهندسين يحتفظان بهما معاً، والنصيحة الأمينة ألّا تلصق حمولة إنتاج في أيٍّ منهما.',
        },
      ],
    },
  },
  'vs/base64decode': {
    en: {
      deepDive: {
        heading: 'What this comparison can state, and what only you can check on the page',
        paragraphs: [
          'Base64Decode.org belongs to the smallest possible kind of utility: a field goes in, a field comes out, and the whole site exists to swap bytes for printable characters and back again. That simplicity is the appeal and the problem. Because so little prose surrounds the box, an engineer trying to satisfy a security review has almost nothing to read — and when we prepared this comparison we could not retrieve the site\'s own explanatory pages through automated means, because the operator blocks machine readers. So this page does something the usual comparison article avoids: it publishes no quota, no retention interval, no upload claim and no price for that service, because we could not verify any of them from the vendor\'s own words. What follows, instead, is what is genuinely knowable.',
          'The knowable part is split in two. First, four questions you can answer yourself in thirty seconds while the page is open in front of you: does it say the conversion happens inside your browser, or does a file control mean the document is transferred; is there a privacy page and a named operator; do adverts sit between the input and the output; and does the site document which alphabet variant it produces. Second, the properties of Base64 itself, which no tool can change. Every three bytes become four characters, so a payload grows by a third when it is encoded. The standard alphabet uses a plus and a slash, which are unsafe in a query string, hence the URL-safe variant that substitutes a hyphen and an underscore. Trailing groups are padded with equals signs, and mail and MIME conventions traditionally fold the stream into lines of seventy-six characters. Text is not bytes, either: a converter must decide that the input is UTF-8 before it can produce a faithful decoded string, which is why accented or non-Latin text comes back as mojibake when the assumption is wrong. And the whole business is encoding, never encryption — anyone holding the string can reverse it without a key, which is the single most misunderstood property of the format.',
          'Because the vendor documentation could not be retrieved, the useful thing to publish is the checklist any reader can run, in the order a reviewer would ask it. Start with the input controls: if the page offers a file picker, the question is whether the file is read by JavaScript in the tab or posted to a server, and the answer should be stated rather than inferred from the fact that the transfer looked fast. Then look for a named operator, a privacy page and a contact, because an anonymous utility is perfectly fine for a public sample and useless inside a procurement form. Then look at what surrounds the result: if an advert sits between the field and the output, the layout shifts while you are copying, and a shifting layout is how a technician ends up pasting the wrong string into a ticket. Finally test the format knowledge instead of trusting the label. Encode a string carrying a non-ASCII character and see whether the input is treated as UTF-8, then decode a link-safe token and see whether the hyphen and underscore alphabet is accepted at all. Two of those four observations will tell you more about any converter, including this one and including DevTol, than a paragraph of claims.',
          'The properties worth teaching are the ones no converter can argue with. Three bytes expand into four characters, so an encoded payload grows by about a third, and any transport that claims otherwise is not counting the expansion. Groups that fall short of three bytes are completed with one or two equals signs, which is why a well-formed string has a length divisible by four. Two alphabets exist: the classic table whose final symbols are the plus and the slash, and the link-safe table that trades them for a hyphen and an underscore so that a token survives a query string unharmed. Mail and multipart conventions fold the stream at seventy-six characters, so a pasted block can carry hidden breaks, and a tool that silently strips line endings is doing something you ought to know about. Private keys and certificates arrive as base64 wrapped between PEM headers, which is exactly why a security review has to say the word encoding out loud rather than encryption: nothing in the format is confidential, and a value that must stay secret needs a cipher with a key, or better, a store that never places it in a document at all. Links that carry a whole asset inline use the same trick again under a different name.',
        ],
        bullets: [
          { label: 'Why this page names no numbers', text: 'The task we set ourselves was to publish only verifiable facts. The service under comparison did not return its own documentation to us, so any figure here would have been invented, and an invented limit helps nobody.' },
          { label: 'What you can verify yourself', text: 'Whether the conversion is local, whether a file is uploaded, who operates the site, what the privacy page promises, and whether an advert separates the input from the result: all five are visible with the page open.' },
          { label: 'The size rule', text: 'Three bytes expand into four characters, so encoded output is roughly a third larger than the input, before padding and line breaks add a little more.' },
          { label: 'Two alphabets, not one', text: 'The classic table ends with a plus and a slash; the web-safe table trades them for a hyphen and an underscore so that a token survives a query string without escaping.' },
          { label: 'Padding and wrapping', text: 'Equals signs complete the final group of four, and mail formats traditionally fold the stream into lines of seventy-six characters, which is why a decoded blob sometimes arrives with hidden breaks inside it.' },
          { label: 'Encoding is not protection', text: 'Base64 exists to move binary data through channels that only tolerate text. It carries no secrecy whatsoever, and treating it as a shield for a credential is a recurring and expensive mistake.' },
          { label: 'The four-check test', text: 'Local or remote, named operator or anonymous, advert between field and result, and correct behaviour on UTF-8 and on the link-safe alphabet: those four observations transfer to every converter page on the internet.' },
          { label: 'Why silence is a finding', text: 'A utility that publishes nothing is not making a claim you can disprove; it is asking you to accept a data path you cannot describe, which is exactly what a written procedure is not supposed to do.' },
          { label: 'The arithmetic to remember', text: 'Four characters for every three bytes, a length divisible by four once padding is added, and roughly a third of growth: those three facts diagnose most decode failures before any tool is opened.' },
          { label: 'PEM is the case people meet', text: 'A private key or a certificate is base64 text held between header lines, which is why a review has to name the wrapper as encoding: portable, perfectly readable, and entirely unprotected.' },
          { label: 'Data links and mail bodies', text: 'An inline asset carried inside a page address, and a multipart message with a transfer encoding declared, are the two everyday places a converted string appears, and both assume the reader can separate bytes from text.' },
        ],
      },
      verdict: {
        heading: 'Choosing between DevTol and Base64Decode.org',
        devtol: {
          lead: 'Reach for DevTol when:',
          items: [
            'the string is a key, a token or an export, and you have decided it should not travel to anybody',
            'you want to see the same bytes decoded, hashed, hex-dumped and wrapped in a data URL, cross-checked across tabs',
            'the machine has no connection, or the connection is one you would rather not use for this',
            'you need the URL-safe variant deliberately, and want the choice stated in the interface rather than guessed',
          ],
        },
        competitor: {
          lead: 'Reach for Base64Decode.org when:',
          items: [
            'the job is one public, harmless string and you want a page with nothing else on it',
            'you have already read what that site says about its own handling and your policy is satisfied',
            'you prefer a bookmark whose single purpose is this conversion, with no family of tools to navigate',
            'you are on a machine where a cached application will not install and any page will do',
          ],
        },
      },
      faqs: [
        {
          question: 'Why does this page refuse to state the free limits of the service?',
          answer: 'Because we publish only what a reader can check. The comparison was written with the rule that numbers, quotas and retention promises must come from the vendor\'s own published text, and this operator\'s pages did not yield that documentation to us. Rather than fill the gap with a plausible guess, the honest answer is the one printed above: open the site, look for a privacy page, a named operator and a statement about where the conversion runs, and treat silence as information.',
        },
        {
          question: 'Does encoding a secret in Base64 protect it?',
          answer: 'Not in the slightest. The format is a transport trick for moving bytes through systems that only accept text, and reversing it takes no key, no password and no special knowledge — a single command line, a browser console or any web box will do it. If a value has to stay confidential, the answer is encryption with a key you control, or not storing it at all; Base64 is what you wrap around data after you have already decided the data may be seen.',
        },
        {
          question: 'Why did my decoded text come out full of strange marks?',
          answer: 'Almost always a character-encoding assumption rather than a broken converter. Base64 describes bytes, and bytes become readable text only under an agreed label, which in modern practice is UTF-8. Feed a converter a file written in a legacy single-byte code page, or ask it to treat Latin-1 bytes as if they were already characters, and accented letters, Arabic and Cyrillic arrive as noise. The fix is to state the label instead of hoping.',
        },
        {
          question: 'What is the difference between standard and URL-safe output?',
          answer: 'Two characters and a great deal of debugging. The classic alphabet finishes with a plus and a slash, both of which mean something else inside a query string, so a token placed in a link may be mangled in transit. The URL-safe spelling replaces them with a hyphen and an underscore and is what most modern APIs and authentication tokens use. A converter that does not tell you which one it produced is asking you to find out empirically.',
        },
        {
          question: 'Should a team rely on a public converter for this work?',
          answer: 'For throwaway examples, a public page is convenient and costs nothing. For anything derived from production, the calculus changes: the input may leave the machine, the operator may be anonymous to you, and the answer is not on the page. DevTol is on the other side of that line, like a utility you install on your own machine, because nothing is transmitted and the behaviour is stated in the interface — which is the property that makes a tool defensible inside a written procedure.',
        },
        {
          question: 'Is it fair to compare a page whose documentation you could not read?',
          answer: 'It is the only honest option available. A comparison that recited third-party summaries would attach numbers to this service that nobody could confirm, and a reader relying on them would be worse informed than one who read nothing. So this page states what the category is, states the properties of the format that no product changes, and hands you four checks that take half a minute. The verdict column follows the same discipline: the local tab is recommended for material that must not be transmitted, and the competitor keeps its cases where a single-purpose bookmark is genuinely what you want.',
        },
        {
          question: 'What should a written procedure say about work in this format?',
          answer: 'Four clauses cover it. The conversion is a local step, so no input is transmitted. The alphabet is stated rather than guessed, which decides whether a plus or a hyphen comes back. The byte label is declared, because a decoded string is only text after somebody agrees it is UTF-8. And the result of a decode is treated as bytes until a person assigns a character set, which is the difference between spotting a binary payload and mistaking it for broken accents. DevTol satisfies those clauses by construction: the tab holds the only copy, and the interface names the variant it produced. If your procedure instead permits a public converter for examples and forbids it for production material, that is a defensible policy as well, and it is the correct reading of a page whose operator publishes nothing about where the string goes.',
        },
        {
          question: 'If the operator publishes nothing, what is the fair recommendation?',
          answer: 'Two sentences. For a public string with no classification, any page in this category will do, including this one, and convenience is the only criterion worth arguing about. For anything derived from an account, an export, a key or a customer record, the fair recommendation is a tool that states its own data path, which is why the verdict column puts the local tab ahead of a feature list it cannot verify. Silence from an operator is not evidence of misuse; it is evidence that the question cannot be answered from the vendor, and that is exactly the condition under which a written policy should default to no transfer at all.',
        },
      ],
    },
    ar: {
      deepDive: {
        heading: 'ما الذي نستطيع قوله هنا، وما الذي لا يتأكّد منه إلا أنت على الصفحة',
        paragraphs: [
          'ينتمي Base64Decode.org إلى أصغر نوع من الأدوات: حقل يدخل وحقل يخرج، والموقع كلّه موجود لتبديل البايتات بحروف مطبوعة والعكس. هذه البساطة هي جاذبيته ومشكلته في الوقت نفسه. ولأن حول الصندوق قليلاً من النثر، يجد المهندس الذي يريد إقناع مراجعة أمنية أنه لا يكاد يقرأ شيئاً — وحين أعددنا هذه المقارنة لم نستطع استرجاع صفحات الشرح في ذلك الموقع بالوسائل الآلية، لأن صاحبه يحجب القرّاء الآليين. لذلك تفعل هذه الصفحة ما تتجنّبه مقالات المقارنة المعتادة: لا تنشر حصّة ولا مدة احتفاظ ولا وصفاً للرفع ولا سعراً عن تلك الخدمة، لأننا لم نستطع التحقق من واحد منها من نصّ صاحبها. وما يأتي بدل ذلك هو ما يُعرَف فعلاً.',
          'والجزء الذي يُعرَف ينقسم شطرين. الأول أربعة أسئلة تجيب عنها بنفسك في ثلاثين ثانية والصفحة أمامك: هل تقول إن التحويل يجري داخل متصفحك، أم إن زرّاً للملف يعني أن المستند يُنقل؛ وهل هناك صفحة خصوصية واسم لمشغّل؛ وهل تفصل إعلانات بين المدخل والمخرج؛ وهل يوضّح الموقع أي أبجدية يُنتج. والثاني خصائص Base64 نفسها، ولا تغيّرها أداة: كل ثلاثة بايتات تصير أربعة أحرف، فالحزمة تزداد نحو ثلث حجمها عند الترميز. والأبجدية القياسية ينتهي جدولها بعلامة الزائد والشرطة المائلة، وكلاهما غير آمن في سلسلة الاستعلام، ومن هنا جاءت النسخة الآمنة للرابط التي تبدلهما بشرطة ناقصة وسفلية. والمجموعة الأخيرة تُتمّم بعلامات يساوي، ومواصفات البريد و MIME تُثنِي التدفق في أسطر عرضها نحو ثلاثة أرباع ذلك، ولهذا تصل كتلة مفكوكة أحياناً وفيها فواصل خفية. والنص ليس بايتات أيضاً: لا بد أن تقرّر الأداة أن المدخل UTF-8 لتُعيد تفكيكاً أميناً، ولهذا ترجع الحروف المنوّطة والسيريلية وغير اللاتينية مشوّهة حين يخطئ الافتراض. والمسألة كلَّها ترميز لا تشفير: من يمسك السطر يعكسه بلا مفتاح، وهذه أكثر خصيصة تُساء فهمها في هذه الصيغة.',
        ],
        bullets: [
          { label: 'لماذا لا أرقام في هذه الصفحة', text: 'الشروط التي وضعناها على أنفسنا ألا ننشر إلا واقعة قابلة للتحقّق. الموقع محلّ المقارنة لم يُخرج لنا توثيقه، فأي رقم هنا سيكون اختلاقاً، والحدّ المختلَق لا يفيد أحداً.' },
          { label: 'ما تتحقّق منه بنفسك', text: 'هل التحويل محلي، وهل يُرفع ملف، ومن يشغّل الموقع، وما الذي تَعِد به صفحة الخصوصية، وهل يفصل إعلان بين المدخل والنتيجة: خمسة أشياء تُرى والصفحة مفتوحة.' },
          { label: 'قاعدة الحجم', text: 'ثلاثة بايتات تصير أربعة أحرف، فالمُخرَج المُرمَّز أكبر من المُدخَل بثلثه تقريباً، قبل أن يضيف الحشو وفواصل الأسطر شيئاً يسيراً.' },
          { label: 'أبجديتان لا واحدة', text: 'الجدول الكلاسيكي ينتهي بالزائد والمائل، وجدول الويب الآمن يبدلهما بالناقصة والسفلية كي ينجو الرمز داخل رابط بلا حاجة إلى تهريب الأحرف.' },
          { label: 'الحشو وطيّ الأسطر', text: 'علامات المساوي تُتمّ المجموعة الرابعة الأخيرة، وتنسيقات البريد تطوي التدفق تقليدياً في أسطر من ستة وسبعين حرفاً، لذا تصل المفكوكات أحياناً وفيها أسطر خفية.' },
          { label: 'الترميز ليس حماية', text: 'وُجد Base64 لينقل بيانات ثنائية عبر قنوات لا تقبل إلا النصاً، وهو لا يحمل سرّية البتّة، واعتباره ستاراً لمفتاح غلطة متكرّرة وغالية الثمن.' },
        ],
      },
      verdict: {
        heading: 'بين DevTol و Base64Decode.org: لمن الأفضلية ومتى',
        devtol: {
          lead: 'اختر DevTol عندما:',
          items: [
            'السطر مفتاح أو رمز جلسة أو تصدير، وقد قرّرت ألّا يغادر جهازك إلى أحد',
            'تريد رؤية البايتات نفسها مفكوكة ومبصومة ومكتوبة بستة عشرية ومغلّفة في رابط بيانات، وتقاطع بينها في تبويبات',
            'الجهاز بلا اتصال، أو اتصالٍ تفضّل ألّا تمرّر عليه هذه المادة',
            'تحتاج النسخة الآمنة للرابط عن قصد، وتريد الاختيار مكتوباً في الواجهة لا مستنتَجاً',
          ],
        },
        competitor: {
          lead: 'اختر Base64Decode.org عندما:',
          items: [
            'إن كان المطلوب سطراً عاماً بريئاً وتريد صفحة لا شيء فيها سواه',
            'قرأت ما يقوله الموقع عن معاملته للبيانات وسياساتك مرتاحة إليه',
            'تفضّل إشارة مرجعية لغرض واحد بدل رفّ أدوات تتنقّل فيه',
            'أنت على جهاز لا يُثبَّت فيه تطبيق مخبّأ، وأي صفحة تؤدّي الغرض',
          ],
        },
      },
      faqs: [
        {
          question: 'لماذا ترفض هذه الصفحة ذكر حدود الخدمة المجانية؟',
          answer: 'لأنّا لا ننشر إلا ما يستطيع القارئ فحصه. كُتبت هذه المقارنة بقاعدة أن الأرقام والحصص ووعود الاحتفاظ يجب أن تأتي من نصّ صاحب الخدمة نفسه، وصفحات هذا المشغّل لم تُخرج لنا ذلك التوثيق. فبدل ملء الفراغ بتقدير معقول، الجواب الأمين هو المطبوع فوق: افتح الموقع، ابحث عن صفحة خصوصية واسم لمشغّل وعبارة عن مكان تنفيذ التحويل، واعتبر الصمت معلومة.',
        },
        {
          question: 'هل يحمي سرّاً ترميزه بـ Base64؟',
          answer: 'لا، ولا قليلاً. الصيغة حيلة نقل تمرّر البايتات عبر نظم لا تقبل إلا النص، وعكسها لا يحتاج مفتاحاً ولا كلمة سر ولا معرفة خاصة: سطر أوامر أو وحدة تحكّم في المتصفح أو أي صندوق على الويب يفعلها. وإن كان لا بد للقيمة أن تبقى سرية فالجواب تشفير بمفتاح تتحكّم به، أو عدم التخزين أصلاً؛ فـ Base64 ما تغلّف به البيانات بعد أن تقرر أنها يجوز أن تُرى.',
        },
        {
          question: 'لماذا خرج نصّي المفكوك مليئاً بعلامات غريبة؟',
          answer: 'غالباً خطأ في افتراض الترميز لا عطل في الأداة. Base64 يصف بايتات، والبايتات تصير نصاً مقروءاً تحت تسمية متّفق عليها، وهي في العمل الحديث UTF-8. فلو أعطيت الأداة ملفاً مكتوباً بصفحة أحادية البايت قديمة، أو طلبت منها أن تعامل بايتات Latin-1 كأنها حروف، رجعت لك الحروف المنوّطة والعربية والسيريلية ضجيجاً. والعلاج أن تسمّي الترميز بدل أن تأمل.',
        },
        {
          question: 'ما الفرق بين المخرج القياسي والمخرج الآمن للرابط؟',
          answer: 'حرفان وكثير من التنقيح. الأبجدية الكلاسيكية ينتهي جدولها بالزائد والمائل، ولكلّ منهما معنى آخر داخل سلسلة الاستعلام، فربما تلف الرمز وهو في الطريق داخل رابط. والنسخة الآمنة تستبدلهما بالناقصة والسفلية، وهي ما تستخدمه معظم الواجهات البرمجية ورموز التحقق اليوم. وأي محوّل لا يخبرك بأيّهما خرج فقد ترك لك أن تكتشف بالتجربة.',
        },
        {
          question: 'هل يصحّ للفريق أن يعتمد على محوّل عام؟',
          answer: 'لأمثلة يُستغنى عنها، صفحة عامة مريحة ولا كلفة فيها. وما اتصل بالإنتاج يتغيّر فيه الحساب: فقد تغادر المدخلات الجهاز، وقد يكون المشغّل مجهولاً بالنسبة إليك، والجواب غير مكتوب على الصفحة. DevTol يقف في الجانب الآخر من هذا الخط، كسطر أوامر تثبّته على جهازك، لأنه لا يرسل شيئاً وتصرّفه معلن في الواجهة — وهذا هو الوصف الذي يجعل الأداة قابلة للدفاع عنها في إجراء مكتوب.',
        },
      ],
    },
  },
};

/** Slugs that carry their own competitor arm; the eight translated locales do not. */
export const vsCompetitorCopySlugs = Object.keys(vsCompetitorCopy);

/**
 * The per-competitor block for a locale that writes its own prose. The eight locales
 * served by `vs-copy-locales.js` return null so their translated template stays intact.
 */
export function vsCompetitorCopyFor(lang, slug) {
  if (lang !== 'en' && lang !== 'ar') {
    return null;
  }
  const entry = vsCompetitorCopy[slug];
  return entry ? entry[lang] : null;
}
