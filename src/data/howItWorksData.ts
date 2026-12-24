export type Sector = "b2c" | "b2b";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ChecklistProfile {
  id: string;
  sector: Sector;
  label: LocalizedText;
  docs: {
    id: string;
    label: LocalizedText;
    why: LocalizedText;
  }[];
}

// Official 4-Step Client Journey
export const FOUR_STEPS = [
  {
    num: "01",
    arNum: "٠١",
    title: {
      en: "Consultation & Service Scope",
      ar: "الاستشارة وتحديد نطاق الخدمة",
    },
    short: {
      en: "Goal · Eligibility Criteria · Written Fee Terms",
      ar: "الهدف · شروط الأهلية · شروط الأتعاب كتابةً",
    },
    detail: {
      en: "We discuss your personal or business financing needs, relevant bank requirements and applicable service fee terms before you begin.",
      ar: "بنفهم احتياجك للتمويل سواء ليك أو لشركتك، وبنوضح شروط البنك والأتعاب المطبقة قبل بدء التعامل.",
    },
  },
  {
    num: "02",
    arNum: "٠٢",
    title: {
      en: "Research & File Preparation",
      ar: "البحث وتجهيز الملف",
    },
    short: {
      en: "Review · Complete Documents · Prepare for Submission",
      ar: "المراجعة · استكمال المستندات · التجهيز للتقديم",
    },
    detail: {
      en: "We review your documents, identify missing income or financial records and organize your application for bank assessment.",
      ar: "بنراجع أوراقك ونحدد مستندات الدخل أو البيانات المالية الناقصة وننظم ملفك لدراسة البنك.",
    },
  },
  {
    num: "03",
    arNum: "٠٣",
    title: {
      en: "Application Submission",
      ar: "تقديم طلب التمويل",
    },
    short: {
      en: "Bank Program Matching · Coordinated Submission",
      ar: "تحديد البرنامج البنكي · تنسيق التقديم",
    },
    detail: {
      en: "We identify suitable bank programs and help coordinate submission of your completed application.",
      ar: "بنحدد البرامج البنكية المناسبة لحالتك وبنساعدك في تنسيق تقديم الملف بعد استكماله.",
    },
  },
  {
    num: "04",
    arNum: "٠٤",
    title: {
      en: "Follow-Up & Bank Decision",
      ar: "المتابعة لحد قرار البنك",
    },
    short: {
      en: "Additional Documents · Final Bank Decision",
      ar: "المستندات الإضافية · القرار النهائي للبنك",
    },
    detail: {
      en: "We follow up on your application, coordinate additional bank requirements and keep you informed until the bank communicates its decision.",
      ar: "بنتابع تطورات طلبك وننسق استكمال متطلبات البنك ونطلعك على المستجدات لحد صدور القرار.",
    },
  },
];

