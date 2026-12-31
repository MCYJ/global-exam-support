
'use strict';
const find = selector => document.querySelector(selector);
const url = new URL(location.href);
const preferred = url.searchParams.get('lang') || navigator.language;
const korean = preferred.startsWith('ko');
const text = (en, ko) => korean ? ko : en;
const language = text('en','ko');
document.documentElement.lang = language;
if (korean) document.title = find('title').dataset.ko;
const picture = find('.mascot');
if (korean) picture.alt = picture.dataset.ko;
document.querySelectorAll('a[href^="."]').forEach(a => {
  if (url.searchParams.has('lang')) a.href += '?lang=' + encodeURIComponent(preferred);
});
const notices = {"en-US": {"benefit": "Study for free. Printing word lists and saving them as PDFs require an optional monthly or annual subscription.", "renewal": "Your subscription renews automatically at the price shown in the App Store unless you cancel it in your Apple Account settings.", "terms": "Terms of Use", "privacy": "Privacy Policy"}, "en-CA": {"benefit": "Study for free. Printing word lists and saving them as PDFs require an optional monthly or annual subscription.", "renewal": "Your subscription renews automatically at the price shown in the App Store unless you cancel it in your Apple Account settings.", "terms": "Terms of Use", "privacy": "Privacy Policy"}, "en-GB": {"benefit": "Study for free. Printing word lists and saving them as PDFs require an optional monthly or annual subscription.", "renewal": "Your subscription renews automatically at the price shown in the App Store unless you cancel it in your Apple Account settings.", "terms": "Terms of Use", "privacy": "Privacy Policy"}, "en-AU": {"benefit": "Study for free. Printing word lists and saving them as PDFs require an optional monthly or annual subscription.", "renewal": "Your subscription renews automatically at the price shown in the App Store unless you cancel it in your Apple Account settings.", "terms": "Terms of Use", "privacy": "Privacy Policy"}, "ko": {"benefit": "일반 학습은 무료입니다. 단어장을 인쇄하거나 PDF로 저장하려면 월간 또는 연간 구독이 필요합니다.", "renewal": "구독은 Apple 계정 설정에서 취소할 때까지 App Store에 표시된 가격으로 자동 갱신됩니다.", "terms": "이용약관", "privacy": "개인정보처리방침"}, "ja": {"benefit": "通常の学習は無料です。単語帳の印刷とPDF保存には月額または年額のサブスクリプションが必要です。", "renewal": "Apple Accountの設定で解約するまで、App Storeに表示された価格で自動更新されます。", "terms": "利用規約", "privacy": "プライバシーポリシー"}, "zh-Hans": {"benefit": "基础学习免费。打印单词本或将其保存为 PDF 需要按月或按年订阅。", "renewal": "订阅将按 App Store 显示的价格自动续期，直至你在 Apple 账户设置中取消订阅。", "terms": "使用条款", "privacy": "隐私政策"}, "zh-Hant": {"benefit": "基本學習功能免費。列印單字本或將其儲存為 PDF 需按月或按年訂閱。", "renewal": "訂閱將依 App Store 顯示的價格自動續訂，直到你在 Apple 帳號設定中取消。", "terms": "使用條款", "privacy": "隱私權政策"}, "ar-SA": {"benefit": "التعلّم مجاني. تتطلّب طباعة قوائم الكلمات أو حفظها بصيغة PDF اشتراكًا شهريًا أو سنويًا.", "renewal": "يتجدّد الاشتراك تلقائيًا بالسعر المعروض في App Store حتى تلغيه من إعدادات حساب Apple.", "terms": "شروط الاستخدام", "privacy": "سياسة الخصوصية"}, "ca": {"benefit": "Pots estudiar de franc. Per imprimir les llistes de paraules o desar-les en PDF cal una subscripció mensual o anual.", "renewal": "La subscripció es renova automàticament al preu que apareix a l’App Store fins que la cancel·lis a la configuració del compte d’Apple.", "terms": "Condicions d’ús", "privacy": "Política de privacitat"}, "hr": {"benefit": "Učenje je besplatno. Za ispis popisa riječi ili spremanje u PDF potrebna je mjesečna ili godišnja pretplata.", "renewal": "Pretplata se automatski obnavlja po cijeni prikazanoj u trgovini App Store dok je ne otkažete u postavkama Apple računa.", "terms": "Uvjeti korištenja", "privacy": "Pravila privatnosti"}, "cs": {"benefit": "Učení je zdarma. K tisku seznamů slov a jejich ukládání do PDF potřebujete měsíční nebo roční předplatné.", "renewal": "Předplatné se automaticky obnovuje za cenu uvedenou v obchodě App Store, dokud ho nezrušíte v nastavení účtu Apple.", "terms": "Podmínky použití", "privacy": "Zásady ochrany soukromí"}, "da": {"benefit": "Du kan øve dig gratis. Du skal have et månedligt eller årligt abonnement for at udskrive ordlister eller gemme dem som PDF.", "renewal": "Abonnementet fornys automatisk til prisen i App Store, indtil du opsiger det i indstillingerne for din Apple-konto.", "terms": "Brugsvilkår", "privacy": "Anonymitetspolitik"}, "nl-NL": {"benefit": "Je kunt gratis oefenen. Voor het afdrukken van woordenlijsten of het opslaan ervan als PDF heb je een maand- of jaarabonnement nodig.", "renewal": "Het abonnement wordt automatisch verlengd tegen de prijs in de App Store totdat je het opzegt in de instellingen van je Apple Account.", "terms": "Gebruiksvoorwaarden", "privacy": "Privacybeleid"}, "fi": {"benefit": "Opiskelu on maksutonta. Sanalistojen tulostaminen tai tallentaminen PDF-muodossa vaatii kuukausi- tai vuositilauksen.", "renewal": "Tilaus uusiutuu automaattisesti App Store ‑kaupassa näkyvään hintaan, kunnes perut sen Apple-tilisi asetuksissa.", "terms": "Käyttöehdot", "privacy": "Tietosuojakäytäntö"}, "fr-FR": {"benefit": "Vous pouvez étudier gratuitement. Un abonnement mensuel ou annuel est nécessaire pour imprimer vos listes de mots ou les enregistrer au format PDF.", "renewal": "L’abonnement se renouvelle automatiquement au prix affiché dans l’App Store jusqu’à ce que vous le résiliiez dans les réglages de votre compte Apple.", "terms": "Conditions d’utilisation", "privacy": "Politique de confidentialité"}, "fr-CA": {"benefit": "Vous pouvez étudier gratuitement. Un abonnement mensuel ou annuel est nécessaire pour imprimer vos listes de mots ou les enregistrer au format PDF.", "renewal": "L’abonnement se renouvelle automatiquement au prix affiché dans l’App Store jusqu’à ce que vous le résiliiez dans les réglages de votre compte Apple.", "terms": "Conditions d’utilisation", "privacy": "Politique de confidentialité"}, "de-DE": {"benefit": "Das Lernen ist kostenlos. Um Wortlisten auszudrucken oder als PDF zu speichern, brauchst du ein Monats- oder Jahresabo.", "renewal": "Das Abo verlängert sich automatisch zum im App Store angezeigten Preis, bis du es in den Einstellungen deines Apple Accounts kündigst.", "terms": "Nutzungsbedingungen", "privacy": "Datenschutzrichtlinie"}, "el": {"benefit": "Η μελέτη είναι δωρεάν. Για εκτύπωση λιστών λέξεων ή αποθήκευσή τους σε PDF απαιτείται μηνιαία ή ετήσια συνδρομή.", "renewal": "Η συνδρομή ανανεώνεται αυτόματα στην τιμή που εμφανίζεται στο App Store μέχρι να την ακυρώσετε στις ρυθμίσεις του λογαριασμού Apple.", "terms": "Όροι χρήσης", "privacy": "Πολιτική απορρήτου"}, "he": {"benefit": "הלימוד בחינם. כדי להדפיס רשימות מילים או לשמור אותן כקובצי PDF נדרש מינוי חודשי או שנתי.", "renewal": "המינוי מתחדש אוטומטית במחיר המוצג ב-App Store עד לביטולו בהגדרות חשבון Apple.", "terms": "תנאי שימוש", "privacy": "מדיניות פרטיות"}, "hu": {"benefit": "A tanulás ingyenes. A szólisták nyomtatásához vagy PDF-fájlként való mentéséhez havi vagy éves előfizetés szükséges.", "renewal": "Az előfizetés az App Store-ban feltüntetett áron automatikusan megújul, amíg le nem mondod az Apple-fiókod beállításaiban.", "terms": "Felhasználási feltételek", "privacy": "Adatvédelmi szabályzat"}, "id": {"benefit": "Belajar gratis. Untuk mencetak daftar kata atau menyimpannya sebagai PDF, Anda perlu berlangganan bulanan atau tahunan.", "renewal": "Langganan diperpanjang otomatis sesuai harga di App Store sampai Anda membatalkannya di pengaturan Akun Apple.", "terms": "Ketentuan Penggunaan", "privacy": "Kebijakan Privasi"}, "it": {"benefit": "Puoi studiare gratis. Per stampare gli elenchi di parole o salvarli in PDF serve un abbonamento mensile o annuale.", "renewal": "L’abbonamento si rinnova automaticamente al prezzo indicato sull’App Store finché non lo annulli nelle impostazioni del tuo account Apple.", "terms": "Termini di utilizzo", "privacy": "Informativa sulla privacy"}, "ms": {"benefit": "Belajar secara percuma. Langganan bulanan atau tahunan diperlukan untuk mencetak senarai perkataan atau menyimpannya sebagai PDF.", "renewal": "Langganan diperbaharui secara automatik pada harga yang dipaparkan di App Store sehingga anda membatalkannya dalam tetapan Akaun Apple.", "terms": "Terma Penggunaan", "privacy": "Dasar Privasi"}, "no": {"benefit": "Du kan øve gratis. For å skrive ut ordlister eller lagre dem som PDF trenger du et måneds- eller årsabonnement.", "renewal": "Abonnementet fornyes automatisk til prisen som vises i App Store, til du sier det opp i innstillingene for Apple-kontoen din.", "terms": "Bruksvilkår", "privacy": "Personvernerklæring"}, "pl": {"benefit": "Nauka jest bezpłatna. Drukowanie list słów lub zapisywanie ich w formacie PDF wymaga subskrypcji miesięcznej lub rocznej.", "renewal": "Subskrypcja odnawia się automatycznie w cenie podanej w App Store do momentu anulowania jej w ustawieniach konta Apple.", "terms": "Warunki korzystania", "privacy": "Polityka prywatności"}, "pt-BR": {"benefit": "Estude grátis. Para imprimir listas de palavras ou salvá-las em PDF, é preciso ter uma assinatura mensal ou anual.", "renewal": "A assinatura é renovada automaticamente pelo preço exibido na App Store até que você a cancele nos ajustes da sua Conta Apple.", "terms": "Termos de uso", "privacy": "Política de privacidade"}, "pt-PT": {"benefit": "Pode estudar gratuitamente. Para imprimir listas de palavras ou guardá-las em PDF, é necessária uma assinatura mensal ou anual.", "renewal": "A assinatura é renovada automaticamente pelo preço apresentado na App Store até a cancelar nas definições da sua conta Apple.", "terms": "Termos de utilização", "privacy": "Política de privacidade"}, "ro": {"benefit": "Poți învăța gratuit. Pentru a tipări listele de cuvinte sau a le salva în format PDF, ai nevoie de un abonament lunar sau anual.", "renewal": "Abonamentul se reînnoiește automat la prețul afișat în App Store până când îl anulezi din configurările contului Apple.", "terms": "Condiții de utilizare", "privacy": "Politica de confidențialitate"}, "ru": {"benefit": "Учиться можно бесплатно. Чтобы печатать списки слов или сохранять их в PDF, нужна ежемесячная или годовая подписка.", "renewal": "Подписка автоматически продлевается по цене, указанной в App Store, пока вы не отмените её в настройках Аккаунта Apple.", "terms": "Условия использования", "privacy": "Политика конфиденциальности"}, "sk": {"benefit": "Učenie je bezplatné. Na tlač zoznamov slov alebo ich ukladanie vo formáte PDF potrebujete mesačné alebo ročné predplatné.", "renewal": "Predplatné sa automaticky obnovuje za cenu uvedenú v App Store, kým ho nezrušíte v nastaveniach svojho Apple účtu.", "terms": "Podmienky používania", "privacy": "Zásady ochrany súkromia"}, "sl-SI": {"benefit": "Učenje je brezplačno. Za tiskanje seznamov besed ali shranjevanje v obliki PDF potrebujete mesečno ali letno naročnino.", "renewal": "Naročnina se samodejno podaljšuje po ceni, prikazani v trgovini App Store, dokler je ne prekličete v nastavitvah računa Apple.", "terms": "Pogoji uporabe", "privacy": "Pravilnik o zasebnosti"}, "es-MX": {"benefit": "Puedes estudiar gratis. Para imprimir listas de palabras o guardarlas en PDF necesitas una suscripción mensual o anual.", "renewal": "La suscripción se renueva automáticamente al precio que aparece en el App Store hasta que la canceles en la configuración de tu cuenta de Apple.", "terms": "Condiciones de uso", "privacy": "Política de privacidad"}, "es-ES": {"benefit": "Puedes estudiar gratis. Para imprimir listas de palabras o guardarlas en PDF necesitas una suscripción mensual o anual.", "renewal": "La suscripción se renueva automáticamente al precio que aparece en el App Store hasta que la canceles en la configuración de tu cuenta de Apple.", "terms": "Condiciones de uso", "privacy": "Política de privacidad"}, "sv": {"benefit": "Du kan öva gratis. För att skriva ut ordlistor eller spara dem som PDF behöver du en månads- eller årsprenumeration.", "renewal": "Prenumerationen förnyas automatiskt till priset som visas i App Store tills du säger upp den i inställningarna för ditt Apple-konto.", "terms": "Användarvillkor", "privacy": "Integritetspolicy"}, "th": {"benefit": "เรียนได้ฟรี หากต้องการพิมพ์รายการคำศัพท์หรือบันทึกเป็น PDF ต้องสมัครสมาชิกรายเดือนหรือรายปี", "renewal": "ระบบจะต่ออายุสมาชิกโดยอัตโนมัติตามราคาที่แสดงใน App Store จนกว่าคุณจะยกเลิกในการตั้งค่าบัญชี Apple", "terms": "ข้อกำหนดการใช้งาน", "privacy": "นโยบายความเป็นส่วนตัว"}, "tr": {"benefit": "Ücretsiz çalışabilirsiniz. Kelime listelerini yazdırmak veya PDF olarak kaydetmek için aylık ya da yıllık abonelik gerekir.", "renewal": "Aboneliğiniz, Apple Hesabı ayarlarından iptal edene kadar App Store’da gösterilen fiyat üzerinden otomatik olarak yenilenir.", "terms": "Kullanım Koşulları", "privacy": "Gizlilik Politikası"}, "uk": {"benefit": "Навчатися можна безкоштовно. Для друку списків слів або збереження їх у форматі PDF потрібна місячна або річна підписка.", "renewal": "Підписка автоматично поновлюється за ціною, указаною в App Store, доки ви не скасуєте її в налаштуваннях облікового запису Apple.", "terms": "Умови використання", "privacy": "Політика приватності"}, "vi": {"benefit": "Bạn có thể học miễn phí. Để in danh sách từ hoặc lưu dưới dạng PDF, bạn cần đăng ký gói tháng hoặc gói năm.", "renewal": "Gói đăng ký tự động gia hạn theo giá hiển thị trên App Store cho đến khi bạn hủy trong phần cài đặt Tài khoản Apple.", "terms": "Điều khoản sử dụng", "privacy": "Chính sách quyền riêng tư"}, "bn-BD": {"benefit": "বিনামূল্যে পড়াশোনা করুন। শব্দের তালিকা প্রিন্ট করতে বা PDF হিসেবে সংরক্ষণ করতে মাসিক বা বার্ষিক সাবস্ক্রিপশন প্রয়োজন।", "renewal": "Apple অ্যাকাউন্টের সেটিংস থেকে বাতিল না করা পর্যন্ত App Store-এ দেখানো দামে সাবস্ক্রিপশন স্বয়ংক্রিয়ভাবে নবায়ন হবে।", "terms": "ব্যবহারের শর্তাবলি", "privacy": "গোপনীয়তা নীতি"}, "gu-IN": {"benefit": "અભ્યાસ મફત છે. શબ્દસૂચિ છાપવા કે PDF તરીકે સાચવવા માટે માસિક અથવા વાર્ષિક સબ્સ્ક્રિપ્શન જરૂરી છે.", "renewal": "તમે Apple ખાતાની સેટિંગ્સમાં સબ્સ્ક્રિપ્શન રદ ન કરો ત્યાં સુધી તે App Store પર દર્શાવેલી કિંમતે આપમેળે રિન્યૂ થાય છે.", "terms": "ઉપયોગની શરતો", "privacy": "ગોપનીયતા નીતિ"}, "hi": {"benefit": "पढ़ाई मुफ़्त है। शब्द सूची प्रिंट करने या PDF के रूप में सहेजने के लिए मासिक या वार्षिक सदस्यता ज़रूरी है।", "renewal": "जब तक आप Apple खाते की सेटिंग में सदस्यता रद्द नहीं करते, यह App Store पर दिखाई गई कीमत पर अपने आप नवीनीकृत होती रहेगी।", "terms": "उपयोग की शर्तें", "privacy": "गोपनीयता नीति"}, "kn-IN": {"benefit": "ಅಧ್ಯಯನ ಉಚಿತ. ಪದಪಟ್ಟಿಗಳನ್ನು ಮುದ್ರಿಸಲು ಅಥವಾ PDF ಆಗಿ ಉಳಿಸಲು ಮಾಸಿಕ ಅಥವಾ ವಾರ್ಷಿಕ ಚಂದಾದಾರಿಕೆ ಅಗತ್ಯವಿದೆ.", "renewal": "Apple ಖಾತೆಯ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ರದ್ದುಪಡಿಸುವವರೆಗೆ ಚಂದಾದಾರಿಕೆಯು App Store ನಲ್ಲಿ ತೋರಿಸಿದ ಬೆಲೆಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನವೀಕರಣಗೊಳ್ಳುತ್ತದೆ.", "terms": "ಬಳಕೆಯ ನಿಯಮಗಳು", "privacy": "ಗೌಪ್ಯತಾ ನೀತಿ"}, "ml-IN": {"benefit": "പഠനം സൗജന്യമാണ്. വാക്കുകളുടെ പട്ടിക അച്ചടിക്കാനോ PDF ആയി സൂക്ഷിക്കാനോ പ്രതിമാസ അല്ലെങ്കിൽ വാർഷിക സബ്‌സ്‌ക്രിപ്‌ഷൻ വേണം.", "renewal": "Apple അക്കൗണ്ട് ക്രമീകരണങ്ങളിൽ റദ്ദാക്കുന്നതുവരെ App Store-ൽ കാണുന്ന നിരക്കിൽ സബ്‌സ്‌ക്രിപ്‌ഷൻ സ്വയമേവ പുതുക്കും.", "terms": "ഉപയോഗ നിബന്ധനകൾ", "privacy": "സ്വകാര്യതാ നയം"}, "mr-IN": {"benefit": "अभ्यास मोफत आहे. शब्दयादी छापण्यासाठी किंवा PDF म्हणून जतन करण्यासाठी मासिक किंवा वार्षिक सदस्यत्व आवश्यक आहे.", "renewal": "तुम्ही Apple खात्याच्या सेटिंग्जमध्ये सदस्यत्व रद्द करेपर्यंत App Store वर दाखवलेल्या किमतीनुसार त्याचे आपोआप नूतनीकरण होते.", "terms": "वापराच्या अटी", "privacy": "गोपनीयता धोरण"}, "or-IN": {"benefit": "ଅଧ୍ୟୟନ ମାଗଣା। ଶବ୍ଦ ତାଲିକା ଛାପିବାକୁ କିମ୍ବା PDF ଭାବେ ସଞ୍ଚୟ କରିବାକୁ ମାସିକ କିମ୍ବା ବାର୍ଷିକ ସଦସ୍ୟତା ଆବଶ୍ୟକ।", "renewal": "Apple ଆକାଉଣ୍ଟ ସେଟିଂସରେ ରଦ୍ଦ ନ କରିବା ପର୍ଯ୍ୟନ୍ତ App Store ରେ ଦେଖାଯାଉଥିବା ମୂଲ୍ୟରେ ସଦସ୍ୟତା ଆପେ ଆପେ ନବୀକରଣ ହୁଏ।", "terms": "ବ୍ୟବହାର ସର୍ତ୍ତାବଳୀ", "privacy": "ଗୋପନୀୟତା ନୀତି"}, "pa-IN": {"benefit": "ਪੜ੍ਹਾਈ ਮੁਫ਼ਤ ਹੈ। ਸ਼ਬਦ ਸੂਚੀਆਂ ਪ੍ਰਿੰਟ ਕਰਨ ਜਾਂ PDF ਵਜੋਂ ਸੰਭਾਲਣ ਲਈ ਮਹੀਨਾਵਾਰ ਜਾਂ ਸਾਲਾਨਾ ਗਾਹਕੀ ਲੋੜੀਂਦੀ ਹੈ।", "renewal": "ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ Apple ਖਾਤੇ ਦੀਆਂ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਗਾਹਕੀ ਰੱਦ ਨਹੀਂ ਕਰਦੇ, ਇਹ App Store ਵਿੱਚ ਦਿਖਾਈ ਕੀਮਤ ’ਤੇ ਆਪਣੇ ਆਪ ਨਵਿਆਈ ਜਾਂਦੀ ਹੈ।", "terms": "ਵਰਤੋਂ ਦੀਆਂ ਸ਼ਰਤਾਂ", "privacy": "ਪਰਦੇਦਾਰੀ ਨੀਤੀ"}, "ta-IN": {"benefit": "படிக்கக் கட்டணம் இல்லை. சொற்பட்டியல்களை அச்சிட அல்லது PDF ஆகச் சேமிக்க மாதாந்திர அல்லது வருடாந்திரச் சந்தா தேவை.", "renewal": "Apple கணக்கு அமைப்புகளில் ரத்துசெய்யும் வரை App Store இல் காட்டப்படும் விலையில் சந்தா தானாகப் புதுப்பிக்கப்படும்.", "terms": "பயன்பாட்டு விதிமுறைகள்", "privacy": "தனியுரிமைக் கொள்கை"}, "te-IN": {"benefit": "చదువుకోవడం ఉచితం. పదాల జాబితాలను ముద్రించడానికి లేదా PDFగా భద్రపరచడానికి నెలవారీ లేదా వార్షిక చందా అవసరం.", "renewal": "మీ Apple ఖాతా సెట్టింగ్‌లలో చందాను రద్దు చేసే వరకు App Storeలో చూపిన ధరకు అది స్వయంచాలకంగా పునరుద్ధరించబడుతుంది.", "terms": "వినియోగ నిబంధనలు", "privacy": "గోప్యతా విధానం"}, "ur-PK": {"benefit": "مطالعہ مفت ہے۔ الفاظ کی فہرستیں پرنٹ کرنے یا PDF کے طور پر محفوظ کرنے کے لیے ماہانہ یا سالانہ رکنیت درکار ہے۔", "renewal": "جب تک آپ اپنے Apple اکاؤنٹ کی ترتیبات میں رکنیت منسوخ نہیں کرتے، App Store میں دکھائی گئی قیمت پر اس کی خودکار تجدید ہوتی رہے گی۔", "terms": "استعمال کی شرائط", "privacy": "رازداری کی پالیسی"}};
const base = preferred.split('-')[0];
const locale = Object.hasOwn(notices, preferred) ? preferred :
  base === 'zh' ? (/Hant|TW|HK|MO/i.test(preferred) ? 'zh-Hant' : 'zh-Hans') :
  base === 'nb' ? 'no' :
  Object.keys(notices).find(k => k.split('-')[0] === base) || 'en-US';
