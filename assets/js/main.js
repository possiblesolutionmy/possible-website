/**
 * POSSIBLE SOLUTIONS SDN BHD - Central Configuration & 2026 Product Matrix
 * Specs directly from official 2026 Product Catalog (No prices listed)
 */

// Central Company Configuration
const COMPANY_CONFIG = {
  name: "POSSIBLE SOLUTIONS SDN BHD",
  phoneDisplay: "017-503 9808 / 018-270 7199",
  phoneTel: "+60175039808",
  whatsappNumber: "60182707199",
  email: "possiblesolutions.my@gmail.com",
  address: "45, Jalan SP 3/1, Taman Saujana Puchong, 47100 Puchong, Selangor, Malaysia.",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=45,+Jalan+SP+3/1,+Taman+Saujana+Puchong,+47100+Puchong,+Selangor,+Malaysia"
};

// WhatsApp URL generator with proper URL encoding
function getWhatsAppUrl(type, data = {}) {
  let message = "";
  if (type === "product") {
    const productName = data.name || "POS Hardware / Equipment";
    message = `Hi POSSIBLE, I am interested in ${productName}. Could you please provide more information and a quotation?`;
  } else if (type === "dealer") {
    message = "Hi POSSIBLE, I am interested in discussing a potential POS hardware dealer or reseller partnership. Could you share more information?";
  } else if (type === "form") {
    message = `Hi POSSIBLE, I would like to request a quotation:\n` +
      `• Name: ${data.name || "-"}\n` +
      `• Company: ${data.company || "-"}\n` +
      `• Contact Number: ${data.phone || "-"}\n` +
      `• Customer Type: ${data.customerType || "-"}\n` +
      `• Requirements: ${data.notes || "-"}`;
  } else {
    message = "Hi POSSIBLE, I would like to enquire about your POS hardware and F&B equipment.";
  }
  return `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Structured Product Categories
const categoriesData = [
  { id: "featured", name: "Flagship Models", i18nKey: "cat_flagship" },
  { id: "pos-systems", name: "POS Hardware", i18nKey: "cat_pos_hardware" },
  { id: "printers", name: "Thermal Printers", i18nKey: "cat_printers" },
  { id: "drawers", name: "Cash Drawers", i18nKey: "cat_drawers" },
  { id: "scanners", name: "Barcode & QR Scanners", i18nKey: "cat_scanners" }
];

// Multi-language Dictionary (EN / 中文 / BM)
let currentLang = localStorage.getItem("possible_lang") || "en";
let currentCategory = "featured";

const I18N = {
  en: {
    // Nav & Header
    "nav_home": "Home",
    "nav.home": "Home",
    "nav_products": "Products & Equipment",
    "nav_solutions": "POS Solutions",
    "nav.solutions": "POS Solutions",
    "nav_clients": "Our Clients",
    "nav_dealers": "For Dealers",
    "nav_about": "About Us",
    "nav.about": "About Us",
    "nav_contact": "Contact",
    "nav.contact": "Contact Us",
    "btn_quote": "Get a Quote",
    "btn_quote_short": "Get a Quote",
    "btn_view_specs": "View Specs",
    "btn_wa_enquire": "WhatsApp Enquire",
    "btn_close": "Close",
    "btn_wa_enquire_model": "WhatsApp Enquire Model",

    // Categories & Badges
    "cat_flagship": "Flagship Models",
    "cat_pos_hardware": "POS Hardware",
    "cat_printers": "Thermal Printers",
    "cat_drawers": "Cash Drawers",
    "cat_scanners": "Barcode & QR Scanners",
    "badge_flagship": "Flagship Model",
    "badge_Sound & Lights Alarms": "Sound & Lights Alarms",
    "badge_300MM/S High Speed": "300MM/S High Speed",
    "badge_Touch Screen Monitor": "Touch Screen Monitor",
    "badge_Thermal Label Printer": "Thermal Label Printer",
    "badge_5 Bill / 4 Coin": "5 Bill / 4 Coin",
    "badge_4 Bill / 4 Coin": "4 Bill / 4 Coin",
    "badge_USB · 2.4G · Bluetooth": "USB · 2.4G · Bluetooth",
    "badge_Desktop 1D/2D Scanner": "Desktop 1D/2D Scanner",

    // Hero Section
    "hero_badge": "POSSIBLE SOLUTION SDN. BHD. · Malaysia",
    "hero_title_1": "Your Trusted Partner for",
    "hero_title_2": "POS Hardware & Commercial Equipment",
    "hero_subtitle": "Practical, commercial-grade point-of-sale terminals, thermal printers, cash drawers, and barcode scanners for restaurants, retailers, and POS partners across Malaysia.",
    "hero_pill_1": "POS Hardware Supply",
    "hero_pill_2": "POS Software & QR Ordering",
    "hero_pill_3": "LHDN e-Invoice Solutions",
    "hero_pill_4": "Installation & Local Support",
    "hero_btn_explore": "Explore Our Products",
    "hero_stat1_title": "POS Hardware Supply",
    "hero_stat1_sub": "Terminals, Printers, Drawers & Scanners",
    "hero_stat2_title": "For Dealers & Merchants",
    "hero_stat2_sub": "Direct F&B, Retail & B2B Supply",
    "hero_stat3_title": "Local Support",
    "hero_stat3_sub": "Malaysia-Based Sales & Tech Support",
    "hero_stat4_title": "OS Compatible",
    "hero_stat4_sub": "Windows & Android",
    "hero_main_screen": "Main Touch Display",
    "hero_cust_screen": "Customer Display",
    "hero_recommended_label": "Main Recommended Terminal",
    "hero_compat_peripherals": "Compatible Peripherals:",

    // Categories Section
    "cat_sec_tag": "Product Categories",
    "cat_sec_title": "Browse by Equipment Category",
    "cat_sec_sub": "Explore our range of commercial POS terminals, printers, cash drawers, and scanners.",

    // Products Section
    "prod_sec_tag": "Product Catalogue",
    "prod_sec_title": "Featured Hardware & Equipment",
    "prod_sec_sub": "Select a category or click \"View Specs\" to view technical specifications.",

    // Solutions Section
    "sol_sec_tag": "Solutions",
    "sol_sec_title": "Practical Solutions for Different Business Needs",
    "sol_sec_sub": "Supporting diverse business models with suitable hardware configurations.",
    "sol1_title": "Restaurants & F&B Outlets",
    "sol1_desc": "Dual-screen touch POS for customer-facing QR viewing, thermal kitchen receipt printers with sound & light alarms, and heavy-duty cash drawers.",
    "sol2_title": "Retail Stores & Grocers",
    "sol2_desc": "Fast barcode scanning with wireless 1D/2D handheld and desktop QR scanners, thermal barcode label printers, and steel cash drawers.",
    "sol3_title": "Cafes & Beverage Outlets",
    "sol3_desc": "Compact space-saving cash drawers (PS-335), cup sticker label printers (PS-B811), and all-in-one dual-screen touch terminals.",
    "sol4_title": "POS Software Companies",
    "sol4_desc": "Hardware supply and sourcing support for POS software providers looking for reliable terminal hardware for their merchant clients.",

    // Clients & Partners Section
    "clients.tag": "Our Clients & Partners",
    "clients.title": "Trusted by Leading F&B Brands & POS Partners",
    "clients.desc": "From iconic heritage kopitiams and dining establishments to prominent POS software companies across Malaysia, businesses trust POSSIBLE SOLUTIONS for dependable hardware.",
    "clients.merchants_title": "Featured Merchant Outlets & Restaurants",
    "clients.merchants_desc": "Valued F&B and merchant clients of POSSIBLE across Malaysia",
    "clients.c1_badge": "F&B Client",
    "clients.c1_sub": "Authentic Nyonya Cuisine",
    "clients.c2_badge": "Heritage Cafe",
    "clients.c2_sub": "Kafei Dian (Since 1931)",
    "clients.c3_badge": "Local Kopitiam",
    "clients.c3_sub": "Heritage Kopitiam",
    "clients.c4_badge": "F&B Specialty",
    "clients.c4_sub": "Traditional Nyonya Delicacies & Cafe",
    "clients.valued_client": "POSSIBLE Valued Client",
    "clients.partners_title": "POS Software & System Partners",
    "clients.partners_desc": "Software vendors and system integrators partnering with POSSIBLE",
    "clients.p1_badge": "POS Partner",
    "clients.p1_loc": "Technology",
    "clients.p1_sub": "POS Software & Retail Systems",
    "clients.p2_badge": "Cloud POS",
    "clients.p2_loc": "Technology",
    "clients.p2_sub": "Cloud POS & Smart Ordering",
    "clients.p3_badge": "Enterprise Partner",
    "clients.p3_loc": "Enterprise",
    "clients.p4_badge": "POS Solutions",
    "clients.p4_loc": "Solutions",
    "clients.valued_partner": "POSSIBLE Official Partner",
    "clients.banner_tag": "Join Our Network",
    "clients.banner_title": "Are you a POS software vendor, reseller, or system integrator?",
    "clients.banner_desc": "Partner with POSSIBLE SOLUTIONS for direct hardware supply, fast quotation, and stable Malaysia-based stock support.",
    "clients.banner_btn": "Enquire for POS Partnership",

    // Why Choose Us Section
    "why.tag": "Our Strengths",
    "why.title": "Why Choose POSSIBLE",
    "why.desc": "Dependable hardware and business cooperation across Malaysia.",
    "why.c1_title": "POS Hardware & Commercial Equipment",
    "why.c1_desc": "We provide a comprehensive range of touch terminals, printers, cash drawers, and barcode scanners under one roof.",
    "why.c2_title": "Solutions for Merchants & Dealers",
    "why.c2_desc": "Whether you are an individual business owner setting up an outlet or a POS company requiring hardware supply, we provide direct quotation and support.",
    "why.c3_title": "Malaysia-Based Support",
    "why.c3_desc": "Located in Puchong, Selangor, we are easily reachable via phone and WhatsApp to discuss product specifications, recommendations, and quotations.",

    // Dealers Section
    "dealers.tag": "Partnership Opportunities",
    "dealers.title": "Looking for a Reliable POS Hardware Partner?",
    "dealers.desc": "We work with POS system companies, dealers, resellers, and business partners looking for suitable POS hardware and commercial equipment.",
    "dealers.pt1": "<strong>Product sourcing enquiries:</strong> Sourcing the right terminal models and peripheral combinations for your client needs.",
    "dealers.pt2": "<strong>Bulk purchase enquiries:</strong> Quotations for multiple outlet deployments and regular stock replenishment.",
    "dealers.pt3": "<strong>Hardware model recommendations:</strong> Selecting compatible Windows or Android hardware configurations.",
    "dealers.pt4": "<strong>Dealer and reseller discussions:</strong> Exploring business cooperation terms and ongoing communication.",
    "dealers.pt5": "<strong>Ongoing business cooperation:</strong> Building long-term supply relationships for mutual business growth.",
    "dealers.btn": "Discuss Dealer Partnership",

    // About Section
    "about.tag": "About Us",
    "about.ssm_label": "SSM Registration No.:",
    "about.intro_title": "Company Introduction",
    "about.intro_desc": "POSSIBLE SOLUTION SDN. BHD. provides POS hardware and commercial equipment solutions for merchants, retailers, and POS industry partners across Malaysia. We aim to help businesses identify practical equipment solutions that suit their operational requirements, while building reliable and long-term business relationships with our customers and software partners.",
    "about.mission_title": "Our Mission",
    "about.mission_desc": "To make practical business equipment solutions more accessible to merchants and industry partners through suitable products, dependable communication, and long-term cooperation.",
    "about.vision_title": "Our Vision",
    "about.vision_desc": "To become a trusted business partner for POS hardware and commercial equipment in Malaysia.",

    // Contact Section
    "contact.tag": "Contact & Enquiries",
    "contact.title": "Get in Touch with Us",
    "contact.desc": "Contact our team for product enquiries, dealer discussions, or quotations.",
    "contact.info_tag": "Verified Contact Info",
    "contact.info_desc": "Feel free to reach out via phone call, WhatsApp, or by submitting your requirements in the form.",
    "contact.lbl_phone": "Telephone Numbers:",
    "contact.lbl_phone_wa": "Phone & WhatsApp:",
    "contact.lbl_wa": "WhatsApp Enquiries:",
    "contact.lbl_email": "Business Email:",
    "contact.lbl_address": "Business Address:",
    "contact.btn_map": "View on Google Maps",
    "contact.btn_wa_chat": "Chat on WhatsApp Now",
    "contact.form_title": "Request a Quotation",
    "contact.form_desc": "Submit your requirements and this form will connect directly to WhatsApp for fast communication.",
    "contact.f_name": "Your Name *",
    "contact.p_name": "Full Name",
    "contact.f_company": "Company Name",
    "contact.p_company": "Business / Company Name",
    "contact.f_phone": "Contact Number *",
    "contact.p_phone": "e.g. 01X-XXXXXXX",
    "contact.f_type": "Customer Type",
    "contact.opt_merchant": "Merchant (F&B / Retail)",
    "contact.opt_pos": "POS System Company",
    "contact.opt_dealer": "POS Dealer / Reseller",
    "contact.opt_other": "Other Business",
    "contact.f_notes": "Additional Requirements / Notes",
    "contact.p_notes": "Please describe any specific requirements, software compatibility questions, or branch locations...",
    "contact.f_submit": "Send Enquiry via WhatsApp",

    // Footer
    "footer.desc": "Provides POS hardware and commercial equipment solutions for merchants, retailers, and POS industry partners across Malaysia.",
    "footer.nav_title": "Quick Navigation",
    "footer.nav_cat": "Product Categories",
    "footer.nav_prod": "Product Catalogue",
    "footer.nav_dealer": "Dealer Partnership",
    "footer.contact_title": "Contact & Address",
    "footer.lbl_phone": "Phone:",
    "footer.lbl_email": "Email:",
    "footer.btn_map": "View on Google Maps →",
    "footer.rights": "All rights reserved.",
    "footer.tagline": "POS Hardware & Commercial Equipment Supplier · Malaysia"
  },

  zh: {
    // Nav & Header
    "nav_home": "首页",
    "nav.home": "首页",
    "nav_products": "硬件与产品",
    "nav_solutions": "POS 解决方案",
    "nav.solutions": "POS 解决方案",
    "nav_clients": "合作客户",
    "nav_dealers": "经销商合作",
    "nav_about": "关于我们",
    "nav.about": "关于我们",
    "nav_contact": "联系我们",
    "nav.contact": "联系我们",
    "btn_quote": "获取报价",
    "btn_quote_short": "获取报价",
    "btn_view_specs": "查看规格",
    "btn_wa_enquire": "WhatsApp 咨询",
    "btn_close": "关闭",
    "btn_wa_enquire_model": "WhatsApp 咨询此型号",

    // Categories & Badges
    "cat_flagship": "主推旗舰机型",
    "cat_pos_hardware": "POS 收银硬件",
    "cat_printers": "热敏打印机",
    "cat_drawers": "收银钱箱",
    "cat_scanners": "条码与二维码扫描器",
    "badge_flagship": "主推旗舰款",
    "badge_Sound & Lights Alarms": "声光报警提醒",
    "badge_300MM/S High Speed": "300MM/S 高速打印",
    "badge_Touch Screen Monitor": "触控显示器",
    "badge_Thermal Label Printer": "热敏标签机",
    "badge_5 Bill / 4 Coin": "5纸币 / 4硬币格",
    "badge_4 Bill / 4 Coin": "4纸币 / 4硬币格",
    "badge_USB · 2.4G · Bluetooth": "USB · 2.4G · 蓝牙",
    "badge_Desktop 1D/2D Scanner": "桌面式 1D/2D 扫码平台",

    // Hero Section
    "hero_badge": "POSSIBLE SOLUTION SDN. BHD. · 马来西亚",
    "hero_title_1": "您值得信赖的合作伙伴",
    "hero_title_2": "POS 收银硬件与商用设备供应商",
    "hero_subtitle": "为马来西亚各地的餐厅、零售商及 POS 软件合作伙伴提供实用、商用级触控收银机、热敏打印机、收银钱箱与条码扫描设备。",
    "hero_pill_1": "POS 硬件一站式直供",
    "hero_pill_2": "POS 系统与扫码点餐",
    "hero_pill_3": "LHDN 电子发票方案",
    "hero_pill_4": "安装调试与本地售后",
    "hero_btn_explore": "浏览产品目录",
    "hero_stat1_title": "POS 硬件专业供应",
    "hero_stat1_sub": "收银机、打印机、钱箱与扫描器",
    "hero_stat2_title": "服务经销商与商家",
    "hero_stat2_sub": "餐饮零售直供与渠道批发合作",
    "hero_stat3_title": "马来西亚本地支持",
    "hero_stat3_sub": "本地销售、配货与售后团队",
    "hero_stat4_title": "多系统兼容",
    "hero_stat4_sub": "Windows 与安卓适配",
    "hero_main_screen": "主触控屏幕",
    "hero_cust_screen": "客显副屏",
    "hero_recommended_label": "主打推荐旗舰收银机",
    "hero_compat_peripherals": "配套周边硬件：",

    // Categories Section
    "cat_sec_tag": "产品分类",
    "cat_sec_title": "按硬件类别浏览",
    "cat_sec_sub": "浏览我们的商用 POS 触控收银终端、热敏打印机、钱箱与扫描器系列。",

    // Products Section
    "prod_sec_tag": "产品目录",
    "prod_sec_title": "精选 POS 硬件与商用设备",
    "prod_sec_sub": "选择硬件分类或点击“查看规格”了解详细技术参数。",

    // Solutions Section
    "sol_sec_tag": "应用场景",
    "sol_sec_title": "满足不同商业需求的实用硬件方案",
    "sol_sec_sub": "为各类餐饮、零售及软件伙伴提供高适配性的收银硬件组合。",
    "sol1_title": "餐厅与餐饮门店",
    "sol1_desc": "提供双屏触控收银机方便顾客扫码支付、带声光报警的厨房出单热敏打印机，以及耐用型收银钱箱。",
    "sol2_title": "零售商店与超市",
    "sol2_desc": "配备高速 1D/2D 无线手持及桌面二维码扫描器、热敏条码标签打印机及厚重钢制钱箱。",
    "sol3_title": "咖啡厅与茶饮店",
    "sol3_desc": "提供节省柜台空间的小型钱箱 (PS-335)、奶茶杯贴标签机 (PS-B811) 及双屏一体触控收银终端。",
    "sol4_title": "POS 软件系统公司",
    "sol4_desc": "为 POS 软件商与系统集成商提供稳定可靠的商用终端硬件供应、型号匹配与批量采购支持。",

    // Clients & Partners Section
    "clients.tag": "客户与合作伙伴",
    "clients.title": "深受知名餐饮品牌与 POS 软件商信赖",
    "clients.desc": "从马来西亚极具代表性的传统咖啡店、特色餐厅到各大知名 POS 软件企业，众多商家信赖 POSSIBLE SOLUTIONS 提供的稳定硬件。",
    "clients.merchants_title": "精选餐饮与商家客户",
    "clients.merchants_desc": "POSSIBLE 遍布马来西亚的尊贵餐饮与门店客户",
    "clients.c1_badge": "餐饮客户",
    "clients.c1_sub": "正宗娘惹餐厅",
    "clients.c2_badge": "百年咖啡店",
    "clients.c2_sub": "源昌隆咖啡店 (创立于 1931 年)",
    "clients.c3_badge": "本地茶室",
    "clients.c3_sub": "传统南洋茶室",
    "clients.c4_badge": "特色餐饮",
    "clients.c4_sub": "传统娘惹糕点与咖啡馆",
    "clients.valued_client": "POSSIBLE 合作客户",
    "clients.partners_title": "POS 软件与系统合作伙伴",
    "clients.partners_desc": "与 POSSIBLE 携手合作的 POS 软件开发商与系统集成商",
    "clients.p1_badge": "POS 伙伴",
    "clients.p1_loc": "科技软件",
    "clients.p1_sub": "POS 收银软件与零售系统",
    "clients.p2_badge": "云端 POS",
    "clients.p2_loc": "科技软件",
    "clients.p2_sub": "云端 POS 与智能点餐",
    "clients.p3_badge": "企业伙伴",
    "clients.p3_loc": "企业系统",
    "clients.p4_badge": "POS 方案",
    "clients.p4_loc": "方案整合",
    "clients.valued_partner": "POSSIBLE 官方合作伙伴",
    "clients.banner_tag": "加入我们的合作网络",
    "clients.banner_title": "您是 POS 软件商、经销商或系统集成商吗？",
    "clients.banner_desc": "与 POSSIBLE SOLUTIONS 合作，享受厂家直供硬件、快速报价与稳定的马来西亚本地现货支持。",
    "clients.banner_btn": "咨询 POS 经销合作",

    // Why Choose Us Section
    "why.tag": "核心优势",
    "why.title": "为什么选择 POSSIBLE",
    "why.desc": "面向全马来西亚提供可靠的收银硬件与长期商业合作。",
    "why.c1_title": "一站式 POS 收银硬件与商用设备",
    "why.c1_desc": "我们提供全面的触控收银终端、热敏打印机、收银钱箱与条码扫描设备，满足门店一站式采购需求。",
    "why.c2_title": "服务终端商家与经销商伙伴",
    "why.c2_desc": "无论您是准备开店的商家，还是需要稳定硬件货源的 POS 系统公司，我们均提供直接报价与专业支持。",
    "why.c3_title": "马来西亚本地团队支持",
    "why.c3_desc": "公司位于雪兰莪蒲种 (Puchong)，随时可通过电话与 WhatsApp 沟通产品规格、型号推荐与合作报价。",

    // Dealers Section
    "dealers.tag": "合作伙伴计划",
    "dealers.title": "正在寻找可靠的 POS 硬件合作伙伴？",
    "dealers.desc": "我们与全马各地的 POS 系统公司、代理商、经销商及商业伙伴紧密合作，提供高性价比的收银硬件与商用设备。",
    "dealers.pt1": "<strong>产品选型与采购咨询：</strong>根据您的客户需求匹配最合适的触控主机与周边配件组合。",
    "dealers.pt2": "<strong>批量采购优惠报价：</strong>支持多门店部署及常规库存补货的批发询价。",
    "dealers.pt3": "<strong>硬件配置专业建议：</strong>协助选择兼容您软件系统的 Windows 或硬件配置。",
    "dealers.pt4": "<strong>代理与经销合作洽谈：</strong>灵活透明的商业合作模式与专属对接沟通。",
    "dealers.pt5": "<strong>长期稳定供货合作：</strong>建立互利共赢的长期硬件供应链伙伴关系。",
    "dealers.btn": "洽谈经销商合作",

    // About Section
    "about.tag": "关于我们",
    "about.ssm_label": "SSM 公司注册号：",
    "about.intro_title": "公司简介",
    "about.intro_desc": "POSSIBLE SOLUTION SDN. BHD. 为全马来西亚的商家、零售商及 POS 行业合作伙伴提供专业的 POS 收银硬件与商用设备解决方案。我们致力于帮助企业匹配符合实际运营需求的实用硬件设备，并与客户及软件合作伙伴建立可靠、长久的合作关系。",
    "about.mission_title": "企业使命",
    "about.mission_desc": "通过合适的产品、可靠的沟通与长期的合作，让实用高效的商业收银设备触手可及。",
    "about.vision_title": "企业愿景",
    "about.vision_desc": "成为马来西亚最值得信赖的 POS 收银硬件与商用设备合作伙伴。",

    // Contact Section
    "contact.tag": "联系与询价",
    "contact.title": "与我们取得联系",
    "contact.desc": "欢迎联系我们的团队咨询产品详情、经销合作或获取报价单。",
    "contact.info_tag": "官方联系方式",
    "contact.info_desc": "欢迎随时拨打电话、发送 WhatsApp 消息，或在右侧表单提交您的需求。",
    "contact.lbl_phone": "联系电话：",
    "contact.lbl_phone_wa": "电话与 WhatsApp：",
    "contact.lbl_wa": "WhatsApp 在线咨询：",
    "contact.lbl_email": "企业邮箱：",
    "contact.lbl_address": "公司地址：",
    "contact.btn_map": "在 Google Maps 查看位置",
    "contact.btn_wa_chat": "立即通过 WhatsApp 联系",
    "contact.form_title": "在线索取报价单",
    "contact.form_desc": "填写您的需求并提交，表单将直接跳转至 WhatsApp 与我们快速沟通。",
    "contact.f_name": "您的姓名 *",
    "contact.p_name": "请输入您的姓名",
    "contact.f_company": "公司 / 店铺名称",
    "contact.p_company": "请输入企业或门店名称",
    "contact.f_phone": "联系电话 *",
    "contact.p_phone": "例如：01X-XXXXXXX",
    "contact.f_type": "客户类型",
    "contact.opt_merchant": "终端商家 (餐饮 / 零售)",
    "contact.opt_pos": "POS 软件系统公司",
    "contact.opt_dealer": "POS 硬件经销商 / 代理商",
    "contact.opt_other": "其他企业客户",
    "contact.f_notes": "补充需求或备注说明",
    "contact.p_notes": "请简述您的具体需求、软件兼容性问题或门店地点...",
    "contact.f_submit": "通过 WhatsApp 发送询价",

    // Footer
    "footer.desc": "为全马来西亚的餐饮商家、零售门店及 POS 行业伙伴提供专业的 POS 收银硬件与商用设备解决方案。",
    "footer.nav_title": "快速导航",
    "footer.nav_cat": "产品分类",
    "footer.nav_prod": "产品目录",
    "footer.nav_dealer": "经销商合作",
    "footer.contact_title": "联系方式与地址",
    "footer.lbl_phone": "电话：",
    "footer.lbl_email": "邮箱：",
    "footer.btn_map": "在 Google Maps 查看 →",
    "footer.rights": "版权所有。",
    "footer.tagline": "POS 收银硬件与商用设备供应商 · 马来西亚"
  },

  ms: {
    // Nav & Header
    "nav_home": "Utama",
    "nav.home": "Utama",
    "nav_products": "Produk",
    "nav_solutions": "Solusi POS",
    "nav.solutions": "Solusi POS",
    "nav_clients": "Pelanggan",
    "nav_dealers": "Pengedar",
    "nav_about": "Tentang Kami",
    "nav.about": "Tentang Kami",
    "nav_contact": "Hubungi",
    "nav.contact": "Hubungi Kami",
    "btn_quote": "Dapatkan Sebut Harga",
    "btn_quote_short": "Sebut Harga",
    "btn_view_specs": "Spesifikasi",
    "btn_wa_enquire": "Tanya di WhatsApp",
    "btn_close": "Tutup",
    "btn_wa_enquire_model": "Tanya Model Ini di WhatsApp",

    // Categories & Badges
    "cat_flagship": "Model Utama (Flagship)",
    "cat_pos_hardware": "Perkakasan POS",
    "cat_printers": "Pencetak Terma",
    "cat_drawers": "Peti Tunai (Cash Drawer)",
    "cat_scanners": "Pengimbas Kod Bar & QR",
    "badge_flagship": "Model Utama",
    "badge_Sound & Lights Alarms": "Penggera Bunyi & Lampu",
    "badge_300MM/S High Speed": "Kelajuan Tinggi 300MM/S",
    "badge_Touch Screen Monitor": "Monitor Skrin Sentuh",
    "badge_Thermal Label Printer": "Pencetak Label Terma",
    "badge_5 Bill / 4 Coin": "5 Wang Kertas / 4 Syiling",
    "badge_4 Bill / 4 Coin": "4 Wang Kertas / 4 Syiling",
    "badge_USB · 2.4G · Bluetooth": "USB · 2.4G · Bluetooth",
    "badge_Desktop 1D/2D Scanner": "Pengimbas Meja 1D/2D",

    // Hero Section
    "hero_badge": "POSSIBLE SOLUTION SDN. BHD. · Malaysia",
    "hero_title_1": "Rakan Niaga Dipercayai Untuk",
    "hero_title_2": "Perkakasan POS & Peralatan Komersial",
    "hero_subtitle": "Terminal POS skrin sentuh gred komersial, pencetak resit terma, peti tunai, dan pengimbas kod bar yang praktikal untuk restoran, peruncit, serta rakan sistem POS di seluruh Malaysia.",
    "hero_pill_1": "Bekalan Perkakasan POS",
    "hero_pill_2": "Sistem POS & Pesanan QR",
    "hero_pill_3": "Solusi e-Invois LHDN",
    "hero_pill_4": "Pemasangan & Sokongan Tempatan",
    "hero_btn_explore": "Terokai Produk Kami",
    "hero_stat1_title": "Bekalan Perkakasan POS",
    "hero_stat1_sub": "Terminal, Pencetak, Peti Tunai & Pengimbas",
    "hero_stat2_title": "Pengedar & Peniaga",
    "hero_stat2_sub": "Bekalan Terus F&B, Runcit & B2B",
    "hero_stat3_title": "Sokongan Tempatan",
    "hero_stat3_sub": "Pasukan Jualan & Teknikal Malaysia",
    "hero_stat4_title": "Sistem Serasi",
    "hero_stat4_sub": "Windows & Android",
    "hero_main_screen": "Skrin Sentuh Utama",
    "hero_cust_screen": "Paparan Pelanggan",
    "hero_recommended_label": "Terminal Utama Disyorkan",
    "hero_compat_peripherals": "Aksesori Serasi:",

    // Categories Section
    "cat_sec_tag": "Kategori Produk",
    "cat_sec_title": "Layari Mengikut Kategori Perkakasan",
    "cat_sec_sub": "Terokai rangkaian terminal POS komersial, pencetak terma, peti tunai, dan pengimbas kod bar kami.",

    // Products Section
    "prod_sec_tag": "Katalog Produk",
    "prod_sec_title": "Perkakasan & Peralatan Pilihan",
    "prod_sec_sub": "Pilih kategori atau klik \"Lihat Spesifikasi\" untuk maklumat teknikal.",

    // Solutions Section
    "sol_sec_tag": "Solusi Perniagaan",
    "sol_sec_title": "Solusi Praktikal Untuk Pelbagai Keperluan Perniagaan",
    "sol_sec_sub": "Menyokong pelbagai model perniagaan dengan konfigurasi perkakasan yang sesuai.",
    "sol1_title": "Restoran & Kedai F&B",
    "sol1_desc": "POS skrin sentuh dwi-paparan untuk imbasan QR pelanggan, pencetak resit dapur terma dengan penggera bunyi & lampu, serta peti tunai tahan lasak.",
    "sol2_title": "Kedai Runcit & Pasar Raya",
    "sol2_desc": "Imbasan kod bar pantas dengan pengimbas QR 1D/2D tanpa wayar dan meja, pencetak label kod bar terma, serta peti tunai besi.",
    "sol3_title": "Kafe & Kedai Minuman",
    "sol3_desc": "Peti tunai padat jimat ruang (PS-335), pencetak pelekat cawan (PS-B811), dan terminal sentuh dwi-skrin all-in-one.",
    "sol4_title": "Syarikat Perisian POS",
    "sol4_desc": "Sokongan bekalan perkakasan untuk penyedia perisian POS yang mencari terminal komersial yang stabil untuk pelanggan mereka.",

    // Clients & Partners Section
    "clients.tag": "Pelanggan & Rakan Kongsi",
    "clients.title": "Dipercayai Oleh Jenama F&B & Rakan Sistem POS Terkemuka",
    "clients.desc": "Daripada kopitiam warisan ikonik dan restoran terkenal hinggalah syarikat perisian POS utama di seluruh Malaysia, perniagaan mempercayai POSSIBLE SOLUTIONS untuk perkakasan yang boleh diandalkan.",
    "clients.merchants_title": "Cawangan Peniaga & Restoran Pilihan",
    "clients.merchants_desc": "Pelanggan F&B dan peniaga pilihan POSSIBLE di seluruh Malaysia",
    "clients.c1_badge": "Pelanggan F&B",
    "clients.c1_sub": "Masakan Nyonya Asli",
    "clients.c2_badge": "Kafe Warisan",
    "clients.c2_sub": "Kafei Dian (Sejak 1931)",
    "clients.c3_badge": "Kopitiam Tempatan",
    "clients.c3_sub": "Kopitiam Warisan",
    "clients.c4_badge": "Pakar F&B",
    "clients.c4_sub": "Kuih Nyonya & Kafe",
    "clients.valued_client": "Pelanggan POSSIBLE",
    "clients.partners_title": "Rakan Perisian & Sistem POS",
    "clients.partners_desc": "Vendor perisian dan penyepadu sistem yang bekerjasama dengan POSSIBLE",
    "clients.p1_badge": "Rakan POS",
    "clients.p1_loc": "Teknologi",
    "clients.p1_sub": "Perisian POS & Sistem Runcit",
    "clients.p2_badge": "POS Awan",
    "clients.p2_loc": "Teknologi",
    "clients.p2_sub": "POS Awan & Pesanan Pintar",
    "clients.p3_badge": "Rakan Korporat",
    "clients.p3_loc": "Korporat",
    "clients.p4_badge": "Solusi POS",
    "clients.p4_loc": "Solusi",
    "clients.valued_partner": "Rakan Rasmi POSSIBLE",
    "clients.banner_tag": "Sertai Rangkaian Kami",
    "clients.banner_title": "Adakah anda vendor perisian POS, pengedar, atau penyepadu sistem?",
    "clients.banner_desc": "Bekerjasama dengan POSSIBLE SOLUTIONS untuk bekalan perkakasan terus, sebut harga pantas, dan sokongan stok tempatan di Malaysia.",
    "clients.banner_btn": "Tanya Mengenai Kerjasama POS",

    // Why Choose Us Section
    "why.tag": "Kekuatan Kami",
    "why.title": "Mengapa Pilih POSSIBLE",
    "why.desc": "Perkakasan boleh dipercayai dan kerjasama perniagaan di seluruh Malaysia.",
    "why.c1_title": "Perkakasan POS & Peralatan Komersial",
    "why.c1_desc": "Kami menyediakan rangkaian lengkap terminal skrin sentuh, pencetak, peti tunai, dan pengimbas di bawah satu bumbung.",
    "why.c2_title": "Solusi Untuk Peniaga & Pengedar",
    "why.c2_desc": "Sama ada anda pemilik perniagaan baharu atau syarikat sistem POS yang memerlukan bekalan perkakasan, kami menyediakan sebut harga dan sokongan terus.",
    "why.c3_title": "Sokongan Tempatan di Malaysia",
    "why.c3_desc": "Berpusat di Puchong, Selangor, kami mudah dihubungi melalui telefon dan WhatsApp untuk membincangkan spesifikasi produk, cadangan model, dan sebut harga.",

    // Dealers Section
    "dealers.tag": "Peluang Kerjasama",
    "dealers.title": "Mencari Rakan Perkakasan POS Yang Boleh Dipercayai?",
    "dealers.desc": "Kami bekerjasama dengan syarikat sistem POS, pengedar, penjual semula, dan rakan niaga yang mencari perkakasan POS serta peralatan komersial yang sesuai.",
    "dealers.pt1": "<strong>Pertanyaan sumber produk:</strong> Mencari model terminal dan gabungan aksesori yang tepat untuk keperluan pelanggan anda.",
    "dealers.pt2": "<strong>Pertanyaan pembelian pukal:</strong> Sebut harga untuk pemasangan pelbagai cawangan dan penambahan stok berkala.",
    "dealers.pt3": "<strong>Cadangan model perkakasan:</strong> Memilih konfigurasi perkakasan Windows atau Android yang serasi.",
    "dealers.pt4": "<strong>Perbincangan pengedar & penjual semula:</strong> Meneroka terma kerjasama perniagaan dan komunikasi berterusan.",
    "dealers.pt5": "<strong>Kerjasama perniagaan jangka panjang:</strong> Membina hubungan bekalan jangka panjang untuk pertumbuhan bersama.",
    "dealers.btn": "Bincang Kerjasama Pengedar",

    // About Section
    "about.tag": "Tentang Kami",
    "about.ssm_label": "No. Pendaftaran SSM:",
    "about.intro_title": "Pengenalan Syarikat",
    "about.intro_desc": "POSSIBLE SOLUTION SDN. BHD. menyediakan solusi perkakasan POS dan peralatan komersial untuk peniaga, peruncit, serta rakan industri POS di seluruh Malaysia. Kami membantu perniagaan mengenal pasti peralatan praktikal yang memenuhi keperluan operasi mereka sambil membina hubungan kerjasama jangka panjang.",
    "about.mission_title": "Misi Kami",
    "about.mission_desc": "Menjadikan solusi peralatan perniagaan yang praktikal lebih mudah diakses oleh peniaga dan rakan industri melalui produk yang sesuai, komunikasi pantas, dan kerjasama jangka panjang.",
    "about.vision_title": "Visi Kami",
    "about.vision_desc": "Menjadi rakan niaga pilihan yang dipercayai untuk perkakasan POS dan peralatan komersial di Malaysia.",

    // Contact Section
    "contact.tag": "Hubungi & Pertanyaan",
    "contact.title": "Hubungi Pasukan Kami",
    "contact.desc": "Hubungi kami untuk pertanyaan produk, perbincangan pengedar, atau sebut harga.",
    "contact.info_tag": "Maklumat Rasmi Syarikat",
    "contact.info_desc": "Jangan ragu untuk menghubungi kami melalui panggilan telefon, WhatsApp, atau dengan menghantar keperluan anda di dalam borang.",
    "contact.lbl_phone": "Nombor Telefon:",
    "contact.lbl_phone_wa": "Telefon & WhatsApp:",
    "contact.lbl_wa": "Pertanyaan WhatsApp:",
    "contact.lbl_email": "E-mel Perniagaan:",
    "contact.lbl_address": "Alamat Perniagaan:",
    "contact.btn_map": "Lihat di Google Maps",
    "contact.btn_wa_chat": "Sembang di WhatsApp Sekarang",
    "contact.form_title": "Mohon Sebut Harga",
    "contact.form_desc": "Hantarkan keperluan anda dan borang ini akan disambungkan terus ke WhatsApp untuk komunikasi pantas.",
    "contact.f_name": "Nama Anda *",
    "contact.p_name": "Nama Penuh",
    "contact.f_company": "Nama Syarikat",
    "contact.p_company": "Nama Perniagaan / Syarikat",
    "contact.f_phone": "Nombor Telefon *",
    "contact.p_phone": "cth. 01X-XXXXXXX",
    "contact.f_type": "Jenis Pelanggan",
    "contact.opt_merchant": "Peniaga (F&B / Runcit)",
    "contact.opt_pos": "Syarikat Sistem POS",
    "contact.opt_dealer": "Pengedar / Penjual Semula POS",
    "contact.opt_other": "Perniagaan Lain",
    "contact.f_notes": "Keperluan Tambahan / Nota",
    "contact.p_notes": "Sila nyatakan sebarang keperluan khusus, soalan keserasian perisian, atau lokasi cawangan...",
    "contact.f_submit": "Hantar Pertanyaan melalui WhatsApp",

    // Footer
    "footer.desc": "Menyediakan solusi perkakasan POS dan peralatan komersial untuk peniaga, peruncit, dan rakan industri POS di seluruh Malaysia.",
    "footer.nav_title": "Pautan Pantas",
    "footer.nav_cat": "Kategori Produk",
    "footer.nav_prod": "Katalog Produk",
    "footer.nav_dealer": "Kerjasama Pengedar",
    "footer.contact_title": "Hubungi & Alamat",
    "footer.lbl_phone": "Telefon:",
    "footer.lbl_email": "E-mel:",
    "footer.btn_map": "Lihat di Google Maps →",
    "footer.rights": "Hak cipta terpelihara.",
    "footer.tagline": "Pembekal Perkakasan POS & Peralatan Komersial · Malaysia"
  }
};

function t(key, fallback = "") {
  const dict = I18N[currentLang] || I18N.en;
  return dict[key] !== undefined ? dict[key] : (I18N.en[key] !== undefined ? I18N.en[key] : fallback);
}

window.setLanguage = function(lang) {
  if (!I18N[lang]) lang = "en";
  currentLang = lang;
  localStorage.setItem("possible_lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : (lang === "ms" ? "ms" : "en");

  // Update language switcher button styles
  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    const btnLang = btn.getAttribute("data-lang-btn");
    if (btnLang === lang) {
      btn.classList.add("bg-navy-900", "text-white", "shadow-sm");
      btn.classList.remove("text-slate-600", "hover:text-slate-900");
    } else {
      btn.classList.remove("bg-navy-900", "text-white", "shadow-sm");
      btn.classList.add("text-slate-600", "hover:text-slate-900");
    }
  });

  // Translate all static [data-i18n] elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (val) {
      if (key.startsWith("dealers.pt")) {
        el.innerHTML = val;
      } else {
        // If element has SVG icon child, protect the SVG and only update text
        const svg = el.querySelector("svg");
        if (svg) {
          const span = el.querySelector("span");
          if (span) {
            span.textContent = val;
          } else {
            el.innerHTML = `<span>${val}</span> ${svg.outerHTML}`;
          }
        } else {
          el.textContent = val;
        }
      }
    }
  });

  // Translate all [data-i18n-placeholder] inputs/textareas
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = t(key);
    if (val) {
      el.setAttribute("placeholder", val);
    }
  });

  // Re-render dynamic category tabs, product cards, and live merchants/partners in the selected language
  renderCategoryTabs();
  renderProducts(currentCategory);
  if (merchantsData !== null || partnersData !== null) {
    renderMerchantsAndPartners();
  }
};

// Product Catalogue from Official Catalog (NO PRICES as requested)
// Dynamically hydrated from Cloudflare D1 (/api/public/site-data) when available
let productsData = [
  // 1. PS-P2 (All In One Window) - Flagship #1
  {
    id: "ps-p2-all-in-one",
    name: "PS-P2 (All In One Window)",
    brand: "POSsible",
    model: "PS-P2",
    category: "pos-systems",
    categoryName: "POS Hardware",
    featured: true,
    badge: "Flagship Model",
    badgeColor: "bg-[#0b1330]",
    image: "assets/images/products/ps-p2-front.png?v=20261028_12",
    images: [
      "assets/images/products/ps-p2-front.png?v=20261028_12",
      "assets/images/products/ps-p2-rear.png?v=20261028_12"
    ],
    shortDesc: "CPU: Intel Core i5 6th Gen · Memory: 8GB · Storage: 128GB SSD · Display: 15.6\" + 11.6\" Customer Display · OS: Windows 10",
    highlights: [
      "CPU: Intel Core i5 6th Gen · Memory: 8GB · Storage: 128GB SSD",
      "Display: 15.6\" + 11.6\" Customer Display",
      "OS: Windows 10"
    ],
    specs: {
      "Model": "PS-P2 (All In One Window)",
      "CPU": "Intel Core i5 6th Gen",
      "Memory": "8GB",
      "Storage": "128GB SSD",
      "Display": "15.6\" + 11.6\" Customer Display",
      "OS": "Windows 10"
    }
  },
  // 2. PS-P3 (All in One Window) - Flagship #2
  {
    id: "ps-p3-dual-screen",
    name: "PS-P3 (All in One Window)",
    brand: "POSsible",
    model: "PS-P3",
    category: "pos-systems",
    categoryName: "POS Hardware",
    featured: true,
    badge: "Flagship Model",
    badgeColor: "bg-emerald-600",
    image: "assets/images/products/ps-p3-front.png",
    images: [
      "assets/images/products/ps-p3-front.png",
      "assets/images/products/ps-p3-rear.png"
    ],
    shortDesc: "CPU: Intel Core i5 6th Gen · Memory: 8GB · Storage: 128GB SSD · Display: 15.6\" + 11.6\" Customer Display · OS: Windows 10",
    highlights: [
      "CPU: Intel Core i5 6th Gen · Memory: 8GB · Storage: 128GB SSD",
      "Display: 15.6\" + 11.6\" Customer Display",
      "OS: Windows 10"
    ],
    specs: {
      "Model": "PS-P3 (All in One Window)",
      "CPU": "Intel Core i5 6th Gen",
      "Memory": "8GB",
      "Storage": "128GB SSD",
      "Display": "15.6\" + 11.6\" Customer Display",
      "OS": "Windows 10"
    }
  },
  // 3. PS-B80 Thermal Printer - Flagship #3
  {
    id: "ps-b80-printer",
    name: "PS-B80 Thermal Printer",
    brand: "POSsible",
    model: "PS-B80",
    category: "printers",
    categoryName: "Thermal Printers",
    featured: true,
    badge: "Sound & Lights Alarms",
    badgeColor: "bg-blue-600",
    image: "assets/images/products/ps-b80-main.png",
    images: [
      "assets/images/products/ps-b80-main.png",
      "assets/images/products/ps-b80-rear.png"
    ],
    shortDesc: "PRINTING METHOD: DIRECT THERMAL · PRINT SPEED: 160MM/S · INTERFACE: USB+LAN · FUNCTION: SOUND & LIGHTS ALARMS",
    highlights: [
      "PRINTING METHOD - DIRECT THERMAL",
      "PRINT SPEED - 160MM/S · INTERFACE - USB+LAN",
      "FUNCTION - SOUND & LIGHTS ALARMS"
    ],
    specs: {
      "Model": "PS-B80 Thermal Printer",
      "PRINTING METHOD": "DIRECT THERMAL",
      "PRINT SPEED": "160MM/S",
      "INTERFACE": "USB+LAN",
      "FUNCTION": "SOUND & LIGHTS ALARMS"
    }
  },
  // 4. PS-B87 Thermal Printer - Flagship #4
  {
    id: "ps-b87-printer",
    name: "PS-B87 Thermal Printer",
    brand: "POSsible",
    model: "PS-B87",
    category: "printers",
    categoryName: "Thermal Printers",
    featured: true,
    badge: "300MM/S High Speed",
    badgeColor: "bg-emerald-600",
    image: "assets/images/products/ps-b87-main.png",
    images: [
      "assets/images/products/ps-b87-main.png",
      "assets/images/products/ps-b87-rear.png"
    ],
    shortDesc: "PRINTING METHOD: DIRECT THERMAL · PRINT SPEED: 300MM/S · INTERFACE: USB+LAN · FUNCTION: LIGHTS ALARMS",
    highlights: [
      "PRINTING METHOD - DIRECT THERMAL",
      "PRINT SPEED - 300MM/S · INTERFACE - USB+LAN",
      "FUNCTION - LIGHTS ALARMS"
    ],
    specs: {
      "Model": "PS-B87 Thermal Printer",
      "PRINTING METHOD": "DIRECT THERMAL",
      "PRINT SPEED": "300MM/S",
      "INTERFACE": "USB+LAN",
      "FUNCTION": "LIGHTS ALARMS"
    }
  },
  // 5. PS-T1 (Touch Screen Monitor)
  {
    id: "ps-t1-monitor",
    name: "PS-T1 (Touch Screen Monitor)",
    brand: "POSsible",
    model: "PS-T1",
    category: "pos-systems",
    categoryName: "POS Hardware",
    featured: false,
    badge: "Touch Screen Monitor",
    badgeColor: "bg-slate-700",
    image: "assets/images/products/ps-t1-front.png?v=20261028_12",
    images: [
      "assets/images/products/ps-t1-front.png?v=20261028_12"
    ],
    shortDesc: "Display: 15.6\" Touch Screen · Resolution: 1366*768 · Interface: VGA + HDMI + USB",
    highlights: [
      "Display: 15.6\" Touch Screen",
      "Resolution: 1366*768",
      "Interface: VGA + HDMI + USB"
    ],
    specs: {
      "Model": "PS-T1 (Touch Screen Monitor)",
      "Display": "15.6\" Touch Screen",
      "Resolution": "1366*768",
      "Interface": "VGA + HDMI + USB"
    }
  },
  // 6. PS-B811 (Thermal Label Printer)
  {
    id: "ps-b811-label",
    name: "PS-B811 (Thermal Label Printer)",
    brand: "POSsible",
    model: "PS-B811",
    category: "printers",
    categoryName: "Thermal Printers",
    badge: "Thermal Label Printer",
    badgeColor: "bg-teal-600",
    image: "assets/images/products/ps-b811-1.png",
    images: [
      "assets/images/products/ps-b811-1.png",
      "assets/images/products/ps-b811-2.png"
    ],
    shortDesc: "PRINTING METHOD: DIRECT THERMAL · PRINT SPEED: 150MM/S · INTERFACE: USB · PRINT WIDTH: 20-108MM",
    highlights: [
      "PRINTING METHOD - DIRECT THERMAL",
      "PRINT SPEED - 150MM/S · INTERFACE - USB",
      "PRINT WIDTH - 20-108MM"
    ],
    specs: {
      "Model": "PS-B811 (Thermal Label Printer)",
      "PRINTING METHOD": "DIRECT THERMAL",
      "PRINT SPEED": "150MM/S",
      "INTERFACE": "USB",
      "PRINT WIDTH": "20-108MM"
    }
  },
  // 7. PS-405 (Cash Drawer)
  {
    id: "ps-405-drawer",
    name: "PS-405 (Cash Drawer)",
    brand: "POSsible",
    model: "PS-405",
    category: "drawers",
    categoryName: "Cash Drawers",
    badge: "5 Bill / 4 Coin",
    badgeColor: "bg-[#0b1330]",
    image: "assets/images/products/ps-405-1.png?v=20261028_12",
    images: [
      "assets/images/products/ps-405-1.png?v=20261028_12",
      "assets/images/products/ps-405-2.png"
    ],
    shortDesc: "42CM(W) X 10CM(H) X 40.5CM(D) · 5 SLOT FOR PAPER MONEY · 4 SLOT FOR COIN",
    highlights: [
      "42CM(W) X 10CM(H) X 40.5CM(D)",
      "5 SLOT FOR PAPER MONEY",
      "4 SLOT FOR COIN"
    ],
    specs: {
      "Model": "PS-405 (Cash Drawer)",
      "Dimensions": "42CM(W) X 10CM(H) X 40.5CM(D)",
      "Paper Money": "5 SLOT FOR PAPER MONEY",
      "Coin": "4 SLOT FOR COIN"
    }
  },
  // 8. PS-335 (Cash Drawer)
  {
    id: "ps-335-drawer",
    name: "PS-335 (Cash Drawer)",
    brand: "POSsible",
    model: "PS-335",
    category: "drawers",
    categoryName: "Cash Drawers",
    badge: "4 Bill / 4 Coin",
    badgeColor: "bg-slate-700",
    image: "assets/images/products/ps-335-1.png?v=20261028_12",
    images: [
      "assets/images/products/ps-335-1.png?v=20261028_12",
      "assets/images/products/ps-335-2.png"
    ],
    shortDesc: "31(W) X 30(D) X 10(H)CM · 4 SLOT FOR PAPER MONEY · 4 SLOT FOR COIN",
    highlights: [
      "31(W) X 30(D) X 10(H)CM",
      "4 SLOT FOR PAPER MONEY",
      "4 SLOT FOR COIN"
    ],
    specs: {
      "Model": "PS-335 (Cash Drawer)",
      "Dimensions": "31(W) X 30(D) X 10(H)CM",
      "Paper Money": "4 SLOT FOR PAPER MONEY",
      "Coin": "4 SLOT FOR COIN"
    }
  },
  // 9. PS-1501CH (Barcode Scanner)
  {
    id: "ps-1501ch-scanner",
    name: "PS-1501CH (Barcode Scanner)",
    brand: "POSsible",
    model: "PS-1501CH",
    category: "scanners",
    categoryName: "Barcode & QR Scanners",
    badge: "USB · 2.4G · Bluetooth",
    badgeColor: "bg-teal-600",
    image: "assets/images/products/ps-1501ch-1.png",
    images: [
      "assets/images/products/ps-1501ch-1.png",
      "assets/images/products/ps-1501ch-3.png"
    ],
    shortDesc: "Light Source: Red LED aiming+white LED illumination · Barcode: 1D & 2D · Interface: USB; 2.4G; Bluetooth",
    highlights: [
      "Light Source - Red LED aiming+white LED illumination",
      "Barcode - 1D & 2D",
      "Interface - USB; 2.4G; Bluetooth"
    ],
    specs: {
      "Model": "PS-1501CH (Barcode Scanner)",
      "Light Source": "Red LED aiming+white LED illumination",
      "Barcode": "1D & 2D",
      "Interface": "USB; 2.4G; Bluetooth"
    }
  },
  // 10. PS-8801D (Desktop Scanner)
  {
    id: "ps-8801d-scanner",
    name: "PS-8801D (Desktop Scanner)",
    brand: "POSsible",
    model: "PS-8801D",
    category: "scanners",
    categoryName: "Barcode & QR Scanners",
    badge: "Desktop 1D/2D Scanner",
    badgeColor: "bg-emerald-600",
    image: "assets/images/products/ps-8801d-1.png?v=20261028_12",
    images: [
      "assets/images/products/ps-8801d-1.png?v=20261028_12",
      "assets/images/products/ps-8801d-3.png"
    ],
    shortDesc: "Fill light: red LED · Indicator light: green LED · Support reading 1D/2D barcode · Interface: USB",
    highlights: [
      "Light Source - Fill light: red LED · Indicator light: green LED",
      "Barcode - Support reading 1D/2D barcode",
      "Interface - USB"
    ],
    specs: {
      "Model": "PS-8801D (Desktop Scanner)",
      "Light Source": "Fill light: red LED | Indicator light: green LED",
      "Barcode": "Support reading 1D/2D barcode",
      "Interface": "USB"
    }
  }
];

// Helper to translate category name by category id
function getTranslatedCategoryName(catId, defaultName) {
  const map = {
    "featured": "cat_flagship",
    "pos-systems": "cat_pos_hardware",
    "printers": "cat_printers",
    "drawers": "cat_drawers",
    "scanners": "cat_scanners"
  };
  return t(map[catId] || "", defaultName);
}

// Helper to translate badge text
function getTranslatedBadge(badgeText) {
  if (badgeText === "Flagship Model") return t("badge_flagship", badgeText);
  return t(`badge_${badgeText}`, badgeText);
}

// Live CMS Merchants & Partners state (null = keep static HTML fallback until API loads)
let merchantsData = null;
let partnersData = null;

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function pickLocalized(obj, baseKey, fallback = "") {
  if (!obj) return fallback;
  const localized = obj[`${baseKey}_${currentLang}`];
  if (localized && String(localized).trim()) return String(localized).trim();
  const enVal = obj[`${baseKey}_en`];
  if (enVal && String(enVal).trim()) return String(enVal).trim();
  return fallback;
}

function getProductDisplayName(item) {
  return pickLocalized(item, "name", item.name || item.model || "");
}

function getProductDisplayBadge(item) {
  const cmsBadge = pickLocalized(item, "badge", "");
  if (cmsBadge) return cmsBadge;
  return getTranslatedBadge(item.badge || "");
}

function getProductDisplaySpecs(product) {
  if (Array.isArray(product.specs)) {
    return product.specs
      .map((row) => ({
        key: pickLocalized(row, "key", ""),
        val: pickLocalized(row, "val", ""),
      }))
      .filter((r) => r.key || r.val);
  }
  if (product.specs && typeof product.specs === "object") {
    return Object.entries(product.specs).map(([key, val]) => ({ key, val }));
  }
  return [];
}

function normalizeCmsProduct(row) {
  const catNames = {
    "pos-systems": "POS Hardware",
    printers: "Thermal Printers",
    drawers: "Cash Drawers",
    scanners: "Barcode & QR Scanners",
  };
  const images = Array.isArray(row.images) ? row.images.filter(Boolean) : [];
  return {
    id: row.id,
    model: row.model,
    brand: row.brand || "POSsible",
    category: row.category || "pos-systems",
    categoryName: catNames[row.category] || "POS Hardware",
    featured: Boolean(row.featured),
    badge: row.badge_en || "",
    badge_en: row.badge_en || "",
    badge_zh: row.badge_zh || "",
    badge_ms: row.badge_ms || "",
    badgeColor: row.badge_color || "bg-emerald-600",
    name: row.name_en || row.model,
    name_en: row.name_en || row.model,
    name_zh: row.name_zh || "",
    name_ms: row.name_ms || "",
    desc_en: row.desc_en || "",
    desc_zh: row.desc_zh || "",
    desc_ms: row.desc_ms || "",
    image: images[0] || "assets/images/logo-transparent.png",
    images,
    specs: Array.isArray(row.specs) ? row.specs : [],
  };
}

function applyCompanySettings(company) {
  if (!company) return;

  COMPANY_CONFIG.name = company.companyName || COMPANY_CONFIG.name;
  COMPANY_CONFIG.whatsappNumber = company.whatsappNumber || COMPANY_CONFIG.whatsappNumber;
  COMPANY_CONFIG.email = company.email || COMPANY_CONFIG.email;
  COMPANY_CONFIG.address = company.address || COMPANY_CONFIG.address;
  COMPANY_CONFIG.googleMapsUrl = company.googleMapsUrl || COMPANY_CONFIG.googleMapsUrl;
  COMPANY_CONFIG.phoneTel = company.phone1Tel || COMPANY_CONFIG.phoneTel;
  COMPANY_CONFIG.phoneDisplay = company.phone2Display
    ? `${company.phone1Display} / ${company.phone2Display}`
    : company.phone1Display || COMPANY_CONFIG.phoneDisplay;

  // Text bindings
  document.querySelectorAll("[data-company]").forEach((el) => {
    const key = el.getAttribute("data-company");
    if (company[key] !== undefined && company[key] !== null) {
      el.textContent = company[key];
    }
  });

  // Mobile short company name
  document.querySelectorAll("[data-company-short-name]").forEach((el) => {
    if (company.companyName) {
      el.textContent = company.companyName.replace(/\s*SDN\.?\s*BHD\.?/i, "").trim() || company.companyName;
    }
  });

  // Phone links
  document.querySelectorAll('[data-company-phone="1"]').forEach((a) => {
    if (company.phone1Tel) a.setAttribute("href", `tel:${company.phone1Tel}`);
    const span = a.querySelector('[data-company="phone1Display"]');
    if (span) span.textContent = company.phone1Display;
    else if (company.phone1Display) a.textContent = company.phone1Display;
  });

  const hasPhone2 = Boolean(company.phone2Display && company.phone2Display.trim());
  document.querySelectorAll('[data-company-phone="2"]').forEach((a) => {
    a.classList.toggle("hidden", !hasPhone2);
    if (hasPhone2) {
      a.setAttribute("href", `tel:${company.phone2Tel || company.phone2Display}`);
      const span = a.querySelector('[data-company="phone2Display"]');
      if (span) span.textContent = company.phone2Display;
      else a.textContent = company.phone2Display;
    }
  });
  document.querySelectorAll("[data-company-phone2-sep], [data-company-phone2-row]").forEach((el) => {
    el.classList.toggle("hidden", !hasPhone2);
  });

  // Email links
  document.querySelectorAll("[data-company-email]").forEach((a) => {
    if (company.email) {
      a.setAttribute("href", `mailto:${company.email}`);
      const span = a.querySelector('[data-company="email"]');
      if (span) span.textContent = company.email;
      else a.textContent = company.email;
    }
  });

  // Google Maps links
  document.querySelectorAll("[data-company-map]").forEach((a) => {
    if (company.googleMapsUrl) {
      a.setAttribute("href", company.googleMapsUrl);
    }
  });

  // Update all general WhatsApp links across the entire page to the primary WhatsApp number
  if (COMPANY_CONFIG.whatsappNumber) {
    document.querySelectorAll('a[href*="wa.me/"]').forEach((a) => {
      const waSlot = a.getAttribute("data-company-wa");
      if (waSlot === "1" || waSlot === "2") return;
      const href = a.getAttribute("href") || "";
      a.setAttribute("href", href.replace(/wa\.me\/\d+/, `wa.me/${COMPANY_CONFIG.whatsappNumber}`));
    });
  }

  // Dedicated WhatsApp link for Phone 1
  const phone1WaDigits = String(company.phone1Tel || company.phone1Display || "").replace(/\D/g, "");
  if (phone1WaDigits) {
    const normalizedWa1 = phone1WaDigits.startsWith("0") ? `6${phone1WaDigits}` : phone1WaDigits;
    document.querySelectorAll('[data-company-wa="1"]').forEach((a) => {
      const href = a.getAttribute("href") || "";
      a.setAttribute("href", href.replace(/wa\.me\/\d+/, `wa.me/${normalizedWa1}`));
    });
  }

  // Dedicated WhatsApp link for Phone 2
  const phone2WaDigits = String(company.phone2Tel || company.phone2Display || "").replace(/\D/g, "");
  if (phone2WaDigits) {
    const normalizedWa2 = phone2WaDigits.startsWith("0") ? `6${phone2WaDigits}` : phone2WaDigits;
    document.querySelectorAll('[data-company-wa="2"]').forEach((a) => {
      const href = a.getAttribute("href") || "";
      a.setAttribute("href", href.replace(/wa\.me\/\d+/, `wa.me/${normalizedWa2}`));
    });
  }
  setupDealerButtons();
}

function renderPartnerCards(list, containerId, isMerchant) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(list)) return;

  const badgeStyles = {
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    sky: "bg-sky-50 text-sky-700 border-sky-200",
    purple: "bg-purple-50 text-purple-700 border-purple-200",
  };
  const footerStyles = {
    emerald: { text: "text-emerald-700", dot: "bg-emerald-500" },
    blue: { text: "text-blue-700", dot: "bg-blue-500" },
    sky: { text: "text-sky-700", dot: "bg-sky-500" },
    purple: { text: "text-purple-700", dot: "bg-purple-500" },
  };

  const footerLabel = isMerchant
    ? t("clients.valued_client", "POSSIBLE Valued Client")
    : t("clients.valued_partner", "POSSIBLE Official Partner");

  container.innerHTML = list
    .map((item, idx) => {
      const accent = item.accent_color || (isMerchant ? "emerald" : "blue");
      const bCls = badgeStyles[accent] || badgeStyles.emerald;
      const fCls = footerStyles[accent] || footerStyles.emerald;
      const delayClass = `delay-${Math.min(((idx % 4) + 1) * 100, 400)}`;

      const name = escapeHtml(pickLocalized(item, "name", item.name_en || ""));
      const sub = escapeHtml(pickLocalized(item, "subtitle", ""));
      const badge = escapeHtml(pickLocalized(item, "badge", isMerchant ? "F&B Client" : "POS Partner"));
      const loc = escapeHtml(pickLocalized(item, "location", ""));
      const logoUrl = escapeHtml(item.logo_url || "");

      return `
        <div class="client-brand-card bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between reveal-init ${delayClass}">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${bCls}">
                ${badge}
              </span>
              <span class="text-xs text-slate-400 font-medium">${loc}</span>
            </div>
            <div class="h-28 w-full rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-center p-3 mb-4">
              <img src="${logoUrl}" alt="${name}" class="max-h-full max-w-full object-contain hover:scale-105 transition-transform" loading="lazy">
            </div>
            <h4 class="text-base font-extrabold text-slate-900">${name}</h4>
            <p class="text-xs text-slate-500 mt-1 font-medium">${sub}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] ${fCls.text} font-bold flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full ${fCls.dot}"></span>
            <span>${escapeHtml(footerLabel)}</span>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderMerchantsAndPartners() {
  if (Array.isArray(merchantsData)) {
    renderPartnerCards(merchantsData, "merchants-grid", true);
  }
  if (Array.isArray(partnersData)) {
    renderPartnerCards(partnersData, "partners-grid", false);
  }
  initScrollReveal();
  initSpotlightHover();
}