// 7-Profile Document Readiness Checklist
export const CHECKLIST_PROFILES: ChecklistProfile[] = [
  {
    id: "salaried",
    sector: "b2c",
    label: { en: "Salaried Employee", ar: "موظف بدخل ثابت" },
    docs: [
      {
        id: "id",
        label: { en: "Valid National ID", ar: "بطاقة رقم قومي سارية" },
        why: {
          en: "Required for identity verification and applicable credit checks.",
          ar: "للتحقق من الهوية وإجراء الاستعلامات الائتمانية المطلوبة.",
        },
      },
      {
        id: "hr",
        label: {
          en: "Recent HR / Salary Certificate (less than 30 days old, where required)",
          ar: "خطاب HR أو شهادة مرتب حديثة (أقل من ٣٠ يوم عند اشتراطها)",
        },
        why: {
          en: "Confirms income and employment duration.",
          ar: "لإثبات الدخل ومدة العمل.",
        },
      },
      {
        id: "bank",
        label: {
          en: "Bank Statements (3–6 months, depending on the program)",
          ar: "كشف حساب بنكي من ٣ إلى ٦ شهور، حسب البرنامج",
        },
        why: {
          en: "Help verify income deposits and cash flow.",
          ar: "للتحقق من تحويلات الدخل والتدفقات النقدية.",
        },
      },
      {
        id: "util",
        label: { en: "Recent Utility Bill", ar: "إيصال مرافق حديث" },
        why: {
          en: "Supports residential address verification.",
          ar: "للمساعدة في إثبات عنوان السكن.",
        },
      },
      {
        id: "oblig",
        label: {
          en: "Existing Installments Summary (if applicable)",
          ar: "بيان بالأقساط الحالية، إن وجدت",
        },
        why: {
          en: "Helps assess your debt burden ratio (DBR) against applicable bank limits.",
          ar: "لتقييم نسبة عبء الدين وفقًا للحدود المطبقة لدى البنك.",
        },
      },
    ],
  },
  {
    id: "self-employed",
    sector: "b2c",
    label: { en: "Self-Employed / Professional", ar: "مهن حرة / عمل حر" },
    docs: [
      { id: "id", label: { en: "Valid National ID", ar: "بطاقة الرقم القومي سارية" }, why: { en: "Primary borrower verification.", ar: "للتحقق الأساسي من هوية العميل." } },
      { id: "cr", label: { en: "Recent Commercial Register OR Syndicate Card", ar: "مستخرج سجل تجاري حديث أو كارنيه نقابة" }, why: { en: "Proves active legal practice or trade.", ar: "يثبت مزاولة النشاط أو المهنة بشكل قانوني." } },
      { id: "tax", label: { en: "Valid Tax Card & Tax Position", ar: "البطاقة الضريبية والموقف الضريبي" }, why: { en: "Confirms formal tax compliance.", ar: "تؤكد انتظام الوضع الضريبي للنشاط." } },
      { id: "cpa", label: { en: "CPA-Certified Income Certificate", ar: "شهادة دخل معتمدة من محاسب قانوني" }, why: { en: "Quantifies verifiable net income for banks.", ar: "توثّق صافي الدخل السنوي والشهري للبنك." } },
      { id: "bank", label: { en: "6–12 Month Personal / Business Statements", ar: "كشف حساب بنكي 6–12 شهر" }, why: { en: "Demonstrates real banking turnover.", ar: "يعكس حجم التدفقات والحركة البنكية الفعلية." } },
    ],
  },
  {
    id: "credit-card",
    sector: "b2c",
    label: { en: "Credit Card Track", ar: "حاملي الكريديت كارد" },
    docs: [
      { id: "id", label: { en: "Valid National ID", ar: "بطاقة الرقم القومي سارية" }, why: { en: "Identity & i-Score verification.", ar: "التحقق من الهوية وسجل آي سكور." } },
      { id: "card", label: { en: "Active Credit Card Details (Limit & Tenure)", ar: "بيانات الحد الائتماني وتاريخ إصدار البطاقة" }, why: { en: "Banks evaluate limit size & 6m+ repayment history.", ar: "تقيم البنوك حجم الحد الائتماني وانتظام السداد." } },
      { id: "util", label: { en: "Recent Utility Bill", ar: "إيصال مرافق حديث" }, why: { en: "Confirms current residence.", ar: "تأكيد عنوان السكن الحالي." } },
      { id: "stmt", label: { en: "3-Month Card / Bank Statement", ar: "كشف حساب لآخر 3 أشهر" }, why: { en: "Shows healthy utilization below max limit.", ar: "يوضح معدل الاستخدام المنضبط للبطاقة." } },
    ],
  },
  {
    id: "existing-borrower",
    sector: "b2c",
    label: { en: "Buyout / Top-Up", ar: "شراء مديونية / قرض تكميلي" },
    docs: [
      { id: "id", label: { en: "Valid National ID", ar: "بطاقة الرقم القومي سارية" }, why: { en: "Mandatory identification.", ar: "مستند هوية أساسي." } },
      { id: "bal", label: { en: "Current Bank Balance / Settlement Letter", ar: "شهادة بالرصيد القائم للقرض الحالي" }, why: { en: "Defines exact buyout principal.", ar: "تحدد مبلغ شراء المديونية بدقة." } },
      { id: "hr", label: { en: "Updated Salary or CPA Income Proof", ar: "إثبات دخل محدث (مفردات أو محاسب)" }, why: { en: "Confirms updated repayment capacity under CBE limits.", ar: "يؤكد القدرة المحدثة على السداد وفق ضوابط البنك المركزي." } },
      { id: "bank", label: { en: "6-Month Bank Statement", ar: "كشف حساب 6 أشهر" }, why: { en: "Confirms punctual payment of current loan.", ar: "يثبت انتظام سداد الأقساط الحالية." } },
    ],
  },
  {
    id: "property-owner",
    sector: "b2c",
    label: { en: "Property / Mortgage", ar: "تمويل أو سيولة عقارية" },
    docs: [
      { id: "id", label: { en: "Valid National ID & Utility Bill", ar: "الرقم القومي وإيصال مرافق حديث" }, why: { en: "Borrower identity & residence check.", ar: "التحقق من الهوية ومحل الإقامة." } },
      { id: "inc", label: { en: "Income Proof + 6-Month Bank Statement", ar: "إثبات الدخل وكشف حساب 6 أشهر" }, why: { en: "Confirms installment affordability.", ar: "يؤكد القدرة على سداد القسط الشهري." } },
      { id: "deed", label: { en: "Unit Contract / Registered Ownership Deed", ar: "عقد ملكية أو تخصيص الوحدة" }, why: { en: "Required for bank legal review.", ar: "مستند أساسي للمراجعة القانونية بالبنك." } },
      { id: "lic", label: { en: "Building License & Legal Chain", ar: "رخصة المبنى وتسلسل الملكية" }, why: { en: "Confirms property is bank-financeable.", ar: "يؤكد صلاحية العقار للتمويل والتقييم البنكي." } },
    ],
  },
  {
    id: "sme-growth",
    sector: "b2b",
    label: { en: "SME Growth & Machinery", ar: "توسع شركات وآلات ومعدات" },
    docs: [
      { id: "cr", label: { en: "Recent Commercial Register (< 3 months) & Tax Card", ar: "سجل تجاري حديث (أقل من 3 أشهر) وبطاقة ضريبية" }, why: { en: "Verifies signatories & active entity.", ar: "يحدد أصحاب حق التوقيع واستمرار النشاط." } },
      { id: "fin", label: { en: "Last 2–3 Years Audited Financial Statements", ar: "القوائم المالية المعتمدة لآخر 2–3 سنوات" }, why: { en: "Core basis for corporate credit limits.", ar: "الأساس الرئيسي لتحديد الحدود الائتمانية." } },
      { id: "bank", label: { en: "12-Month Corporate Bank Statements", ar: "كشف حساب بنكي للشركة لآخر 12 شهراً" }, why: { en: "Measures true cash-flow turnover.", ar: "يعكس حجم التدفقات والمبيعات الفعلية." } },
      { id: "taxpos", label: { en: "Tax & Social Insurance Status Certificates", ar: "شهادة الموقف الضريبي والتأميني" }, why: { en: "Required by Egyptian corporate credit committees.", ar: "متطلب أساسي للجان الائتمان بالبنوك." } },
      { id: "capex", label: { en: "Active Contracts / Supplier Proforma Invoice", ar: "العقود القائمة أو فواتير الماكينات المبدئية" }, why: { en: "Links facility amount to productive use.", ar: "يربط قيمة التمويل بالاستخدام الإنتاجي الفعلي." } },
    ],
  },
  {
    id: "corporate-restructuring",
    sector: "b2b",
    label: { en: "Corporate Debt Restructuring", ar: "إعادة هيكلة ديون الشركات" },
    docs: [
      { id: "cr", label: { en: "Updated Commercial Register & Articles", ar: "سجل تجاري حديث وعقد التأسيس" }, why: { en: "Establishes corporate authority.", ar: "يثبت الصفة القانونية وأصحاب التوقيع." } },
      { id: "debt", label: { en: "Complete Schedule of Existing Bank Facilities", ar: "بيان تفصيلي بجميع التسهيلات والالتزامات القائمة" }, why: { en: "Full visibility is essential before approaching banks.", ar: "الشفافية الكاملة أساس أي مقترح هيكلة ناجح." } },
      { id: "tb", label: { en: "Latest Audited Financials + Recent Trial Balance", ar: "آخر قوائم مالية معتمدة وميزان مراجعة حديث" }, why: { en: "Captures current working-capital gap.", ar: "يوضح فجوة السيولة الحالية بدقة." } },
      { id: "cash", label: { en: "12-Month Bank Statements & Receivables Aging", ar: "كشوف حساب 12 شهراً وأعمار التحصيلات" }, why: { en: "Demonstrates real repayment capacity.", ar: "يبرهن على القدرة الواقعية على السداد بعد الهيكلة." } },
      { id: "plan", label: { en: "Realistic Recovery & Cash-Flow Plan", ar: "خطة تدفقات نقدية واقعية للتعافي" }, why: { en: "Shows credit committees a credible path forward.", ar: "تقدم للبنك مسار سداد منضبط وقابل للتنفيذ." } },
    ],
  },
];

