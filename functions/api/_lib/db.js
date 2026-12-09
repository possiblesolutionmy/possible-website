/**
 * Cloudflare D1 Database Bootstrap, Seeding, and Helpers
 * Automatically initializes tables and migrates existing website content on first request.
 */

import { getAuthenticatedUser, jsonResponse } from "./auth.js";

export const DEFAULT_COMPANY_INFO = {
  companyName: "POSSIBLE SOLUTIONS SDN BHD",
  companyLegalName: "POSSIBLE SOLUTION SDN. BHD.",
  ssmNo: "202501043731 (1645139-A)",
  phone1Display: "017-503 9808",
  phone1Tel: "+60175039808",
  phone2Display: "018-270 7199",
  phone2Tel: "+60182707199",
  whatsappNumber: "60175039808",
  whatsappDisplay: "+60175039808",
  email: "possiblesolutions.my@gmail.com",
  shortLocation: "Puchong, Selangor",
  shortLocationMobile: "Puchong",
  address: "45, Jalan SP 3/1, Taman Saujana Puchong, 47100 Puchong, Selangor, Malaysia.",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=45,+Jalan+SP+3/1,+Taman+Saujana+Puchong,+47100+Puchong,+Selangor,+Malaysia"
};

export const SEED_PRODUCTS = [
  {
    id: "ps-p2-all-in-one",
    model: "PS-P2",
    brand: "POSsible",
    category: "pos-systems",
    featured: 1,
    is_active: 1,
    sort_order: 10,
    badge_color: "bg-[#0b1330]",
    name_en: "PS-P2 (All In One Window)",
    name_zh: "",
    name_ms: "",
    badge_en: "Flagship Model",
    badge_zh: "旗舰推荐机型",
    badge_ms: "Model Utama",
    desc_en: "CPU: Intel Core i5 6th Gen · Memory: 8GB · Storage: 128GB SSD · Display: 15.6\" + 11.6\" Customer Display · OS: Windows 10",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-p2-front.png?v=20261028_12",
      "assets/images/products/ps-p2-rear.png?v=20261028_12"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-P2 (All In One Window)" },
      { key_en: "CPU", val_en: "Intel Core i5 6th Gen" },
      { key_en: "Memory", val_en: "8GB" },
      { key_en: "Storage", val_en: "128GB SSD" },
      { key_en: "Display", val_en: "15.6\" + 11.6\" Customer Display" },
      { key_en: "OS", val_en: "Windows 10" }
    ]
  },
  {
    id: "ps-p3-dual-screen",
    model: "PS-P3",
    brand: "POSsible",
    category: "pos-systems",
    featured: 1,
    is_active: 1,
    sort_order: 20,
    badge_color: "bg-emerald-600",
    name_en: "PS-P3 (All in One Window)",
    name_zh: "",
    name_ms: "",
    badge_en: "Flagship Model",
    badge_zh: "旗舰推荐机型",
    badge_ms: "Model Utama",
    desc_en: "CPU: Intel Core i5 6th Gen · Memory: 8GB · Storage: 128GB SSD · Display: 15.6\" + 11.6\" Customer Display · OS: Windows 10",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-p3-front.png",
      "assets/images/products/ps-p3-rear.png"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-P3 (All in One Window)" },
      { key_en: "CPU", val_en: "Intel Core i5 6th Gen" },
      { key_en: "Memory", val_en: "8GB" },
      { key_en: "Storage", val_en: "128GB SSD" },
      { key_en: "Display", val_en: "15.6\" + 11.6\" Customer Display" },
      { key_en: "OS", val_en: "Windows 10" }
    ]
  },
  {
    id: "ps-b80-printer",
    model: "PS-B80",
    brand: "POSsible",
    category: "printers",
    featured: 1,
    is_active: 1,
    sort_order: 30,
    badge_color: "bg-blue-600",
    name_en: "PS-B80 Thermal Printer",
    name_zh: "",
    name_ms: "",
    badge_en: "Sound & Lights Alarms",
    badge_zh: "声光来单提醒",
    badge_ms: "Penggera Bunyi & Lampu",
    desc_en: "PRINTING METHOD: DIRECT THERMAL · PRINT SPEED: 160MM/S · INTERFACE: USB+LAN · FUNCTION: SOUND & LIGHTS ALARMS",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-b80-main.png",
      "assets/images/products/ps-b80-rear.png"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-B80 Thermal Printer" },
      { key_en: "PRINTING METHOD", val_en: "DIRECT THERMAL" },
      { key_en: "PRINT SPEED", val_en: "160MM/S" },
      { key_en: "INTERFACE", val_en: "USB+LAN" },
      { key_en: "FUNCTION", val_en: "SOUND & LIGHTS ALARMS" }
    ]
  },
  {
    id: "ps-b87-printer",
    model: "PS-B87",
    brand: "POSsible",
    category: "printers",
    featured: 1,
    is_active: 1,
    sort_order: 40,
    badge_color: "bg-emerald-600",
    name_en: "PS-B87 Thermal Printer",
    name_zh: "",
    name_ms: "",
    badge_en: "300MM/S High Speed",
    badge_zh: "300MM/S 极速打印",
    badge_ms: "Kelajuan Tinggi 300MM/S",
    desc_en: "PRINTING METHOD: DIRECT THERMAL · PRINT SPEED: 300MM/S · INTERFACE: USB+LAN · FUNCTION: LIGHTS ALARMS",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-b87-main.png",
      "assets/images/products/ps-b87-rear.png"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-B87 Thermal Printer" },
      { key_en: "PRINTING METHOD", val_en: "DIRECT THERMAL" },
      { key_en: "PRINT SPEED", val_en: "300MM/S" },
      { key_en: "INTERFACE", val_en: "USB+LAN" },
      { key_en: "FUNCTION", val_en: "LIGHTS ALARMS" }
    ]
  },
  {
    id: "ps-t1-monitor",
    model: "PS-T1",
    brand: "POSsible",
    category: "pos-systems",
    featured: 0,
    is_active: 1,
    sort_order: 50,
    badge_color: "bg-slate-700",
    name_en: "PS-T1 (Touch Screen Monitor)",
    name_zh: "",
    name_ms: "",
    badge_en: "Touch Screen Monitor",
    badge_zh: "15.6寸商用触控屏",
    badge_ms: "Monitor Skrin Sentuh",
    desc_en: "Display: 15.6\" Touch Screen · Resolution: 1366*768 · Interface: VGA + HDMI + USB",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-t1-front.png?v=20261028_12"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-T1 (Touch Screen Monitor)" },
      { key_en: "Display", val_en: "15.6\" Touch Screen" },
      { key_en: "Resolution", val_en: "1366*768" },
      { key_en: "Interface", val_en: "VGA + HDMI + USB" }
    ]
  },
  {
    id: "ps-b811-label",
    model: "PS-B811",
    brand: "POSsible",
    category: "printers",
    featured: 0,
    is_active: 1,
    sort_order: 60,
    badge_color: "bg-teal-600",
    name_en: "PS-B811 (Thermal Label Printer)",
    name_zh: "",
    name_ms: "",
    badge_en: "Thermal Label Printer",
    badge_zh: "热敏不干胶标签机",
    badge_ms: "Pencetak Label Terma",
    desc_en: "PRINTING METHOD: DIRECT THERMAL · PRINT SPEED: 150MM/S · INTERFACE: USB · PRINT WIDTH: 20-108MM",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-b811-1.png",
      "assets/images/products/ps-b811-2.png"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-B811 (Thermal Label Printer)" },
      { key_en: "PRINTING METHOD", val_en: "DIRECT THERMAL" },
      { key_en: "PRINT SPEED", val_en: "150MM/S" },
      { key_en: "INTERFACE", val_en: "USB" },
      { key_en: "PRINT WIDTH", val_en: "20-108MM" }
    ]
  },
  {
    id: "ps-405-drawer",
    model: "PS-405",
    brand: "POSsible",
    category: "drawers",
    featured: 0,
    is_active: 1,
    sort_order: 70,
    badge_color: "bg-[#0b1330]",
    name_en: "PS-405 (Cash Drawer)",
    name_zh: "",
    name_ms: "",
    badge_en: "5 Bill / 4 Coin",
    badge_zh: "5 纸币位 / 4 硬币位",
    badge_ms: "5 Wang Kertas / 4 Syiling",
    desc_en: "42CM(W) X 10CM(H) X 40.5CM(D) · 5 SLOT FOR PAPER MONEY · 4 SLOT FOR COIN",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-405-1.png?v=20261028_12",
      "assets/images/products/ps-405-2.png"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-405 (Cash Drawer)" },
      { key_en: "Dimensions", val_en: "42CM(W) X 10CM(H) X 40.5CM(D)" },
      { key_en: "Paper Money", val_en: "5 SLOT FOR PAPER MONEY" },
      { key_en: "Coin", val_en: "4 SLOT FOR COIN" }
    ]
  },
  {
    id: "ps-335-drawer",
    model: "PS-335",
    brand: "POSsible",
    category: "drawers",
    featured: 0,
    is_active: 1,
    sort_order: 80,
    badge_color: "bg-slate-700",
    name_en: "PS-335 (Cash Drawer)",
    name_zh: "",
    name_ms: "",
    badge_en: "4 Bill / 4 Coin",
    badge_zh: "4 纸币位 / 4 硬币位",
    badge_ms: "4 Wang Kertas / 4 Syiling",
    desc_en: "31(W) X 30(D) X 10(H)CM · 4 SLOT FOR PAPER MONEY · 4 SLOT FOR COIN",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-335-1.png?v=20261028_12",
      "assets/images/products/ps-335-2.png"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-335 (Cash Drawer)" },
      { key_en: "Dimensions", val_en: "31(W) X 30(D) X 10(H)CM" },
      { key_en: "Paper Money", val_en: "4 SLOT FOR PAPER MONEY" },
      { key_en: "Coin", val_en: "4 SLOT FOR COIN" }
    ]
  },
  {
    id: "ps-1501ch-scanner",
    model: "PS-1501CH",
    brand: "POSsible",
    category: "scanners",
    featured: 0,
    is_active: 1,
    sort_order: 90,
    badge_color: "bg-teal-600",
    name_en: "PS-1501CH (Barcode Scanner)",
    name_zh: "",
    name_ms: "",
    badge_en: "USB · 2.4G · Bluetooth",
    badge_zh: "USB · 2.4G · 蓝牙",
    badge_ms: "USB · 2.4G · Bluetooth",
    desc_en: "Light Source: Red LED aiming+white LED illumination · Barcode: 1D & 2D · Interface: USB; 2.4G; Bluetooth",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-1501ch-1.png",
      "assets/images/products/ps-1501ch-3.png"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-1501CH (Barcode Scanner)" },
      { key_en: "Light Source", val_en: "Red LED aiming+white LED illumination" },
      { key_en: "Barcode", val_en: "1D & 2D" },
      { key_en: "Interface", val_en: "USB; 2.4G; Bluetooth" }
    ]
  },
  {
    id: "ps-8801d-scanner",
    model: "PS-8801D",
    brand: "POSsible",
    category: "scanners",
    featured: 0,
    is_active: 1,
    sort_order: 100,
    badge_color: "bg-emerald-600",
    name_en: "PS-8801D (Desktop Scanner)",
    name_zh: "",
    name_ms: "",
    badge_en: "Desktop 1D/2D Scanner",
    badge_zh: "桌面式 1D/2D 扫码平台",
    badge_ms: "Pengimbas Meja 1D/2D",
    desc_en: "Fill light: red LED · Indicator light: green LED · Support reading 1D/2D barcode · Interface: USB",
    desc_zh: "",
    desc_ms: "",
    images: [
      "assets/images/products/ps-8801d-1.png?v=20261028_12",
      "assets/images/products/ps-8801d-3.png"
    ],
    specs: [
      { key_en: "Model", val_en: "PS-8801D (Desktop Scanner)" },
      { key_en: "Light Source", val_en: "Fill light: red LED | Indicator light: green LED" },
      { key_en: "Barcode", val_en: "Support reading 1D/2D barcode" },
      { key_en: "Interface", val_en: "USB" }
    ]
  }
];