async function loadLiveCmsData() {
  try {
    const res = await fetch("/api/public/site-data", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !data.ok) return;

    if (data.company) {
      applyCompanySettings(data.company);
    }
    if (Array.isArray(data.products) && data.products.length > 0) {
      productsData = data.products.map(normalizeCmsProduct);
      renderProducts(currentCategory);
    }
    if (Array.isArray(data.merchants)) {
      merchantsData = data.merchants;
    }
    if (Array.isArray(data.partners)) {
      partnersData = data.partners;
    }
    if (merchantsData !== null || partnersData !== null) {
      renderMerchantsAndPartners();
    }
  } catch {
    // Gracefully stay on static fallback when running locally without Cloudflare Functions
  }
}

// Document Ready Initialization
document.addEventListener("DOMContentLoaded", () => {
  // Always keep copyright year up-to-date automatically
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setLanguage(currentLang);
  setupModals();
  setupMobileMenu();
  setupFormSubmission();
  setupDealerButtons();
  setupScrollEffects();
  setupSmoothAnchorNavigation();
  initScrollReveal();
  initHeroTiltEffect();
  initSpotlightHover();
  loadLiveCmsData();
});

// Accurate Anchor Scroll Offset for Sticky Header (Desktop & Mobile)
function setupSmoothAnchorNavigation() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      // Close mobile menu first so header height is measured accurately
      const mobileMenu = document.getElementById("mobile-menu");
      if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
      }

      if (href === "#hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const header = document.getElementById("main-header");
        const headerHeight = header ? header.getBoundingClientRect().height : 80;
        const targetY = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 4;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      }

      if (history.replaceState) {
        history.replaceState(null, "", href);
      }
    });
  });
}