// 5 Things to Know, 5 Common Mistakes, 5 Myths vs Reality
export const FIVE_THINGS_TO_KNOW = [
  {
    num: "01",
    arNum: "٠١",
    title: { en: "Check Your Eligibility", ar: "اعرف شروط الأهلية" },
    desc: {
      en: "Banks consider income stability, employment duration and credit history alongside other requirements.",
      ar: "البنك بيراجع استقرار دخلك ومدة عملك وتاريخك الائتماني، بالإضافة لمتطلبات تانية.",
    },
  },
  {
    num: "02",
    arNum: "٠٢",
    title: { en: "Understand the Total Cost", ar: "افهم التكلفة الإجمالية" },
    desc: {
      en: "Review the financing amount, interest calculation, bank charges and facilitation fees.",
      ar: "راجع مبلغ التمويل وطريقة حساب الفائدة ورسوم البنك وأتعاب تسهيل الإجراءات.",
    },
  },
  {
    num: "03",
    arNum: "٠٣",
    title: { en: "Prepare Your Documents", ar: "جهّز مستنداتك" },
    desc: {
      en: "Current, consistent documents can help reduce avoidable delays.",
      ar: "الأوراق الحديثة والمتطابقة ممكن تساعد في تقليل التأخير.",
    },
  },
  {
    num: "04",
    arNum: "٠٤",
    title: { en: "Review Repayment Terms", ar: "راجع شروط السداد" },
    desc: {
      en: "Consider the repayment period, monthly installments and early settlement conditions.",
      ar: "خد في اعتبارك مدة السداد والقسط الشهري وشروط السداد المبكر.",
    },
  },
  {
    num: "05",
    arNum: "٠٥",
    title: { en: "Choose Financing That Fits Your Goal", ar: "اختار نوع التمويل المناسب" },
    desc: {
      en: "Match the financing type to your actual need, whether personal, property, machinery or working capital.",
      ar: "حدد نوع التمويل حسب احتياجك الفعلي، سواء تمويل شخصي أو عقاري أو معدات أو رأس مال عامل.",
    },
  },
];

