(() => {
"use strict";
const names = {en:"English",hi:"हिन्दी",pt:"Português",es:"Español",it:"Italiano",fr:"Français",de:"Deutsch",el:"Ελληνικά",tr:"Türkçe",fa:"فارسی",ar:"العربية",ru:"Русский",uk:"Українська",zh:"简体中文",ja:"日本語",ko:"한국어"};
const keys = ["Language","Skip to main content","Articles","Research topics","Solutions","Search research","Open navigation","Search research articles","Search","Home","Research","Explore articles","Agentic adaptation","Read the article","Research topic","Open models","Efficiency","Latest research","Filter by topic","All topics","Adaptation","Evidence","Agent evaluation","No published articles match this filter.","Show all articles","12 min read","Main navigation","Mobile navigation","Breadcrumb","Footer","Huyawo Research home","Article available in the original English.","Back to research","Research and engineering notes on efficient open models, agentic adaptation, and how we evaluate AI systems."];
const lines = {
hi:"भाषा|मुख्य सामग्री पर जाएँ|लेख|शोध के विषय|समाधान|शोध खोजें|नेविगेशन खोलें|शोध लेख खोजें|खोजें|मुखपृष्ठ|शोध|लेख देखें|एजेंटों का अनुकूलन|लेख पढ़ें|शोध का विषय|खुले मॉडल|दक्षता|नवीनतम शोध|विषय के अनुसार छाँटें|सभी विषय|अनुकूलन|साक्ष्य|एजेंटों का मूल्यांकन|इस फ़िल्टर से कोई प्रकाशित लेख नहीं मिला।|सभी लेख देखें|पढ़ने में 12 मिनट|मुख्य नेविगेशन|मोबाइल नेविगेशन|पृष्ठ का मार्ग|पादलेख|Huyawo Research का मुखपृष्ठ|लेख मूल अंग्रेज़ी में उपलब्ध है।|शोध पर लौटें|कुशल खुले मॉडलों, एजेंटों के अनुकूलन और एआई प्रणालियों के मूल्यांकन पर शोध और इंजीनियरिंग टिप्पणियाँ।",
pt:"Idioma|Ir para o conteúdo principal|Artigos|Temas de pesquisa|Soluções|Buscar pesquisas|Abrir navegação|Buscar artigos de pesquisa|Buscar|Início|Pesquisa|Explorar artigos|Adaptação de agentes|Ler o artigo|Tema de pesquisa|Modelos abertos|Eficiência|Pesquisas recentes|Filtrar por tema|Todos os temas|Adaptação|Evidências|Avaliação de agentes|Nenhum artigo publicado corresponde a este filtro.|Mostrar todos os artigos|12 min de leitura|Navegação principal|Navegação móvel|Trilha de navegação|Rodapé|Página inicial da Huyawo Research|Artigo disponível no original em inglês.|Voltar à pesquisa|Notas de pesquisa e engenharia sobre modelos abertos eficientes, adaptação de agentes e como avaliamos sistemas de IA.",
es:"Idioma|Ir al contenido principal|Artículos|Temas de investigación|Soluciones|Buscar investigaciones|Abrir navegación|Buscar artículos de investigación|Buscar|Inicio|Investigación|Explorar artículos|Adaptación de agentes|Leer el artículo|Tema de investigación|Modelos abiertos|Eficiencia|Investigaciones recientes|Filtrar por tema|Todos los temas|Adaptación|Evidencia|Evaluación de agentes|Ningún artículo publicado coincide con este filtro.|Mostrar todos los artículos|12 min de lectura|Navegación principal|Navegación móvil|Ruta de navegación|Pie de página|Inicio de Huyawo Research|Artículo disponible en inglés original.|Volver a la investigación|Notas de investigación e ingeniería sobre modelos abiertos eficientes, adaptación de agentes y evaluación de sistemas de IA.",
it:"Lingua|Vai al contenuto principale|Articoli|Temi di ricerca|Soluzioni|Cerca nella ricerca|Apri navigazione|Cerca articoli di ricerca|Cerca|Home|Ricerca|Esplora gli articoli|Adattamento degli agenti|Leggi l’articolo|Tema di ricerca|Modelli aperti|Efficienza|Ricerche recenti|Filtra per tema|Tutti i temi|Adattamento|Evidenze|Valutazione degli agenti|Nessun articolo pubblicato corrisponde a questo filtro.|Mostra tutti gli articoli|12 min di lettura|Navigazione principale|Navigazione mobile|Percorso di navigazione|Piè di pagina|Home di Huyawo Research|Articolo disponibile nella versione originale in inglese.|Torna alla ricerca|Note di ricerca e ingegneria su modelli aperti efficienti, adattamento degli agenti e valutazione dei sistemi di IA.",
fr:"Langue|Aller au contenu principal|Articles|Sujets de recherche|Solutions|Rechercher dans la recherche|Ouvrir la navigation|Rechercher des articles de recherche|Rechercher|Accueil|Recherche|Explorer les articles|Adaptation des agents|Lire l’article|Sujet de recherche|Modèles ouverts|Efficacité|Recherches récentes|Filtrer par sujet|Tous les sujets|Adaptation|Éléments probants|Évaluation des agents|Aucun article publié ne correspond à ce filtre.|Afficher tous les articles|12 min de lecture|Navigation principale|Navigation mobile|Fil d’Ariane|Pied de page|Accueil de Huyawo Research|Article disponible dans sa version originale en anglais.|Retour à la recherche|Notes de recherche et d’ingénierie sur les modèles ouverts efficaces, l’adaptation des agents et l’évaluation des systèmes d’IA.",
de:"Sprache|Zum Hauptinhalt springen|Artikel|Forschungsthemen|Lösungen|Forschung durchsuchen|Navigation öffnen|Forschungsartikel suchen|Suchen|Startseite|Forschung|Artikel entdecken|Anpassung von Agenten|Artikel lesen|Forschungsthema|Offene Modelle|Effizienz|Neueste Forschung|Nach Thema filtern|Alle Themen|Anpassung|Evidenz|Bewertung von Agenten|Zu diesem Filter wurden keine veröffentlichten Artikel gefunden.|Alle Artikel anzeigen|12 Min. Lesezeit|Hauptnavigation|Mobile Navigation|Brotkrümelnavigation|Fußzeile|Huyawo Research Startseite|Der Artikel ist im englischen Original verfügbar.|Zurück zur Forschung|Notizen aus Forschung und Entwicklung zu effizienten offenen Modellen, zur Anpassung von Agenten und zur Bewertung von KI-Systemen.",
el:"Γλώσσα|Μετάβαση στο κύριο περιεχόμενο|Άρθρα|Ερευνητικά θέματα|Λύσεις|Αναζήτηση στην έρευνα|Άνοιγμα πλοήγησης|Αναζήτηση ερευνητικών άρθρων|Αναζήτηση|Αρχική|Έρευνα|Εξερευνήστε τα άρθρα|Προσαρμογή πρακτόρων|Διαβάστε το άρθρο|Ερευνητικό θέμα|Ανοιχτά μοντέλα|Αποδοτικότητα|Πρόσφατη έρευνα|Φιλτράρισμα ανά θέμα|Όλα τα θέματα|Προσαρμογή|Τεκμήρια|Αξιολόγηση πρακτόρων|Κανένα δημοσιευμένο άρθρο δεν ταιριάζει με το φίλτρο.|Εμφάνιση όλων των άρθρων|12 λεπτά ανάγνωσης|Κύρια πλοήγηση|Πλοήγηση για κινητά|Διαδρομή πλοήγησης|Υποσέλιδο|Αρχική σελίδα Huyawo Research|Το άρθρο διατίθεται στο αγγλικό πρωτότυπο.|Επιστροφή στην έρευνα|Σημειώσεις έρευνας και μηχανικής για αποδοτικά ανοιχτά μοντέλα, την προσαρμογή πρακτόρων και την αξιολόγηση συστημάτων ΤΝ.",
tr:"Dil|Ana içeriğe atla|Makaleler|Araştırma konuları|Çözümler|Araştırmalarda ara|Gezinmeyi aç|Araştırma makalelerini ara|Ara|Ana sayfa|Araştırma|Makaleleri keşfet|Ajan uyarlaması|Makaleyi oku|Araştırma konusu|Açık modeller|Verimlilik|Son araştırmalar|Konuya göre filtrele|Tüm konular|Uyarlama|Kanıt|Ajan değerlendirmesi|Bu filtreyle eşleşen yayımlanmış makale yok.|Tüm makaleleri göster|12 dk okuma|Ana gezinme|Mobil gezinme|Gezinme yolu|Alt bilgi|Huyawo Research ana sayfası|Makale İngilizce özgün metniyle sunulmaktadır.|Araştırmaya dön|Verimli açık modeller, ajan uyarlaması ve yapay zekâ sistemlerinin değerlendirilmesi üzerine araştırma ve mühendislik notları.",
fa:"زبان|رفتن به محتوای اصلی|مقاله‌ها|موضوعات پژوهش|راهکارها|جست‌وجو در پژوهش|باز کردن منو|جست‌وجوی مقاله‌های پژوهشی|جست‌وجو|خانه|پژوهش|مشاهدهٔ مقاله‌ها|سازگاری عامل‌ها|خواندن مقاله|موضوع پژوهش|مدل‌های باز|کارایی|تازه‌ترین پژوهش‌ها|پالایش بر اساس موضوع|همهٔ موضوعات|سازگاری|شواهد|ارزیابی عامل‌ها|هیچ مقالهٔ منتشرشده‌ای با این پالایه مطابقت ندارد.|نمایش همهٔ مقاله‌ها|۱۲ دقیقه مطالعه|منوی اصلی|منوی تلفن همراه|مسیر پیمایش|پاورقی|صفحهٔ اصلی Huyawo Research|مقاله به زبان اصلی، انگلیسی، در دسترس است.|بازگشت به پژوهش|یادداشت‌های پژوهشی و مهندسی دربارهٔ مدل‌های بازِ کارآمد، سازگاری عامل‌ها و روش ارزیابی سامانه‌های هوش مصنوعی.",
ar:"اللغة|انتقل إلى المحتوى الرئيسي|المقالات|موضوعات البحث|الحلول|البحث في الأبحاث|افتح قائمة التنقل|ابحث في المقالات البحثية|بحث|الرئيسية|الأبحاث|استكشف المقالات|تكيّف الوكلاء|اقرأ المقال|موضوع البحث|النماذج المفتوحة|الكفاءة|أحدث الأبحاث|تصفية حسب الموضوع|جميع الموضوعات|التكيّف|الأدلة|تقييم الوكلاء|لا توجد مقالات منشورة تطابق هذا المرشح.|عرض جميع المقالات|١٢ دقيقة للقراءة|التنقل الرئيسي|التنقل على الهاتف|مسار التنقل|تذييل الصفحة|الصفحة الرئيسية لـ Huyawo Research|المقال متاح بنسخته الإنجليزية الأصلية.|العودة إلى الأبحاث|ملاحظات بحثية وهندسية عن النماذج المفتوحة الكفؤة وتكيّف الوكلاء وطرق تقييم أنظمة الذكاء الاصطناعي.",
ru:"Язык|Перейти к основному содержанию|Статьи|Темы исследований|Решения|Поиск по исследованиям|Открыть меню|Поиск исследовательских статей|Найти|Главная|Исследования|Смотреть статьи|Адаптация агентов|Читать статью|Тема исследования|Открытые модели|Эффективность|Последние исследования|Фильтр по теме|Все темы|Адаптация|Доказательства|Оценка агентов|Нет опубликованных статей, соответствующих фильтру.|Показать все статьи|12 мин чтения|Основная навигация|Мобильная навигация|Путь навигации|Подвал сайта|Главная страница Huyawo Research|Статья доступна в оригинале на английском языке.|Назад к исследованиям|Исследовательские и инженерные заметки об эффективных открытых моделях, адаптации агентов и оценке систем ИИ.",
uk:"Мова|Перейти до основного вмісту|Статті|Теми досліджень|Рішення|Пошук досліджень|Відкрити меню|Пошук дослідницьких статей|Шукати|Головна|Дослідження|Переглянути статті|Адаптація агентів|Читати статтю|Тема дослідження|Відкриті моделі|Ефективність|Останні дослідження|Фільтрувати за темою|Усі теми|Адаптація|Докази|Оцінювання агентів|Немає опублікованих статей, що відповідають цьому фільтру.|Показати всі статті|12 хв читання|Основна навігація|Мобільна навігація|Шлях навігації|Нижній колонтитул|Головна сторінка Huyawo Research|Стаття доступна в оригіналі англійською.|Назад до досліджень|Дослідницькі та інженерні нотатки про ефективні відкриті моделі, адаптацію агентів і оцінювання систем ШІ.",
zh:"语言|跳转到主要内容|文章|研究主题|解决方案|搜索研究|打开导航|搜索研究文章|搜索|首页|研究|浏览文章|智能体适应|阅读文章|研究主题|开放模型|效率|最新研究|按主题筛选|所有主题|适应|证据|智能体评估|没有符合此筛选条件的已发表文章。|显示所有文章|阅读约 12 分钟|主导航|移动端导航|面包屑导航|页脚|Huyawo Research 首页|本文提供英文原版。|返回研究页面|关于高效开放模型、智能体适应与人工智能系统评估的研究和工程笔记。",
ja:"言語|メインコンテンツへ移動|記事|研究テーマ|ソリューション|研究を検索|ナビゲーションを開く|研究記事を検索|検索|ホーム|研究|記事を見る|エージェントの適応|記事を読む|研究テーマ|オープンモデル|効率性|最新の研究|テーマで絞り込む|すべてのテーマ|適応|証拠|エージェントの評価|条件に一致する公開記事はありません。|すべての記事を表示|読了目安12分|メインナビゲーション|モバイルナビゲーション|パンくずリスト|フッター|Huyawo Research ホーム|この記事は英語の原文でお読みいただけます。|研究ページに戻る|効率的なオープンモデル、エージェントの適応、AIシステムの評価に関する研究・エンジニアリングノート。",
ko:"언어|본문으로 이동|글|연구 주제|솔루션|연구 검색|탐색 메뉴 열기|연구 글 검색|검색|홈|연구|글 둘러보기|에이전트 적응|글 읽기|연구 주제|개방형 모델|효율성|최신 연구|주제별 필터|모든 주제|적응|근거|에이전트 평가|이 필터에 해당하는 공개 글이 없습니다.|모든 글 표시|읽는 데 12분|주 탐색 메뉴|모바일 탐색 메뉴|이동 경로|바닥글|Huyawo Research 홈|이 글은 영어 원문으로 제공됩니다.|연구 페이지로 돌아가기|효율적인 개방형 모델, 에이전트 적응, AI 시스템 평가를 다루는 연구 및 엔지니어링 노트."
};
const restKeys = ["Skip to the article","Copy article link","In this article","1 research article found","No research articles found","Research and engineering notes"];
const rest = {
hi:"लेख पर जाएँ|लेख का लिंक कॉपी करें|इस लेख में|1 शोध लेख मिला|कोई शोध लेख नहीं मिला|शोध और इंजीनियरिंग टिप्पणियाँ",
pt:"Ir para o artigo|Copiar link do artigo|Neste artigo|1 artigo de pesquisa encontrado|Nenhum artigo de pesquisa encontrado|Notas de pesquisa e engenharia",
es:"Ir al artículo|Copiar enlace del artículo|En este artículo|Se encontró 1 artículo de investigación|No se encontraron artículos de investigación|Notas de investigación e ingeniería",
it:"Vai all’articolo|Copia link all’articolo|In questo articolo|1 articolo di ricerca trovato|Nessun articolo di ricerca trovato|Note di ricerca e ingegneria",
fr:"Aller à l’article|Copier le lien de l’article|Dans cet article|1 article de recherche trouvé|Aucun article de recherche trouvé|Notes de recherche et d’ingénierie",
de:"Zum Artikel springen|Artikellink kopieren|In diesem Artikel|1 Forschungsartikel gefunden|Keine Forschungsartikel gefunden|Notizen aus Forschung und Entwicklung",
el:"Μετάβαση στο άρθρο|Αντιγραφή συνδέσμου άρθρου|Σε αυτό το άρθρο|Βρέθηκε 1 ερευνητικό άρθρο|Δεν βρέθηκαν ερευνητικά άρθρα|Σημειώσεις έρευνας και μηχανικής",
tr:"Makaleye atla|Makale bağlantısını kopyala|Bu makalede|1 araştırma makalesi bulundu|Araştırma makalesi bulunamadı|Araştırma ve mühendislik notları",
fa:"رفتن به مقاله|کپی پیوند مقاله|در این مقاله|۱ مقالهٔ پژوهشی یافت شد|هیچ مقالهٔ پژوهشی یافت نشد|یادداشت‌های پژوهشی و مهندسی",
ar:"انتقل إلى المقال|انسخ رابط المقال|في هذا المقال|عُثر على مقال بحثي واحد|لم يُعثر على مقالات بحثية|ملاحظات بحثية وهندسية",
ru:"Перейти к статье|Скопировать ссылку на статью|В этой статье|Найдена 1 исследовательская статья|Исследовательских статей не найдено|Исследовательские и инженерные заметки",
uk:"Перейти до статті|Скопіювати посилання на статтю|У цій статті|Знайдено 1 дослідницьку статтю|Дослідницьких статей не знайдено|Дослідницькі та інженерні нотатки",
zh:"跳转到文章|复制文章链接|本文目录|找到 1 篇研究文章|未找到研究文章|研究与工程笔记",
ja:"記事へ移動|記事のリンクをコピー|この記事の内容|研究記事が1件見つかりました|研究記事が見つかりませんでした|研究・エンジニアリングノート",
ko:"글로 이동|글 링크 복사|이 글의 내용|연구 글 1개를 찾았습니다|연구 글을 찾지 못했습니다|연구 및 엔지니어링 노트"
};
const demo = {
 en:"Demonstration article. Sample text only.",
 hi:"प्रदर्शन लेख। केवल नमूना पाठ।",
 pt:"Artigo demonstrativo. Apenas texto de exemplo.",
 es:"Artículo de demostración. Solo texto de ejemplo.",
 it:"Articolo dimostrativo. Solo testo di esempio.",
 fr:"Article de démonstration. Texte d’exemple uniquement.",
 de:"Demoartikel. Nur Beispieltext.",
 el:"Δοκιμαστικό άρθρο. Περιέχει μόνο κείμενο δείγματος.",
 tr:"Tanıtım makalesi. Yalnızca örnek metin.",
 fa:"مقالهٔ نمایشی. فقط متن نمونه.",
 ar:"مقال تجريبي. نص نموذجي فقط.",
 ru:"Демонстрационная статья. Только пример текста.",
 uk:"Демонстраційна стаття. Лише зразок тексту.",
 zh:"演示文章，仅含示例文字。",
 ja:"デモ記事です。サンプルテキストのみ。",
 ko:"데모 글입니다. 예시 텍스트만 포함합니다."
};
const known = code => typeof code === "string" && Object.hasOwn(names, code);
let saved;
try {saved = localStorage.getItem("huyawo-research-locale");} catch {}
const current = new URL(location.href);
const query = current.searchParams.get("lang");
const fixed = document.documentElement.dataset.articleLocale;
const code = known(fixed) ? fixed : known(query) ? query : known(saved) ? saved : "en";
const rtl = language => language === "ar" || language === "fa";
const dict = new Map();
if (code !== "en") {
  [keys, restKeys].forEach((group,i) => {
    const values=(i ? rest[code] : lines[code]).split("|");
    if (values.length !== group.length) throw new Error("Locale catalog length mismatch: " + code);
    group.forEach((value,idx) => dict.set(value,values[idx]));
  });
}
let pageCatalog={};
try {pageCatalog=JSON.parse(document.querySelector("#huyawo-page-translations")?.textContent ?? "{}");} catch {}
const t = message => {
  const translation=pageCatalog?.[code]?.[message];
  return typeof translation === "string" ? translation : dict.get(message) ?? message;
};
const translateText = str => str.replace(/^(\s*)(.*?)(\s*)$/s, (whole,start,body,end) => {
  if (dict.has(body) || (typeof pageCatalog?.[code]?.[body] === "string")) return start+t(body)+end;
  if (body === "Agentic adaptation · Research") return start+t("Agentic adaptation")+" · "+t("Research")+end;
  if (/^12 min read\s*·$/.test(body)) return start+t("12 min read")+" ·"+end;
  if (body === "Solutions ↗") return start+t("Solutions")+" ↗"+end;
  return whole;
});
const scriptURL = new URL(document.currentScript.src);
const root = new URL("../", scriptURL);

function internalURL(href, base=document.baseURI) {
  if (typeof href !== "string" || !href) return null;
  try {
    const url = new URL(href,base);
    return url.origin===root.origin && url.pathname.startsWith(root.pathname) ? url : null;
  } catch {return null;}
}
function withLanguage(url, language) {
  const next=new URL(url);
  next.searchParams.set("lang",language);
  return next;
}
function readVariants() {
  let configured;
  try {configured=JSON.parse(document.querySelector("#huyawo-article-variants")?.textContent ?? "{}");} catch {return {};}
  if (!configured || typeof configured !== "object" || Array.isArray(configured)) return {};
  return Object.fromEntries(Object.entries(configured)
    .filter(([language,href])=>known(language) && internalURL(href,root))
    .map(([language,href])=>[language,internalURL(href,root)]));
}
document.documentElement.lang = code;
document.documentElement.dir = rtl(code) ? "rtl" : "ltr";
const isArticle = document.body.classList.contains("editorial-article") || Boolean(document.querySelector("main article[data-article-demo]"));
const article = isArticle ? document.querySelector("main article") : null;
const isDemo = article?.hasAttribute("data-article-demo") || document.body.hasAttribute("data-article-demo");
const sourceCode = known(article?.dataset.articleOriginal) ? article.dataset.articleOriginal : "en";
if (article) {
  article.lang = isDemo ? "la" : sourceCode;
  article.dir = !isDemo && rtl(sourceCode) ? "rtl" : "ltr";
} else {
  document.title = "Huyawo Research | "+t("Research and engineering notes");
}
const originals = isArticle ? [] : document.querySelectorAll("#featured, .feature-description, #research-result h3");
for (const node of originals) if (!isDemo && !document.querySelector("[data-opening-listing]")) {node.lang="en"; node.dir="ltr";}
const textWalker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){
  const el = node.parentElement;
  if (!el || el.closest("script,style,[aria-hidden=true],.brand")) return NodeFilter.FILTER_REJECT;
  // The original article and its editorial illustrations/captions are not translated.
  if (article?.contains(el) && !el.closest("[data-ui-chrome]")) return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT;
}});
for (let node=textWalker.nextNode(); node; node=textWalker.nextNode()) node.nodeValue=translateText(node.nodeValue);
for (const element of document.querySelectorAll("[aria-label], [placeholder], [data-i18n]")) {
  for (const attr of ["aria-label","placeholder"]) if (element.hasAttribute(attr)) {
    const value=element.getAttribute(attr);
    element.setAttribute(attr, value.startsWith("Read When an Agent") ? t("Read the article") : t(value === "Article contents" ? "In this article" : value));
  }
  if (element.dataset.i18n) element.textContent=t(element.dataset.i18n);
}
for (const element of document.querySelectorAll("time[datetime]")) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(element.dateTime)) continue;
  const stamp=Date.parse(element.dateTime+"T12:00:00Z");
  if (Number.isFinite(stamp)) element.textContent=new Intl.DateTimeFormat(code,{dateStyle:"long",timeZone:"UTC",calendar:"gregory"}).format(stamp);
}
const annex=document.querySelector("[data-article-language]");
if (isDemo || (!known(fixed) && code!==sourceCode && sourceCode==="en" && !document.querySelector("[data-opening-listing]"))) {
  if (article) {
    const notice = annex || document.createElement("p");
    notice.classList.add("article-language-notice");
    notice.lang = code;
    notice.dir = rtl(code) ? "rtl" : "ltr";
    notice.textContent=isDemo ? demo[code] : t("Article available in the original English.");
    if (!annex) article.querySelector(".article-intro")?.prepend(notice);
  } else {
    const notice=annex || document.createElement("p");
    notice.classList.add("article-language-notice");
    notice.textContent=isDemo ? demo[code] : t("Article available in the original English.");
    if (!annex) document.querySelector(".feature-copy")?.append(notice);
  }
} else if (annex) annex.hidden=true;
const status=document.getElementById("result-status");
if(status) new MutationObserver(()=>{
  const next=t(status.textContent);
  if (status.textContent!==next) status.textContent=next;
}).observe(status,{childList:true,characterData:true,subtree:true});
for (const a of document.querySelectorAll("a[href]")) {
  const href=a.getAttribute("href");
  if (href.startsWith("#")) continue;
  const target=internalURL(href);
  if (target && a.hasAttribute("data-opening-link")) {
    const articles = JSON.parse(document.querySelector("#huyawo-opening-links")?.textContent ?? "{}");
    const localized = internalURL(articles[code], root);
    if (localized) a.href=localized.href;
  } else if(target) a.href=withLanguage(target,code).href;
}
const variants=readVariants();
let mount = document.querySelector("[data-language-switcher]");
if (!mount) {
  mount=document.createElement("span");
  mount.dataset.languageSwitcher="";
  document.querySelector(".controls")?.prepend(mount);
}
if (mount.isConnected) {
  const select=document.createElement("select");
  select.id="research-language";
  select.className="language-select";
  select.setAttribute("aria-label",t("Language"));
  select.title=t("Language");
  for (const [language,label] of Object.entries(names)) {
    const item=new Option(label,language,undefined,language===code);
    item.lang=language;
    item.dir=rtl(language) ? "rtl" : "ltr";
    select.add(item);
  }

  select.addEventListener("change",()=>{
    const next=select.value;
    if(!known(next)) return;
    try {localStorage.setItem("huyawo-research-locale",next);} catch {}
    const destination=variants[next] ?? variants.en ?? current;
    const url=withLanguage(destination,next);
    if (destination===current) url.hash=current.hash;
    location.assign(url.href);
  });
  const ns="http://www.w3.org/2000/svg", icon=document.createElementNS(ns,"svg"), ring=document.createElementNS(ns,"circle"), meridian=document.createElementNS(ns,"ellipse"), equator=document.createElementNS(ns,"path");
  icon.setAttribute("viewBox","0 0 24 24"); icon.setAttribute("aria-hidden","true");
  ring.setAttribute("cx","12");ring.setAttribute("cy","12");ring.setAttribute("r","8.5");
  meridian.setAttribute("cx","12");meridian.setAttribute("cy","12");meridian.setAttribute("rx","3.6");meridian.setAttribute("ry","8.5");
  equator.setAttribute("d","M3.5 12h17");icon.append(ring,meridian,equator);
  mount.title=t("Language")+" · "+names[code];
  mount.replaceChildren(icon,select);
}
})();