// Setup Header Scroll Effect & Back-to-Top Button
function setupScrollEffects() {
  const header = document.getElementById("main-header");
  const backToTopBtn = document.getElementById("back-to-top-btn");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY || window.pageYOffset;

    // Header glass effect on scroll
    if (header) {
      if (scrollY > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    // Back to top visibility
    if (backToTopBtn) {
      if (scrollY > 300) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

// 1. Scroll-Reveal Intersection Observer System
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal-init");
  if (!targets || targets.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("reveal-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px"
  });

  targets.forEach(el => observer.observe(el));
}

// 2. Interactive 3D Tilt Parallax on Hero Showcase Stage
function initHeroTiltEffect() {
  const card = document.getElementById("hero-stage-card");
  if (!card) return;

  const inner = card.querySelector(".tilt-card-inner") || card;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -6; // Max 6 deg
    const rotateY = ((x - centerX) / centerX) * 6;  // Max 6 deg

    inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
  });

  card.addEventListener("mouseleave", () => {
    inner.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  });
}

// 3. Dynamic Spotlight Effect on Cards
function initSpotlightHover() {
  const cards = document.querySelectorAll(".hardware-card, .category-card, .client-brand-card");
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

// Render Category Filter Tabs
function renderCategoryTabs() {
  const container = document.getElementById("category-tabs-container");
  if (!container) return;

  container.innerHTML = categoriesData.map((cat) => {
    const isActive = cat.id === currentCategory;
    return `
    <button 
      data-category="${cat.id}"
      class="category-tab-btn px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 border whitespace-nowrap shrink-0 ${
        isActive 
          ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/25 scale-[1.02]" 
          : "bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50 hover:border-emerald-400"
      }"
    >
      ${t(cat.i18nKey, cat.name)}
    </button>
  `}).join("");

  const buttons = container.querySelectorAll(".category-tab-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => {
        b.classList.remove("bg-emerald-600", "text-white", "border-emerald-600", "shadow-md", "shadow-emerald-600/25", "scale-[1.02]");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200/90", "hover:bg-slate-50", "hover:border-emerald-400");
      });
      btn.classList.remove("bg-white", "text-slate-700", "border-slate-200/90", "hover:bg-slate-50", "hover:border-emerald-400");
      btn.classList.add("bg-emerald-600", "text-white", "border-emerald-600", "shadow-md", "shadow-emerald-600/25", "scale-[1.02]");

      const catId = btn.getAttribute("data-category");
      renderProducts(catId);
    });
  });
}