export const SEED_PARTNERS = [
  // Part 1: Featured F&B & Merchant Outlets
  {
    id: "client-peranakan-place",
    type: "merchant",
    is_active: 1,
    sort_order: 10,
    logo_url: "assets/images/products/client-peranakan-place.png",
    accent_color: "emerald",
    name_en: "Peranakan Place",
    name_zh: "Peranakan Place",
    name_ms: "Peranakan Place",
    subtitle_en: "Authentic Nyonya Cuisine",
    subtitle_zh: "正宗娘惹料理",
    subtitle_ms: "Masakan Nyonya Asli",
    badge_en: "F&B Client",
    badge_zh: "餐饮客户",
    badge_ms: "Pelanggan F&B",
    location_en: "Malaysia",
    location_zh: "马来西亚",
    location_ms: "Malaysia"
  },
  {
    id: "client-kafei-dian",
    type: "merchant",
    is_active: 1,
    sort_order: 20,
    logo_url: "assets/images/products/client-kafei-dian.png",
    accent_color: "emerald",
    name_en: "源昌隆咖啡店",
    name_zh: "源昌隆咖啡店",
    name_ms: "源昌隆咖啡店",
    subtitle_en: "Kafei Dian (Since 1931)",
    subtitle_zh: "百年历史咖啡店 (始于1931)",
    subtitle_ms: "Kafei Dian (Sejak 1931)",
    badge_en: "Heritage Cafe",
    badge_zh: "百年老字号",
    badge_ms: "Kafe Warisan",
    location_en: "Kuala Lumpur",
    location_zh: "吉隆坡",
    location_ms: "Kuala Lumpur"
  },
  {
    id: "client-heritage-kopitiam",
    type: "merchant",
    is_active: 1,
    sort_order: 30,
    logo_url: "assets/images/products/client-heritage-kopitiam.png",
    accent_color: "emerald",
    name_en: "大马茶室",
    name_zh: "大马茶室",
    name_ms: "大马茶室",
    subtitle_en: "Heritage Kopitiam",
    subtitle_zh: "传统南洋茶室",
    subtitle_ms: "Kopitiam Warisan",
    badge_en: "Local Kopitiam",
    badge_zh: "特色茶室",
    badge_ms: "Kopitiam Tempatan",
    location_en: "Selangor",
    location_zh: "雪兰莪",
    location_ms: "Selangor"
  },
  {
    id: "client-nyonya-delights",
    type: "merchant",
    is_active: 1,
    sort_order: 40,
    logo_url: "assets/images/products/client-nyonya-delights.png",
    accent_color: "emerald",
    name_en: "Nyonya Delights",
    name_zh: "Nyonya Delights",
    name_ms: "Nyonya Delights",
    subtitle_en: "Traditional Nyonya Delicacies & Cafe",
    subtitle_zh: "传统娘惹糕点与咖啡馆",
    subtitle_ms: "Kuih Nyonya & Kafe",
    badge_en: "F&B Specialty",
    badge_zh: "特色餐饮",
    badge_ms: "Pakar F&B",
    location_en: "Klang Valley",
    location_zh: "巴生谷",
    location_ms: "Lembah Klang"
  },
  // Part 2: POS Software & System Partners
  {
    id: "partner-rj-vision",
    type: "partner",
    is_active: 1,
    sort_order: 10,
    logo_url: "assets/images/products/partner-rj-vision.png?v=20261028_12",
    accent_color: "blue",
    name_en: "RJ Vision Solution",
    name_zh: "RJ Vision Solution",
    name_ms: "RJ Vision Solution",
    subtitle_en: "POS Software & Retail Systems",
    subtitle_zh: "POS 软件与零售系统",
    subtitle_ms: "Perisian POS & Sistem Runcit",
    badge_en: "POS Partner",
    badge_zh: "POS 伙伴",
    badge_ms: "Rakan POS",
    location_en: "Technology",
    location_zh: "科技公司",
    location_ms: "Teknologi"
  },
  {
    id: "partner-deepsky",
    type: "partner",
    is_active: 1,
    sort_order: 20,
    logo_url: "assets/images/products/partner-deepsky.png?v=20261028_5",
    accent_color: "sky",
    name_en: "Deepsky",
    name_zh: "Deepsky",
    name_ms: "Deepsky",
    subtitle_en: "Cloud POS & Smart Ordering",
    subtitle_zh: "云端 POS 与智能点餐",
    subtitle_ms: "POS Awan & Pesanan Pintar",
    badge_en: "Cloud POS",
    badge_zh: "云端 POS",
    badge_ms: "POS Awan",
    location_en: "Technology",
    location_zh: "科技公司",
    location_ms: "Teknologi"
  },
  {
    id: "partner-syncore",
    type: "partner",
    is_active: 1,
    sort_order: 30,
    logo_url: "assets/images/products/partner-syncore.png?v=20261028_5",
    accent_color: "blue",
    name_en: "Syncore Technologies",
    name_zh: "Syncore Technologies",
    name_ms: "Syncore Technologies",
    subtitle_en: "Syncore Technologies Sdn Bhd",
    subtitle_zh: "Syncore Technologies Sdn Bhd",
    subtitle_ms: "Syncore Technologies Sdn Bhd",
    badge_en: "Enterprise Partner",
    badge_zh: "企业伙伴",
    badge_ms: "Rakan Korporat",
    location_en: "Enterprise",
    location_zh: "企业方案",
    location_ms: "Korporat"
  },
  {
    id: "partner-al-pos",
    type: "partner",
    is_active: 1,
    sort_order: 40,
    logo_url: "assets/images/products/partner-al-pos.png?v=20261028_5",
    accent_color: "purple",
    name_en: "A&L All in One POS",
    name_zh: "A&L All in One POS",
    name_ms: "A&L All in One POS",
    subtitle_en: "A&L All in One POS Solutions",
    subtitle_zh: "A&L All in One POS Solutions",
    subtitle_ms: "A&L All in One POS Solutions",
    badge_en: "POS Solutions",
    badge_zh: "POS 方案",
    badge_ms: "Solusi POS",
    location_en: "Solutions",
    location_zh: "系统方案",
    location_ms: "Solusi"
  }
];

