export type PlaceKind = "district" | "route";

export type Place = {
  slug: string;
  kind: PlaceKind;
  ar: string;
  en: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  h1Ar: string;
  h1En: string;
  leadAr: string;
  leadEn: string;
  sections: { hAr: string; hEn: string; pAr: string; pEn: string }[];
  faqs: { qAr: string; qEn: string; aAr: string; aEn: string }[];
  nearby: string[];
};

export const districts: Place[] = [
  {
    slug: "hittin",
    kind: "district",
    ar: "حطين",
    en: "Hittin",
    titleAr: "نقل عفش حطين | عروض أسعار من شركات نقل موثوقة",
    titleEn: "Furniture moving in Hittin | Free quotes from vetted movers",
    descriptionAr: "اطلب عروض أسعار مجانية لنقل العفش في حي حطين بالرياض. حتى 3 شركات نقل نتحقق منها، دون التزام.",
    descriptionEn: "Request free furniture-moving quotes in Hittin, Riyadh. Up to 3 vetted movers, no obligation.",
    h1Ar: "نقل عفش في حي حطين بالرياض",
    h1En: "Furniture moving in Hittin, Riyadh",
    leadAr: "حي حطين شمال الرياض يغلب عليه الفلل والمجمعات السكنية، وكثير من النقل فيه يحتاج فك غرف النوم والمجالس وتغليف القطع الكبيرة قبل التحميل. أرسل طلبك مرة واحدة، ونتواصل معك لتأكيد التفاصيل ثم نحوّله إلى 3 شركات كحد أقصى.",
    leadEn: "Hittin in north Riyadh is mostly villas and compounds. Many moves need bedroom and majlis furniture dismantled and large pieces wrapped before loading. Send one request; we confirm the details, then pass it to up to 3 movers.",
    sections: [
      {
        hAr: "ما الذي يسهّل النقل داخل حطين؟",
        hEn: "What makes a Hittin move smoother?",
        pAr: "الشوارع في حطين واسعة نسبياً، لكن دخول الشاحنة قد يتأثر بمواقف الزوار وبوابات المجمعات. حدّد في الطلب إن كان المنزل فيلا أو شقة، وعدد الغرف، وهل تحتاج فك وتركيب أو تغليف. هذه التفاصيل تساعد الشركة على تقدير العمالة والوقت قبل أن تتصل بك.",
        pEn: "Hittin streets are relatively wide, but truck access can still depend on visitor parking and compound gates. Say whether the home is a villa or apartment, how many rooms, and whether you need dismantling or packing. Movers can then estimate crew and time before they call.",
      },
      {
        hAr: "نقل من حطين إلى حي آخر أو خارج الرياض",
        hEn: "Moving from Hittin to another district or city",
        pAr: "يمكنك اختيار وجهة داخل الرياض، مثل الملقا أو النرجس أو الياسمين، أو مدينة أخرى مثل جدة أو الدمام. النقل بين الأحياء يختلف عن النقل بين المدن في التغليف وموعد التحميل، لذلك نؤكد معك الوجهة قبل إرسال الطلب للشركات.",
        pEn: "You can choose a Riyadh destination such as Al Malqa, Al Narjis or Al Yasmin, or another city such as Jeddah or Dammam. A move across town is planned differently from an intercity move, so we confirm the destination before sending the request on.",
      },
    ],
    faqs: [
      {
        qAr: "هل نقل العفش في حطين يشمل الفك والتركيب؟",
        qEn: "Does a Hittin move include dismantling and assembly?",
        aAr: "يمكنك طلب فك وتركيب الأثاث كخدمة إضافية في النموذج. الشركة التي تتواصل معك تؤكد إن كانت الخدمة مشمولة في عرضها.",
        aEn: "You can request dismantling and assembly as an extra on the form. The mover who contacts you confirms whether that work is included in the quote.",
      },
      {
        qAr: "هل الخدمة مجانية لسكان حطين؟",
        qEn: "Is the service free for Hittin residents?",
        aAr: "نعم. طلب عروض الأسعار مجاني لصاحب المنزل، ودون التزام بالتعاقد مع أي شركة.",
        aEn: "Yes. Requesting quotes is free for the household, with no obligation to hire any mover.",
      },
    ],
    nearby: ["al-malqa", "al-narjis", "al-yasmin", "al-aqiq"],
  },
  {
    slug: "al-malqa",
    kind: "district",
    ar: "الملقا",
    en: "Al Malqa",
    titleAr: "نقل عفش الملقا | شركة نقل عفش بالرياض",
    titleEn: "Furniture moving in Al Malqa, Riyadh",
    descriptionAr: "عروض أسعار مجانية لنقل الأثاث في حي الملقا. قارن حتى 3 عروض من شركات نقل عفش نتحقق منها.",
    descriptionEn: "Free furniture-moving quotes in Al Malqa. Compare up to 3 quotes from vetted movers.",
    h1Ar: "نقل عفش في حي الملقا بالرياض",
    h1En: "Furniture moving in Al Malqa, Riyadh",
    leadAr: "الملقا من أحياء شمال الرياض التي تجمع فللًا حديثة وشققًا في عمائر جديدة. النقل هنا غالباً يرتبط بمصعد العمارة أو مدخل الفيلا، وبقطع تحتاج حماية الزوايا والأبواب أثناء الإخراج.",
    leadEn: "Al Malqa in north Riyadh mixes newer villas with apartment buildings. Moves here often depend on the building lift or villa entrance, and on protecting corners and doors while furniture is carried out.",
    sections: [
      {
        hAr: "شقق الملقا والفلل: ما الذي يتغير في الطلب؟",
        hEn: "Apartments and villas in Al Malqa: what changes in the request?",
        pAr: "في الشقة يهمنا عدد الغرف ووجود مصعد ومكان وقوف الشاحنة. في الفيلا يهمنا عدد الأدوار والقطع الكبيرة مثل غرف النوم والمطابخ. اذكر ذلك في الطلب حتى لا يُعاد التسعير بعد المعاينة أو المكالمة.",
        pEn: "For an apartment, room count, lift access and truck parking matter. For a villa, floors and large pieces such as bedrooms and kitchens matter. Include this in the request so the quote does not have to be rebuilt after the call.",
      },
      {
        hAr: "خدمات إضافية يطلبها سكان الملقا",
        hEn: "Extras Al Malqa households often request",
        pAr: "التغليف، وفك وتركيب الأثاث، وفك المكيفات، والتخزين المؤقت خيارات في النموذج. لست ملزماً بطلبها كلها. اختر ما تحتاجه فقط، وسنوضح للشركات نطاق العمل كما كتبته.",
        pEn: "Packing, furniture dismantling and assembly, AC removal and temporary storage are options on the form. You do not need all of them. Choose only what you need, and we pass that scope to the movers as you wrote it.",
      },
    ],
    faqs: [
      {
        qAr: "هل يمكن النقل من الملقا إلى حطين أو النرجس؟",
        qEn: "Can I move from Al Malqa to Hittin or Al Narjis?",
        aAr: "نعم. اختر حي الملقا كنقطة انطلاق، ثم الحي أو المدينة التي تنتقل إليها.",
        aEn: "Yes. Choose Al Malqa as the starting district, then the district or city you are moving to.",
      },
      {
        qAr: "متى تتصلون بعد إرسال الطلب؟",
        qEn: "When do you call after I send the request?",
        aAr: "نتواصل خلال يوم عمل واحد لتأكيد التفاصيل، خلال ساعات العمل بتوقيت الرياض.",
        aEn: "We contact you within one business day to confirm the details, during Riyadh business hours.",
      },
    ],
    nearby: ["hittin", "al-narjis", "al-yasmin", "al-sahafah"],
  },
  {
    slug: "al-narjis",
    kind: "district",
    ar: "النرجس",
    en: "Al Narjis",
    titleAr: "نقل عفش النرجس | عروض نقل اثاث في الرياض",
    titleEn: "Furniture moving in Al Narjis, Riyadh",
    descriptionAr: "اطلب نقل عفش في حي النرجس بالرياض. طلب واحد مجاني، وحتى 3 شركات نقل بعد التحقق منها.",
    descriptionEn: "Request furniture moving in Al Narjis, Riyadh. One free request, up to 3 vetted movers.",
    h1Ar: "نقل عفش في حي النرجس بالرياض",
    h1En: "Furniture moving in Al Narjis, Riyadh",
    leadAr: "النرجس حي سكني في شمال الرياض، وفيه فلل وشقق حديثة. كثير من طلبات النقل هنا تكون لأسرة تنتقل داخل الشمال، أو تغادر الرياض إلى مدينة أخرى وتحتاج تغليفاً أوضح للأجهزة والأثاث.",
    leadEn: "Al Narjis is a residential district in north Riyadh with modern villas and apartments. Many moves here stay within the north, or leave Riyadh for another city and need clearer packing for appliances and furniture.",
    sections: [
      {
        hAr: "قبل يوم النقل في النرجس",
        hEn: "Before moving day in Al Narjis",
        pAr: "اجمع الأوراق المهمة والأدوية في حقيبة مستقلة، وصوّر الأجهزة إن أردت توثيق حالتها، واتفق مع إدارة المبنى على موعد استخدام المصعد إن وُجد. هذه خطوات يقوم بها صاحب المنزل، وليست جزءاً من عمل المنصة.",
        pEn: "Keep documents and medicines in a separate bag, photograph appliances if you want a record of their condition, and agree lift timing with building management if there is a lift. Those steps sit with the household, not with the marketplace.",
      },
      {
        hAr: "كيف نختار الشركات لطلب من النرجس؟",
        hEn: "How we choose movers for an Al Narjis request",
        pAr: "لا نرسل الطلب لأي شركة تعلن عن نقل العفش. نتحقق من سجل تجاري ساري لنشاط النقل، ومن صور عمل حقيقي، ومن مراجع قبل الانضمام. بعد قبول الشركة يمكن أن يصلك عرض منها إذا كان طلبك ضمن نطاق عملها.",
        pEn: "We do not send the request to any mover that advertises furniture transport. Before a company joins we check a valid commercial registration for moving work, photos of real jobs, and references. After approval, a mover may quote if your request matches its coverage.",
      },
    ],
    faqs: [
      {
        qAr: "هل تغطون النقل من النرجس إلى جدة؟",
        qEn: "Do you cover a move from Al Narjis to Jeddah?",
        aAr: "نعم، اختر جدة كوجهة في النموذج. النقل بين المدن يُراجع معك قبل تحويله للشركات.",
        aEn: "Yes. Choose Jeddah as the destination on the form. Intercity moves are confirmed with you before they go to movers.",
      },
      {
        qAr: "كم عرض سعر يصلني؟",
        qEn: "How many quotes will I receive?",
        aAr: "حتى 3 عروض كحد أقصى. قد يكون العدد أقل إذا لم تتوفر شركات مناسبة لموعدك ونطاق عملك.",
        aEn: "Up to 3 quotes. The number may be lower if suitable movers are not available for your date and scope.",
      },
    ],
    nearby: ["al-yasmin", "al-malqa", "al-arid", "hittin"],
  },
  {
    slug: "al-yasmin",
    kind: "district",
    ar: "الياسمين",
    en: "Al Yasmin",
    titleAr: "نقل عفش الياسمين | نقل اثاث حي الياسمين الرياض",
    titleEn: "Furniture moving in Al Yasmin, Riyadh",
    descriptionAr: "نقل عفش في حي الياسمين بالرياض: اطلب عروضاً مجانية من شركات نقل نتحقق منها، دون التزام.",
    descriptionEn: "Furniture moving in Al Yasmin, Riyadh: free quotes from vetted movers, no obligation.",
    h1Ar: "نقل عفش في حي الياسمين بالرياض",
    h1En: "Furniture moving in Al Yasmin, Riyadh",
    leadAr: "الياسمين حي هادئ في شمال الرياض، ويكثر فيه الانتقال بين الفلل والشقق القريبة من الطرق الرئيسية. الطلب الواضح بعدد الغرف والخدمات الإضافية يغني عن مكالمات طويلة لاحقاً.",
    leadEn: "Al Yasmin is a quieter north Riyadh district, and many moves are between nearby villas and apartments close to the main roads. A clear request with room count and extras avoids a long follow-up call later.",
    sections: [
      {
        hAr: "نقل داخل الياسمين أو منه إلى حي مجاور",
        hEn: "Moves inside Al Yasmin or to a neighbouring district",
        pAr: "إذا كانت الوجهة في الياسمين أو النرجس أو العارض أو الصحافة، فاذكر الحيين في النموذج. المسافة داخل شمال الرياض لا تلغي الحاجة إلى معرفة الطوابق والمصعد والقطع التي لا تدخل المصعد.",
        pEn: "If the destination is Al Yasmin, Al Narjis, Al Arid or Al Sahafah, name both districts on the form. A short north Riyadh distance does not remove the need to know floors, lift access, and pieces that will not fit in the lift.",
      },
      {
        hAr: "التخزين إذا تأخر استلام المنزل الجديد",
        hEn: "Storage if the new home is not ready",
        pAr: "إن كان موعد الخروج قبل موعد الدخول، يمكنك اختيار التخزين كخدمة إضافية. التوفر والسعر يحددهما الشركة التي تقدم العرض، ونحن لا نخزّن الأثاث بأنفسنا.",
        pEn: "If you must leave before you can enter the new home, you can tick storage as an extra. Availability and price come from the mover who quotes. We do not store furniture ourselves.",
      },
    ],
    faqs: [
      {
        qAr: "هل أنقل عفشي مع نقل سوق؟",
        qEn: "Does NaqlSouq move the furniture itself?",
        aAr: "لا. نحن منصة تربطك بشركات نقل. الشركة التي تختارها تتعاقد معك وتنفذ النقل.",
        aEn: "No. We are a marketplace that connects you with movers. The company you choose contracts with you and carries out the move.",
      },
      {
        qAr: "هل أحتاج صوراً قبل الطلب؟",
        qEn: "Do I need photos before requesting quotes?",
        aAr: "ليست شرطاً لإرسال الطلب. الصور تساعد الشركة لاحقاً إن طلبتها أثناء التسعير.",
        aEn: "Photos are not required to send the request. They can help a mover later if they ask during quoting.",
      },
    ],
    nearby: ["al-narjis", "al-arid", "al-sahafah", "al-aqiq"],
  },
  {
    slug: "al-olaya",
    kind: "district",
    ar: "العليا",
    en: "Al Olaya",
    titleAr: "نقل عفش العليا | نقل اثاث حي العليا الرياض",
    titleEn: "Furniture moving in Al Olaya, Riyadh",
    descriptionAr: "نقل عفش في حي العليا بالرياض للشقق والأبراج. اطلب حتى 3 عروض أسعار مجاناً من شركات نتحقق منها.",
    descriptionEn: "Furniture moving in Al Olaya, Riyadh, for apartments and towers. Request up to 3 free quotes from vetted movers.",
    h1Ar: "نقل عفش في حي العليا بالرياض",
    h1En: "Furniture moving in Al Olaya, Riyadh",
    leadAr: "العليا من أحياء وسط الرياض، وفيها أبراج وعمائر ومكاتب قريبة من الطرق المزدحمة. نقل الشقة هنا يعتمد كثيراً على حجز المصعد، وتصريح التحميل، ووقت يسمح بوقوف الشاحنة دون تعطيل المدخل.",
    leadEn: "Al Olaya is a central Riyadh district of towers, apartment buildings and offices near busy roads. An apartment move here often depends on booking the lift, permission to load, and a time when the truck can stop without blocking the entrance.",
    sections: [
      {
        hAr: "نقل الشقق في العمائر والأبراج",
        hEn: "Apartment moves in buildings and towers",
        pAr: "اذكر في الطلب أن السكن شقة وعدد الغرف. إن كان المصعد صغيراً أو غير متاح، فالسلالم تغيّر عدد العمال والوقت. الشركة تؤكد هذه النقطة معك قبل تثبيت العرض.",
        pEn: "Say that the home is an apartment and give the room count. If the lift is small or unavailable, stairs change crew size and time. The mover confirms this with you before the quote is final.",
      },
      {
        hAr: "الازدحام ومواعيد التحميل في العليا",
        hEn: "Traffic and loading times in Al Olaya",
        pAr: "وسط الرياض يزدحم في ساعات العمل. اختيار موعد صباحي أو يوم أقل ازدحاماً قد يسهّل الوقوف، لكن الموعد النهائي يتفق عليه صاحب المنزل مع الشركة التي يختارها.",
        pEn: "Central Riyadh is busy during working hours. A morning slot or a quieter day can make stopping easier, but the final timing is agreed between the household and the mover they choose.",
      },
    ],
    faqs: [
      {
        qAr: "هل تقبلون نقل شقة صغيرة في العليا؟",
        qEn: "Do you accept a small apartment move in Al Olaya?",
        aAr: "نعم. اختر شقة وعدد الغرف. قبول الشركة يعتمد على الموعد والموقع وحجم العمل.",
        aEn: "Yes. Choose apartment and the room count. Whether a mover accepts depends on the date, location and size of the job.",
      },
      {
        qAr: "هل يمكن النقل من العليا إلى السليمانية؟",
        qEn: "Can I move from Al Olaya to Al Sulimaniyah?",
        aAr: "نعم. الحيّان متقاربان، ومع ذلك نحتاج تفاصيل الطوابق والمصعد في المبنيين.",
        aEn: "Yes. The districts are close, and we still need floor and lift details for both buildings.",
      },
    ],
    nearby: ["al-sulimaniyah", "al-wurud", "al-muruj", "al-malaz"],
  },
  {
    slug: "al-sulimaniyah",
    kind: "district",
    ar: "السليمانية",
    en: "Al Sulimaniyah",
    titleAr: "نقل عفش السليمانية | شركة نقل عفش بالرياض",
    titleEn: "Furniture moving in Al Sulimaniyah, Riyadh",
    descriptionAr: "اطلب عروض نقل عفش في حي السليمانية بالرياض. مجاناً، وحتى 3 شركات بعد التحقق، ودون التزام.",
    descriptionEn: "Request furniture-moving quotes in Al Sulimaniyah, Riyadh. Free, up to 3 vetted companies, no obligation.",
    h1Ar: "نقل عفش في حي السليمانية بالرياض",
    h1En: "Furniture moving in Al Sulimaniyah, Riyadh",
    leadAr: "السليمانية حي وسطي قريب من العليا، وفيه عمائر سكنية ومبانٍ قديمة وأحدث. المداخل الضيقة أو المصاعد القديمة تظهر كثيراً في طلبات النقل هنا، لذلك وصف المبنى أهم من اسم الحي وحده.",
    leadEn: "Al Sulimaniyah is a central district next to Al Olaya, with older and newer apartment buildings. Narrow entrances and older lifts come up often in moves here, so a description of the building matters more than the district name alone.",
    sections: [
      {
        hAr: "ماذا تكتب في طلب النقل من السليمانية؟",
        hEn: "What to include in a Sulimaniyah moving request",
        pAr: "نوع السكن، وعدد الغرف، والوجهة، والموعد، والخدمات الإضافية. إن كان هناك بيانو أو خزانة كبيرة أو أجهزة متعددة، يمكن للشركة أن تسأل عن ذلك عند الاتصال. النموذج الحالي يجمع الأساسيات اللازمة لبدء التسعير.",
        pEn: "Home type, room count, destination, date and extras. If there is a piano, a large wardrobe or several appliances, the mover can ask about that on the call. The current form collects the basics needed to start quoting.",
      },
      {
        hAr: "من السليمانية إلى أحياء أخرى",
        hEn: "From Al Sulimaniyah to other districts",
        pAr: "وجهات شائعة من الوسط تشمل العليا والورود والملز والروضة. إن كنت خارجاً من الرياض، اختر المدينة في خانة الوجهة بدل الحي.",
        pEn: "Common destinations from the centre include Al Olaya, Al Wurud, Al Malaz and Al Rawdah. If you are leaving Riyadh, choose the city in the destination field instead of a district.",
      },
    ],
    faqs: [
      {
        qAr: "هل تفحصون الشركات قبل أن تصلني مكالمتها؟",
        qEn: "Do you check movers before they call me?",
        aAr: "نعم. لا نحوّل الطلب إلا لشركات اجتازت التحقق: سجل تجاري لنشاط النقل، وصور عمل، ومراجع.",
        aEn: "Yes. We only pass a request to companies that passed vetting: a moving commercial registration, work photos, and references.",
      },
      {
        qAr: "هل أدفع لنقل سوق؟",
        qEn: "Do I pay NaqlSouq?",
        aAr: "لا. الخدمة مجانية لصاحب المنزل. الشركات تدفع مقابل الطلبات التي نحوّلها إليها.",
        aEn: "No. The service is free for the household. Movers pay for the requests we pass to them.",
      },
    ],
    nearby: ["al-olaya", "al-wurud", "al-malaz", "al-murabba"],
  },
  {
    slug: "al-rawdah",
    kind: "district",
    ar: "الروضة",
    en: "Al Rawdah",
    titleAr: "نقل عفش الروضة | نقل اثاث حي الروضة الرياض",
    titleEn: "Furniture moving in Al Rawdah, Riyadh",
    descriptionAr: "نقل عفش في حي الروضة شرق الرياض. اطلب عروض أسعار مجانية وقارن حتى 3 شركات نقل.",
    descriptionEn: "Furniture moving in Al Rawdah, east Riyadh. Request free quotes and compare up to 3 movers.",
    h1Ar: "نقل عفش في حي الروضة بالرياض",
    h1En: "Furniture moving in Al Rawdah, Riyadh",
    leadAr: "الروضة من أحياء شرق الرياض السكنية، وفيها عمائر وفلل. الانتقال منها قد يكون إلى النسيم أو إشبيلية أو أحياء الشمال، أو إلى الدمام والخبر عبر الطريق الشرقي.",
    leadEn: "Al Rawdah is a residential district in east Riyadh, with apartment buildings and villas. Moves from here may go to Al Naseem or Ishbiliyah, to northern districts, or east toward Dammam and Khobar.",
    sections: [
      {
        hAr: "نقل عائلي داخل الشرق أو خارجه",
        hEn: "Family moves within the east or beyond it",
        pAr: "حدد عدد الغرف بدقة، خصوصاً إن كانت هناك غرفة خادمة أو ملحق. هذه المساحات تُنسى أحياناً في الطلب ثم تظهر يوم التحميل. النموذج يسأل عن حجم المنزل حتى تكون الصورة أوضح للشركات.",
        pEn: "Give an accurate room count, especially if there is a helper room or annex. Those spaces are sometimes left out of the request and only appear on loading day. The form asks for home size so movers see a clearer picture.",
      },
      {
        hAr: "التغليف للأجهزة والملابس",
        hEn: "Packing for appliances and clothing",
        pAr: "إن لم ترغب في تغليف المنزل بنفسك، اختر خدمة التغليف. بعض الأسر تغلف الملابس فقط وتطلب من الشركة تغليف الزجاج والأجهزة. وضّح ذلك لاحقاً مع الشركة التي تتواصل معك.",
        pEn: "If you do not want to pack the home yourself, choose packing. Some households pack clothes only and ask the mover to wrap glass and appliances. Clarify that later with the mover who contacts you.",
      },
    ],
    faqs: [
      {
        qAr: "هل يمكن النقل من الروضة إلى الدمام؟",
        qEn: "Can I move from Al Rawdah to Dammam?",
        aAr: "نعم. اختر الدمام كوجهة. النقل بين المدن يحتاج تأكيداً للموعد وحجم الأثاث قبل التحويل.",
        aEn: "Yes. Choose Dammam as the destination. Intercity moves need the date and furniture volume confirmed before they are passed on.",
      },
      {
        qAr: "هل الطلب ملزم؟",
        qEn: "Is the request binding?",
        aAr: "لا. يمكنك مقارنة العروض واختيار شركة أو عدم التعاقد مع أي منها.",
        aEn: "No. You can compare quotes and choose a mover, or hire none of them.",
      },
    ],
    nearby: ["al-naseem", "ishbiliyah", "al-khaleej", "al-malaz"],
  },
  {
    slug: "al-naseem",
    kind: "district",
    ar: "النسيم",
    en: "Al Naseem",
    titleAr: "نقل عفش النسيم | شركة نقل عفش حي النسيم",
    titleEn: "Furniture moving in Al Naseem, Riyadh",
    descriptionAr: "اطلب نقل عفش في أحياء النسيم بالرياض. طلب مجاني يصل إلى 3 شركات نقل بعد التحقق منها.",
    descriptionEn: "Request furniture moving in Al Naseem, Riyadh. A free request sent to up to 3 vetted movers.",
    h1Ar: "نقل عفش في حي النسيم بالرياض",
    h1En: "Furniture moving in Al Naseem, Riyadh",
    leadAr: "النسيم يضم أكثر من مخطط سكني في شرق الرياض، والعمائر فيه متفاوتة في عدد الأدوار والمصاعد. عند الطلب يكفي اختيار النسيم، ثم نؤكد معك الموقع الأدق أثناء المكالمة.",
    leadEn: "Al Naseem covers more than one residential scheme in east Riyadh, and buildings vary in floors and lifts. Choosing Al Naseem on the form is enough; we confirm the more precise location on the call.",
    sections: [
      {
        hAr: "لماذا نؤكد الموقع بعد إرسال الطلب؟",
        hEn: "Why we confirm the location after you send the request",
        pAr: "اسم الحي يساعد الشركات على معرفة نطاق التغطية، لكن التسعير يحتاج معرفة إن كان المبنى فيه مصعد، وأين تقف الشاحنة. المكالمة القصيرة تمنع عرضاً غير دقيق ثم تغييراً في السعر يوم النقل.",
        pEn: "The district name helps movers know coverage, but quoting needs to know whether the building has a lift and where the truck can stop. A short call prevents a vague quote and a price change on moving day.",
      },
      {
        hAr: "فك المكيفات عند الإخلاء",
        hEn: "AC removal when you vacate",
        pAr: "بعض عقود الإيجار تطلب إعادة المكيفات أو تسليمها بحالة معينة. إن احتجت فك المكيفات، اختر ذلك في الخدمات الإضافية. التركيب في المنزل الجديد يُتفق عليه مع الشركة إن كانت تقدمه.",
        pEn: "Some leases ask for air conditioners to be refitted or handed over in a set condition. If you need AC units removed, tick that extra. Installation at the new home is agreed with the mover if they offer it.",
      },
    ],
    faqs: [
      {
        qAr: "هل تشملون كل مخططات النسيم؟",
        qEn: "Do you cover every Al Naseem scheme?",
        aAr: "أرسل الطلب واختر النسيم. نؤكد الموقع معك، ونحوّل الطلب إذا توفرت شركة تغطي منطقتك.",
        aEn: "Send the request and choose Al Naseem. We confirm the location with you, and pass it on if a mover covers your area.",
      },
      {
        qAr: "هل يمكن طلب النقل في نهاية الأسبوع؟",
        qEn: "Can I request a weekend move?",
        aAr: "نعم، اختر التاريخ المناسب. الشركات هي التي تؤكد توفرها لذلك اليوم.",
        aEn: "Yes. Choose the date that suits you. Movers confirm whether they are available that day.",
      },
    ],
    nearby: ["al-rawdah", "ishbiliyah", "al-khaleej", "al-manar"],
  },
  {
    slug: "al-suwaidi",
    kind: "district",
    ar: "السويدي",
    en: "Al Suwaidi",
    titleAr: "نقل عفش السويدي | نقل اثاث السويدي الرياض",
    titleEn: "Furniture moving in Al Suwaidi, Riyadh",
    descriptionAr: "نقل عفش في حي السويدي غرب الرياض. عروض أسعار مجانية من شركات نقل عفش نتحقق منها.",
    descriptionEn: "Furniture moving in Al Suwaidi, west Riyadh. Free quotes from vetted furniture movers.",
    h1Ar: "نقل عفش في حي السويدي بالرياض",
    h1En: "Furniture moving in Al Suwaidi, Riyadh",
    leadAr: "السويدي من أحياء غرب الرياض، وفيه بيوت شعبية وعمائر سكنية. بعض الشوارع أضيق من أحياء الشمال الجديدة، لذلك مكان وقوف الشاحنة ومسافة الحمل حتى الباب جزء من تقدير العمل.",
    leadEn: "Al Suwaidi is a west Riyadh district of traditional houses and apartment buildings. Some streets are narrower than in the newer north, so truck stopping space and the carry to the door are part of the job estimate.",
    sections: [
      {
        hAr: "البيوت متعددة الأدوار في السويدي",
        hEn: "Multi-floor homes in Al Suwaidi",
        pAr: "إن كان المنزل من دورين أو أكثر، فعدد الغرف وحده لا يكفي دائماً، لكنّه نقطة البداية. عند الاتصال نسأل عن الأدوار والقطع التي يصعب تحريكها. جهّز هذه المعلومة قبل المكالمة إن أمكن.",
        pEn: "If the home has two or more floors, room count alone is not always enough, but it is the starting point. On the call we ask about floors and pieces that are hard to move. Have that ready before the call if you can.",
      },
      {
        hAr: "الانتقال من السويدي إلى الشفا أو طويق",
        hEn: "Moving from Al Suwaidi to Al Shifa or Tuwaiq",
        pAr: "هذه الوجهات داخل غرب وجنوب غرب الرياض. اختر حي الانطلاق وحي الوصول في النموذج. إن كانت الوجهة خارج القائمة، اختر مدينة أخرى واذكر الاسم عند الاتصال.",
        pEn: "Those destinations are within west and south-west Riyadh. Choose the starting and destination districts on the form. If the destination is not listed, choose another city and name it on the call.",
      },
    ],
    faqs: [
      {
        qAr: "هل الشركات تصل إلى السويدي؟",
        qEn: "Do movers cover Al Suwaidi?",
        aAr: "نحوّل الطلب إلى شركات ذكرت أنها تخدم الرياض. التغطية الدقيقة للحي يؤكدها قبول الشركة للطلب.",
        aEn: "We pass the request to companies that said they serve Riyadh. Exact district coverage is confirmed when a mover accepts the job.",
      },
      {
        qAr: "هل أحتاج إلى دفع عربون عبر الموقع؟",
        qEn: "Do I pay a deposit through the website?",
        aAr: "لا. الموقع لا يجمع مدفوعات. أي عربون أو عقد يكون مباشرة بينك وبين شركة النقل.",
        aEn: "No. The website does not collect payments. Any deposit or contract is directly between you and the mover.",
      },
    ],
    nearby: ["al-shifa", "tuwaiq", "al-uraija", "laban"],
  },
  {
    slug: "al-shifa",
    kind: "district",
    ar: "الشفا",
    en: "Al Shifa",
    titleAr: "نقل عفش الشفا | شركة نقل عفش بالشفا الرياض",
    titleEn: "Furniture moving in Al Shifa, Riyadh",
    descriptionAr: "اطلب نقل عفش في حي الشفا جنوب الرياض. حتى 3 عروض أسعار مجانية، ودون التزام.",
    descriptionEn: "Request furniture moving in Al Shifa, south Riyadh. Up to 3 free quotes, no obligation.",
    h1Ar: "نقل عفش في حي الشفا بالرياض",
    h1En: "Furniture moving in Al Shifa, Riyadh",
    leadAr: "الشفا حي واسع جنوب الرياض، والمسافات داخله أطول مما يتوقع البعض. تحديد الحي وحده لا يغني عن تأكيد الموقع، خصوصاً إذا كان المنزل بعيداً عن المداخل الرئيسية.",
    leadEn: "Al Shifa is a wide district in south Riyadh, and distances inside it are longer than some people expect. The district name alone does not replace confirming the location, especially if the home sits far from the main entrances.",
    sections: [
      {
        hAr: "نقل الفلل في جنوب الرياض",
        hEn: "Villa moves in south Riyadh",
        pAr: "فلل الشفا قد تشمل مجلساً خارجياً وغرفة طعام وعدة غرف نوم. اختر فيلا وعدد الغرف الأقرب للواقع. إن كان لديك مستودع صغير أو غرفة سائق، اذكر ذلك عند الاتصال حتى يدخل في التسعير.",
        pEn: "Villas in Al Shifa may include an outdoor majlis, a dining room and several bedrooms. Choose villa and the closest room count. If you have a small store or driver room, mention it on the call so it is included in the quote.",
      },
      {
        hAr: "موعد النقل وتجهيز المنزل",
        hEn: "Move date and preparing the home",
        pAr: "اختر تاريخاً واقعياً. إن لم يكن الموعد نهائياً، أرسل الطلب بالتاريخ المتوقع ثم أخبرنا عند الاتصال. الشركات تحتاج يوماً واضحاً لتأكيد التوفر.",
        pEn: "Choose a realistic date. If it is not final, send the expected date and tell us on the call. Movers need a clear day to confirm availability.",
      },
    ],
    faqs: [
      {
        qAr: "هل يمكن النقل من الشفا إلى شمال الرياض؟",
        qEn: "Can I move from Al Shifa to north Riyadh?",
        aAr: "نعم. اختر الشفا ثم حي الشمال مثل حطين أو الياسمين. المسافة داخل الرياض تُحسب ضمن طلب النقل الداخلي.",
        aEn: "Yes. Choose Al Shifa, then a northern district such as Hittin or Al Yasmin. Distance within Riyadh is part of a local moving request.",
      },
      {
        qAr: "ماذا يحدث بعد إرسال النموذج؟",
        qEn: "What happens after I send the form?",
        aAr: "تظهر لك رسالة تأكيد. نتصل لتثبيت التفاصيل، ثم قد تتواصل معك شركات النقل التي حوّلنا إليها الطلب.",
        aEn: "You see a confirmation message. We call to confirm the details, then movers we passed the request to may contact you.",
      },
    ],
    nearby: ["al-suwaidi", "tuwaiq", "al-marwah", "badr"],
  },
  {
    slug: "al-aqiq",
    kind: "district",
    ar: "العقيق",
    en: "Al Aqiq",
    titleAr: "نقل عفش العقيق | نقل اثاث حي العقيق الرياض",
    titleEn: "Furniture moving in Al Aqiq, Riyadh",
    descriptionAr: "نقل عفش في حي العقيق بالرياض. اطلب عروضاً مجانية من شركات نقل موثوقة وقارن بينها.",
    descriptionEn: "Furniture moving in Al Aqiq, Riyadh. Request free quotes from vetted movers and compare them.",
    h1Ar: "نقل عفش في حي العقيق بالرياض",
    h1En: "Furniture moving in Al Aqiq, Riyadh",
    leadAr: "العقيق يقع في شمال الرياض قرب حطين والملقا، وفيه مجمعات سكنية وفلل. بوابات المجمع وساعات السماح للشاحنات قد تؤثر على موعد التحميل أكثر من المسافة نفسها.",
    leadEn: "Al Aqiq sits in north Riyadh near Hittin and Al Malqa, with compounds and villas. Compound gates and permitted truck hours can affect loading time more than the distance itself.",
    sections: [
      {
        hAr: "المجمعات السكنية وتصاريح الدخول",
        hEn: "Compounds and entry permission",
        pAr: "إن كان منزلك داخل مجمع، فاسأل الإدارة مسبقاً عن شروط دخول سيارات النقل. المنصة لا تصدر تصاريح، لكن تنبيه الشركة مبكراً يمنع تأخيراً عند البوابة.",
        pEn: "If your home is inside a compound, ask management in advance about moving-vehicle rules. The marketplace does not issue permits, but warning the mover early avoids a delay at the gate.",
      },
      {
        hAr: "قطع تحتاج عناية خاصة",
        hEn: "Items that need extra care",
        pAr: "الرخام والزجاج والتحف لا تظهر كحقول مستقلة في النموذج. اذكرها للشركة عند التواصل. اختيار التغليف يساعد إذا كانت هذه القطع كثيرة.",
        pEn: "Marble, glass and delicate items are not separate fields on the form. Mention them to the mover when you speak. Choosing packing helps if you have many such pieces.",
      },
    ],
    faqs: [
      {
        qAr: "هل العقيق مشمول مع أحياء الشمال؟",
        qEn: "Is Al Aqiq covered with the northern districts?",
        aAr: "نعم. العقيق ضمن قائمة أحياء الرياض في نموذج الطلب.",
        aEn: "Yes. Al Aqiq is in the Riyadh district list on the request form.",
      },
      {
        qAr: "هل يمكن طلب فك وتركيب غرف النوم؟",
        qEn: "Can I request bedroom dismantling and assembly?",
        aAr: "نعم، اختر فك وتركيب الأثاث ضمن الخدمات الإضافية.",
        aEn: "Yes. Choose furniture dismantling and assembly under extras.",
      },
    ],
    nearby: ["hittin", "al-malqa", "al-yasmin", "al-ghadeer"],
  },
  {
    slug: "al-sahafah",
    kind: "district",
    ar: "الصحافة",
    en: "Al Sahafah",
    titleAr: "نقل عفش الصحافة | شركة نقل عفش حي الصحافة",
    titleEn: "Furniture moving in Al Sahafah, Riyadh",
    descriptionAr: "اطلب نقل اثاث في حي الصحافة بالرياض. طلب واحد مجاني وحتى 3 عروض من شركات نتحقق منها.",
    descriptionEn: "Request furniture moving in Al Sahafah, Riyadh. One free request and up to 3 quotes from vetted movers.",
    h1Ar: "نقل عفش في حي الصحافة بالرياض",
    h1En: "Furniture moving in Al Sahafah, Riyadh",
    leadAr: "الصحافة حي شمالي قريب من طرق رئيسية، ويجمع سكناً عائلياً وعمائر. الطلبات هنا كثيراً ما تكون انتقالاً داخل الرياض مع حاجة إلى تنسيق الموعد حول الدوام المدرسي أو تسليم الشقة.",
    leadEn: "Al Sahafah is a northern district near main roads, with family housing and apartment buildings. Requests here are often moves within Riyadh that need the date coordinated around school hours or apartment handover.",
    sections: [
      {
        hAr: "تنسيق موعد التسليم والاستلام",
        hEn: "Coordinating handover and move-in",
        pAr: "إن كان عقد الإيجار ينتهي في يوم محدد، فاكتب ذلك التاريخ في خانة الموعد. إن احتجت يوماً احتياطياً، وضّحه عند الاتصال. التخزين خيار إذا وُجد فاصل بين الخروج والدخول.",
        pEn: "If the lease ends on a set day, put that date in the date field. If you need a backup day, say so on the call. Storage is an option if there is a gap between leaving and entering.",
      },
      {
        hAr: "ماذا تعني عبارة شركات نتحقق منها؟",
        hEn: "What vetted movers means",
        pAr: "تعني أننا لا نبيع بياناتك لقائمة مفتوحة من المعلنين. نراجع السجل التجاري وصور الأعمال والمراجع، ثم نسمح للشركة باستقبال الطلبات. عدد الشركات لكل طلب لا يتجاوز ثلاثاً.",
        pEn: "It means we do not sell your details to an open list of advertisers. We review the commercial registration, work photos and references, then allow the company to receive requests. No request goes to more than three companies.",
      },
    ],
    faqs: [
      {
        qAr: "هل يمكنني تعديل الطلب بعد الإرسال؟",
        qEn: "Can I change the request after sending it?",
        aAr: "أخبرنا بالتعديل عند الاتصال. إن تغيّر الموعد أو حجم المنزل قبل التحويل، نحدّث الطلب قبل إرساله للشركات.",
        aEn: "Tell us the change when we call. If the date or home size changes before we pass the request on, we update it first.",
      },
      {
        qAr: "هل تصلني عروض مكتوبة؟",
        qEn: "Will I receive written quotes?",
        aAr: "الشركات تتواصل معك مباشرة. اطلب عرضاً مكتوباً يوضح المشمول وغير المشمول قبل التعاقد.",
        aEn: "Movers contact you directly. Ask for a written quote that states what is included and excluded before you contract.",
      },
    ],
    nearby: ["al-yasmin", "al-narjis", "al-arid", "al-wurud"],
  },
  {
    slug: "al-qirawan",
    kind: "district",
    ar: "القيروان",
    en: "Al Qirawan",
    titleAr: "نقل عفش القيروان | نقل اثاث حي القيروان الرياض",
    titleEn: "Furniture moving in Al Qirawan, Riyadh",
    descriptionAr: "نقل عفش في حي القيروان شمال الرياض. عروض أسعار مجانية وحتى 3 شركات نقل بعد التحقق.",
    descriptionEn: "Furniture moving in Al Qirawan, north Riyadh. Free quotes and up to 3 vetted moving companies.",
    h1Ar: "نقل عفش في حي القيروان بالرياض",
    h1En: "Furniture moving in Al Qirawan, Riyadh",
    leadAr: "القيروان من الأحياء الشمالية الأحدث نسبياً، وفيه فلل قيد السكن ومنازل جديدة. النقل إلى منزل جديد قد يتزامن مع تشطيب متأخر، لذلك التخزين أو تأجيل الموعد يظهران كثيراً في هذه الطلبات.",
    leadEn: "Al Qirawan is one of the newer northern districts, with villas still being occupied and recently finished homes. A move into a new house can collide with late finishing, so storage or a later date comes up often in these requests.",
    sections: [
      {
        hAr: "المنزل الجديد غير الجاهز",
        hEn: "When the new home is not ready",
        pAr: "لا تحجز النقل على افتراض أن التشطيب سينتهي في يومه إن لم يكن ذلك مؤكداً. أرسل الطلب بالموعد المتوقع، واختر التخزين إن كنت تحتاج مكاناً مؤقتاً للأثاث. الشركة تحدد إن كان التخزين متاحاً.",
        pEn: "Do not book the move on the assumption that finishing will end on the day unless that is confirmed. Send the expected date, and choose storage if you need a temporary place for the furniture. The mover says whether storage is available.",
      },
      {
        hAr: "حماية الأرضيات الجديدة",
        hEn: "Protecting new floors",
        pAr: "في المنازل حديثة التسليم يُفضّل سؤال الشركة عن حماية الممرات والأبواب أثناء الإدخال. هذا التفصيل يُتفق عليه مع الشركة المنفذة، وليس خدمة تقدمها المنصة.",
        pEn: "In a newly handed-over home, ask the mover about protecting corridors and doors during unloading. That detail is agreed with the company doing the work, not a service the marketplace provides.",
      },
    ],
    faqs: [
      {
        qAr: "هل القيروان ضمن نطاق الرياض؟",
        qEn: "Is Al Qirawan inside the Riyadh coverage?",
        aAr: "نعم. اختر القيروان من قائمة الأحياء كنقطة انطلاق أو وجهة.",
        aEn: "Yes. Choose Al Qirawan from the district list as the start or destination.",
      },
      {
        qAr: "هل يمكن البدء بالطلب ثم تحديد الموعد لاحقاً؟",
        qEn: "Can I start the request and set the date later?",
        aAr: "النموذج يطلب تاريخاً. ضع التاريخ الأقرب لما تتوقعه، ثم عدّله معنا عند الاتصال إن لزم.",
        aEn: "The form asks for a date. Enter the closest date you expect, then adjust it with us on the call if needed.",
      },
    ],
    nearby: ["hittin", "al-malqa", "al-narjis", "al-arid"],
  },
  {
    slug: "qurtubah",
    kind: "district",
    ar: "قرطبة",
    en: "Qurtubah",
    titleAr: "نقل عفش قرطبة | شركة نقل عفش حي قرطبة الرياض",
    titleEn: "Furniture moving in Qurtubah, Riyadh",
    descriptionAr: "اطلب نقل عفش في حي قرطبة شرق الرياض. مجاناً لصاحب المنزل، وحتى 3 عروض أسعار.",
    descriptionEn: "Request furniture moving in Qurtubah, east Riyadh. Free for the household, up to 3 quotes.",
    h1Ar: "نقل عفش في حي قرطبة بالرياض",
    h1En: "Furniture moving in Qurtubah, Riyadh",
    leadAr: "قرطبة حي شرق الرياض قريب من طريق الدمام، وفيه فلل وعمائر. قربه من المخرج الشرقي يجعله نقطة انطلاق شائعة لمن ينتقل إلى الدمام أو الخبر، إضافة إلى النقل داخل الرياض.",
    leadEn: "Qurtubah is an east Riyadh district near Dammam Road, with villas and apartments. Its position by the eastern exit makes it a common start for moves to Dammam or Khobar, as well as moves inside Riyadh.",
    sections: [
      {
        hAr: "النقل المحلي والنقل إلى الشرقية",
        hEn: "Local moves and moves to the Eastern Province",
        pAr: "إن كانت الوجهة داخل الرياض فاختر الحي. إن كانت الدمام أو الخبر فاختر المدينة. لا تخلط بين النوعين في الطلب، لأن التغليف وموعد الانطلاق يختلفان.",
        pEn: "If the destination is inside Riyadh, choose the district. If it is Dammam or Khobar, choose the city. Do not mix the two on the request, because packing and departure timing differ.",
      },
      {
        hAr: "تجهيز الأجهزة قبل التحميل",
        hEn: "Preparing appliances before loading",
        pAr: "فرّغ الثلاجة، وافصل الغسالة، وثبّت أبواب الأجهزة إن أمكن. هذه مسؤولية صاحب المنزل ما لم يتفق مع الشركة على تجهيز كامل. اختيار التغليف لا يغني عن إفراغ الأجهزة من الطعام والماء.",
        pEn: "Empty the fridge, disconnect the washer, and secure appliance doors if you can. That sits with the household unless a full prep is agreed with the mover. Choosing packing does not replace emptying appliances of food and water.",
      },
    ],
    faqs: [
      {
        qAr: "هل يمكن النقل من قرطبة إلى الدمام؟",
        qEn: "Can I move from Qurtubah to Dammam?",
        aAr: "نعم. اختر قرطبة ثم الدمام في خانة الوجهة.",
        aEn: "Yes. Choose Qurtubah, then Dammam as the destination.",
      },
      {
        qAr: "هل أحصل على فاتورة من نقل سوق؟",
        qEn: "Do I get an invoice from NaqlSouq?",
        aAr: "لا. التعاقد والفاتورة يكونان مع شركة النقل التي تختارها.",
        aEn: "No. The contract and invoice are with the mover you choose.",
      },
    ],
    nearby: ["ishbiliyah", "al-yarmuk", "al-rawdah", "al-munsiyah"],
  },
  {
    slug: "al-nakheel",
    kind: "district",
    ar: "النخيل",
    en: "Al Nakheel",
    titleAr: "نقل عفش النخيل | نقل اثاث حي النخيل الرياض",
    titleEn: "Furniture moving in Al Nakheel, Riyadh",
    descriptionAr: "نقل عفش في حي النخيل بالرياض. اطلب عروض أسعار مجانية من شركات نقل عفش نتحقق منها.",
    descriptionEn: "Furniture moving in Al Nakheel, Riyadh. Request free quotes from vetted furniture movers.",
    h1Ar: "نقل عفش في حي النخيل بالرياض",
    h1En: "Furniture moving in Al Nakheel, Riyadh",
    leadAr: "النخيل حي معروف في شمال الرياض، وقريب من أحياء مثل العقيق والصحافة. كثير من المساكن هنا فلل، ونقل الفيلا يحتاج تقديراً لعدد الغرف والقطع الكبيرة أكثر من نقل شقة صغيرة.",
    leadEn: "Al Nakheel is a well-known north Riyadh district, close to Al Aqiq and Al Sahafah. Many homes here are villas, and a villa move needs a better estimate of rooms and large pieces than a small apartment move.",
    sections: [
      {
        hAr: "تقدير حجم فيلا في النخيل",
        hEn: "Estimating a villa move in Al Nakheel",
        pAr: "اختر فيلا ثم عدد الغرف الأقرب. إن كان المجلس كبيراً أو هناك أثاث حديقة يُنقل معكم، فالشركة تحتاج معرفة ذلك قبل تثبيت السعر. النموذج لا يحصي كل قطعة، والمكالمة تكمل الصورة.",
        pEn: "Choose villa, then the closest room count. If the majlis is large or garden furniture is moving with you, the mover needs to know before the price is fixed. The form does not list every piece; the call completes the picture.",
      },
      {
        hAr: "مقارنة العروض دون استعجال",
        hEn: "Comparing quotes without rushing",
        pAr: "اطلب من كل شركة توضيح عدد العمال، والتغليف، والفك والتركيب، وأي رسوم إضافية للطوابق أو الانتظار. قارن النطاق لا السعر وحده، ثم تعاقد مباشرة مع من تختار.",
        pEn: "Ask each mover to state crew size, packing, dismantling and assembly, and any extra charge for floors or waiting. Compare the scope, not the price alone, then contract directly with the one you choose.",
      },
    ],
    faqs: [
      {
        qAr: "هل النخيل مشمول في النموذج؟",
        qEn: "Is Al Nakheel on the form?",
        aAr: "نعم. يظهر حي النخيل في قائمتي حي الانطلاق والوجهة داخل الرياض.",
        aEn: "Yes. Al Nakheel appears in both the starting and destination district lists for Riyadh.",
      },
      {
        qAr: "هل يمكن رفض كل العروض؟",
        qEn: "Can I decline every quote?",
        aAr: "نعم. لا يوجد التزام بالتعاقد بعد استلام العروض.",
        aEn: "Yes. There is no obligation to hire anyone after you receive quotes.",
      },
    ],
    nearby: ["al-aqiq", "al-sahafah", "al-ghadeer", "hittin"],
  },
  {
    slug: "al-malaz",
    kind: "district",
    ar: "الملز",
    en: "Al Malaz",
    titleAr: "نقل عفش الملز | شركة نقل عفش حي الملز الرياض",
    titleEn: "Furniture moving in Al Malaz, Riyadh",
    descriptionAr: "اطلب نقل عفش في حي الملز بالرياض. طلب مجاني وحتى 3 شركات نقل بعد التحقق من سجلها وأعمالها.",
    descriptionEn: "Request furniture moving in Al Malaz, Riyadh. A free request and up to 3 movers vetted for registration and work.",
    h1Ar: "نقل عفش في حي الملز بالرياض",
    h1En: "Furniture moving in Al Malaz, Riyadh",
    leadAr: "الملز من أحياء الرياض الأقدم، وشوارعه ومبانيه تختلف عن مخططات الشمال الجديدة. بعض العمائر بلا مصعد، وبعض المداخل لا تسمح بوقوف شاحنة كبيرة أمام الباب مباشرة.",
    leadEn: "Al Malaz is one of Riyadh’s older districts, and its streets and buildings differ from the newer northern plans. Some buildings have no lift, and some entrances do not allow a large truck to stop directly at the door.",
    sections: [
      {
        hAr: "العمائر بلا مصعد",
        hEn: "Buildings without a lift",
        pAr: "إن كان السكن في دور علوي بلا مصعد، فأخبرنا عند الاتصال حتى يصل ذلك إلى الشركات قبل العرض. إخفاء هذه المعلومة يؤدي غالباً إلى خلاف يوم النقل.",
        pEn: "If the home is on an upper floor with no lift, tell us on the call so movers know before they quote. Leaving that out often leads to a dispute on moving day.",
      },
      {
        hAr: "نقل من الملز إلى وسط الرياض أو خارجه",
        hEn: "Moves from Al Malaz across central Riyadh or beyond",
        pAr: "الروضة والربوة والملز أحياء متقاربة، لكن قرب المسافة لا يلغي صعوبة الحمل. صف المبنيين بوضوح: الانطلاق والوصول.",
        pEn: "Al Rawdah, Al Rabwah and Al Malaz are close, but a short distance does not remove a difficult carry. Describe both buildings clearly: the start and the destination.",
      },
    ],
    faqs: [
      {
        qAr: "هل تقبلون نقل غرفة واحدة في الملز؟",
        qEn: "Do you accept a one-room move in Al Malaz?",
        aAr: "يمكنك إرسال الطلب واختيار عدد الغرف. قبول الشركة يعتمد على حجم العمل والموعد.",
        aEn: "You can send the request and choose the room count. Whether a mover accepts depends on the job size and date.",
      },
      {
        qAr: "كيف تُستخدم بياناتي؟",
        qEn: "How is my data used?",
        aAr: "لمراجعة الطلب ومشاركته مع 3 شركات كحد أقصى بعد التأكيد. يمكنك طلب تصحيح بياناتك أو حذفها.",
        aEn: "To review the request and share it with up to 3 movers after confirmation. You can ask us to correct or delete your data.",
      },
    ],
    nearby: ["al-rabwah", "al-rawdah", "al-sulimaniyah", "al-murabba"],
  },
  {
    slug: "tuwaiq",
    kind: "district",
    ar: "طويق",
    en: "Tuwaiq",
    titleAr: "نقل عفش طويق | نقل اثاث حي طويق الرياض",
    titleEn: "Furniture moving in Tuwaiq, Riyadh",
    descriptionAr: "نقل عفش في حي طويق غرب الرياض. اطلب حتى 3 عروض أسعار مجاناً ودون التزام.",
    descriptionEn: "Furniture moving in Tuwaiq, west Riyadh. Request up to 3 free quotes with no obligation.",
    h1Ar: "نقل عفش في حي طويق بالرياض",
    h1En: "Furniture moving in Tuwaiq, Riyadh",
    leadAr: "طويق حي واسع غرب الرياض، وفيه أحياء فرعية ومسافات داخلية طويلة. اختيار طويق في النموذج بداية كافية، ثم نؤكد الموقع معك حتى تعرف الشركة زمن الوصول ومكان التحميل.",
    leadEn: "Tuwaiq is a wide west Riyadh district with sub-areas and long internal distances. Choosing Tuwaiq on the form is a sufficient start; we then confirm the location so the mover knows arrival time and loading place.",
    sections: [
      {
        hAr: "المسافة داخل الحي نفسه",
        hEn: "Distance inside the district itself",
        pAr: "قد ينتقل شخص من طرف طويق إلى طرف آخر، ويظن أن النقل قصير. اذكر ذلك عند الاتصال. الشركات تقدّر الوقت بناءً على الموقعين لا على اسم الحي فقط.",
        pEn: "Someone may move from one edge of Tuwaiq to the other and assume the job is short. Mention that on the call. Movers estimate time from the two locations, not from the district name alone.",
      },
      {
        hAr: "خدمات الفك والتغليف",
        hEn: "Dismantling and packing",
        pAr: "إن كان الأثاث جديداً ويصعب فكه دون أدوات، فاطلب فك وتركيب الأثاث. وإن كان الوقت ضيقاً قبل تسليم المنزل، فالتغليف يوفر يوماً من العمل على الأسرة.",
        pEn: "If furniture is new and hard to dismantle without tools, request dismantling and assembly. If time is short before handover, packing saves the household a day of work.",
      },
    ],
    faqs: [
      {
        qAr: "هل طويق مشمول مع غرب الرياض؟",
        qEn: "Is Tuwaiq covered with west Riyadh?",
        aAr: "نعم. طويق ضمن أحياء الرياض في نموذج الطلب.",
        aEn: "Yes. Tuwaiq is in the Riyadh district list on the request form.",
      },
      {
        qAr: "هل يمكن النقل من طويق إلى جدة؟",
        qEn: "Can I move from Tuwaiq to Jeddah?",
        aAr: "نعم. اختر جدة كوجهة، وسنؤكد حجم النقل والموعد قبل تحويل الطلب.",
        aEn: "Yes. Choose Jeddah as the destination. We confirm the move size and date before passing the request on.",
      },
    ],
    nearby: ["laban", "al-uraija", "al-suwaidi", "dhahrat-laban"],
  },
  {
    slug: "ishbiliyah",
    kind: "district",
    ar: "إشبيلية",
    en: "Ishbiliyah",
    titleAr: "نقل عفش إشبيلية | شركة نقل عفش حي إشبيلية",
    titleEn: "Furniture moving in Ishbiliyah, Riyadh",
    descriptionAr: "اطلب نقل عفش في حي إشبيلية شرق الرياض. عروض مجانية من شركات نقل نتحقق منها.",
    descriptionEn: "Request furniture moving in Ishbiliyah, east Riyadh. Free quotes from vetted movers.",
    h1Ar: "نقل عفش في حي إشبيلية بالرياض",
    h1En: "Furniture moving in Ishbiliyah, Riyadh",
    leadAr: "إشبيلية حي سكني شرق الرياض، قريب من قرطبة واليرموك. الطلبات هنا غالباً أسرية: شقة أو فيلا، مع رغبة في معرفة التكلفة قبل يوم النقل لا بعده.",
    leadEn: "Ishbiliyah is a residential district in east Riyadh, near Qurtubah and Al Yarmuk. Requests here are usually family moves, apartment or villa, with a wish to know the cost before moving day rather than after it.",
    sections: [
      {
        hAr: "كيف تقارن عرضين أو ثلاثة؟",
        hEn: "How to compare two or three quotes",
        pAr: "وحّد نطاق العمل قبل المقارنة: هل التغليف مشمول؟ هل الفك والتركيب مشمولان؟ هل السعر يشمل الطوابق؟ عرض أرخص بلا تغليف ليس بالضرورة أوفر إذا كنت ستشتري الخدمة لاحقاً.",
        pEn: "Align the scope before you compare: is packing included? Are dismantling and assembly included? Does the price cover floors? A cheaper quote without packing is not necessarily lower if you will buy that work later.",
      },
      {
        hAr: "بعد اختيار الشركة",
        hEn: "After you choose a mover",
        pAr: "اتفق على الموعد والعنوانين ورقم التواصل ويوم الدفع. نقل سوق لا يتدخل في تنفيذ النقل ولا يضمن عمل الشركة، ودوره يتوقف عند التحقق الأولي وتحويل الطلب.",
        pEn: "Agree the date, both addresses, a contact number and payment timing. NaqlSouq does not carry out the move and does not guarantee the mover’s work. Its role stops at initial vetting and passing on the request.",
      },
    ],
    faqs: [
      {
        qAr: "هل إشبيلية في قائمة الأحياء؟",
        qEn: "Is Ishbiliyah on the district list?",
        aAr: "نعم. يمكنك اختيار إشبيلية كنقطة انطلاق أو وجهة داخل الرياض.",
        aEn: "Yes. You can choose Ishbiliyah as the start or destination inside Riyadh.",
      },
      {
        qAr: "هل الخدمة متاحة لغير السعوديين؟",
        qEn: "Is the service available to non-Saudis?",
        aAr: "النموذج يطلب رقم جوال سعودي للتواصل. يمكن لأي مقيم في الرياض إرسال الطلب إذا كان الرقم بصيغة 05.",
        aEn: "The form asks for a Saudi mobile number for contact. Any Riyadh resident can send a request if the number is in 05 format.",
      },
    ],
    nearby: ["qurtubah", "al-yarmuk", "al-rawdah", "al-naseem"],
  },
];