export const FIVE_COMMON_MISTAKES = [
  {
    num: "01",
    arNum: "٠١",
    title: { en: "Submitting Incomplete Documents", ar: "تقديم ملف ناقص" },
    desc: {
      en: "Missing documents can delay bank assessment.",
      ar: "المستندات الناقصة ممكن تأخر دراسة الطلب.",
    },
  },
  {
    num: "02",
    arNum: "٠٢",
    title: { en: "Providing Unclear Financial Records", ar: "تقديم بيانات مالية غير واضحة" },
    desc: {
      en: "Outdated business records or insufficient income evidence can complicate eligibility review.",
      ar: "المستندات التجارية غير المحدثة أو عدم كفاية إثبات الدخل ممكن يصعّب تقييم الأهلية.",
    },
  },
  {
    num: "03",
    arNum: "٠٣",
    title: { en: "Overlooking Repayment Capacity", ar: "تجاهل قدرتك على السداد" },
    desc: {
      en: "Consider your existing obligations and monthly cash flow before taking on additional debt.",
      ar: "راجع التزاماتك الحالية والسيولة الشهرية قبل ما تضيف التزام جديد.",
    },
  },
  {
    num: "04",
    arNum: "٠٤",
    title: { en: "Choosing an Unsuitable Financing Product", ar: "اختيار نوع تمويل غير مناسب" },
    desc: {
      en: "Short-term financing may not suit long-term investments such as machinery.",
      ar: "التمويل قصير الأجل ممكن ما يناسبش استثمار طويل الأجل زي شراء الماكينات.",
    },
  },
  {
    num: "05",
    arNum: "٠٥",
    title: { en: "Applying Without Checking Requirements", ar: "التقديم من غير مراجعة الشروط" },
    desc: {
      en: "Multiple applications without addressing documentation gaps may lead to unnecessary credit inquiries.",
      ar: "تقديم طلبات متعددة من غير استكمال الأوراق ممكن يؤدي لاستعلامات ائتمانية غير ضرورية.",
    },
  },
];