// Render Products Grid (NO PRICES SHOWN)
function renderProducts(categoryId = "featured") {
  currentCategory = categoryId;
  const container = document.getElementById("product-grid");
  if (!container) return;

  const filtered = (categoryId === "featured" || categoryId === "all")
    ? productsData.filter(item => item.featured)
    : productsData.filter(item => item.category === categoryId);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center text-slate-500 bg-white rounded-3xl border border-slate-200">
        <div class="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-400">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
        <p class="text-sm font-semibold">No products found in this category.</p>
        <button onclick="filterCategory('featured')" class="mt-3 text-xs font-bold text-emerald-600 hover:text-emerald-700 underline">
          ${t("cat_flagship", "Flagship Models")}
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((item, index) => {
    const imgs = item.images && item.images.length > 0 ? item.images : [item.image];
    const catLabel = getTranslatedCategoryName(item.category, item.categoryName);
    const displayName = getProductDisplayName(item);
    const badgeLabel = getProductDisplayBadge(item);
    const delayClass = `delay-${Math.min((index % 4 + 1) * 100, 400)}`;
    return `
    <div class="hardware-card reveal-init ${delayClass} bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between group">
      <div>
        <!-- Hardware Showcase Studio Background -->
        <div class="relative h-52 sm:h-56 overflow-hidden bg-gradient-to-b from-slate-50/90 via-slate-100/50 to-emerald-50/20 flex items-center justify-center p-4 border-b border-slate-100">
          <img 
            id="card-img-${escapeHtml(item.id)}"
            src="${escapeHtml(imgs[0])}" 
            alt="${escapeHtml(displayName)}" 
            class="max-h-full max-w-full object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            ${badgeLabel ? `
            <span class="${escapeHtml(item.badgeColor || 'bg-emerald-600')} text-white text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm">
              ${escapeHtml(badgeLabel)}
            </span>` : ""}
            <span class="bg-navy-900/85 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-white/10">
              ${escapeHtml(item.model)}
            </span>
          </div>

          <!-- Multi-angle Thumbnails Switcher -->
          ${imgs.length > 1 ? `
          <div class="absolute bottom-2.5 right-2.5 flex gap-1.5 bg-white/95 backdrop-blur-md px-1.5 py-1 rounded-xl border border-slate-200 shadow-sm z-10">
            ${imgs.map((imgUrl, idx) => `
              <button 
                type="button"
                onclick="switchCardImage('${escapeHtml(item.id)}', '${escapeHtml(imgUrl)}', this)"
                class="card-thumb-btn-${escapeHtml(item.id)} w-7 h-7 rounded-lg border ${idx === 0 ? 'border-emerald-500 ring-2 ring-emerald-500/30' : 'border-slate-200 opacity-60 hover:opacity-100'} bg-slate-50 p-0.5 transition overflow-hidden"
                title="View Angle ${idx + 1}"
              >
                <img src="${escapeHtml(imgUrl)}" alt="View ${idx + 1}" class="w-full h-full object-contain" />
              </button>
            `).join("")}
          </div>
          ` : ""}
        </div>

        <!-- Product Information Header -->
        <div class="p-5 pb-4">
          <div class="text-[11px] font-extrabold text-emerald-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>${escapeHtml(catLabel)}</span>
          </div>
          <h3 class="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
            ${escapeHtml(displayName)}
          </h3>
        </div>
      </div>

      <!-- Action Buttons Footer -->
      <div class="p-4 pt-0 flex items-center gap-2">
        <button 
          onclick="openSpecModal('${escapeHtml(item.id)}')"
          class="flex-1 min-w-0 py-2.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-[11px] xl:text-xs font-bold transition text-center whitespace-nowrap truncate"
        >
          ${t("btn_view_specs", "View Specs")}
        </button>
        <a 
          href="${getWhatsAppUrl('product', { name: displayName })}"
          target="_blank"
          class="flex-1 min-w-0 py-2.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[11px] xl:text-xs font-bold transition text-center flex items-center justify-center gap-1 shadow-sm btn-glow-emerald whitespace-nowrap overflow-hidden"
        >
          <svg class="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          <span class="truncate">${t("btn_quote_short", "Get a Quote")}</span>
        </a>
      </div>
    </div>
  `}).join("");

  // Re-initialize animations & effects on new product DOM
  initScrollReveal();
  initSpotlightHover();
}

