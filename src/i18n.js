import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav": {
        "problem": "Problem",
        "solution": "Solution",
        "howItWorks": "How It Works",
        "team": "Team",
        "faq": "FAQ",
        "cta": "Register Interest"
      },
      "brandName": "Malek",
      "hero": {
        "badge": "First Hybrid Financial Platform in Egypt",
        "title": "Malek – ",
        "titleAccent": "Own Your Financial Decisions",
        "description": "The first integrated Egyptian platform for economic and financial consultations, combining AI and human experts to help you make financial decisions with confidence.",
        "placeholder": "Enter your email",
        "submit": "Register Interest Now",
        "success": "Registered!",
        "trust": "Free Forever – No Credit Card Required",
        "gaugeTitle": "Your Financial Health",
        "statsSaving": "Monthly Saving",
        "statsGoal": "For First Goal",
        "months": "3 Months",
        "notificationTitle": "Excellent Progress!",
        "notificationDesc": "Saved 1200 EGP",
        "aiBadge": "AI Analysis Ready",
        "watchVideo": "Watch Explainer Video",
        "videoPlaceholder": "Add Explainer Video Here",
        "videoHint": "<video src='/explainer.mp4' /> or Iframe"
      },
      "problem": {
        "badge": "The problem no one talks about",
        "title": "Facing these financial problems?",
        "subtitle": "If you feel any of these... Malek was designed for you",
        "cards": [
          { "title": "Don't know where to start?", "desc": "Don't know how to save? Invest? Get out of debt? We understand." },
          { "title": "Expensive Consultations", "desc": "Financial consultant prices in Egypt start from 2000 EGP per session." },
          { "title": "Banks are not neutral", "desc": "Banks offer you their products, not the solution that fits you." },
          { "title": "No one understands your context", "desc": "Most global apps aren't programmed for the Egyptian economy or local financial culture." },
          { "title": "Investment is risky and scary", "desc": "That's natural. But the real risk is not starting at all." }
        ]
      },
      "solution": {
        "badge": "The Solution",
        "title": "How Malek solves these problems?",
        "subtitle": "An integrated platform combining AI power with human expert experience.",
        "features": [
          { "title": "Instant AI Analysis", "desc": "Enter your income and expenses – in seconds you'll know your exact financial situation and your first step." },
          { "title": "Human Consultation at Symbolic Price", "desc": "An online session with a certified financial consultant starting from just 199 EGP." },
          { "title": "Written Personal Plan", "desc": "Every user gets a written financial plan that fits their specific circumstances (not a ready-made template)." },
          { "title": "Monthly Progress Tracking", "desc": "The app follows up with you every month and updates your plan based on what you achieved or changed in your life." },
          { "title": "Educational Content in Egyptian Slang", "desc": "Simplified videos and written materials in Egyptian slang – not complex formal Arabic." },
          { "title": "Interactive Decision Calculator", "desc": "Buy the car or wait? – The calculator shows you the difference after 5 years." }
        ]
      },
      "howItWorks": {
        "badge": "Easy and Simple",
        "title": "Only 4 steps to start your financial path right",
        "steps": [
          { "title": "Register Interest", "desc": "Write your email – we'll send you the registration link as soon as we open." },
          { "title": "Answer a Few Questions", "desc": "Income, expenses, goals – no one will see your data but you." },
          { "title": "Receive Your First Analysis", "desc": "AI sends you a detailed and clear report on your financial status." },
          { "title": "Choose Your Next Step", "desc": "Start on your own with free tools, or book a session with a human consultant." }
        ]
      },
      "calculator": {
        "badge": "Try it yourself",
        "title": "Interactive Decision Calculator",
        "subtitle": "Buy the car or wait? – The calculator shows you the difference",
        "carPrice": "Car Price",
        "monthlySaving": "Monthly Saving",
        "duration": "Duration",
        "years": "Years",
        "year": "Year",
        "calculate": "Calculate Now",
        "totalSaved": "You'll save in {{count}} years",
        "withInvestment": "If you invest (return ~12%)",
        "successAfford": "✅ You'll be able to buy the car in {{count}} years!",
        "failAfford": "⏳ You need about {{months}} months ({{years}} years) to reach it",
        "footer": "Malek will help you make a custom saving plan",
        "placeholder": "Adjust numbers and click 'Calculate Now'",
        "currency": "EGP"
      },
      "team": {
        "badge": "Team",
        "title": "The people behind Malek",
        "subtitle": "A young and passionate team that believes every Egyptian deserves to understand their money",
        "members": [
          { "name": "Karim Hafez", "role": "Product Owner", "bio": "Politics and Economics student, passionate about turning numbers into understandable stories." },
          { "name": "Norhan Abdel Aziz", "role": "Content Lead", "bio": "Politics and Economics graduate, Cairo University. Writes content in people's language." },
          { "name": "Nada Mahmoud", "role": "Finance Lead", "bio": "Commerce Georgia program student, expert in numbers and financial models." },
          { "name": "Mina Ashraf", "role": "CTO", "bio": "Full Stack Developer, turns ideas into working applications." }
        ]
      },
      "faq": {
        "badge": "Have a question?",
        "title": "Frequently Asked Questions",
        "subtitle": "If your question isn't here – contact us at malek.founders@gmail.com",
        "items": [
          { "q": "Is the app free or paid?", "a": "The initial analysis and basic AI are free forever. Human consultations and advanced features are at symbolic prices (starting from 99 EGP)." },
          { "q": "Is my financial data safe?", "a": "We use the same encryption standards banks use. No one will see your data but you." },
          { "q": "Is it suitable for a student budget?", "a": "Yes – most tools are free, and consultation prices are lower than any traditional consultant in the market." },
          { "q": "Can I work with you?", "a": "If you have a background in economics, finance, or programming – send your CV to malek.founders@gmail.com" }
        ]
      },
      "cta": {
        "title": "What are you waiting for?",
        "subtitle": "Register your email now and we'll reach out once the app is live.",
        "placeholder": "Enter your email",
        "submit": "Register My Interest",
        "success": "Success!",
        "trustData": "Your data is safe",
        "trustSpam": "No spam"
      },
      "footer": {
        "rights": "© 2025 Malek – All rights reserved"
      }
    }
  },
  ar: {
    translation: {
      "nav": {
        "problem": "المشكلة",
        "solution": "الحل",
        "howItWorks": "كيف يعمل",
        "team": "الفريق",
        "faq": "الأسئلة",
        "cta": "سجل اهتمامك"
      },
      "brandName": "مالك",
      "hero": {
        "badge": "أول منصة مالية هجينة في مصر",
        "title": "مالك – ",
        "titleAccent": "امتلك قراراتك المالية",
        "description": "أول منصة مصرية متكاملة للاستشارات الاقتصادية والمالية، تجمع بين الذكاء الاصطناعي والخبراء البشر لمساعدتك على اتخاذ قراراتك المالية بثقة.",
        "placeholder": "أدخل بريدك الإلكتروني",
        "submit": "سجل اهتمامك الآن",
        "success": "تم التسجيل!",
        "trust": "مجاني للأبد – لا بطاقة ائتمانية مطلوبة",
        "gaugeTitle": "صحتك المالية",
        "statsSaving": "توفير شهري",
        "statsGoal": "لأول هدف",
        "months": "٣ أشهر",
        "notificationTitle": "تقدم ممتاز!",
        "notificationDesc": "وفرت ١٢٠٠ جنيه",
        "aiBadge": "تحليل AI جاهز",
        "watchVideo": "شاهد الفيديو التوضيحي",
        "videoPlaceholder": "أضف الفيديو التوضيحي هنا",
        "videoHint": "<video src='/explainer.mp4' /> أو Iframe"
      },
      "problem": {
        "badge": "المشكلة اللي محدش بيتكلم عنها",
        "title": "هل تواجه هذه المشاكل المالية؟",
        "subtitle": "لو أي مشكلة من دول حاسس بيها... يبقى مالك اتصمم ليك",
        "cards": [
          { "title": "مش عارف تبدأ منين؟", "desc": "مش عارف تحوش؟ مش عارف تستثمر؟ مش عارف تخرج من الدين؟ إحنا فاهمين." },
          { "title": "الاستشارات غالية جداً", "desc": "أسعار المستشارين الماليين في مصر بتبدأ من 2000 جنيه للجلسة الواحدة." },
          { "title": "البنوك مش محايدة", "desc": "البنوك بتقدملك منتجاتها مش الحل اللي يناسبك." },
          { "title": "مفيش حد فاهم ظروفك", "desc": "أغلب التطبيقات العالمية مش مبرمجة على الاقتصاد المصري ولا الثقافة المالية المحلية." },
          { "title": "الاستثمار خطر وخايف تخسر", "desc": "وده طبيعي. بس الخطر الحقيقي إنك متبدأش خالص." }
        ]
      },
      "solution": {
        "badge": "الحل",
        "title": "مالك بيحل المشكلة دي بإيه؟",
        "subtitle": "منصة متكاملة بتجمع بين قوة الذكاء الاصطناعي وخبرة المستشارين البشر",
        "features": [
          { "title": "تحليل مالي فوري بالذكاء الاصطناعي", "desc": "ادخل دخلك ومصروفاتك – خلال ثواني هتعرف وضعك المالي بالضبط وإيه أول خطوة تعملها." },
          { "title": "استشارة بشرية بسعر رمزي", "desc": "جلسة أونلاين مع مستشار مالي معتمد بتبدأ من 199 جنيه بس." },
          { "title": "خطة شخصية مكتوبة", "desc": "كل مستخدم بياخد خطة مالية مكتوبة تناسب ظروفه بالضبط (مش قالب جاهز)." },
          { "title": "تتبع التقدم الشهري", "desc": "التطبيق يتابع معاك كل شهر ويحدث خطتك حسب اللي حققته أو غيرته في حياتك." },
          { "title": "محتوى تعليمي بالعامية المصرية", "desc": "فيديوهات ومواد مكتوبة بالعامية المصرية المبسطة – مش عربي فصيح معقد." },
          { "title": "حاسبة قرارات تفاعلية", "desc": "اشتري العربية ولا استنى؟ – الحاسبة توريك الفرق بعد 5 سنين." }
        ]
      },
      "howItWorks": {
        "badge": "سهل وبسيط",
        "title": "4 خطوات بس لتبدأ طريقك المالي الصح",
        "steps": [
          { "title": "سجل اهتمامك", "desc": "اكتب إيميلك – هنبعتلك رابط التسجيل بمجرد ما نفتح." },
          { "title": "أجاوب على كام سؤال", "desc": "دخلك، مصروفاتك، أهدافك – كده كده محدش هيشوف بياناتك غير انت." },
          { "title": "استلم تحليلك الأول", "desc": "الذكاء الاصطناعي يبعتلك تقرير مفصل وواضح عن وضعك المالي." },
          { "title": "اختر خطوتك الجاية", "desc": "إما تبدأ بنفسك بالأدوات المجانية، أو تحجز جلسة مع مستشار بشري." }
        ]
      },
      "calculator": {
        "badge": "جربها بنفسك",
        "title": "حاسبة القرارات التفاعلية",
        "subtitle": "اشتري العربية ولا استنى؟ – الحاسبة توريك الفرق",
        "carPrice": "سعر العربية",
        "monthlySaving": "توفيرك الشهري",
        "duration": "المدة",
        "years": "سنين",
        "year": "سنة",
        "calculate": "احسب دلوقتي",
        "totalSaved": "هتوفر في {{count}} سنين",
        "withInvestment": "لو استثمرت التوفير (عائد ~١٢٪)",
        "successAfford": "✅ هتقدر تشتري العربية كمان {{count}} سنين!",
        "failAfford": "⏳ محتاج حوالي {{months}} شهر ({{years}} سنة) عشان توصل",
        "footer": "مالك هيساعدك تعمل خطة توفير مخصصة ليك",
        "placeholder": "عدّل الأرقام واضغط \"احسب دلوقتي\"",
        "currency": "جنيه"
      },
      "team": {
        "badge": "الفريق",
        "title": "اللي بيشتغلوا ورا مالك",
        "subtitle": "فريق شاب ومتحمس بيؤمن إن كل مصري يستاهل يفهم فلوسه",
        "members": [
          { "name": "كريم حافظ", "role": "Product Owner", "bio": "طالب سياسة واقتصاد، شغوف بتحويل الأرقام لقصص مفهومة." },
          { "name": "نورهان عبد العزيز", "role": "Content Lead", "bio": "خريجة سياسة واقتصاد، جامعة القاهرة. بتكتب المحتوى بلغة الناس." },
          { "name": "ندى محمود", "role": "Finance Lead", "bio": "طالبة تجارة برنامج جورجيا، خبيرة بالأرقام والنماذج المالية." },
          { "name": "مينا أشرف", "role": "CTO", "bio": "Full Stack Developer، بيحول الأفكار لتطبيقات شغالة." }
        ]
      },
      "faq": {
        "badge": "عندك سؤال؟",
        "title": "أسئلة بتتسأل كتير",
        "subtitle": "لو سؤالك مش هنا – كلمنا على malek.founders@gmail.com",
        "items": [
          { "q": "التطبيق مجاني ولا بفلوس؟", "a": "التحليل المبدئي والذكاء الاصطناعي الأساسي مجاني للأبد. الاستشارات البشرية والميزات المتقدمة بأسعار رمزية (تبدأ من 99 جنيه)." },
          { "q": "بياناتي المالية آمنة؟", "a": "بنستخدم نفس معايير التشفير اللي البنوك بتستخدمها. محدش هيشوف بياناتك غيرك." },
          { "q": "مناسب لميزانية الطالب؟", "a": "أيوه – أغلب الأدوات مجانية، والاستشارات أسعارها أقل من أي مستشار تقليدي في السوق." },
          { "q": "ينفع أشتغل معاكم؟", "a": "لو عندك خلفية في الاقتصاد، المالية، أو البرمجة – ابعت سيرتك الذاتية على malek.founders@gmail.com" }
        ]
      },
      "cta": {
        "title": "مستنى إيه؟",
        "subtitle": "سجل إيميلك دلوقتي وهنوصلك أول ما التطبيق ينزل.",
        "placeholder": "أدخل بريدك الإلكتروني",
        "submit": "سجل اهتمامي",
        "success": "تم بنجاح!",
        "trustData": "بياناتك في أمان",
        "trustSpam": "لا رسائل مزعجة"
      },
      "footer": {
        "rights": "© 2025 مالك – جميع الحقوق محفوظة"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "ar", // Default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