export const extraDistricts: { slug: string; ar: string; en: string }[] = [
  { slug: "al-arid", ar: "العارض", en: "Al Arid" },
  { slug: "al-wurud", ar: "الورود", en: "Al Wurud" },
  { slug: "al-muruj", ar: "المروج", en: "Al Muruj" },
  { slug: "al-ghadeer", ar: "الغدير", en: "Al Ghadeer" },
  { slug: "al-murabba", ar: "المربع", en: "Al Murabba" },
  { slug: "al-khaleej", ar: "الخليج", en: "Al Khaleej" },
  { slug: "al-manar", ar: "المنار", en: "Al Manar" },
  { slug: "al-uraija", ar: "العريجاء", en: "Al Uraija" },
  { slug: "laban", ar: "لبن", en: "Laban" },
  { slug: "dhahrat-laban", ar: "ظهرة لبن", en: "Dhahrat Laban" },
  { slug: "al-marwah", ar: "المروة", en: "Al Marwah" },
  { slug: "badr", ar: "بدر", en: "Badr" },
  { slug: "al-yarmuk", ar: "اليرموك", en: "Al Yarmuk" },
  { slug: "al-munsiyah", ar: "المونسية", en: "Al Munsiyah" },
  { slug: "al-rabwah", ar: "الربوة", en: "Al Rabwah" },
];

