var translations={
  en:{
    languageLabel:"Language",navAbout:"About",navSkills:"Skills",navProjects:"Projects",navContact:"Contact",badge:"Open to<br>internships",hello:"Hello, I’m",rolePrefix:"I’m an IT student and",
    aboutTitle:"About me",aboutText:"I’m a Nepali student in Japan, currently studying <b>IT and Web</b>. I enjoy turning what I learn into my own <b>projects</b> and building useful websites.",
    yearTwo:"Year 2",student:"IT student",projectsBuilt:"projects built",toolsLanguages:"tools and languages",skillsTitle:"Skills",projectsTitle:"What I’ve built",
    cafeTitle:"Cafe & restaurant website",cafeDescription:"A multi-page cafe and restaurant website with a seasonal menu, story, and Tokyo location details.",cafeTag:"Cafe",
    teamwork:"Teamwork",gamesTitle:"Games & Fun",gamesDescription:"Guide a happy red ball through a forest, collect coins, dodge monsters, and reach the finish.",
    raraTitle:"Rara Lake travel guide",raraDescription:"A photo-rich Rara Lake guide with trekking routes, a map, park history, and responsible travel tips.",raraTag:"Nepal travel",viewProject:"View project",
    contactTitle:"Let’s build something",words:["web developer","problem solver","fast learner"],skillProgramming:"Programming Languages",skillFrontend:"Frontend",skillBackend:"Backend",skillDesign:"Design"
  },
  ja:{
    languageLabel:"言語",navAbout:"プロフィール",navSkills:"スキル",navProjects:"制作実績",navContact:"お問い合わせ",badge:"インターン<br>歓迎",hello:"こんにちは、",rolePrefix:"ITを学ぶ学生・",
    aboutTitle:"自己紹介",aboutText:"ネパール出身で、日本で<b>IT・Web</b>を学んでいます。学んだことを活かして、自分の<b>プロジェクト</b>や便利なWebサイトを作るのが好きです。",
    yearTwo:"2年生",student:"IT学生",projectsBuilt:"制作したプロジェクト",toolsLanguages:"ツール・プログラミング言語",skillsTitle:"スキル",projectsTitle:"制作したもの",
    cafeTitle:"カフェ・レストランのWebサイト",cafeDescription:"季節のメニューやお店の紹介、東京の店舗情報を掲載したカフェ・レストランのWebサイトです。",cafeTag:"カフェ",
    teamwork:"チーム制作",gamesTitle:"ゲーム＆遊び",gamesDescription:"赤いボールを森の中で動かし、コインを集めながらモンスターを避けてゴールを目指すゲームです。",
    raraTitle:"ララ湖の旅行ガイド",raraDescription:"ララ湖の写真、トレッキングルート、地図、公園の歴史、環境に配慮した旅行のヒントを紹介します。",raraTag:"ネパール旅行",viewProject:"制作物を見る",
    contactTitle:"一緒に何か作りましょう",words:["Web開発者","問題解決が得意","学ぶことが好き"],skillProgramming:"プログラミング言語",skillFrontend:"フロントエンド",skillBackend:"バックエンド",skillDesign:"デザイン"
  },
  ne:{
    languageLabel:"भाषा",navAbout:"मेरो बारेमा",navSkills:"सीपहरू",navProjects:"परियोजनाहरू",navContact:"सम्पर्क",badge:"इन्टर्नशिपका लागि<br>उपलब्ध",hello:"नमस्ते, म",rolePrefix:"म IT विद्यार्थी र",
    aboutTitle:"मेरो बारेमा",aboutText:"म नेपालबाट आएको विद्यार्थी हुँ र अहिले जापानमा <b>IT र Web</b> पढ्दै छु। आफूले सिकेका कुरा प्रयोग गरेर आफ्नै <b>परियोजना</b> र उपयोगी वेबसाइट बनाउन मलाई मन पर्छ।",
    yearTwo:"दोस्रो वर्ष",student:"IT विद्यार्थी",projectsBuilt:"बनाएका परियोजना",toolsLanguages:"उपकरण र भाषा",skillsTitle:"सीपहरू",projectsTitle:"मैले बनाएका परियोजनाहरू",
    cafeTitle:"क्याफे र रेस्टुरेन्ट वेबसाइट",cafeDescription:"मौसमी मेनु, क्याफेको परिचय र टोकियोको स्थान विवरण भएको बहुपृष्ठ वेबसाइट।",cafeTag:"क्याफे",
    teamwork:"टोलीमा काम",gamesTitle:"खेल र रमाइलो",gamesDescription:"रातो बललाई जंगलमा चलाउनुहोस्, सिक्का जम्मा गर्नुहोस्, राक्षस छल्दै अन्तिम झण्डासम्म पुग्नुहोस्।",
    raraTitle:"रारा ताल यात्रा गाइड",raraDescription:"रारा तालका फोटो, ट्रेकिङ मार्ग, नक्सा, पार्कको इतिहास र जिम्मेवार पर्यटनका सुझावसहितको गाइड।",raraTag:"नेपाल भ्रमण",viewProject:"परियोजना हेर्नुहोस्",
    contactTitle:"सँगै केही बनाऔँ",words:["वेब डेभलपर","समस्या समाधानकर्ता","छिटो सिक्ने"],skillProgramming:"प्रोग्रामिङ भाषा",skillFrontend:"फ्रन्टएन्ड",skillBackend:"ब्याकएन्ड",skillDesign:"डिजाइन"
  }
};

var language=document.getElementById("language"),currentLanguage="en",word=document.getElementById("word"),wordIndex=0;

function setLanguage(code){
  currentLanguage=translations[code]?code:"en";
  localStorage.setItem("siteLanguage",currentLanguage);
  var text=translations[currentLanguage];
  document.documentElement.lang=currentLanguage;
  document.title=currentLanguage==="ja"?"マハタラ・プラカシュ – IT・Webポートフォリオ":currentLanguage==="ne"?"महातारा प्रकाश – IT र Web पोर्टफोलियो":"MAHATARA PRAKASH – IT & Web Portfolio";
  document.querySelectorAll("[data-i18n]").forEach(function(element){
    element.innerHTML=text[element.dataset.i18n];
  });
  wordIndex=0;
  word.textContent=text.words[wordIndex];
}

language.addEventListener("change",function(){setLanguage(language.value)});
var savedLanguage=localStorage.getItem("siteLanguage");
language.value=translations[savedLanguage]?savedLanguage:"en";
setLanguage(language.value);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(function(){
  var words=translations[currentLanguage].words;
  wordIndex=(wordIndex+1)%words.length;
  word.textContent=words[wordIndex];
},2400);
