export interface VsComparison {
  pathSlug: string;
  toolSlug: string;
  competitor: string;
  focusArea: string;
  title: string;
  description: string;
  keywords: string[];
  titleAr: string;
  descAr: string;
}

export const vsComparisons: VsComparison[] = [
  {
    pathSlug: 'vs/ilovepdf',
    toolSlug: 'pdf-tools',
    competitor: 'iLovePDF',
    focusArea: 'PDF Merging, Splitting, Compression & Conversion',
    title: 'DevTol vs iLovePDF — Free PDF Tools Alternative',
    description: 'Compare DevTol vs iLovePDF: process PDFs locally in your browser with WebAssembly. No uploads, no queues, no daily limits.',
    keywords: ['ilovepdf alternative', 'devtol vs ilovepdf', 'private pdf tools no upload', 'client side pdf compressor'],
    titleAr: 'مقارنة DevTol مع iLovePDF — البديل المجاني والآمن 100% بدون رفع ملفات',
    descAr: 'قارن بين DevTol و iLovePDF: دمج وتقسيم وضغط ملفات PDF السرية محلياً داخل متصفحك بدون رفعها لأي سيرفر خارجي وبلا حدود يومية.',
  },
  {
    pathSlug: 'vs/smallpdf',
    toolSlug: 'pdf-tools',
    competitor: 'Smallpdf',
    focusArea: 'Unlimited Local PDF Processing & Document Security',
    title: 'DevTol vs Smallpdf — Free PDF Tools, No Limits',
    description: 'Switch from Smallpdf to DevTol: unlimited local PDF compression, splitting, watermarking, and conversion. No subscription.',
    keywords: ['smallpdf alternative free', 'devtol vs smallpdf', 'unlimited pdf tools no sign up', 'offline pdf converter'],
    titleAr: 'مقارنة DevTol مع Smallpdf — بديل مجاني بلا حدود لمعالجة ملفات PDF محلياً',
    descAr: 'لماذا ينتقل المهندسون والشركات من Smallpdf إلى DevTol لمعالجة وضغط ملفات PDF محلياً في المتصفح مجاناً وبدون قيود يومية.',
  },
  {
    pathSlug: 'vs/cyberchef',
    toolSlug: 'encryption',
    competitor: 'CyberChef',
    focusArea: 'Web Cryptography, Hashing, Encoding & Security Analysis',
    title: 'DevTol vs CyberChef — Private Crypto Alternative',
    description: 'Compare DevTol vs CyberChef: AES/RSA encryption, SHA/Bcrypt hashing, JWT inspection, and Base64 encoding — free, local, private.',
    keywords: ['cyberchef alternative', 'devtol vs cyberchef', 'fast online crypto tools', 'client side hashing tool'],
    titleAr: 'مقارنة DevTol مع CyberChef — أدوات تشفير وتحليل أمني فائقة السرعة',
    descAr: 'مقارنة شاملة بين DevTol و CyberChef في أدوات التشفير وفك الترميز وتحليل الـ JWT محلياً بواجهة عصرية سريعة.',
  },
  {
    pathSlug: 'vs/devutils',
    toolSlug: '',
    competitor: 'DevUtils',
    focusArea: 'Cross-Platform Developer Utilities & Offline PWA Execution',
    title: 'DevTol vs DevUtils — Free Developer Tools Online',
    description: 'All macOS DevUtils capabilities free in any browser — Windows, Linux, macOS, mobile. 100% client-side, no install.',
    keywords: ['devutils alternative', 'free devutils for windows linux', 'devtol vs devutils', 'offline developer tools pwa'],
    titleAr: 'مقارنة DevTol مع DevUtils — البديل المجاني الشامل لجميع أنظمة التشغيل',
    descAr: 'احصل على جميع مميزات DevUtils مجاناً على ويندوز ولينكس وماك والموبايل عبر المتصفح مع دعم العمل بدون إنترنت.',
  },
  {
    pathSlug: 'vs/jwt-io',
    toolSlug: 'jwt-parser',
    competitor: 'JWT.io',
    focusArea: 'JSON Web Token Debugging, Key Generation & Auth Security',
    title: 'DevTol vs JWT.io — Private Client-Side JWT Decoder & Key Suite',
    description: 'Decode and inspect JWTs with RSA/HMAC key generation, hash checks, and payload formatting — private, zero telemetry.',
    keywords: ['jwt.io alternative', 'devtol vs jwt.io', 'offline jwt decoder', 'private jwt parser'],
    titleAr: 'مقارنة DevTol مع JWT.io — فحص وتحليل توكن JWT بخصوصية محلية تامة',
    descAr: 'فك تشفير وفحص JSON Web Tokens محلياً مع 122 أداة للمطورين في مكان واحد بدون تتبع.',
  },
  {
    pathSlug: 'vs/jsonlint',
    toolSlug: 'json-prettify',
    competitor: 'JSONLint',
    focusArea: 'JSON Validation, Formatting, Diffing & Code Generation',
    title: 'DevTol vs JSONLint — Ad-Free JSON Formatter, Diff & TypeScript Generator',
    description: 'Validate, format, minify, and compare JSON — convert to TypeScript, SQL, YAML, or CSV locally in browser RAM without ads.',
    keywords: ['jsonlint alternative', 'devtol vs jsonlint', 'private json formatter no upload', 'json to typescript converter'],
    titleAr: 'مقارنة DevTol مع JSONLint — تنسيق وفحص وتحويل JSON بدون إعلانات مزعجة',
    descAr: 'افحص ونسّق وحوّل ملفات JSON الضخمة محلياً إلى TypeScript أو YAML أو CSV بسرعة فائقة وخصوصية تامة.',
  },
  {
    pathSlug: 'vs/regex101',
    toolSlug: 'regex-tester',
    competitor: 'Regex101',
    focusArea: 'Regular Expression Testing, Capture Groups & Text Processing',
    title: 'DevTol vs Regex101 — Fast Client-Side Regex Tester & Developer Suite',
    description: 'Test regular expressions locally with real-time match highlighting, capture group inspection, and 122 text and data utilities.',
    keywords: ['regex101 alternative', 'devtol vs regex101', 'offline regex tester', 'client side regex debugger'],
    titleAr: 'مقارنة DevTol مع Regex101 — اختبار التعبيرات النمطية Regex محلياً وبسرعة',
    descAr: 'اختبر التعبيرات النمطية Regex مع تظليل فوري للنتائج وأدوات معالجة النصوص المدمجة في منصة واحدة.',
  },
  {
    pathSlug: 'vs/base64decode',
    toolSlug: 'base64-string-converter',
    competitor: 'Base64Decode.org',
    focusArea: 'Zero-Upload Base64 String & Binary File Encoding',
    title: 'DevTol vs Base64Decode.org — Free Base64 Decoder',
    description: 'Encode and decode Base64 strings, credentials, and binary images locally in your browser. Private, free, no uploads.',
    keywords: ['base64decode alternative', 'devtol vs base64decode', 'private base64 decoder no server', 'client side base64 tool'],
    titleAr: 'مقارنة DevTol مع Base64Decode — تشفير وفك Base64 محلياً بدون سيرفر',
    descAr: 'قم بترميز وفك ترميز نصوص وملفات Base64 الحساسة داخل ذاكرة المتصفح مباشرة دون إرسال بياناتك لأي خادم خارجي.',
  },
];

export function getVsComparison(slug: string): VsComparison | undefined {
  return vsComparisons.find((c) => c.pathSlug === `vs/${slug}` || c.pathSlug === slug);
}