export const FIVE_MYTHS_VS_REALITY = [
  {
    myth: {
      en: "A regular salary guarantees bank approval.",
      ar: "وجود مرتب ثابت بيضمن موافقة البنك.",
    },
    reality: {
      en: "Banks also assess credit history, employer eligibility, existing obligations and documentation.",
      ar: "البنك بيراجع كمان تاريخك الائتماني وجهة عملك والتزاماتك الحالية والمستندات المطلوبة.",
    },
  },
  {
    myth: {
      en: "The highest financing amount is always the best option.",
      ar: "أكبر مبلغ تمويل هو أفضل اختيار.",
    },
    reality: {
      en: "A larger amount or longer repayment period may increase total borrowing costs. Consider your needs and repayment capacity.",
      ar: "زيادة المبلغ أو مدة السداد ممكن تزود التكلفة الإجمالية. المهم تختار حسب احتياجك وقدرتك على السداد.",
    },
  },
  {
    myth: {
      en: "Only the monthly installment matters.",
      ar: "المهم هو قيمة القسط الشهري بس.",
    },
    reality: {
      en: "Review the interest calculation method, bank charges, insurance and total repayment amount.",
      ar: "لازم تراجع طريقة حساب الفائدة ورسوم البنك والتأمين وإجمالي المبلغ اللي هتسدده.",
    },
  },
  {
    myth: {
      en: "Additional document requests mean rejection.",
      ar: "طلب البنك أوراق إضافية معناه الرفض.",
    },
    reality: {
      en: "Banks may request further documents during assessment. A request alone does not mean rejection.",
      ar: "البنك ممكن يطلب مستندات إضافية أثناء الدراسة، وده في حد ذاته مش معناه رفض الطلب.",
    },
  },
  {
    myth: {
      en: "An intermediary can guarantee bank approval.",
      ar: "شركة تسهيل التمويل تقدر تضمن موافقة البنك.",
    },
    reality: {
      en: "Money Makers facilitates applications. The lending bank alone makes the final credit decision.",
      ar: "Money Makers بتسهّل إجراءات التقديم، لكن قرار الموافقة النهائي من اختصاص البنك المموّل فقط.",
    },
  },
];