// Switch image on product card when clicking thumbnail
window.switchCardImage = function(itemId, imgUrl, btnEl) {
  const imgEl = document.getElementById(`card-img-${itemId}`);
  if (imgEl) imgEl.src = imgUrl;
  const allBtns = document.querySelectorAll(`.card-thumb-btn-${itemId}`);
  allBtns.forEach(b => {
    b.classList.remove("border-emerald-500", "ring-2", "ring-emerald-500/30");
    b.classList.add("border-slate-200", "opacity-60");
  });
  if (btnEl) {
    btnEl.classList.remove("border-slate-200", "opacity-60");
    btnEl.classList.add("border-emerald-500", "ring-2", "ring-emerald-500/30");
  }
};

// Function to trigger category filter from Category cards
window.filterCategory = function(catId) {
  const tabs = document.querySelectorAll(".category-tab-btn");
  tabs.forEach(btn => {
    if (btn.getAttribute("data-category") === catId) {
      btn.click();
    }
  });
  const el = document.getElementById("products");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

// Technical Specs Modal (NO PRICES)
window.openSpecModal = function(productId) {
  const product = productsData.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("spec-modal");
  const modalContent = document.getElementById("spec-modal-content");
  if (!modal || !modalContent) return;

  const imgs = product.images && product.images.length > 0 ? product.images : [product.image];
  const catLabel = getTranslatedCategoryName(product.category, product.categoryName);
  const displayName = getProductDisplayName(product);
  const specList = getProductDisplaySpecs(product);

  let specsRows = "";
  for (const row of specList) {
    specsRows += `
      <tr>
        <td class="font-bold text-slate-800 bg-slate-50/80 w-1/3 text-xs">${escapeHtml(row.key)}</td>
        <td class="text-slate-600 w-2/3 text-xs">${escapeHtml(row.val)}</td>
      </tr>
    `;
  }

  modalContent.innerHTML = `
    <!-- Modal Header -->
    <div class="flex items-start justify-between border-b border-slate-200 pb-4 mb-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="text-[11px] font-extrabold text-emerald-600 uppercase tracking-wider">${escapeHtml(catLabel)}</span>
          <span class="text-slate-300">·</span>
          <span class="text-xs font-mono font-bold text-navy-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
            Model: ${escapeHtml(product.model)}
          </span>
        </div>
        <h3 class="text-lg sm:text-2xl font-black text-slate-900 leading-snug">${escapeHtml(displayName)}</h3>
      </div>
      <button onclick="closeSpecModal()" class="text-slate-400 hover:text-slate-700 p-2 rounded-xl hover:bg-slate-100 transition" aria-label="Close modal">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>

    <!-- Modal Body: Image Stage + Specs Table -->
    <div class="max-h-[62vh] overflow-y-auto pr-1 space-y-4">
      <!-- Hardware Views Gallery -->
      <div class="grid ${imgs.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-3">
        ${imgs.map((imgUrl, idx) => `
          <div class="bg-gradient-to-b from-slate-50 to-slate-100/70 border border-slate-200 rounded-2xl p-4 flex items-center justify-center h-44 sm:h-52">
            <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(displayName)} View ${idx + 1}" class="max-h-full max-w-full object-contain filter drop-shadow-sm hover:scale-105 transition-transform" />
          </div>
        `).join("")}
      </div>

      <!-- Specs Technical Table -->
      <div class="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div class="bg-slate-100/80 px-4 py-2 border-b border-slate-200 text-xs font-extrabold text-navy-900 flex items-center justify-between">
          <span>Technical Specifications & Hardware Parameters</span>
          <span class="font-mono text-[11px] text-slate-500">${escapeHtml(product.model)}</span>
        </div>
        <table class="w-full text-left spec-table">
          <tbody>
            ${specsRows}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Footer Controls -->
    <div class="flex flex-wrap items-center justify-between gap-3 pt-4 mt-4 border-t border-slate-100">
      <button 
        onclick="navigator.clipboard.writeText(${JSON.stringify(`Model: ${product.model} - ${displayName}`).replace(/"/g, '&quot;')}); showToast(${JSON.stringify(`Copied: ${displayName} (${product.model})`).replace(/"/g, '&quot;')});" 
        class="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition"
      >
        <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
        <span>Copy Model Info</span>
      </button>

      <div class="flex items-center gap-2">
        <button onclick="closeSpecModal()" class="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold transition">
          ${t("btn_close", "Close")}
        </button>
        <a 
          href="${getWhatsAppUrl('product', { name: displayName })}"
          target="_blank"
          class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-glow-emerald btn-glow-emerald flex items-center gap-2 transition"
        >
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          <span>${t("btn_wa_enquire_model", "WhatsApp Enquire Model")}</span>
        </a>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
};

window.closeSpecModal = function() {
  const modal = document.getElementById("spec-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
};

// Setup Dealer buttons to open WhatsApp with Dealer message
function setupDealerButtons() {
  const dealerBtns = document.querySelectorAll(".dealer-whatsapp-btn");
  dealerBtns.forEach(btn => {
    btn.setAttribute("href", getWhatsAppUrl("dealer"));
    btn.setAttribute("target", "_blank");
  });

  const generalQuoteBtns = document.querySelectorAll(".general-quote-btn");
  generalQuoteBtns.forEach(btn => {
    btn.setAttribute("href", getWhatsAppUrl("general"));
    btn.setAttribute("target", "_blank");
  });
}

// Modal and keyboard listeners
function setupModals() {
  const specModal = document.getElementById("spec-modal");
  if (specModal) {
    specModal.addEventListener("click", (e) => {
      if (e.target === specModal) closeSpecModal();
    });
  }

  // Close modal on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSpecModal();
    }
  });
}

function setupMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  const links = mobileMenu.querySelectorAll("a");
  links.forEach(l => {
    l.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });
}

// Functional WhatsApp Form Submission Flow
function setupFormSubmission() {
  const form = document.getElementById("quotation-enquiry-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]')?.value.trim() || "";
    const company = form.querySelector('[name="company"]')?.value.trim() || "";
    const phone = form.querySelector('[name="phone"]')?.value.trim() || "";
    const customerType = form.querySelector('[name="customer_type"]')?.value || "";
    const product = form.querySelector('[name="product"]')?.value || "";
    const quantity = form.querySelector('[name="quantity"]')?.value.trim() || "";
    const notes = form.querySelector('[name="notes"]')?.value.trim() || "";

    if (!name || !phone) {
      alert("Please enter your Name and Contact Number.");
      return;
    }

    const waUrl = getWhatsAppUrl("form", {
      name,
      company,
      phone,
      customerType,
      product,
      quantity,
      notes
    });

    window.open(waUrl, "_blank");
    showToast("Thank you! Opening WhatsApp to send your quotation enquiry to POSSIBLE SOLUTIONS SDN BHD.");
    form.reset();
  });
}

// Feedback Toast
function showToast(message) {
  const existing = document.getElementById("system-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "system-toast";
  toast.className = "fixed top-5 right-5 z-50 bg-[#060b1c] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-500/50 max-w-sm animate-fade-in-up";
  toast.innerHTML = `
    <div class="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
      </svg>
    </div>
    <div class="text-xs font-semibold leading-snug">${message}</div>
  `;

  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-10px)";
    toast.style.transition = "all 0.35s ease";
    setTimeout(() => toast.remove(), 350);
  }, 4000);
}
