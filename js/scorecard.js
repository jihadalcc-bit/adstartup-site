/* AdStartup lead magnet — "Ad budget leak test".
   8 questions, instant score out of 100, top 3 leaks with the fix, then two next steps:
   book the strategy call (opens the survey with the score attached) or get the fix plan on WhatsApp.
   Renders into <div id="scorecardApp">. Needs js/funnel.js loaded first (window.ASFunnel). */
(function(){
  var root = document.getElementById('scorecardApp');
  if (!root) return;

  // weight = points lost for "No"; "Not sure" loses half
  var QUESTIONS = [
    { k:'value', w:18 }, { k:'capi', w:14 }, { k:'truecpa', w:14 }, { k:'testing', w:12 },
    { k:'retarget', w:12 }, { k:'dialect', w:10 }, { k:'owner', w:10 }, { k:'report', w:10 }
  ];

  var I18N = {
    'ar': {
      yes:'نعم', no:'لا', unsure:'لست متأكدًا',
      count:function(i,n){ return 'السؤال ' + i + ' من ' + n; },
      q:{
        value:'هل يسجّل البكسل عمليات الشراء بقيمتها وعملتها الصحيحة؟',
        capi:'هل أحداث الخادم (Conversions API) مفعّلة مع البكسل؟',
        truecpa:'هل تعرف تكلفة الطلب الحقيقية بعد المرتجعات والإلغاءات؟',
        testing:'هل تختبر 3 إعلانات جديدة على الأقل كل أسبوعين؟',
        retarget:'هل لديك حملات لزوار المتجر ومن أضافوا للسلة ولم يشتروا؟',
        dialect:'هل إعلاناتك مكتوبة بلهجة عميلك، لا مترجمة؟',
        owner:'هل الحساب الإعلاني والبكسل مسجلان باسم شركتك؟',
        report:'هل يصلك تقرير أسبوعي برقم واحد واضح: تكلفة الطلب أو العائد؟'
      },
      leak:{
        value:['الشراء لا يُسجَّل بقيمته','نضبط حدث الشراء بقيمته وعملته حتى تتعلم المنصة من مبيعاتك الحقيقية.'],
        capi:['لا توجد أحداث خادم','نربط Conversions API لاسترجاع التحويلات التي يفقدها البكسل وحده.'],
        truecpa:['تكلفة الطلب الحقيقية مجهولة','نحسب تكلفة الطلب بعد المرتجعات والإلغاء، خصوصًا مع الدفع عند الاستلام.'],
        testing:['الإعلانات لا تتجدد','نظام اختبار ثابت: 3 إعلانات جديدة على الأقل كل أسبوعين.'],
        retarget:['لا توجد إعادة استهداف','حملات لزوار المتجر ومن ترك السلة، وهي غالبًا أرخص مبيعاتك.'],
        dialect:['إعلانات مترجمة','نكتب الإعلانات بلهجة كل سوق من البداية.'],
        owner:['الحسابات ليست باسمك','ننقل الملكية لشركتك قبل صرف أي ميزانية جديدة.'],
        report:['لا يوجد رقم أسبوعي واضح','تقرير أسبوعي برقم واحد: تكلفة الطلب أو العائد، وما تغيّر ولماذا.']
      },
      score:'نتيجتك', of:'من 100',
      band:{
        good:['حملاتك في وضع جيد','الأساس سليم، والمكالمة ستركز على كيف تتوسع دون أن ترتفع تكلفة الطلب.'],
        mid:['هناك تسريب واضح في ميزانيتك','جزء من إنفاقك يذهب دون أن تتعلم منه المنصة. هذه الثغرات عادةً أول ما نصلحه في الأيام العشرة الأولى.'],
        bad:['جزء كبير من ميزانيتك يضيع','قبل زيادة أي ميزانية، يجب إصلاح هذه الثغرات. الخبر الجيد: أغلبها يُصلح خلال أيام لا شهور.']
      },
      topLeaks:'أكبر الثغرات وكيف نصلحها',
      none:'لم نجد ثغرات في إجاباتك. في المكالمة نراجع حساباتك فعليًا لنتأكد.',
      book:'احجز مكالمة نصلح فيها هذه الثغرات', wa:'أرسلوا لي خطة الإصلاح على واتساب', retake:'أعد الاختبار',
      waMsg:function(s, l){ return 'مرحبًا، نتيجتي في اختبار تسريب الميزانية ' + s + '/100' + (l.length ? '. أكبر الثغرات: ' + l.join('، ') : '') + '. أريد خطة الإصلاح.'; }
    },
    'ar-eg': {
      yes:'أيوه', no:'لأ', unsure:'مش متأكد',
      count:function(i,n){ return 'سؤال ' + i + ' من ' + n; },
      q:{
        value:'البكسل بيسجّل عمليات الشراء بقيمتها وعملتها الصح؟',
        capi:'مفعّل أحداث السيرفر (Conversions API) مع البكسل؟',
        truecpa:'عارف تكلفة الأوردر الحقيقية بعد المرتجعات والإلغاء؟',
        testing:'بتجرب 3 إعلانات جديدة على الأقل كل أسبوعين؟',
        retarget:'عندك حملات لزوار المتجر واللي حطوا في السلة وما اشتروش؟',
        dialect:'إعلاناتك مكتوبة بلغة عميلك، مش مترجمة؟',
        owner:'الحساب الإعلاني والبكسل متسجلين باسم شركتك؟',
        report:'بيوصلك تقرير أسبوعي برقم واحد واضح: تكلفة الأوردر أو العائد؟'
      },
      leak:{
        value:['الشراء مش متسجل بقيمته','نظبط حدث الشراء بقيمته وعملته عشان المنصة تتعلم من مبيعاتك الحقيقية.'],
        capi:['مفيش أحداث سيرفر','نربط Conversions API عشان نرجّع التحويلات اللي البكسل لوحده بيضيّعها.'],
        truecpa:['تكلفة الأوردر الحقيقية مش معروفة','نحسب تكلفة الأوردر بعد المرتجعات والإلغاء، خصوصًا مع الدفع عند الاستلام.'],
        testing:['الإعلانات مش بتتجدد','نظام اختبار ثابت: 3 إعلانات جديدة على الأقل كل أسبوعين.'],
        retarget:['مفيش إعادة استهداف','حملات لزوار المتجر واللي سابوا السلة، ودي غالبًا أرخص مبيعات عندك.'],
        dialect:['إعلانات مترجمة','بنكتب الإعلانات بلغة كل سوق من الأول.'],
        owner:['الحسابات مش باسمك','بننقل الملكية لشركتك قبل ما نصرف أي ميزانية جديدة.'],
        report:['مفيش رقم أسبوعي واضح','تقرير أسبوعي برقم واحد: تكلفة الأوردر أو العائد، وغيرنا إيه وليه.']
      },
      score:'نتيجتك', of:'من 100',
      band:{
        good:['حملاتك في حالة كويسة','الأساس سليم، والمكالمة هتركز إزاي تكبّر من غير ما تكلفة الأوردر تعلى.'],
        mid:['فيه تسريب واضح في ميزانيتك','جزء من صرفك بيروح من غير ما المنصة تتعلم منه. الثغرات دي عادةً أول حاجة بنصلحها في أول 10 أيام.'],
        bad:['جزء كبير من ميزانيتك بيضيع','قبل ما تزوّد أي ميزانية، لازم الثغرات دي تتقفل. الخبر الحلو: أغلبها بيتصلح في أيام مش شهور.']
      },
      topLeaks:'أكبر الثغرات وإزاي بنصلحها',
      none:'ما لقيناش ثغرات في إجاباتك. في المكالمة بنراجع حساباتك فعليًا عشان نتأكد.',
      book:'احجز مكالمة نصلح فيها الثغرات دي', wa:'ابعتولي خطة الإصلاح على واتساب', retake:'أعد الاختبار',
      waMsg:function(s, l){ return 'أهلًا، نتيجتي في اختبار تسريب الميزانية ' + s + '/100' + (l.length ? '. أكبر الثغرات: ' + l.join('، ') : '') + '. عايز خطة الإصلاح.'; }
    },
    'en': {
      yes:'Yes', no:'No', unsure:'Not sure',
      count:function(i,n){ return 'Question ' + i + ' of ' + n; },
      q:{
        value:'Does your pixel record purchases with the correct value and currency?',
        capi:'Is server-side tracking (Conversions API) running alongside the pixel?',
        truecpa:'Do you know your true cost per order after returns and cancellations?',
        testing:'Do you test at least 3 new ads every two weeks?',
        retarget:'Do you run campaigns for store visitors and abandoned carts?',
        dialect:'Is your ad copy written in your customer\'s dialect, not translated?',
        owner:'Are the ad account and pixel registered to your company?',
        report:'Do you get a weekly report with one clear number: cost per order or ROAS?'
      },
      leak:{
        value:['Purchases aren\'t recorded with value','We fix the purchase event so the platform learns from your real sales.'],
        capi:['No server-side events','We connect the Conversions API to recover conversions the pixel alone misses.'],
        truecpa:['True cost per order is unknown','We calculate cost per order after returns and cancellations, especially with cash on delivery.'],
        testing:['Ads aren\'t refreshed','A steady testing system: at least 3 new ads every two weeks.'],
        retarget:['No retargeting','Campaigns for store visitors and abandoned carts, usually your cheapest sales.'],
        dialect:['Translated ads','We write ads in each market\'s dialect from the start.'],
        owner:['You don\'t own the accounts','We move ownership to your company before any new spend.'],
        report:['No clear weekly number','A weekly report with one number, cost per order or ROAS, plus what changed and why.']
      },
      score:'Your score', of:'out of 100',
      band:{
        good:['Your campaigns are in good shape','The foundation is sound. The call will focus on scaling without raising your cost per order.'],
        mid:['Your budget has a clear leak','Part of your spend goes out without the platform learning from it. These gaps are usually the first things we fix in the first 10 days.'],
        bad:['A large share of your budget is wasted','Before adding budget, these gaps need closing. The good news: most take days, not months.']
      },
      topLeaks:'Your biggest leaks and how we fix them',
      none:'We found no gaps in your answers. On the call we check your accounts directly to confirm.',
      book:'Book a call to fix these leaks', wa:'Send me the fix plan on WhatsApp', retake:'Retake the test',
      waMsg:function(s, l){ return 'Hi, my budget leak test score is ' + s + '/100' + (l.length ? '. Biggest leaks: ' + l.join(', ') : '') + '. I\'d like the fix plan.'; }
    }
  };

  var LANG = document.documentElement.getAttribute('data-funnel-lang') || 'ar';
  var T = I18N[LANG] || I18N.ar;
  var answers = {}, i = 0, started = false;
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function track(ev, x){ if (window.ASFunnel) window.ASFunnel.track(ev, x); }

  function renderQ(){
    var q = QUESTIONS[i];
    root.innerHTML = '<div class="scq">'
      + '<div class="sv-progress" aria-hidden="true"><span style="width:' + Math.round(i / QUESTIONS.length * 100) + '%"></span></div>'
      + '<div class="sv-count">' + esc(T.count(i + 1, QUESTIONS.length)) + '</div>'
      + '<div class="scq-q" id="scQ">' + esc(T.q[q.k]) + '</div>'
      + '<div class="scq-a" role="group" aria-labelledby="scQ">'
      + ['yes','no','unsure'].map(function(a){ return '<button type="button" class="sv-opt" data-a="' + a + '">' + esc(T[a]) + '</button>'; }).join('')
      + '</div></div>';
    root.querySelectorAll('[data-a]').forEach(function(b){
      b.addEventListener('click', function(){
        if (!started){ started = true; track('scorecard_start'); }
        b.setAttribute('aria-pressed','true');
        answers[q.k] = b.getAttribute('data-a');
        setTimeout(function(){ i++; i < QUESTIONS.length ? renderQ() : result(); }, 160);
      });
    });
  }

  function result(){
    var lost = [], score = 100;
    QUESTIONS.forEach(function(q){
      var a = answers[q.k];
      var p = a === 'no' ? q.w : a === 'unsure' ? Math.round(q.w / 2) : 0;
      score -= p; if (p) lost.push({k:q.k, p:p});
    });
    lost.sort(function(a, b){ return b.p - a.p; });
    var top = lost.slice(0, 3);
    var band = score >= 80 ? 'good' : score >= 50 ? 'mid' : 'bad';
    var leakNames = top.map(function(l){ return T.leak[l.k][0]; });
    if (window.ASFunnel) window.ASFunnel.setScorecard(score, leakNames);
    track('scorecard_complete', {scorecard_score: score, scorecard_band: band});

    var list = top.length
      ? '<ol class="sc-leaks">' + top.map(function(l){ return '<li><strong>' + esc(T.leak[l.k][0]) + '</strong><span>' + esc(T.leak[l.k][1]) + '</span></li>'; }).join('') + '</ol>'
      : '<p class="sc-none">' + esc(T.none) + '</p>';
    var wa = window.ASFunnel ? window.ASFunnel.waLink(T.waMsg(score, leakNames)) : '#';

    root.innerHTML = '<div class="sc-result sc-' + band + '">'
      + '<div class="sc-gauge"><span class="sc-gauge-label">' + esc(T.score) + '</span><span class="sc-gauge-n">' + score + '</span><span class="sc-gauge-of">' + esc(T.of) + '</span></div>'
      + '<div class="sc-verdict"><h3>' + esc(T.band[band][0]) + '</h3><p>' + esc(T.band[band][1]) + '</p>'
      + (top.length ? '<h4>' + esc(T.topLeaks) + '</h4>' : '') + list
      + '<div class="sc-ctas"><button type="button" class="cta-btn" id="scBook">' + esc(T.book) + '</button>'
      + '<a class="btn-ghost sc-wa" id="scWa" target="_blank" rel="noopener" href="' + esc(wa) + '">' + esc(T.wa) + '</a></div>'
      + '<button type="button" class="sc-retake" id="scRetake">' + esc(T.retake) + '</button></div></div>';

    document.getElementById('scBook').addEventListener('click', function(){ track('scorecard_book', {scorecard_score: score}); if (window.ASFunnel) window.ASFunnel.open(); });
    document.getElementById('scWa').addEventListener('click', function(){ track('scorecard_whatsapp', {scorecard_score: score}); });
    document.getElementById('scRetake').addEventListener('click', function(){ answers = {}; i = 0; renderQ(); });
  }

  renderQ();
})();