// 6 Mandatory FAQs
export const MANDATORY_FAQS = [
  {
    q: {
      en: "Does a lower monthly installment mean a lower total cost?",
      ar: "هل القسط الشهري الأقل معناه تكلفة إجمالية أقل؟",
    },
    a: {
      en: "Not necessarily. A longer repayment period may reduce monthly installments while increasing total interest, depending on the financing terms. We help you understand both figures.",
      ar: "مش بالضرورة. زيادة مدة السداد ممكن تقلل القسط الشهري، لكنها ممكن تزود إجمالي الفوائد حسب شروط التمويل. بنساعدك تفهم الرقمين قبل التقديم.",
    },
  },
  {
    q: {
      en: "What is the difference between working capital and equipment financing?",
      ar: "إيه الفرق بين تمويل رأس المال العامل وتمويل المعدات؟",
    },
    a: {
      en: "Working capital supports day-to-day expenses such as inventory, payroll and collection gaps. Equipment financing supports the purchase of productive assets, typically with repayment terms suited to their use.",
      ar: "تمويل رأس المال العامل بيساعد في تغطية احتياجات التشغيل اليومية زي المخزون والمرتبات وفجوات التحصيل. أما تمويل المعدات فبيكون لشراء أصول إنتاجية، بمدة سداد تناسب طبيعة استخدامها حسب البرنامج.",
    },
  },
  {
    q: {
      en: "Why do banks request income proof and bank statements?",
      ar: "ليه البنك بيطلب إثبات الدخل وكشف الحساب؟",
    },
    a: {
      en: "Banks use these documents to assess income stability, repayment capacity and applicable debt burden requirements. Complete records can help reduce avoidable delays.",
      ar: "عشان يقيّم استقرار دخلك وقدرتك على السداد ونسبة عبء الدين وفقًا للشروط المطبقة. اكتمال المستندات ممكن يساعد في تقليل التأخير.",
    },
  },
  {
    q: {
      en: "What if the bank requests an additional document after submission?",
      ar: "لو البنك طلب مستند إضافي بعد التقديم، إيه اللي بيحصل؟",
    },
    a: {
      en: "Additional requests can be part of the assessment process and do not necessarily indicate rejection. We help clarify the requirement, prepare the relevant documents and follow up.",
      ar: "طلب مستندات إضافية ممكن يكون جزء من دراسة الطلب ومش بالضرورة معناه الرفض. بنساعدك تفهم المطلوب وتجهّز المستندات وبنتابع مع البنك.",
    },
  },
  {
    q: {
      en: "When are Money Makers service fees paid, and how do they differ from bank fees?",
      ar: "إمتى بدفع أتعاب Money Makers وإيه الفرق بينها وبين رسوم البنك؟",
    },
    a: {
      en: "Our success-based service fee terms and payment milestones are explained in writing before engagement. They cover consultation, file preparation, bank program matching and follow-up, separately from bank interest, charges and insurance. No administrative fees are collected by Money Makers before engagement begins.",
      ar: "بنوضح شروط الأتعاب المرتبطة بنجاح الخدمة ومراحل السداد كتابةً قبل بدء التعامل. الأتعاب بتغطي الاستشارة وتجهيز الملف وتحديد البرامج البنكية والمتابعة، وهي منفصلة عن فوائد البنك ورسومه والتأمين. الشركة لا تحصل على أي مصاريف إدارية قبل بدء التعامل.",
    },
  },
  {
    q: {
      en: "Can Money Makers guarantee bank loan approval?",
      ar: "هل Money Makers تقدر تضمن موافقة البنك على القرض؟",
    },
    a: {
      en: "No. Money Makers is an independent financing facilitation company, not a lender. The bank independently determines eligibility, financing terms and final approval.",
      ar: "لا. Money Makers شركة مستقلة لتسهيل إجراءات التمويل، مش جهة إقراض. البنك المموّل هو المسؤول عن تقييم الأهلية وتحديد شروط التمويل وإصدار قرار الموافقة النهائي.",
    },
  },
];