const panel = find('#subscription');
panel.lang = locale;
panel.dir = ['ar-SA','he','ur-PK'].includes(locale) ? 'rtl' : 'ltr';
if (locale === 'ko') panel.querySelector('h2').textContent = '보카포포 PRO · iOS';
for (const key of ['benefit','renewal','terms','privacy']) {
  find(key === 'privacy' ? '#policy' : '#' + key).textContent = notices[locale][key];
}
const change = find('#switch');
change.lang = text('ko','en');
change.addEventListener('click', () => {
  url.searchParams.set('lang', text('ko','en'));
  location.assign(url);
});
if (find('#words')) quiz();

function quiz(){
  find('#quiz').setAttribute('aria-label', text('Quiz','퀴즈'));
  const data = JSON.parse(find('#words').textContent);
  const stage = find('#stage');
  const label = row => row[korean ? 2 : 1];
  const progress = find('progress');
  progress.setAttribute('aria-label', text('Round progress','이번 회차 진도'));
  let queue = data.slice(), again = [], current = 0;
  let started, paused = 0, hiddenAt = null, active = false;
  document.addEventListener('visibilitychange', () => {
    if (!active) return;
    if (document.hidden) hiddenAt = performance.now();
    else if (hiddenAt !== null){
      paused += performance.now() - hiddenAt;
      hiddenAt = null;
    }
  });
  function element(tag, content, name=''){
    const node = document.createElement(tag);
    node.className = name;
    node.textContent = content;
    stage.append(node);
    return node;
  }
  function target(tag, content, name){
    const node = element(tag,content,name);
    node.lang = find('#quiz').dataset.lang;
    node.dir = 'auto';
    return node;
  }
  function action(content, fn){
    const b = element('button',content,'main');
    b.onclick = fn;
  }
  function mix(rows) {
    for(let i=rows.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [rows[i],rows[j]] = [rows[j],rows[i]];
    }
    return rows;
  }
  function show(){
    stage.replaceChildren();
    picture.src = 'read.png';
    if (current === queue.length){
      const repeat = again.length > 0;
      if (!repeat) picture.src = 'cheer.png';
      element('h2',repeat ? text('Round complete','한 바퀴 완료') : text('All clear!','모두 익혔어요!'),'word');
      element('p',repeat ? text(again.length + ' to revisit', '다시 볼 단어 ' + again.length + '개')
                 : text('You recalled every word in under 4 seconds.', '모든 단어를 4초 미만에 한 번씩 맞혔어요.'));
      action(repeat ? text('Review these words','남은 단어 다시 풀기') : text('Practise again','처음부터 다시 풀기'),()=>{
        queue = repeat ? again : data.slice();
        current = 0;
        again = [];
        show();
      });
      return;
    }
    const question = queue[current];
    find('#count').textContent = (current+1) + ' / ' + queue.length;
    progress.max = queue.length;
    progress.value = current;
    target('h2',question[0],'word');
    const options = mix([question, ...mix(data.filter(row=>row!==question)).slice(0,2)]);
    options.forEach(row=>{
      const b = element('button',label(row),'option');
      b.onclick = ()=>{
        if (!active) return;
        active = false;
        const elapsed = performance.now() - started - paused;
        const correct = row === question;
        const fast = correct && elapsed < 4000;
        if (!fast) again.push(question);
        else picture.src = 'cheer.png';
        stage.querySelectorAll('button').forEach((button,i)=>{
          button.disabled = true;
          if (options[i]===question) button.classList.add('right');
          else if (button===b) button.classList.add('wrong');
        });
        const status = fast ? text('Correct · Under 4s','정답 · 4초 미만')
          : correct ? text('Correct · Review next round','정답 · 다음 회차에 복습')
          : text('Review next round','다음 회차에 복습');
        element('div',status+' · '+label(question)).id = 'feedback';
        target('p',question[3]);
        progress.value = ++current;
        action(current === queue.length ? text('Finish round','결과 보기') : text('Next word','다음 단어'),show);
      };
    });
    paused = 0; hiddenAt = null;
    started = performance.now();
    active = true;
  }
  find('#count').textContent = text(data.length + ' words', data.length + '개 단어');
  find('#start').onclick = show;
}