export const routes: Place[] = [
  {
    slug: "riyadh-jeddah",
    kind: "route",
    ar: "الرياض إلى جدة",
    en: "Riyadh to Jeddah",
    titleAr: "نقل عفش من الرياض إلى جدة | عروض أسعار مجانية",
    titleEn: "Furniture moving from Riyadh to Jeddah | Free quotes",
    descriptionAr: "اطلب عروض أسعار لنقل العفش من الرياض إلى جدة. حتى 3 شركات نقل نتحقق منها، والطلب مجاني ودون التزام.",
    descriptionEn: "Request quotes for furniture moving from Riyadh to Jeddah. Up to 3 vetted movers. Free, no obligation.",
    h1Ar: "نقل عفش من الرياض إلى جدة",
    h1En: "Furniture moving from Riyadh to Jeddah",
    leadAr: "النقل بين الرياض وجدة أطول من النقل داخل المدينة، ويحتاج تغليفاً أثبت، وموعد انطلاق واضحاً، واتفاقاً على يوم الوصول. أرسل الطلب بحيّك في الرياض، واختر جدة كوجهة.",
    leadEn: "A Riyadh to Jeddah move is longer than a move inside the city. It needs firmer packing, a clear departure time, and agreement on the arrival day. Send the request with your Riyadh district, and choose Jeddah as the destination.",
    sections: [
      {
        hAr: "ما الذي يختلف عن النقل داخل الرياض؟",
        hEn: "What is different from a move inside Riyadh?",
        pAr: "المسافة تعني أن الأثاث يبقى في الشاحنة ساعات أطول، لذلك التغليف وتثبيت القطع أهم. اسأل الشركة عن موعد التحميل وموعد التسليم المتوقع، وهل السعر يشمل التنزيل في جدة حتى داخل المنزل.",
        pEn: "The distance means furniture stays on the truck for longer, so packing and securing pieces matter more. Ask the mover for loading time, expected delivery, and whether the price includes unloading in Jeddah into the home.",
      },
      {
        hAr: "ماذا تجهّز قبل يوم السفر؟",
        hEn: "What to prepare before travel day",
        pAr: "افصل الأجهزة، واترك ممراً للتحميل، وضع الأساسيات التي ستحتاجها في أول ليلة في حقيبة تسافر معك لا داخل الشاحنة. إن كان الاستلام في جدة في يوم لاحق، اسأل عن التخزين أو موعد التنزيل.",
        pEn: "Disconnect appliances, leave a clear path for loading, and keep first-night essentials in a bag that travels with you, not on the truck. If Jeddah handover is on a later day, ask about storage or the unloading time.",
      },
      {
        hAr: "دور نقل سوق في النقل بين المدن",
        hEn: "NaqlSouq’s role in an intercity move",
        pAr: "نراجع الطلب ونتصل بك، ثم نحوّله إلى شركات ذكرت أنها تنفذ النقل بين المدن. لا نحدد السعر ولا نشغّل الشاحنات. قارن العروض وتعاقد مباشرة.",
        pEn: "We review the request and call you, then pass it to companies that said they do intercity moves. We do not set the price or run the trucks. Compare quotes and contract directly.",
      },
    ],
    faqs: [
      {
        qAr: "هل يمكن النقل من أي حي في الرياض إلى جدة؟",
        qEn: "Can the move start from any Riyadh district to Jeddah?",
        aAr: "اختر حي الانطلاق في الرياض ثم جدة كوجهة. التغطية يؤكدها قبول الشركة للطلب.",
        aEn: "Choose the starting district in Riyadh, then Jeddah as the destination. Coverage is confirmed when a mover accepts the job.",
      },
      {
        qAr: "هل السعر يظهر في الموقع؟",
        qEn: "Does the website show a price?",
        aAr: "لا. الأسعار تختلف حسب حجم الأثاث والخدمات والموعد. الشركات تقدم عروضها بعد التواصل معك.",
        aEn: "No. Prices vary with furniture volume, services and date. Movers send quotes after they contact you.",
      },
    ],
    nearby: ["riyadh-dammam", "riyadh-khobar", "riyadh-makkah"],
  },
  {
    slug: "riyadh-dammam",
    kind: "route",
    ar: "الرياض إلى الدمام",
    en: "Riyadh to Dammam",
    titleAr: "نقل عفش من الرياض إلى الدمام | شركة نقل بين المدن",
    titleEn: "Furniture moving from Riyadh to Dammam | Intercity quotes",
    descriptionAr: "عروض أسعار لنقل الأثاث من الرياض إلى الدمام. طلب مجاني، وحتى 3 شركات نقل بعد التحقق منها.",
    descriptionEn: "Quotes for furniture moving from Riyadh to Dammam. Free request, up to 3 vetted movers.",
    h1Ar: "نقل عفش من الرياض إلى الدمام",
    h1En: "Furniture moving from Riyadh to Dammam",
    leadAr: "طريق الرياض–الدمام من أكثر مسارات النقل بين المدن استخداماً للأسر. الطلب الجيد يحدد حي الانطلاق في الرياض، ويذكر أن الوجهة الدمام، ويوضح حجم المنزل والخدمات المطلوبة.",
    leadEn: "The Riyadh–Dammam road is one of the most used intercity routes for households. A good request names the starting district in Riyadh, sets Dammam as the destination, and states home size and needed services.",
    sections: [
      {
        hAr: "تنسيق الوصول في الدمام",
        hEn: "Coordinating arrival in Dammam",
        pAr: "إن كان المنزل في الدمام غير جاهز يوم الوصول، فاتفق مع الشركة على الانتظار أو التخزين قبل التحميل في الرياض. تغيير الخطة بعد انطلاق الشاحنة أصعب وأغلى عادة.",
        pEn: "If the Dammam home is not ready on arrival day, agree waiting or storage with the mover before loading in Riyadh. Changing the plan after the truck leaves is usually harder and more expensive.",
      },
      {
        hAr: "الدمام أم الخبر؟",
        hEn: "Dammam or Khobar?",
        pAr: "إن كانت الوجهة الخبر فاختر الخبر في النموذج، لا الدمام. المدينتان متقاربتان، لكن عنوان التنزيل يغيّر تقدير الشركة. صفحة الرياض إلى الخبر متاحة إن كانت تلك وجهتك.",
        pEn: "If the destination is Khobar, choose Khobar on the form, not Dammam. The cities are close, but the unloading address changes the mover’s estimate. A Riyadh to Khobar page is available if that is your destination.",
      },
    ],
    faqs: [
      {
        qAr: "هل يشمل الطلب أحياء شرق الرياض؟",
        qEn: "Does the request cover east Riyadh districts?",
        aAr: "نعم. يمكنك اختيار قرطبة أو إشبيلية أو الروضة أو أي حي مدرج كنقطة انطلاق.",
        aEn: "Yes. You can choose Qurtubah, Ishbiliyah, Al Rawdah or any listed district as the start.",
      },
      {
        qAr: "هل أحتاج إلى مرافقة الشاحنة؟",
        qEn: "Do I need to accompany the truck?",
        aAr: "هذا اتفاق بينك وبين الشركة. اسأل عنه عند مقارنة العروض.",
        aEn: "That is an agreement between you and the mover. Ask about it when you compare quotes.",
      },
    ],
    nearby: ["riyadh-khobar", "riyadh-jeddah", "riyadh-makkah"],
  },
  {
    slug: "riyadh-khobar",
    kind: "route",
    ar: "الرياض إلى الخبر",
    en: "Riyadh to Khobar",
    titleAr: "نقل عفش من الرياض إلى الخبر | عروض نقل اثاث",
    titleEn: "Furniture moving from Riyadh to Khobar | Moving quotes",
    descriptionAr: "اطلب نقل عفش من الرياض إلى الخبر. حتى 3 عروض أسعار مجانية من شركات نقل نتحقق منها.",
    descriptionEn: "Request furniture moving from Riyadh to Khobar. Up to 3 free quotes from vetted movers.",
    h1Ar: "نقل عفش من الرياض إلى الخبر",
    h1En: "Furniture moving from Riyadh to Khobar",
    leadAr: "الخبر وجهة شائعة للأسر المنتقلة من الرياض إلى الشرقية. اختر الخبر صراحة في خانة الوجهة حتى لا يُحسب الطلب على الدمام، وأكمل حي الانطلاق وحجم المنزل.",
    leadEn: "Khobar is a common destination for households moving from Riyadh to the Eastern Province. Choose Khobar explicitly so the request is not treated as Dammam, and complete the starting district and home size.",
    sections: [
      {
        hAr: "عنوان التنزيل في الخبر",
        hEn: "The unloading address in Khobar",
        pAr: "العمائر في الخبر قد تحتاج حجز مصعد مثل أي مدينة أخرى. أخبر الشركة برقم الدور ووجود المصعد عند التواصل، حتى لو لم يظهر ذلك كحقل مستقل في النموذج.",
        pEn: "Apartment buildings in Khobar may need a lift booking like any other city. Tell the mover the floor and whether there is a lift when you speak, even if that is not a separate field on the form.",
      },
      {
        hAr: "التغليف للطريق",
        hEn: "Packing for the road",
        pAr: "الطريق بين الرياض والخبر طويل بما يكفي لتتحرك القطع داخل الشاحنة. إن لم تغلف بنفسك، فاختيار التغليف يقلل احتمال الخدوش والكسر.",
        pEn: "The road from Riyadh to Khobar is long enough for pieces to shift inside the truck. If you do not pack yourself, choosing packing reduces the chance of scratches and breakage.",
      },
    ],
    faqs: [
      {
        qAr: "هل الخبر مدرجة كوجهة؟",
        qEn: "Is Khobar listed as a destination?",
        aAr: "نعم. تظهر الخبر ضمن المدن في خانة الانتقال إلى.",
        aEn: "Yes. Khobar appears among the cities in the destination field.",
      },
      {
        qAr: "هل يمكن الجمع بين النقل والتخزين؟",
        qEn: "Can moving and storage be combined?",
        aAr: "يمكنك طلب التخزين كخدمة إضافية. التوفر يؤكده عرض الشركة.",
        aEn: "You can request storage as an extra. Availability is confirmed in the mover’s quote.",
      },
    ],
    nearby: ["riyadh-dammam", "riyadh-jeddah"],
  },
  {
    slug: "riyadh-makkah",
    kind: "route",
    ar: "الرياض إلى مكة",
    en: "Riyadh to Makkah",
    titleAr: "نقل عفش من الرياض إلى مكة | طلب عروض أسعار",
    titleEn: "Furniture moving from Riyadh to Makkah | Request quotes",
    descriptionAr: "نقل اثاث من الرياض إلى مكة: أرسل طلباً مجانياً واحصل على حتى 3 عروض من شركات نقل نتحقق منها.",
    descriptionEn: "Furniture moving from Riyadh to Makkah: send a free request and get up to 3 quotes from vetted movers.",
    h1Ar: "نقل عفش من الرياض إلى مكة",
    h1En: "Furniture moving from Riyadh to Makkah",
    leadAr: "النقل من الرياض إلى مكة يحتاج تخطيطاً للموعد والوصول، خصوصاً في المواسم المزدحمة. أرسل الطلب مبكراً إن كان تاريخك مرتبطاً بتسليم منزل أو بداية عمل.",
    leadEn: "A move from Riyadh to Makkah needs planning for the date and arrival, especially in busy seasons. Send the request early if your date is tied to a home handover or a job start.",
    sections: [
      {
        hAr: "المواسم وازدحام الطرق",
        hEn: "Seasons and road congestion",
        pAr: "أوقات الذروة قد تطيل زمن الرحلة. لا تعتمد على وصول في ساعة محددة قبل أن تؤكد الشركة جدولها. اترك هامشاً بين يوم التحميل ويوم استلام المنزل إن أمكن.",
        pEn: "Peak periods can lengthen the trip. Do not rely on arrival at a fixed hour until the mover confirms the schedule. Leave a margin between loading day and home handover if you can.",
      },
      {
        hAr: "ما الذي نؤكده في المكالمة؟",
        hEn: "What we confirm on the call",
        pAr: "حي الانطلاق في الرياض، وأن الوجهة مكة، والتاريخ، ونوع السكن، والخدمات الإضافية، ورقم الجوال. بعدها يمكن تحويل الطلب للشركات المناسبة.",
        pEn: "The starting district in Riyadh, that the destination is Makkah, the date, home type, extras, and mobile number. After that the request can go to suitable movers.",
      },
    ],
    faqs: [
      {
        qAr: "هل مكة ضمن الوجهات؟",
        qEn: "Is Makkah a destination option?",
        aAr: "نعم. اختر مكة في خانة الانتقال إلى.",
        aEn: "Yes. Choose Makkah in the destination field.",
      },
      {
        qAr: "هل تنفذون النقل بأنفسكم؟",
        qEn: "Do you carry out the move yourselves?",
        aAr: "لا. الشركات هي التي تنقل العفش بعد أن تتعاقد معها مباشرة.",
        aEn: "No. Movers transport the furniture after you contract with them directly.",
      },
    ],
    nearby: ["riyadh-jeddah", "riyadh-dammam"],
  },
];

export const formDistricts = [
  ...districts.map((d) => ({ slug: d.slug, ar: d.ar, en: d.en })),
  ...extraDistricts,
];

export const cities = [
  { slug: "jeddah", ar: "جدة", en: "Jeddah" },
  { slug: "dammam", ar: "الدمام", en: "Dammam" },
  { slug: "khobar", ar: "الخبر", en: "Khobar" },
  { slug: "makkah", ar: "مكة", en: "Makkah" },
  { slug: "madinah", ar: "المدينة المنورة", en: "Madinah" },
  { slug: "other", ar: "مدينة أخرى", en: "Another city" },
];

export const allPlaces = [...districts, ...routes];

export function getPlace(slug: string): Place | undefined {
  return allPlaces.find((place) => place.slug === slug);
}

export function districtLabel(slug: string, lang: "ar" | "en"): string {
  return formDistricts.find((d) => d.slug === slug)?.[lang] ?? slug;
}

export function placeLabel(slug: string, lang: "ar" | "en"): string {
  const district = formDistricts.find((d) => d.slug === slug);
  if (district) return district[lang];
  const city = cities.find((c) => c.slug === slug);
  if (city) return city[lang];
  return slug;
}