let initializedInIsolate = false;

export async function ensureDatabase(db) {
  if (!db) {
    throw new Error("D1 database binding 'DB' is not configured in Cloudflare Pages.");
  }
  if (initializedInIsolate) return;

  // Quick check if already seeded
  try {
    const existing = await db
      .prepare("SELECT value FROM site_settings WHERE key = 'seeded_v1'")
      .first();
    if (existing && existing.value === "1") {
      initializedInIsolate = true;
      return;
    }
  } catch {
    // Tables do not exist yet; proceed to create schema
  }

  const schemaStatements = [
    db.prepare(`CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      model TEXT NOT NULL,
      brand TEXT DEFAULT 'POSsible',
      category TEXT NOT NULL,
      featured INTEGER DEFAULT 0,
      is_active INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0,
      badge_color TEXT DEFAULT 'bg-emerald-600',
      name_en TEXT NOT NULL,
      name_zh TEXT DEFAULT '',
      name_ms TEXT DEFAULT '',
      badge_en TEXT DEFAULT '',
      badge_zh TEXT DEFAULT '',
      badge_ms TEXT DEFAULT '',
      desc_en TEXT DEFAULT '',
      desc_zh TEXT DEFAULT '',
      desc_ms TEXT DEFAULT '',
      images_json TEXT DEFAULT '[]',
      specs_json TEXT DEFAULT '[]',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS partners (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      is_active INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0,
      logo_url TEXT NOT NULL,
      accent_color TEXT DEFAULT 'emerald',
      name_en TEXT NOT NULL,
      name_zh TEXT DEFAULT '',
      name_ms TEXT DEFAULT '',
      subtitle_en TEXT DEFAULT '',
      subtitle_zh TEXT DEFAULT '',
      subtitle_ms TEXT DEFAULT '',
      badge_en TEXT DEFAULT '',
      badge_zh TEXT DEFAULT '',
      badge_ms TEXT DEFAULT '',
      location_en TEXT DEFAULT '',
      location_zh TEXT DEFAULT '',
      location_ms TEXT DEFAULT '',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`)
  ];

  await db.batch(schemaStatements);

  // Seed initial company info, products, and partners only once
  const seeded = await db
    .prepare("SELECT value FROM site_settings WHERE key = 'seeded_v1'")
    .first();

  if (!seeded) {
    const seedStatements = [];

    seedStatements.push(
      db.prepare("INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)")
        .bind("company_info", JSON.stringify(DEFAULT_COMPANY_INFO))
    );

    const randomSecretBytes = new Uint8Array(32);
    crypto.getRandomValues(randomSecretBytes);
    const randomSecret = Array.from(randomSecretBytes, (b) => b.toString(16).padStart(2, "0")).join("");
    seedStatements.push(
      db.prepare("INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)")
        .bind("session_secret", randomSecret)
    );

    for (const p of SEED_PRODUCTS) {
      seedStatements.push(
        db.prepare(`INSERT OR IGNORE INTO products (
          id, model, brand, category, featured, is_active, sort_order, badge_color,
          name_en, name_zh, name_ms, badge_en, badge_zh, badge_ms,
          desc_en, desc_zh, desc_ms, images_json, specs_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .bind(
            p.id, p.model, p.brand, p.category, p.featured, p.is_active, p.sort_order, p.badge_color,
            p.name_en, p.name_zh, p.name_ms, p.badge_en, p.badge_zh, p.badge_ms,
            p.desc_en, p.desc_zh, p.desc_ms, JSON.stringify(p.images), JSON.stringify(p.specs)
          )
      );
    }

    for (const m of SEED_PARTNERS) {
      seedStatements.push(
        db.prepare(`INSERT OR IGNORE INTO partners (
          id, type, is_active, sort_order, logo_url, accent_color,
          name_en, name_zh, name_ms, subtitle_en, subtitle_zh, subtitle_ms,
          badge_en, badge_zh, badge_ms, location_en, location_zh, location_ms
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .bind(
            m.id, m.type, m.is_active, m.sort_order, m.logo_url, m.accent_color,
            m.name_en, m.name_zh, m.name_ms, m.subtitle_en, m.subtitle_zh, m.subtitle_ms,
            m.badge_en, m.badge_zh, m.badge_ms, m.location_en, m.location_zh, m.location_ms
          )
      );
    }

    seedStatements.push(
      db.prepare("INSERT OR REPLACE INTO site_settings (key, value) VALUES ('seeded_v1', '1')")
    );

    await db.batch(seedStatements);
  }

  initializedInIsolate = true;
}

export async function getSessionSecret(env) {
  if (env.SESSION_SECRET) return env.SESSION_SECRET;
  const row = await env.DB.prepare("SELECT value FROM site_settings WHERE key = 'session_secret'").first();
  if (row && row.value) return row.value;

  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const generated = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  await env.DB.prepare("INSERT OR REPLACE INTO site_settings (key, value) VALUES ('session_secret', ?)")
    .bind(generated)
    .run();
  return generated;
}

export async function requireAdmin(request, env) {
  if (!env.DB) {
    return { error: jsonResponse({ ok: false, error: "D1 database binding 'DB' is missing." }, 503) };
  }
  await ensureDatabase(env.DB);
  const secret = await getSessionSecret(env);
  const user = await getAuthenticatedUser(request, env, secret);
  if (!user || !user.username) {
    return { error: jsonResponse({ ok: false, error: "Unauthorized. Please log in." }, 401) };
  }
  return { user };
}

export function formatProductRow(row) {
  let images = [];
  let specs = [];
  try { images = JSON.parse(row.images_json || "[]"); } catch { images = []; }
  try { specs = JSON.parse(row.specs_json || "[]"); } catch { specs = []; }

  return {
    id: row.id,
    model: row.model,
    brand: row.brand || "POSsible",
    category: row.category,
    featured: Boolean(row.featured),
    is_active: Boolean(row.is_active),
    sort_order: Number(row.sort_order || 0),
    badge_color: row.badge_color || "bg-emerald-600",
    name_en: row.name_en || "",
    name_zh: row.name_zh || "",
    name_ms: row.name_ms || "",
    badge_en: row.badge_en || "",
    badge_zh: row.badge_zh || "",
    badge_ms: row.badge_ms || "",
    desc_en: row.desc_en || "",
    desc_zh: row.desc_zh || "",
    desc_ms: row.desc_ms || "",
    images,
    specs
  };
}

export function formatPartnerRow(row) {
  return {
    id: row.id,
    type: row.type,
    is_active: Boolean(row.is_active),
    sort_order: Number(row.sort_order || 0),
    logo_url: row.logo_url || "",
    accent_color: row.accent_color || (row.type === "merchant" ? "emerald" : "blue"),
    name_en: row.name_en || "",
    name_zh: row.name_zh || "",
    name_ms: row.name_ms || "",
    subtitle_en: row.subtitle_en || "",
    subtitle_zh: row.subtitle_zh || "",
    subtitle_ms: row.subtitle_ms || "",
    badge_en: row.badge_en || "",
    badge_zh: row.badge_zh || "",
    badge_ms: row.badge_ms || "",
    location_en: row.location_en || "",
    location_zh: row.location_zh || "",
    location_ms: row.location_ms || ""
  };
}
