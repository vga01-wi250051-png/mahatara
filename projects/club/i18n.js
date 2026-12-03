(function(){
  var phrases={
    "Home":["ホーム","मुख्य पृष्ठ"],"Menu":["メニュー","मेनु"],"Our story":["私たちについて","हाम्रो कथा"],"Visit us":["店舗情報","हामीलाई भेट्नुहोस्"],"CAFE & KITCHEN":["カフェ＆キッチン","क्याफे र भान्सा"],
    "Language":["言語","भाषा"],"A little pause in the city":["街の小さな休息","सहरको सानो विश्राम"],"Good food.":["おいしい料理。","स्वादिलो खाना।"],"Gentle":["やさしい","शान्त"]," moments.":["ひととき。","क्षणहरू।"],
    "A neighborhood cafe for slow mornings, seasonal plates, and one more cup of coffee. Find your sunny corner in the heart of Tokyo.":["ゆっくり過ごす朝や旬の料理、もう一杯のコーヒーを楽しめる街のカフェ。東京の中心で、陽だまりの席を見つけてください。","ढिलो बिहान, मौसमी परिकार र अर्को एक कप कफीका लागि छिमेकको क्याफे। टोकियोको मुटुमा आफ्नो घमाइलो कुना भेट्नुहोस्।"],
    "Explore our menu":["メニューを見る","हाम्रो मेनु हेर्नुहोस्"],"Find us in Tokyo":["東京の店舗情報","टोकियोमा हामीलाई भेट्नुहोस्"],"Open daily · 8:00 AM – 6:00 PM":["毎日営業 · 8:00〜18:00","दैनिक खुला · बिहान ८:००–साँझ ६:००"],
    "Made slowly,":["ゆっくり作り、","धैर्यपूर्वक बनाइन्छ,"],"served warmly.":["心を込めてお出しします。","मायापूर्वक पस्किन्छौं।"],"Welcome to Komorebi":["こもれびへようこそ","कोमोरेबीमा स्वागत छ"],
    "A soft landing":["ほっとできる場所","मन शान्त पार्ने ठाउँ"],"for busy days.":["忙しい日のために。","व्यस्त दिनहरूका लागि।"],
    "Komorebi is the sunlight that slips through the trees. We made this little cafe to bring that same calm into everyday life—with honest ingredients, thoughtful cooking, and a seat waiting just for you.":["木漏れ日とは、木々の間から差し込む光のこと。誠実な食材と丁寧な料理、あなたのための席を用意して、日常にその穏やかさを届ける小さなカフェを作りました。","कोमोरेबी भनेको रूखका पातबीचबाट छिर्ने घाम हो। ताजा सामग्री, ध्यानपूर्वक पकाइएको खाना र तपाईंका लागि तयार सिटसहित दैनिक जीवनमा त्यही शान्ति ल्याउन हामीले यो सानो क्याफे बनाएका हौँ।"],
    "A little about us":["私たちについて","हाम्रो बारेमा"],"From our kitchen":["キッチンから","हाम्रो भान्साबाट"],"A few favorites":["おすすめの品","हाम्रा केही मनपर्ने परिकार"],
    "See the full menu":["メニューをすべて見る","पूरा मेनु हेर्नुहोस्"],"ALL-DAY BRUNCH":["終日ブランチ","दिनभरि ब्रन्च"],
    "Garden toast plate":["ガーデントーストプレート","गार्डेन टोस्ट प्लेट"],"Avocado, soft eggs, greens & sourdough":["アボカド、半熟卵、野菜、サワードウ","एभोकाडो, नरम अण्डा, साग र सावरडो"],
    "HOUSE COFFEE":["ハウスコーヒー","हाउस कफी"],"Honey oat latte":["ハニーオーツラテ","मह र ओटको लाटे"],"Double espresso, oat milk & Tokyo honey":["ダブルエスプレッソ、オーツミルク、東京産はちみつ","डबल एस्प्रेसो, ओट दूध र टोकियोको मह"],
    "BAKED FRESH":["焼きたて","ताजा बेक गरिएको"],"Matcha cloud cake":["抹茶のクラウドケーキ","माचा क्लाउड केक"],"Uji matcha sponge & whipped cream":["宇治抹茶スポンジとホイップクリーム","उजी माचा स्पन्ज र ह्विप्ड क्रिम"],
    "Your table is waiting":["お席をご用意しています","तपाईंको टेबल पर्खिरहेको छ"],"Make room for":["心とお腹に余白を","केही रमाइलोका लागि ठाउँ बनाउनुहोस्"],"something lovely.":["素敵なひとときを。","केही सुन्दर क्षणका लागि।"],
    "Hours & location":["営業時間・アクセス","समय र स्थान"],"Tokyo, Japan · Seasonal plates, everyday warmth.":["東京、日本 · 季節の料理と日々のぬくもり。","टोकियो, जापान · मौसमी परिकार र दैनिक आत्मीयता।"],
    "Good things, made with care":["心を込めて作るおいしさ","मायापूर्वक बनाइएका स्वादिला परिकार"],"Made fresh.":["できたてを。","ताजा बनाइन्छ।"],"Enjoyed slowly.":["ゆっくり味わう。","बिस्तारै स्वाद लिनुहोस्।"],
    "Seasonal ingredients, familiar favorites, and little treats from our kitchen in Tokyo.":["旬の食材、定番の味、東京のキッチンから届く小さなお楽しみ。","मौसमी सामग्री, परिचित मनपर्ने स्वाद र टोकियोको हाम्रो भान्साबाट साना मिठा परिकार।"],
    "Please let our team know about allergies or dietary needs.":["アレルギーや食事制限がある方はスタッフにお知らせください。","कुनै एलर्जी वा खानपानसम्बन्धी आवश्यकता भए हाम्रो टोलीलाई जानकारी दिनुहोस्।"],
    "Brunch & plates":["ブランチとプレート","ब्रन्च र प्लेटहरू"],"A good start, whenever your morning begins.":["朝の始まりがいつでも、素敵な一日のスタートを。","तपाईंको बिहान जतिबेला सुरु भए पनि, दिनको राम्रो सुरुवात।"],
    "Fresh toast topped with avocado, egg, and greens":["アボカド、卵、野菜をのせた焼きたてのトースト","एभोकाडो, अण्डा र सागले सजाइएको ताजा टोस्ट"],
    "Garden toast plate":["ガーデントーストプレート","गार्डेन टोस्ट प्लेट"],"Avocado, soft eggs, seasonal greens & sourdough":["アボカド、半熟卵、旬の野菜、サワードウ","एभोकाडो, नरम अण्डा, मौसमी साग र सावरडो"],
    "Tokyo morning pancakes":["東京の朝のパンケーキ","टोकियो बिहानका प्यानकेक"],"Fluffy ricotta pancakes, berries & maple butter":["ふわふわのリコッタパンケーキ、ベリー、メープルバター","फुलका रिकोटा प्यानकेक, बेरी र मेपल बटर"],
    "Roasted mushroom bowl":["ローストマッシュルームボウル","रोस्टेड च्याउको बाउल"],"Brown rice, miso mushrooms, greens & sesame":["玄米、味噌マッシュルーム、野菜、ごま","ब्राउन राइस, मिसो च्याउ, साग र तिल"],
    "Soup & sourdough":["スープとサワードウ","सुप र सावरडो"],"Today's seasonal soup with toasted house bread":["本日の季節のスープと自家製パンのトースト","आजको मौसमी सुप र हाम्रो टोस्ट गरिएको ब्रेड"],
    "All day":["終日","दिनभरि"],"Coffee & tea":["コーヒーとお茶","कफी र चिया"],"Carefully brewed, with beans roasted close to home.":["近くで焙煎した豆を丁寧に抽出します。","नजिकै रोस्ट गरिएका बिन्सबाट ध्यानपूर्वक बनाइएको।"],
    "Freshly made lattes served in ceramic cups":["陶器のカップでお出しする、できたてのラテ","सिरेमिक कपमा पस्किएको ताजा लाटे"],
    "Komorebi house blend":["こもれびハウスブレンド","कोमोरेबी हाउस ब्लेन्ड"],"Chocolate, toasted almond & a soft finish":["チョコレート、ローストアーモンド、やさしい余韻","चकलेट, रोस्टेड बदाम र नरम स्वाद"],
    "Double espresso, oat milk & local Tokyo honey":["ダブルエスプレッソ、オーツミルク、東京産はちみつ","डबल एस्प्रेसो, ओट दूध र टोकियोको स्थानीय मह"],
    "Matcha latte":["抹茶ラテ","माचा लाटे"],"Stone-ground Uji matcha, whisked to order":["石臼挽きの宇治抹茶を一杯ずつ点てます","ढुङ्गामा पिसिएको उजी माचा अर्डरपछि फेटिन्छ"],
    "Seasonal tea":["季節のお茶","मौसमी चिया"],"A pot of fragrant Japanese tea, selected daily":["毎日選ぶ香り豊かな日本茶をポットで","हरेक दिन छानिएको सुगन्धित जापानी चिया"],
    "A little something sweet":["甘いものを少し","केही मिठो"],"From the oven":["オーブンから","ओभनबाट"],"Small-batch bakes, made right here every morning.":["毎朝ここで焼く、少量ずつの焼き菓子。","हरेक बिहान यहीँ थोरै मात्रामा ताजा बेक गरिएका परिकार।"],
    "A slice of matcha cheesecake with matcha drinks":["抹茶ドリンクと抹茶チーズケーキ","माचा पेयसँग माचा चीजकेकको टुक्रा"],
    "Uji matcha sponge, cream & a touch of white chocolate":["宇治抹茶スポンジ、クリーム、ホワイトチョコレート","उजी माचा स्पन्ज, क्रिम र अलिकति सेतो चकलेट"],
    "Brown butter banana bread":["焦がしバターのバナナブレッド","ब्राउन बटर बनाना ब्रेड"],"Warm slice with a little cultured butter":["温めた一切れに発酵バターを添えて","तातो टुक्रासँग अलिकति कल्चर्ड बटर"],
    "Today's fruit tart":["本日のフルーツタルト","आजको फल टार्ट"],"Seasonal fruit, vanilla custard & crisp pastry":["旬の果物、バニラカスタード、サクサクの生地","मौसमी फल, भ्यानिला कस्टर्ड र कुरकुरे पेस्ट्री"],
    "Menu and prices may change with the seasons. All prices include tax.":["メニューと価格は季節により変更する場合があります。価格はすべて税込みです。","मौसमअनुसार मेनु र मूल्य परिवर्तन हुन सक्छ। सबै मूल्यमा कर समावेश छ।"],
    "A neighborhood kind of place":["街に寄り添う場所","छिमेकको आत्मीय ठाउँ"],"Rooted in Tokyo.":["東京に根ざし、","टोकियोमा जरा गाडेको।"],"Made for everyone.":["誰もが過ごせる場所。","सबैका लागि बनाइएको।"],
    "We believe a cafe can be more than a quick stop. It can be a familiar hello, a generous plate, and a quiet moment in a busy city.":["カフェは立ち寄るだけの場所ではないと考えています。いつもの挨拶、たっぷりの一皿、忙しい街の静かなひとときを過ごせる場所です。","क्याफे केवल केहीबेर रोकिने ठाउँभन्दा बढी हुन सक्छ भन्ने हाम्रो विश्वास छ। चिनिएको अभिवादन, भरिपूर्ण परिकार र व्यस्त सहरमा शान्त क्षण दिने ठाउँ।"],
    "The meaning of Komorebi":["「こもれび」の意味","कोमोरेबीको अर्थ"],"Sunlight through":["木々の間から差す","रूखका पातबीचबाट छिर्ने"],"the leaves.":["木漏れ日。","घाम।"],
    "Komorebi is a Japanese word for the dappled light that filters through trees. We chose the name because it feels like the kind of everyday magic we want to share: warm, unhurried, and easy to miss unless you pause.":["こもれびは、木々の間から差し込む光を表す日本語です。立ち止まらなければ見過ごしてしまうような、温かく穏やかな日常の魔法を届けたいと思い、この名前を選びました。","कोमोरेबी जापानी शब्द हो, जसले रूखका पातबाट छिर्ने घामलाई जनाउँछ। केहीबेर नरोके छुट्न सक्ने न्यानो र शान्त दैनिक जादु बाँड्न चाहेर हामीले यो नाम रोजेका हौँ।"],
    "Our kitchen follows the seasons, works with local growers when we can, and makes each dish with care. Come by on your own, meet a friend, or stay a little longer over coffee.":["私たちのキッチンは季節に寄り添い、できる限り地元の生産者と協力し、一皿ずつ丁寧に作ります。お一人でも、友人とでも、コーヒーを飲みながらゆっくりお過ごしください。","हाम्रो भान्साले मौसमअनुसार काम गर्छ, सम्भव भएसम्म स्थानीय उत्पादकसँग सहकार्य गर्छ र हरेक परिकार ध्यानपूर्वक बनाउँछ। एक्लै आउनुहोस्, साथी भेट्नुहोस् वा कफीसँग केहीबेर बस्नुहोस्।"],
    "See what's cooking":["今日のメニューを見る","आज के पाक्दैछ हेर्नुहोस्"],"What matters to us":["私たちが大切にすること","हाम्रा प्राथमिकता"],
    "Simple things,":["シンプルなことを、","साधारण कुराहरू,"],"done thoughtfully.":["丁寧に。","ध्यानपूर्वक।"],
    "Seasonal & local":["旬のもの、地元のもの","मौसमी र स्थानीय"],"We let the seasons guide our menu and choose fresh ingredients from nearby makers.":["季節に合わせてメニューを考え、近くの生産者から新鮮な食材を選びます。","मौसमअनुसार मेनु बनाउँछौँ र नजिकका उत्पादकबाट ताजा सामग्री छान्छौँ।"],
    "Made with care":["心を込めて","मायापूर्वक बनाइएको"],"From the first coffee to the last slice of cake, every detail gets a little attention.":["最初のコーヒーから最後のケーキまで、細部にも心を配ります。","पहिलो कफीदेखि अन्तिम केकको टुक्रासम्म, हरेक कुरामा ध्यान दिन्छौँ।"],
    "Room for everyone":["誰もがくつろげる場所","सबैका लागि ठाउँ"],"Come as you are. There is always a welcoming seat and something good to share.":["気軽にお越しください。いつでも温かく迎える席と、分かち合いたいおいしさがあります。","जस्तो हुनुहुन्छ त्यस्तै आउनुहोस्। स्वागत गर्ने सिट र बाँड्न मिल्ने स्वादिलो कुरा सधैँ छ।"],
    "Come say hello":["ぜひお立ち寄りください","आउनुहोस्, भेटौँ"],"Find your way":["こもれびへの道を","कोमोरेबीसम्मको बाटो"],"to Komorebi.":["見つけてください。","पत्ता लगाउनुहोस्।"],
    "Just off the neighborhood's leafy backstreets. Stop by for brunch, coffee, or a little breather.":["緑豊かな裏通りを少し入った場所にあります。ブランチやコーヒー、ひと休みにお立ち寄りください。","हरियालीयुक्त छिमेकी गल्लीको नजिकै छ। ब्रन्च, कफी वा केहीबेर विश्रामका लागि आउनुहोस्।"],
    "Open map":["地図を開く","नक्सा खोल्नुहोस्"],"Visit & contact":["店舗情報・お問い合わせ","भेटघाट र सम्पर्क"],"Location":["場所","स्थान"],"Address":["住所","ठेगाना"],"Hours":["営業時間","समय"],"Say hello":["お問い合わせ","सम्पर्क"],"Monday – Sunday":["月曜日〜日曜日","सोमबार–आइतबार"],"Tokyo, Japan":["東京、日本","टोकियो, जापान"],"Shibuya City, Tokyo":["東京都渋谷区","शिबुया सिटी, टोकियो"],"Japan":["日本","जापान"],"Walk-ins are always welcome.":["ご予約なしでもいつでも歓迎です。","बिना बुकिङ पनि सधैँ स्वागत छ।"],
    "Illustration of the sun shining through a tree":["木々の間から差し込む太陽のイラスト","रूखबाट छिर्दै गरेको घामको चित्र"],"Illustration of a warm cup of coffee and a pastry":["温かいコーヒーとペストリーのイラスト","तातो कफी र पेस्ट्रीको चित्र"],
    "Komorebi Cafe | Tokyo":["こもれびカフェ | 東京","कोमोरेबी क्याफे | टोकियो"],"Menu | Komorebi Cafe":["メニュー | こもれびカフェ","मेनु | कोमोरेबी क्याफे"],"Our story | Komorebi Cafe":["私たちについて | こもれびカフェ","हाम्रो कथा | कोमोरेबी क्याफे"],
    "A cozy neighborhood cafe in Tokyo serving seasonal brunch, coffee, and handmade desserts.":["旬のブランチやコーヒー、手作りデザートを提供する東京の居心地のよい街のカフェ。","मौसमी ब्रन्च, कफी र हातैले बनाइएका मिठाई पस्किने टोकियोको आरामदायी छिमेकको क्याफे।"],
    "Explore the seasonal brunch, coffee, and dessert menu at Komorebi Cafe in Tokyo.":["東京のこもれびカフェで、季節のブランチやコーヒー、デザートのメニューをご覧ください。","टोकियोको कोमोरेबी क्याफेमा मौसमी ब्रन्च, कफी र मिठाईको मेनु हेर्नुहोस्।"],
    "Meet the people and philosophy behind Komorebi Cafe, a neighborhood cafe in Tokyo, Japan.":["日本・東京の街のカフェ「こもれびカフェ」の人々と大切にしている考えをご紹介します。","जापानको टोकियोस्थित कोमोरेबी क्याफेका मानिस र दर्शनबारे जान्नुहोस्।"]
  };
  Object.keys(phrases).forEach(function(key){
    if(key!==key.trim()){
      phrases[key.trim()]=phrases[key];
      delete phrases[key];
    }
  });
  var titles={
    en:["Komorebi Cafe | Tokyo","Menu | Komorebi Cafe","Our story | Komorebi Cafe"],
    ja:["こもれびカフェ | 東京","メニュー | こもれびカフェ","私たちについて | こもれびカフェ"],
    ne:["कोमोरेबी क्याफे | टोकियो","मेनु | कोमोरेबी क्याफे","हाम्रो कथा | कोमोरेबी क्याफे"]
  };
  var descriptions={
    en:["A cozy neighborhood cafe in Tokyo serving seasonal brunch, coffee, and handmade desserts.","Explore the seasonal brunch, coffee, and dessert menu at Komorebi Cafe in Tokyo.","Meet the people and philosophy behind Komorebi Cafe, a neighborhood cafe in Tokyo, Japan."],
    ja:["旬のブランチやコーヒー、手作りデザートを提供する東京の居心地のよい街のカフェ。","東京のこもれびカフェで、季節のブランチやコーヒー、デザートのメニューをご覧ください。","日本・東京の街のカフェ「こもれびカフェ」の人々と大切にしている考えをご紹介します。"],
    ne:["मौसमी ब्रन्च, कफी र हातैले बनाइएका मिठाई पस्किने टोकियोको आरामदायी छिमेकको क्याफे।","टोकियोको कोमोरेबी क्याफेमा मौसमी ब्रन्च, कफी र मिठाईको मेनु हेर्नुहोस्।","जापानको टोकियोस्थित कोमोरेबी क्याफेका मानिस र दर्शनबारे जान्नुहोस्।"]
  };
  var language=document.getElementById("language");
  var page=location.pathname.endsWith("menu.html")?1:location.pathname.endsWith("about.html")?2:0;
  function applyLanguage(code){
    code=code==="ja"||code==="ne"?code:"en";
    document.documentElement.lang=code;
    document.title=titles[code][page];
    document.querySelector('meta[name="description"]').setAttribute("content",descriptions[code][page]);
    var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    var node;
    while(node=walker.nextNode()){
      if(node.parentElement.closest("script,style,select,option"))continue;
      if(!Object.prototype.hasOwnProperty.call(node,"sourceText"))node.sourceText=node.nodeValue;
      var source=node.sourceText.trim();
      if(phrases[source]){
        var lead=node.sourceText.match(/^\s*/)[0],tail=node.sourceText.match(/\s*$/)[0];
        node.nodeValue=lead+(code==="en"?source:phrases[source][code==="ja"?0:1])+tail;
      }
    }
    document.querySelectorAll("img[alt], [aria-label]").forEach(function(element){
      ["alt","aria-label"].forEach(function(attribute){
        if(!element.hasAttribute(attribute))return;
        var original=element.getAttribute("data-i18n-"+attribute)||element.getAttribute(attribute);
        if(!element.hasAttribute("data-i18n-"+attribute))element.setAttribute("data-i18n-"+attribute,original);
        var value=phrases[original];
        if(value)element.setAttribute(attribute,code==="en"?original:value[code==="ja"?0:1]);
      });
    });
  }
  language.addEventListener("change",function(){
    localStorage.setItem("siteLanguage",language.value);
    applyLanguage(language.value);
  });
  var saved=localStorage.getItem("siteLanguage");
  language.value=saved==="ja"||saved==="ne"?saved:"en";
  applyLanguage(language.value);
})();
