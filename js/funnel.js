/* AdStartup strategy-call survey — shared by all language versions of the funnel page.
   The page picks its language with <html data-funnel-lang="ar | ar-eg | en">.
   To add a language: copy one block in I18N, translate it, and create a page that sets that code. */
(function(){
  /* ============ SETTINGS — edit these ============ */
  var CONFIG = {
    // n8n production webhook URL (Webhook node → Production URL). Leads go here first.
    n8nWebhook: 'https://ad-startup.app.n8n.cloud/webhook/adstartup-lead',
    // Backup only: used if n8n is unreachable, so no lead is ever lost.
    formEndpoint: 'https://formspree.io/f/xppwdpnq',
    // WhatsApp numbers, digits only with country code, no + or spaces.
    // GCC number = the one connected to the Mojeeb sales agent.
    whatsappGCC: '966572771928',
    // Egypt number. Leave '' to hide the Egypt WhatsApp button and route everyone to the GCC number.
    whatsappEG: '201144988882'
  };
  /* =============================================== */

  var I18N = {
    /* ---------- Arabic, Gulf-friendly ---------- */
    'ar': {
      title: 'خطوة واحدة تفصلك عن مكالمتك المجانية',
      sub: 'أسئلة سريعة نراجع بها متجرك قبل المكالمة، حتى تكون الدقائق الثلاثون مفيدة لك.',
      close: 'إغلاق الاستبيان', prev: 'السابق', next: 'التالي', submit: 'أرسل وانتقل لحجز الموعد', sending: 'جارٍ الإرسال…',
      count: function(i, n){ return 'السؤال ' + i + ' من ' + n; }, lastStep: 'الخطوة الأخيرة: احجز موعدك',
      q: {
        business: 'ما الذي يصف نشاطك بدقة؟', country: 'في أي دولة تبيع بشكل أساسي؟', sales: 'كم تبلغ مبيعاتك الشهرية تقريبًا؟',
        budget: 'كم تستطيع أن تخصص للإعلانات شهريًا؟', challenge: 'ما أكبر تحدٍّ يواجهك الآن؟', url: 'ما رابط متجرك أو موقعك؟',
        decision: 'من يتخذ قرار التعاقد مع وكالة جديدة؟',
        priceGCC: 'برنامج الإطلاق مدته 45 يومًا برسوم إدارة تبدأ من 2,500 ر.س شهريًا، إضافة إلى ميزانيتك الإعلانية. هل يناسبك هذا الاستثمار؟',
        priceEG: 'الحد الأدنى للميزانية الإعلانية 15,000 ج.م شهريًا، ورسوم الإدارة نحددها كتابيًا بعد التدقيق حسب نطاق العمل. هل يناسبك هذا؟',
        timing: 'متى تريد البدء؟', contact: 'أخيرًا، كيف نتواصل معك؟'
      },
      hint: {
        sales: 'تقدير تقريبي يكفي، ولا نشاركه مع أي طرف.',
        budgetGCC: 'تدفعها للمنصات مباشرة من حسابك. خارج السعودية، اختر ما يعادلها بعملتك.',
        budgetEG: 'هذه الميزانية تدفعها للمنصات مباشرة من حسابك.',
        url: 'نراجعه قبل المكالمة. إن لم يكن لديك موقع، اكتب حساب إنستغرام مثل ‎@yourbrand',
        priceGCC: 'الأسعار الكاملة منشورة في هذه الصفحة تحت قسم الأسعار.'
      },
      opt: {
        business: { store:'متجر إلكتروني (سلة، زد، شوبيفاي أو غيرها)', brand:'علامة تجارية تبيع أونلاين وفي فروع', service:'نشاط خدمي (عيادة، عقار، تعليم وغيرها)', agency:'وكالة تسويق أو مستقل' },
        country: { SA:'السعودية', AE:'الإمارات', KW:'الكويت', QA:'قطر', BH:'البحرين', OM:'عُمان', EG:'مصر', other:'دولة أخرى' },
        salesGCC: { none:'لم نبدأ البيع بعد', s1:'أقل من 20,000 ر.س', s2:'20,000 إلى 100,000 ر.س', s3:'100,000 إلى 500,000 ر.س', s4:'أكثر من 500,000 ر.س' },
        salesEG: { none:'لم نبدأ البيع بعد', s1:'أقل من 100,000 ج.م', s2:'100,000 إلى 500,000 ج.م', s3:'500,000 إلى 2 مليون ج.م', s4:'أكثر من 2 مليون ج.م' },
        budgetGCC: { b0:'أقل من 8,000 ر.س', b1:'8,000 إلى 20,000 ر.س', b2:'20,000 إلى 60,000 ر.س', b3:'أكثر من 60,000 ر.س' },
        budgetEG: { b0:'أقل من 15,000 ج.م', b1:'15,000 إلى 50,000 ج.م', b2:'50,000 إلى 150,000 ج.م', b3:'أكثر من 150,000 ج.م' },
        challenge: { c1:'تكلفة الطلب مرتفعة أو العائد ينخفض', c2:'كلما زدنا الميزانية ساءت النتائج', c3:'وكالة سابقة لم تحقق نتائج أو لم تكن شفافة', c4:'نطلق في سوق خليجي جديد', c5:'لا نثق في أرقام التتبّع الحالية' },
        decision: { owner:'أنا صاحب القرار', partner:'أنا شريك وأشارك في القرار', approval:'أحتاج موافقة شخص آخر' },
        price: { yes:'نعم، مستعد للبدء', plan:'نعم، لكن أريد رؤية الخطة والأرقام أولًا', no:'ليس الآن' },
        timing: { now:'خلال أسبوعين', month:'خلال شهر', explore:'أستكشف الخيارات فقط' }
      },
      field: { name:'الاسم الكامل', biz:'اسم المتجر أو العلامة التجارية', phone:'رقم واتساب مع رمز الدولة', email:'البريد الإلكتروني' },
      consent: 'أوافق على تواصلكم معي عبر واتساب والبريد الإلكتروني بخصوص طلبي، وألتزم بحضور المكالمة في الموعد الذي أختاره، وإن احتجت للتأجيل أبلغكم قبل 12 ساعة على الأقل.',
      err: {
        choose:'اختر إجابة للمتابعة', url:'اكتب رابطًا حقيقيًا مثل yourstore.com أو حساب إنستغرام مثل ‎@yourbrand',
        name:'اكتب اسمك الكامل', biz:'اكتب اسم المتجر أو العلامة التجارية', phone:'اكتب رقم واتساب يبدأ برمز الدولة، مثل ‎+9665xxxxxxxx',
        email:'اكتب بريدًا إلكترونيًا صحيحًا', consent:'أكّد موافقتك على التواصل والتزامك بحضور المكالمة للمتابعة',
        net:'لم يصل طلبك بسبب مشكلة في الاتصال. حاول مرة أخرى، أو راسلنا على واتساب ‎+966 57 277 1928'
      },
      stop: {
        agency: { h:'شكرًا لاهتمامك', p:'هذا البرنامج مخصص للمتاجر والعلامات التجارية التي تبيع منتجاتها بنفسها، ولا نعمل حاليًا مع الوكالات كشركاء.' },
        country: { h:'لا نخدم سوقك حاليًا', p:'نعمل اليوم في دول الخليج الست ومصر فقط. إذا كان لديك متجر يبيع في أحد هذه الأسواق، ارجع واختره.' },
        prelaunch: { h:'نحتاج متجرًا يبيع فعلًا', p:'البرنامج يقيس النجاح بتكلفة الطلب والعائد، وهذا يحتاج مبيعات قائمة. عندما تبدأ البيع، يسعدنا أن نراجع متجرك.' },
        cases:'شاهد دراسات الحالة', edit:'تعديل إجاباتي'
      },
      nurture: { h:'وصلتنا إجاباتك، شكرًا لك', p:'بناءً على ميزانيتك وتوقيتك الحالي، قد لا يكون برنامج الإطلاق الكامل هو الخطوة الأنسب الآن. احتفظنا بطلبك وسنتواصل معك عندما يتغير ذلك. وإن كان لديك سؤال سريع، راسلنا مباشرة.', btn:'راسلنا على واتساب' },
      book: { h:'ممتاز، أنت مؤهل للمكالمة', p:'اضغط الزر لفتح واتساب، وسيعرض عليك مساعدنا المواعيد المتاحة ويؤكد حجزك في نفس المحادثة. الرسالة جاهزة، فقط اضغط إرسال.', btn:'احجز موعدك على واتساب', hint:'إن لم تضغط الآن، سنراسلك على نفس الرقم خلال دقائق.',
        dm:'بما أن القرار يحتاج موافقة شخص آخر، اختر موعدًا يناسبه أيضًا وادعُه للمكالمة. هكذا نجيب عن أسئلته مباشرة بدل نقلها عبرك.' },
      wa: { intro: function(n, b, id){ return 'مرحبًا، أنا ' + n + ' من ' + b + '. أكملت استبيان المكالمة الاستراتيجية (رقم الطلب ' + id + ')'; }, book:'، وأريد حجز موعد المكالمة.', question:'، ولدي سؤال سريع.' },
      junk: ['لا','لا يوجد','مافي','ما في','لايوجد']
    },

    /* ---------- Egyptian Arabic ---------- */
    'ar-eg': {
      title: 'خطوة واحدة وتحجز مكالمتك المجانية',
      sub: 'كام سؤال سريع بنراجع بيهم متجرك قبل المكالمة، عشان الـ 30 دقيقة تفرق معاك فعلًا.',
      close: 'اقفل الاستبيان', prev: 'اللي قبله', next: 'التالي', submit: 'ابعت واحجز ميعادك', sending: 'بنبعت…',
      count: function(i, n){ return 'سؤال ' + i + ' من ' + n; }, lastStep: 'آخر خطوة: احجز ميعادك',
      q: {
        business: 'إيه أكتر حاجة بتوصف نشاطك؟', country: 'بتبيع أساسًا في أنهي دولة؟', sales: 'مبيعاتك الشهرية حوالي كام؟',
        budget: 'تقدر تخصص كام للإعلانات في الشهر؟', challenge: 'إيه أكبر تحدي بيقابلك دلوقتي؟', url: 'لينك متجرك أو موقعك إيه؟',
        decision: 'مين بياخد قرار التعاقد مع وكالة جديدة؟',
        priceGCC: 'برنامج الإطلاق مدته 45 يوم، ورسوم الإدارة بتبدأ من 2,500 ريال في الشهر، غير ميزانية الإعلانات. الاستثمار ده مناسب ليك؟',
        priceEG: 'أقل ميزانية إعلانات بنشتغل بيها 15,000 جنيه في الشهر، ورسوم الإدارة بنحددهالك مكتوبة بعد التدقيق على حسب حجم الشغل. ده مناسب ليك؟',
        timing: 'عايز تبدأ إمتى؟', contact: 'آخر حاجة، نكلمك إزاي؟'
      },
      hint: {
        sales: 'رقم تقريبي كفاية، ومش بنشاركه مع حد.',
        budgetGCC: 'بتدفعها للمنصات مباشرة من حسابك. لو برّه السعودية، اختار اللي يعادلها بعملتك.',
        budgetEG: 'الميزانية دي بتدفعها للمنصات مباشرة من حسابك.',
        url: 'بنراجعه قبل المكالمة. لو مالكش موقع، اكتب حساب الإنستجرام زي ‎@yourbrand',
        priceGCC: 'الأسعار كاملة منشورة في الصفحة دي تحت قسم الأسعار.'
      },
      opt: {
        business: { store:'متجر أونلاين (شوبيفاي، سلة، زد أو غيرهم)', brand:'براند بيبيع أونلاين وفي فروع', service:'نشاط خدمي (عيادة، عقارات، تعليم وغيرهم)', agency:'وكالة تسويق أو فريلانسر' },
        country: { SA:'السعودية', AE:'الإمارات', KW:'الكويت', QA:'قطر', BH:'البحرين', OM:'عُمان', EG:'مصر', other:'دولة تانية' },
        salesGCC: { none:'لسه ما بدأناش نبيع', s1:'أقل من 20,000 ريال', s2:'من 20,000 لـ 100,000 ريال', s3:'من 100,000 لـ 500,000 ريال', s4:'أكتر من 500,000 ريال' },
        salesEG: { none:'لسه ما بدأناش نبيع', s1:'أقل من 100,000 جنيه', s2:'من 100,000 لـ 500,000 جنيه', s3:'من 500,000 لـ 2 مليون جنيه', s4:'أكتر من 2 مليون جنيه' },
        budgetGCC: { b0:'أقل من 8,000 ريال', b1:'من 8,000 لـ 20,000 ريال', b2:'من 20,000 لـ 60,000 ريال', b3:'أكتر من 60,000 ريال' },
        budgetEG: { b0:'أقل من 15,000 جنيه', b1:'من 15,000 لـ 50,000 جنيه', b2:'من 50,000 لـ 150,000 جنيه', b3:'أكتر من 150,000 جنيه' },
        challenge: { c1:'تكلفة الأوردر عالية أو العائد بيقل', c2:'كل ما نزوّد الميزانية النتايج بتبوظ', c3:'وكالة قبل كده ما جابتش نتيجة أو ما كانتش واضحة معانا', c4:'بنفتح سوق خليجي جديد', c5:'مش واثقين في أرقام التتبّع اللي عندنا' },
        decision: { owner:'أنا صاحب القرار', partner:'أنا شريك وبشارك في القرار', approval:'محتاج موافقة حد تاني' },
        price: { yes:'أيوه، جاهز أبدأ', plan:'أيوه، بس عايز أشوف الخطة والأرقام الأول', no:'مش دلوقتي' },
        timing: { now:'خلال أسبوعين', month:'خلال شهر', explore:'لسه بستكشف الاختيارات' }
      },
      field: { name:'اسمك بالكامل', biz:'اسم المتجر أو البراند', phone:'رقم الواتساب بكود الدولة', email:'الإيميل' },
      consent: 'موافق إنكم تكلموني على واتساب والإيميل بخصوص طلبي، وملتزم أحضر المكالمة في الميعاد اللي هختاره، ولو احتجت أأجّل هبلغكم قبلها بـ 12 ساعة على الأقل.',
      err: {
        choose:'اختار إجابة عشان تكمل', url:'اكتب لينك حقيقي زي yourstore.com أو حساب إنستجرام زي ‎@yourbrand',
        name:'اكتب اسمك بالكامل', biz:'اكتب اسم المتجر أو البراند', phone:'اكتب رقم واتساب يبدأ بكود الدولة، زي ‎+2010xxxxxxxx',
        email:'اكتب إيميل صحيح', consent:'أكّد موافقتك على التواصل والتزامك بحضور المكالمة عشان تكمل',
        net:'طلبك ما وصلش بسبب مشكلة في الاتصال. جرّب تاني، أو كلمنا على واتساب ‎+966 57 277 1928'
      },
      stop: {
        agency: { h:'شكرًا لاهتمامك', p:'البرنامج ده معمول للمتاجر والبراندات اللي بتبيع منتجاتها بنفسها، ومش بنشتغل حاليًا مع وكالات كشركاء.' },
        country: { h:'مش بنخدم السوق ده حاليًا', p:'شغالين النهارده في دول الخليج الست ومصر بس. لو عندك متجر بيبيع في سوق منهم، ارجع واختاره.' },
        prelaunch: { h:'محتاجين متجر بيبيع فعلًا', p:'البرنامج بيقيس النجاح بتكلفة الأوردر والعائد، وده محتاج مبيعات موجودة. أول ما تبدأ تبيع، هيبسطنا نراجع متجرك.' },
        cases:'شوف دراسات الحالة', edit:'عدّل إجاباتي'
      },
      nurture: { h:'إجاباتك وصلتنا، شكرًا', p:'على حسب ميزانيتك وتوقيتك دلوقتي، ممكن برنامج الإطلاق الكامل مايكونش الخطوة الأنسب حاليًا. حفظنا طلبك وهنكلمك لما الوضع يتغير. ولو عندك سؤال سريع، كلمنا على طول.', btn:'كلمنا على واتساب' },
      book: { h:'تمام، إنت مؤهل للمكالمة', p:'دوس على الزرار يفتحلك واتساب، ومساعدنا هيعرض عليك المواعيد المتاحة ويأكد حجزك في نفس المحادثة. الرسالة جاهزة، بس دوس إرسال.', btn:'احجز ميعادك على واتساب', hint:'لو ما دوستش دلوقتي، هنكلمك على نفس الرقم خلال دقايق.',
        dm:'بما إن القرار محتاج موافقة حد تاني، اختار ميعاد يناسبه هو كمان واعزمه على المكالمة. كده نجاوب أسئلته على طول بدل ما تنقلها إنت.' },
      wa: { intro: function(n, b, id){ return 'أهلًا، أنا ' + n + ' من ' + b + '. خلصت استبيان المكالمة الاستراتيجية (رقم الطلب ' + id + ')'; }, book:'، وعايز أحجز ميعاد المكالمة.', question:'، وعندي سؤال سريع.' },
      junk: ['لا','مفيش','ما فيش','مافيش','لا يوجد']
    },

    /* ---------- English ---------- */
    'en': {
      title: "You're one step from your free strategy call",
      sub: 'A few quick questions so we can review your store before we talk and make the 30 minutes count.',
      close: 'Close the survey', prev: 'Back', next: 'Next', submit: 'Submit and book my call', sending: 'Sending…',
      count: function(i, n){ return 'Question ' + i + ' of ' + n; }, lastStep: 'Last step: book your call',
      q: {
        business: 'What best describes your business?', country: 'Which country do you mainly sell in?', sales: 'Roughly what are your monthly sales?',
        budget: 'How much can you put into ads each month?', challenge: "What's your biggest challenge right now?", url: "What's your store or website link?",
        decision: 'Who decides on hiring a new agency?',
        priceGCC: 'The 45-day Launch Program starts at SAR 2,500/month in management fees, plus your ad budget. Does this investment work for you?',
        priceEG: 'The minimum ad budget is EGP 15,000/month. Management fees are quoted in writing after the audit, based on scope. Does this work for you?',
        timing: 'When do you want to start?', contact: 'Last one: how do we reach you?'
      },
      hint: {
        sales: "A rough estimate is fine. We don't share it with anyone.",
        budgetGCC: "Paid straight to the ad platforms from your own account. Outside Saudi Arabia, pick the equivalent in your currency.",
        budgetEG: 'Paid straight to the ad platforms from your own account.',
        url: "We review it before the call. No website? Enter your Instagram handle, like @yourbrand",
        priceGCC: 'Full pricing is published on this page under Pricing.'
      },
      opt: {
        business: { store:'Online store (Salla, Zid, Shopify or other)', brand:'Brand selling online and in stores', service:'Service business (clinic, real estate, education, etc.)', agency:'Marketing agency or freelancer' },
        country: { SA:'Saudi Arabia', AE:'UAE', KW:'Kuwait', QA:'Qatar', BH:'Bahrain', OM:'Oman', EG:'Egypt', other:'Another country' },
        salesGCC: { none:"We haven't started selling yet", s1:'Under SAR 20,000', s2:'SAR 20,000 – 100,000', s3:'SAR 100,000 – 500,000', s4:'Over SAR 500,000' },
        salesEG: { none:"We haven't started selling yet", s1:'Under EGP 100,000', s2:'EGP 100,000 – 500,000', s3:'EGP 500,000 – 2 million', s4:'Over EGP 2 million' },
        budgetGCC: { b0:'Under SAR 8,000', b1:'SAR 8,000 – 20,000', b2:'SAR 20,000 – 60,000', b3:'Over SAR 60,000' },
        budgetEG: { b0:'Under EGP 15,000', b1:'EGP 15,000 – 50,000', b2:'EGP 50,000 – 150,000', b3:'Over EGP 150,000' },
        challenge: { c1:'Cost per order is high or ROAS is dropping', c2:'Results get worse every time we scale', c3:"A previous agency didn't deliver or wasn't transparent", c4:"We're launching in a new GCC market", c5:"We don't trust our current tracking numbers" },
        decision: { owner:"I'm the decision-maker", partner:"I'm a partner and share the decision", approval:"I need someone else's approval" },
        price: { yes:'Yes, ready to start', plan:'Yes, but I want to see the plan and numbers first', no:'Not right now' },
        timing: { now:'Within 2 weeks', month:'Within a month', explore:'Just exploring options' }
      },
      field: { name:'Full name', biz:'Store or brand name', phone:'WhatsApp number with country code', email:'Email' },
      consent: "I agree to be contacted on WhatsApp and email about my application, and I commit to attending the call at the time I choose. If I need to reschedule, I'll let you know at least 12 hours ahead.",
      err: {
        choose:'Pick an answer to continue', url:'Enter a real link like yourstore.com, or an Instagram handle like @yourbrand',
        name:'Enter your full name', biz:'Enter your store or brand name', phone:'Enter a WhatsApp number starting with the country code, like +9665xxxxxxxx',
        email:'Enter a valid email', consent:'Please confirm the contact consent and your commitment to attend the call',
        net:"Your application didn't go through because of a connection problem. Try again, or message us on WhatsApp at +966 57 277 1928"
      },
      stop: {
        agency: { h:'Thanks for your interest', p:"This program is built for stores and brands that sell their own products. We don't currently partner with agencies." },
        country: { h:"We don't serve your market yet", p:'We currently work across the six GCC countries and Egypt. If your store sells in one of these markets, go back and choose it.' },
        prelaunch: { h:'We need a store that already sells', p:"The program measures success by cost per order and ROAS, which needs existing sales. Once you start selling, we'd be glad to review your store." },
        cases:'See case studies', edit:'Edit my answers'
      },
      nurture: { h:'Thanks, we have your answers', p:"Based on your current budget and timing, the full Launch Program may not be the right step yet. We've saved your application and will reach out when that changes. Have a quick question? Message us directly.", btn:'Message us on WhatsApp' },
      book: { h:"Great, you're a fit for the call", p:"Tap the button to open WhatsApp. Our assistant will offer available times and confirm your booking in the same chat. The message is ready, just hit send.", btn:'Book on WhatsApp', hint:"If you don't tap now, we'll message you on the same number within minutes.",
        dm:"Since the decision needs someone else's approval, pick a time that suits them too and invite them to the call. That way we answer their questions directly." },
      wa: { intro: function(n, b, id){ return "Hi, I'm " + n + ' from ' + b + '. I completed the strategy call application (ref ' + id + ')'; }, book:' and I want to book my call.', question:' and I have a quick question.' },
      junk: []
    }
  };

  var LANG = document.documentElement.getAttribute('data-funnel-lang') || 'ar';
  var T = I18N[LANG] || I18N.ar;
  var BASE_JUNK = ['na','n/a','n.a','none','no','nil','null','test','-','--','.','...','x'];
  var JUNK = BASE_JUNK.concat(T.junk);

  var dl = window.dataLayer = window.dataLayer || [];
  function track(ev, extra){ var o = {event: ev, funnel_language: LANG}; for (var k in (extra||{})) o[k] = extra[k]; dl.push(o); }

  var state = {}, labels = {}, idx = 0, submitted = false, opened = false, lastFocus = null, scorecard = null;
  function marketNow(){ return document.documentElement.getAttribute('data-market') || 'gcc'; }
  function waNumber(){
    var egLead = state.country ? state.country === 'EG' : marketNow() === 'eg';
    return (egLead && CONFIG.whatsappEG) ? CONFIG.whatsappEG : CONFIG.whatsappGCC;
  }
  function waTo(text){ return 'https://wa.me/' + waNumber() + '?text=' + encodeURIComponent(text); }
  function isEG(){ return state.country === 'EG'; }
  function opts(map, extra){ return Object.keys(map).map(function(v){ var o = {v:v, l:map[v]}; if (extra && extra[v]) for (var k in extra[v]) o[k] = extra[v][k]; return o; }); }

  var STEPS = [
    { id:'business', q:T.q.business, options:function(){ return opts(T.opt.business, {agency:{stop:'agency'}}); } },
    { id:'country', q:T.q.country, grid:true, options:function(){ return opts(T.opt.country, {other:{stop:'country'}}); } },
    { id:'sales', q:T.q.sales, hint:T.hint.sales, options:function(){ return opts(isEG() ? T.opt.salesEG : T.opt.salesGCC, {none:{stop:'prelaunch'}}); } },
    { id:'budget', q:T.q.budget, hint:function(){ return isEG() ? T.hint.budgetEG : T.hint.budgetGCC; }, options:function(){ return opts(isEG() ? T.opt.budgetEG : T.opt.budgetGCC, {b0:{soft:true}}); } },
    { id:'challenge', q:T.q.challenge, options:function(){ return opts(T.opt.challenge); } },
    { id:'url', type:'text', q:T.q.url, hint:T.hint.url, placeholder:'yourstore.com' },
    { id:'decision', q:T.q.decision, options:function(){ return opts(T.opt.decision); } },
    { id:'price', q:function(){ return isEG() ? T.q.priceEG : T.q.priceGCC; },
      hint:function(){ return (!isEG() && document.getElementById('pricing')) ? T.hint.priceGCC : ''; },
      options:function(){ return opts(T.opt.price, {no:{soft:true}}); } },
    { id:'timing', q:T.q.timing, options:function(){ return opts(T.opt.timing); } },
    { id:'contact', type:'contact', q:T.q.contact }
  ];

  /* ---------- Modal shell ---------- */
  var shell = document.createElement('div');
  shell.className = 'sv-overlay'; shell.id = 'survey'; shell.hidden = true;
  shell.setAttribute('role','dialog'); shell.setAttribute('aria-modal','true'); shell.setAttribute('aria-labelledby','svTitle');
  shell.innerHTML = '<div class="sv-panel">'
    + '<button type="button" class="sv-close" id="svClose" aria-label="' + T.close + '">×</button>'
    + '<div class="sv-top"><h2 id="svTitle"></h2><p id="svSub"></p>'
    + '<div class="sv-progress" aria-hidden="true"><span id="svBar"></span></div><div class="sv-count" id="svCount"></div></div>'
    + '<div class="sv-body" id="svBody" aria-live="polite"></div>'
    + '<div class="sv-nav" id="svNav"><button type="button" class="sv-prev" id="svPrev"></button><button type="button" class="btn-red sv-next" id="svNext"></button></div>'
    + '</div>';
  document.body.appendChild(shell);

  var $ = function(id){ return document.getElementById(id); };
  $('svTitle').textContent = T.title; $('svSub').textContent = T.sub; $('svPrev').textContent = T.prev;
  var overlay = shell, body = $('svBody'), next = $('svNext'), prev = $('svPrev'), nav = $('svNav');

  function val(x){ return typeof x === 'function' ? x() : x; }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  function open(){
    lastFocus = document.activeElement;
    overlay.hidden = false; document.body.classList.add('sv-lock');
    if (!opened){ opened = true; track('survey_open'); }
    if (!submitted && !body.dataset.ended) render();
    setTimeout(function(){ var f = body.querySelector('button,input'); (f || next).focus(); }, 30);
  }
  function close(){
    overlay.hidden = true; document.body.classList.remove('sv-lock');
    if (location.hash === '#apply') history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  }

  function progress(){
    $('svBar').style.width = Math.round(idx / STEPS.length * 100) + '%';
    $('svCount').textContent = T.count(idx + 1, STEPS.length);
  }
  function setError(m){ var e = $('svErr'); if (e) e.textContent = m; }
  function field(id, label, type, ac, ph, v, ltr){
    return '<div class="sv-field"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + type + '" autocomplete="' + ac + '"' + (ltr ? ' dir="ltr"' : '') + ' placeholder="' + esc(ph) + '" value="' + esc(v || '') + '"></div>';
  }

  function render(){
    var s = STEPS[idx];
    progress(); nav.hidden = false; prev.hidden = idx === 0;
    next.textContent = s.type === 'contact' ? T.submit : T.next;
    var h = '<div class="sv-q" id="svQ">' + esc(val(s.q)) + '</div>';
    var hint = val(s.hint); if (hint) h += '<div class="sv-hint">' + esc(hint) + '</div>';
    if (s.type === 'text'){
      h += '<div class="sv-field"><input type="text" id="svText" dir="ltr" inputmode="url" autocomplete="url" placeholder="' + esc(s.placeholder) + '" aria-labelledby="svQ" value="' + esc(state.url || '') + '"></div>';
    } else if (s.type === 'contact'){
      h += field('svName', T.field.name, 'text', 'name', '', state.name)
         + field('svBiz', T.field.biz, 'text', 'organization', '', state.biz)
         + field('svPhone', T.field.phone, 'tel', 'tel', isEG() ? '+20 10xxxxxxxx' : '+966 5xxxxxxxx', state.phone, true)
         + field('svEmail', T.field.email, 'email', 'email', 'name@company.com', state.email, true)
         + '<label class="sv-check"><input type="checkbox" id="svCommit"' + (state.commit ? ' checked' : '') + '><span>' + esc(T.consent) + '</span></label>';
    } else {
      h += '<div class="sv-opts' + (s.grid ? ' sv-grid' : '') + '" role="group" aria-labelledby="svQ">';
      val(s.options).forEach(function(o){
        h += '<button type="button" class="sv-opt" data-v="' + o.v + '" aria-pressed="' + (state[s.id] === o.v) + '">' + esc(o.l) + '</button>';
      });
      h += '</div>';
    }
    h += '<div class="sv-error" id="svErr" role="alert"></div>';
    body.innerHTML = h;

    body.querySelectorAll('.sv-opt').forEach(function(b){
      b.addEventListener('click', function(){
        body.querySelectorAll('.sv-opt').forEach(function(x){ x.setAttribute('aria-pressed','false'); });
        b.setAttribute('aria-pressed','true');
        choose(s, b.dataset.v);
        setTimeout(goNext, 180);
      });
    });
    body.querySelectorAll('input[type=text],input[type=email],input[type=tel]').forEach(function(inp){
      inp.addEventListener('keydown', function(e){ if (e.key === 'Enter'){ e.preventDefault(); goNext(); } });
    });
    track('survey_step', {step_number: idx + 1, step_id: s.id});
  }

  function choose(s, v){
    if (s.id === 'country' && state.country && state.country !== v){ delete state.sales; delete state.budget; delete state.price; }
    var o = val(s.options).filter(function(x){ return x.v === v; })[0];
    state[s.id] = v; labels[s.id] = o.l;
  }

  function validUrl(t){
    t = t.trim();
    if (JUNK.indexOf(t.toLowerCase()) > -1) return false;
    if (/^@[a-z0-9._]{2,30}$/i.test(t)) return true;
    return t.length >= 5 && /[a-z0-9-]+\.[a-z]{2,}/i.test(t.replace(/^https?:\/\//i,'')) && !/\s/.test(t);
  }
  function cleanPhone(t){ var d = t.replace(/[^\d+]/g,''); if (d.indexOf('00') === 0) d = '+' + d.slice(2); return d; }

  function goNext(){
    var s = STEPS[idx];
    if (s.type === 'text'){
      var t = $('svText').value;
      if (!validUrl(t)) return setError(T.err.url);
      state.url = t.trim(); labels.url = state.url;
    } else if (s.type === 'contact'){
      return submitContact();
    } else {
      if (!state[s.id]) return setError(T.err.choose);
      var o = val(s.options).filter(function(x){ return x.v === state[s.id]; })[0];
      if (o && o.stop) return stop(o.stop);
    }
    idx++; render();
    var f = body.querySelector('button.sv-opt,input'); if (f) f.focus();
  }

  function endScreen(){ body.dataset.ended = '1'; nav.hidden = true; $('svBar').style.width = '100%'; $('svCount').textContent = ''; }

  function stop(reason){
    track('survey_disqualified', {dq_reason: reason});
    var m = T.stop[reason]; endScreen();
    body.innerHTML = '<div class="sv-end"><h3>' + esc(m.h) + '</h3><p>' + esc(m.p) + '</p>'
      + '<a class="btn-ghost" href="case-studies.html">' + esc(T.stop.cases) + '</a> '
      + '<button type="button" class="btn-red" id="svRestart">' + esc(T.stop.edit) + '</button></div>';
    $('svRestart').addEventListener('click', function(){ delete body.dataset.ended; render(); });
  }

  function tier(){
    if (state.budget === 'b0' || state.price === 'no') return 'nurture';
    var strong = (state.budget === 'b2' || state.budget === 'b3') && state.decision === 'owner' && state.price === 'yes' && state.timing !== 'explore';
    return strong ? 'A' : 'B';
  }
  function utm(){
    var p = new URLSearchParams(location.search), o = {};
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid'].forEach(function(k){ if (p.get(k)) o[k] = p.get(k); });
    return o;
  }

  function submitContact(){
    var name = $('svName').value.trim(), biz = $('svBiz').value.trim(),
        phone = cleanPhone($('svPhone').value), email = $('svEmail').value.trim(), commit = $('svCommit').checked;
    state.name = name; state.biz = biz; state.phone = phone; state.email = email; state.commit = commit;
    var digits = phone.replace(/\D/g,'');
    if (name.length < 3) return setError(T.err.name);
    if (biz.length < 2 || JUNK.indexOf(biz.toLowerCase()) > -1) return setError(T.err.biz);
    if (phone.charAt(0) !== '+' || digits.length < 9 || digits.length > 15) return setError(T.err.phone);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setError(T.err.email);
    if (!commit) return setError(T.err.consent);

    var t = tier(), u = utm();
    state.leadId = state.leadId || ('AS-' + Date.now().toString(36).toUpperCase().slice(-6));
    var lead = {
      lead_id: state.leadId, submitted_at: new Date().toISOString(), tier: t, language: LANG,
      name: name, business: biz, phone: phone, email: email,
      business_type: state.business, business_type_label: labels.business,
      country: state.country, country_label: labels.country,
      sales: labels.sales, budget: labels.budget, budget_code: state.budget,
      challenge: labels.challenge, url: state.url,
      decision: labels.decision, decision_code: state.decision, needs_decision_maker: state.decision === 'approval',
      price_answer: labels.price, price_code: state.price, timing: labels.timing, timing_code: state.timing,
      market: marketNow(), scorecard_score: scorecard ? scorecard.score : '', scorecard_leaks: scorecard ? scorecard.leaks.join(' | ') : '',
      consent_whatsapp_email: true, source_page: location.pathname, referrer: document.referrer || ''
    };
    for (var k in u) lead[k] = u[k];
    var backup = { _subject: 'Strategy call [' + t + '] ' + biz + ' (' + (labels.country || '') + ') ' + state.leadId + ' — ' + LANG,
      _note: 'Arrived via Formspree backup because n8n did not respond. Add to the Leads sheet manually.' };
    for (var k2 in lead) backup[k2] = lead[k2];

    function post(url, payload){
      return fetch(url, { method:'POST', headers:{'Accept':'application/json','Content-Type':'application/json'}, body: JSON.stringify(payload), keepalive:true })
        .then(function(r){ if (!r.ok) throw new Error('send'); return r; });
    }

    next.disabled = true; next.textContent = T.sending;
    var primary = /YOUR-N8N-DOMAIN/.test(CONFIG.n8nWebhook) ? Promise.reject(new Error('n8n not set')) : post(CONFIG.n8nWebhook, lead);
    primary
      .catch(function(){ return post(CONFIG.formEndpoint, backup); })
      .then(function(){
        submitted = true;
        var payload = {lead_tier: t, country: state.country, budget_band: state.budget, business_type: state.business, lead_id: state.leadId};
        if (t === 'nurture'){ track('nurture_lead', payload); showNurture(); }
        else { track('qualified_lead', payload); showBooking(t); }
      })
      .catch(function(){ next.disabled = false; next.textContent = T.submit; setError(T.err.net); });
  }

  function waLink(extra){ return waTo(T.wa.intro(state.name, state.biz, state.leadId) + extra); }

  function showNurture(){
    endScreen();
    body.innerHTML = '<div class="sv-end"><h3>' + esc(T.nurture.h) + '</h3><p>' + esc(T.nurture.p) + '</p>'
      + '<a class="btn-red sv-wa" target="_blank" rel="noopener" href="' + waLink(T.wa.question) + '">' + esc(T.nurture.btn) + '</a> '
      + '<a class="btn-ghost" href="case-studies.html">' + esc(T.stop.cases) + '</a></div>';
  }

  function showBooking(t){
    endScreen(); $('svCount').textContent = T.lastStep;
    var dm = state.decision === 'approval' ? '<div class="sv-note">' + esc(T.book.dm) + '</div>' : '';
    body.innerHTML = '<div class="sv-end"><h3>' + esc(T.book.h) + '</h3>' + dm + '<p>' + esc(T.book.p) + '</p>'
      + '<a class="btn-red sv-wa" id="svWa" target="_blank" rel="noopener" href="' + waLink(T.wa.book) + '">' + esc(T.book.btn) + '</a>'
      + '<p class="sv-hint" style="margin-top:14px">' + esc(T.book.hint) + '</p></div>';
    $('svWa').addEventListener('click', function(){ track('call_request_whatsapp', {lead_tier: t, lead_id: state.leadId}); });
  }

  next.addEventListener('click', goNext);
  prev.addEventListener('click', function(){ if (idx > 0){ idx--; render(); } });
  $('svClose').addEventListener('click', close);
  overlay.addEventListener('click', function(e){ if (e.target === overlay) close(); });
  document.addEventListener('keydown', function(e){
    if (overlay.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab'){
      var f = Array.prototype.filter.call(overlay.querySelectorAll('button:not([hidden]):not([disabled]),input,a[href]'), function(x){ return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length-1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length-1]){ e.preventDefault(); f[0].focus(); }
    }
  });
  document.querySelectorAll('[data-open-survey]').forEach(function(a){
    a.addEventListener('click', function(e){ e.preventDefault(); open(); });
  });

  /* ---------- Public hooks for the scorecard ---------- */
  window.ASFunnel = {
    open: open, track: track, waLink: waTo,
    setScorecard: function(score, leaks){ scorecard = {score: score, leaks: leaks || []}; }
  };

  /* ---------- WhatsApp buttons: numbers come from CONFIG only ---------- */
  document.querySelectorAll('[data-wa]').forEach(function(a){
    var num = a.getAttribute('data-wa') === 'eg' ? CONFIG.whatsappEG : CONFIG.whatsappGCC;
    if (!num){ a.hidden = true; return; }
    a.href = 'https://wa.me/' + num;
    a.addEventListener('click', function(){ track('whatsapp_click', {wa_market: a.getAttribute('data-wa'), wa_position: a.getAttribute('data-wa-pos') || ''}); });
  });

  /* ---------- Language links keep UTMs and the market ---------- */
  function syncLangLinks(){
    document.querySelectorAll('[data-lang-link]').forEach(function(a){
      a.href = a.getAttribute('href').split('?')[0].split('#')[0] + location.search;
    });
  }
  document.querySelectorAll('[data-lang-link]').forEach(function(a){
    a.addEventListener('click', function(){ try { localStorage.setItem('adstartup_funnel_lang', a.getAttribute('data-lang-link')); } catch(e){} });
  });

  /* ---------- Market switcher (Egypt / GCC) ---------- */
  function setMarket(m, user){
    document.documentElement.setAttribute('data-market', m);
    document.querySelectorAll('[data-set-market]').forEach(function(b){ b.setAttribute('aria-pressed', String(b.getAttribute('data-set-market') === m)); });
    if (user){
      try { localStorage.setItem('as_market', m); } catch(e){}
      var p = new URLSearchParams(location.search); p.set('market', m);
      history.replaceState(null, '', location.pathname + '?' + p.toString() + location.hash);
      track('market_switch', {market: m});
    }
    syncLangLinks();
  }
  document.querySelectorAll('[data-set-market]').forEach(function(b){
    b.addEventListener('click', function(){ setMarket(b.getAttribute('data-set-market'), true); });
  });
  setMarket(marketNow(), false);

  /* ---------- Sticky mobile booking bar appears after the hero ---------- */
  var hero = document.querySelector('.sc-hero');
  if (hero && 'IntersectionObserver' in window){
    new IntersectionObserver(function(es){ document.body.classList.toggle('show-sticky', !es[0].isIntersecting); }).observe(hero);
  }

  if (location.hash === '#apply') open();
})();
