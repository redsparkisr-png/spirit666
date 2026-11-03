// Insert new listing (2026-11-03): Kedma 2 semi-detached, Mul HaYekev.
// Source: Desktop\נכסים\בטיפול\קדמה אבי (owner's English text in details.txt +
// 13 AI-polished photos "PRINT_LOOK_EXACT"). Deduplicated: dropped 229799 (near-
// duplicate of 229793, same living-room angle) and 229829 (near-duplicate of
// 229824, same kitchen angle). View photos checked for invented sea lines — none;
// horizons show hills/valley north toward Haifa, matching the owner's text.
// User confirmed: semi-detached, private garden. Price ₪4.5M. Lot size unknown.
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
function loadEnv() {
  const text = readFileSync(resolve(__dirname, "../.env.local"), "utf8");
  for (const line of text.split("\n")) {
    const m = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
}
loadEnv();
const sb = createClient(process.env.NEW_SUPABASE_URL, process.env.NEW_SUPABASE_SERVICE_ROLE_KEY);

const BUCKET = "images";

async function uploadImages(dir, orderedNames, tag) {
  const urls = [];
  for (let i = 0; i < orderedNames.length; i++) {
    const file = readFileSync(join(dir, orderedNames[i]));
    const path = `properties/${Date.now()}-${tag}-${String(i + 1).padStart(2, "0")}.jpg`;
    const { error } = await sb.storage.from(BUCKET).upload(path, file, { contentType: "image/jpeg", upsert: false });
    if (error) throw new Error(`upload ${orderedNames[i]}: ${error.message}`);
    const { data } = sb.storage.from(BUCKET).getPublicUrl(path);
    urls.push(data.publicUrl);
    console.log(`  uploaded ${i + 1}/${orderedNames.length}: ${orderedNames[i]}`);
  }
  return urls;
}

const DIR = "C:\\Users\\Redbo\\Desktop\\נכסים\\בטיפול\\קדמה אבי\\Spirit_Kedma2_PRINT_LOOK_EXACT_13";
const ORDER = [
  "229802_PRINT_LOOK_EXACT.jpg", // hero — living room + kitchen island, wide windows to the view
  "229850_PRINT_LOOK_EXACT.jpg", // terrace with seating, open view north
  "229793_PRINT_LOOK_EXACT.jpg", // living room, TV wall, kitchen
  "229808_PRINT_LOOK_EXACT.jpg", // living room, sofa corner
  "229886_PRINT_LOOK_EXACT.jpg", // living room toward dining + kitchen
  "229824_PRINT_LOOK_EXACT.jpg", // kitchen + dining bench, window view
  "229853_PRINT_LOOK_EXACT.jpg", // entrance hall + dining area
  "229822_PRINT_LOOK_EXACT.jpg", // primary bedroom with balcony door
  "229874_PRINT_LOOK_EXACT.jpg", // side terrace path with pergola
  "229879_PRINT_LOOK_EXACT.jpg", // terrace pergola and view
  "229868_PRINT_LOOK_EXACT.jpg", // private garden, deck + lawn (portrait — last)
];

const FULL_EN = `A family home with real space, natural light and wide open views.

For sale in exclusive representation in Mul HaYekev, one of Zichron Yaakov's sought-after residential neighborhoods: a beautifully renovated semi-detached home of approximately 180 sqm built, with 6.5 rooms and a layout designed for comfortable family living.

The entrance level is the heart of the home — a bright living area, a spacious kitchen with a central island, a dining area, a pantry, a guest WC and an additional room. Large windows bring natural light in throughout, framing the open landscape outside.

Upstairs, a generous primary suite with a private bathroom and walk-in closet, together with two additional bedrooms and another full bathroom.

The lower level adds a Mamad (safe room), a further room and a WC — real flexibility for a home office, a guest room, a playroom or a private space for older children.

Outside, the terrace opens to broad views stretching toward Haifa, and a private garden with a wooden deck and lawn completes the family picture. Two private parking spaces, a quiet residential setting and flexible move-in timing round out the package.

All details and measurements are approximate and subject to verification.`;

const FULL_HE = `בית משפחתי עם מרחב אמיתי, הרבה אור ונוף פתוח.

למכירה בבלעדיות בשכונת מול היקב המבוקשת בזכרון יעקב: בית דו-משפחתי משופץ ומטופח של כ-180 מ"ר בנוי, 6.5 חדרים, בתכנון שנבנה בדיוק לחיי משפחה נוחים.

קומת הכניסה היא לב הבית — סלון מואר, מטבח מרווח עם אי מרכזי, פינת אוכל, מזווה, שירותי אורחים וחדר נוסף. חלונות גדולים מכניסים אור טבעי לכל הבית ופותחים אותו אל הנוף.

בקומה העליונה: סוויטת הורים מרווחת עם חדר רחצה צמוד וחדר ארונות, ולצידה שני חדרי שינה נוספים וחדר רחצה מלא.

בקומה התחתונה: ממ"ד, חדר נוסף ושירותים — גמישות אמיתית לחדר עבודה, חדר אורחים, חדר משחקים או מרחב פרטי לילדים הגדולים.

בחוץ, המרפסת נפתחת לנוף רחב עד חיפה, וגינה פרטית עם דק עץ ודשא משלימה את התמונה המשפחתית. 2 חניות פרטיות, סביבת מגורים שקטה וגמישות במועד הכניסה.

מה מחכה כאן:
• 6.5 חדרים
• כ-180 מ"ר בנוי
• משופץ ברמה גבוהה
• סוויטת הורים עם חדר ארונות
• ממ"ד
• מרפסת עם נוף פתוח לכיוון חיפה
• גינה פרטית
• 2 חניות פרטיות
• גמישות בכניסה

כל הפרטים והמידות משוערים ובכפוף לבדיקה.`;

const P = {
  title: "Renovated Semi-Detached Family Home with Open Views in Mul HaYekev | 6.5 Rooms",
  slug: "renovated-semi-detached-open-views-mul-hayekev-zichron-yaakov",
  location: "Zichron Yaakov",
  neighborhood_note: "Mul HaYekev, Zichron Yaakov – Quiet Residential Setting with Open Views",
  property_type: "Semi-Detached",
  tags: [],
  price_label: "4.500.000 ₪",
  price_number: 4.5,
  currency: "ILS",
  price_status: "For Sale",
  property_status: "Active",
  bedrooms: null, // 6.5 rooms — not a whole number, room count lives in the title instead
  bathrooms: null,
  built_sqm: 180,
  lot_sqm: null,
  parking: "2 private parking spaces",
  mamad: true,
  storage: null,
  featured: false,
  priority_order: 22,
  short_description:
    "Beautifully renovated semi-detached home of approximately 180 sqm in Mul HaYekev, Zichron Yaakov — 6.5 rooms across three levels, a primary suite with walk-in closet, a Mamad, a terrace with broad views toward Haifa, a private garden and 2 private parking spaces. Flexible move-in.",
  full_description: FULL_EN,
  title_he: "בית דו-משפחתי משופץ עם נוף פתוח בשכונת מול היקב | 6.5 חדרים",
  short_description_he:
    "בית דו-משפחתי משופץ ומטופח של כ-180 מ\"ר בשכונת מול היקב בזכרון יעקב — 6.5 חדרים בשלושה מפלסים, סוויטת הורים עם חדר ארונות, ממ\"ד, מרפסת עם נוף רחב לכיוון חיפה, גינה פרטית ו-2 חניות פרטיות. גמישות בכניסה.",
  full_description_he: FULL_HE,
  parking_he: "2 חניות פרטיות",
  neighborhood_note_he: "מול היקב, זכרון יעקב – סביבת מגורים שקטה עם נוף פתוח",
};

console.log("Uploading Kedma 2 images...");
P.images = await uploadImages(DIR, ORDER, "kedma-2");

const { error } = await sb.from("properties_available").insert(P);
if (error) { console.error(`INSERT FAILED (${P.slug}): ${error.message}`); process.exit(1); }
console.log(`INSERTED: ${P.slug} (${P.images.length} images)`);
