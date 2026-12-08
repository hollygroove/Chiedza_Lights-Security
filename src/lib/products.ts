export const CATEGORIES = [
  "Safes & CCTV",
  "Access & tactical",
  "Personal defence",
  "Security Lighting",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  popular: boolean;
};

const CDN = "https://vibe.filesafe.space/1796757947080027040/assets/";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function item(
  name: string,
  category: Category,
  price: number,
  description: string,
  file: string,
  popular = false,
): Product {
  return { id: slug(name), name, category, price, description, image: CDN + file, popular };
}

export const products: Product[] = [
  item(
    "Digital Safe, Small",
    "Safes & CCTV",
    35,
    "A small keypad safe made for the essentials: passports, cash, spare keys and small valuables.",
    "f0a35513-cc79-417a-8ae5-874250e165b4.png",
    true,
  ),
  item(
    "Walkie Talkies",
    "Access & tactical",
    50,
    "Reliable two-way Baofeng radios that let you talk instantly over distance, with no call charges and no mobile network needed.",
    "abe70927-8288-4518-835c-7859bedd5aaf.png",
  ),
  item(
    "Tasergun",
    "Personal defence",
    50,
    "A 5-metre personal defence stun gun that delivers an incapacitating shock to stop an attacker and give you time to escape.",
    "9b25258b-9abf-462b-b88f-5248534b2cfa.png",
    true,
  ),
  item(
    "Search Light W5123",
    "Security Lighting",
    45,
    "A standard, dependable searchlight built for everyday use, offering bright, steady illumination when you need it.",
    "69f2da78-552e-4acc-aab6-f4fa382fc3ed.png",
  ),
  item(
    "Type 288",
    "Personal defence",
    15,
    "Compact and easy to carry. A simple-to-operate model in our Type series. Contact us for full specifications.",
    "f3aecd17-bc40-4480-ba6a-7ab8225607b4.png",
    true,
  ),
  item(
    "Type 1188",
    "Personal defence",
    35,
    "A durable on-contact electric shocker in our Type series, built for simple operation and dependable everyday use.",
    "f1b89e8c-25e4-43c9-aace-6b4193912a95.png",
  ),
  item(
    "Type 1201",
    "Personal defence",
    20,
    "An on-contact electric shocker in our Type series, combining a practical design with straightforward daily use.",
    "a48ee792-3881-4f43-a0f3-ec03dac35a0c.png",
    true,
  ),
  item(
    "Type 800",
    "Personal defence",
    10,
    "An on-contact electric shocker from our Type series. Durable construction and simple handling for regular use.",
    "7b06603c-7619-4f32-b958-d5e3e98883f5.png",
  ),
  item(
    "Type 809",
    "Personal defence",
    25,
    "Companion to the Type 800, the Type 809 is an on-contact electric shocker built for practical, dependable use.",
    "8eecd931-1d4e-444a-bfae-fdecb300189f.png",
  ),
  item(
    "Type 928",
    "Personal defence",
    20,
    "An on-contact electric shocker in our Type series, built for consistent performance and easy handling.",
    "cf44ebc0-f412-4842-b669-6bf4f165e91e.png",
  ),
  item(
    "HY-X10",
    "Personal defence",
    25,
    "A robust step-up in the Type X series. The HY-X10 delivers premium build quality and extra durability.",
    "9ac78c53-d833-429f-bf97-a9ebde8f46e8.png",
    true,
  ),
  item(
    "HY-X8",
    "Personal defence",
    20,
    "A lighter, more compact model in our Type X series. Easy to carry for reliable daily use.",
    "c88575c5-0a4f-49b0-9314-4bbde876a44e.png",
  ),
  item(
    "Book Safe",
    "Safes & CCTV",
    25,
    "Hide your valuables in plain sight. A hollow book that looks like part of your shelf but doubles as a hidden storage compartment.",
    "bbe0621c-e83e-4f94-8064-e233730a6e72.png",
    true,
  ),
  item(
    "Digital Safe, Large",
    "Safes & CCTV",
    70,
    "Big-capacity protection with electronic keypad entry, giving you fast, keyless access to valuables.",
    "e616e067-24f0-4717-83d6-a2f401e99f5f.png",
  ),
  item(
    "Digital Safe, Medium",
    "Safes & CCTV",
    55,
    "Medium digital safe with key-free keypad entry, sized for small electronics, passports, documents and cash.",
    "04c6ddeb-8c72-4445-b631-fe3d398120c5.png",
    true,
  ),
  item(
    "Cash Box, Large",
    "Safes & CCTV",
    25,
    "Plenty of room for your takings. A spacious lockable cash box for cash, receipts and important papers.",
    "e94d2170-f7f2-467f-8c4c-e06bdae773ae.png",
  ),
  item(
    "Cash Box, Medium",
    "Safes & CCTV",
    20,
    "A medium lockable cash box for keeping cash, receipts and important papers organised and secure.",
    "8591e699-7979-49e3-a33f-a48195aa8dd6.png",
    true,
  ),
  item(
    "Cash Drawer",
    "Safes & CCTV",
    50,
    "Built for fast-paced retail and hospitality environments, this heavy-duty steel cash drawer keeps currency secure and organised.",
    "344f3897-b09c-44f9-b163-5394187ef340.png",
  ),
  item(
    "Deep King W5210",
    "Security Lighting",
    35,
    "Multiple lighting modes and a durable, weather-resistant housing built for camping, night fishing and emergency use.",
    "41c4c24d-f262-435f-b8af-9293ccf6ca18.png",
  ),
  item(
    "Weidasi WD576",
    "Security Lighting",
    25,
    "Built-in rechargeable battery that charges from mains or solar panel. Waterproof, doubles as a powerbank, and lights up to 400 m.",
    "ff137590-74dc-4ce1-87b4-3540b63cc083.png",
  ),
  item(
    "Slite Power",
    "Security Lighting",
    25,
    "Telescopic zoom with rechargeable batteries and 3 lighting modes. Waterproof and shockproof, with an adjustable hand strap.",
    "57a66c00-b959-4539-bf0a-8a5662abcd09.png",
  ),
  item(
    "Solar Camera",
    "Safes & CCTV",
    80,
    "Solar-powered surveillance day and night. Smart motion detection, 360° coverage, two-way audio, night vision and waterproof protection.",
    "b400b2e2-cc48-4b19-a9c4-44a405b23679.png",
  ),
  item(
    "Magneto",
    "Security Lighting",
    35,
    "Built-in rechargeable battery that charges from mains or solar. Doubles as a powerbank, with 3 lighting modes and up to 60 hours of continuous light.",
    "ab4bce71-3fc4-45d5-a579-e2b653b2efa4.png",
    true,
  ),
  item(
    "Solar Alarm Lamp",
    "Safes & CCTV",
    20,
    "Built-in rechargeable battery that charges from solar or mains. 5–8 m sensing distance, 125° sensor angle, waterproof, 129 dB siren and flashing light.",
    "59edd5dd-a74d-4f4f-aac6-d238a0a306ec.png",
  ),
  item(
    "GPS Car Tracker",
    "Access & tactical",
    60,
    "Track your vehicle every 60 seconds, with smart geofencing alerts, trip reports and up to 2 weeks of battery life.",
    "e90918bc-f2a0-4af5-8612-8282e5af9ce8.png",
    true,
  ),
  item(
    "Hand Cuffs",
    "Access & tactical",
    12,
    "Strong, secure restraints with a reliable locking mechanism. Durable metal build for dependable use by security personnel.",
    "6c483868-12ef-4780-bc79-6d2424f8fab9.png",
    true,
  ),
  item(
    "Pepper Spray",
    "Access & tactical",
    8,
    "Compact, portable pepper spray with a 2–3 m range for personal safety. Available in 60 ml and 110 ml sizes.",
    "42201ef4-39d7-44c1-915d-bfe760fde43a.png",
    true,
  ),
  item(
    "Tactical Gloves",
    "Access & tactical",
    15,
    "Light, flexible short-cuff tactical gloves with a snug fit and good dexterity for handling tools and equipment.",
    "f92daba3-fa84-4b68-8568-5c6e9b141d27.png",
    true,
  ),
  item(
    "Button Stick",
    "Access & tactical",
    7,
    "A small personal safety accessory that fits easily in a pocket or bag for everyday carry.",
    "b3e640d9-59a9-4f80-b7fa-e2d8645d11ae.png",
  ),
  item(
    "Retay Mod92 - Blank Gun",
    "Personal defence",
    250,
    "Full-size Retay Mod92 blank gun with a 12-round magazine, comfortable grip and reliable handling for training or deterrence.",
    "900a9740-634a-4d56-93f2-d5e8e73012ca.png",
  ),
  item(
    "Retay F29 - Blank Gun",
    "Access & tactical",
    200,
    "Retay F29 blank gun with a 7-round magazine and classic full-size pistol design for reliable training or deterrence.",
    "900a9740-634a-4d56-93f2-d5e8e73012ca.png",
  ),
  item(
    "Tactical Helmet",
    "Access & tactical",
    35,
    "Matte black tactical helmet with NVG mount, side rail flashlight, Velcro patches and tan chin strap for modular gear.",
    "18b3c412-7d9a-469e-8c98-4ad0ebf5c4d7.png",
  ),
  item(
    "Gas Mask",
    "Access & tactical",
    25,
    "Full-face tactical gas mask with an impact-resistant visor, dual particulate filter canisters and adjustable straps.",
    "9dd0f6d2-4340-4b57-81f3-ffe7cebcd736.png",
  ),
  item(
    "Webbing Belt",
    "Access & tactical",
    5,
    "Heavy-duty tactical nylon webbing belt with a quick-release metal buckle and adjustable fit for holsters and gear.",
    "474f4dbe-9e64-454b-9809-16ea8601bd9e.png",
  ),
  item(
    "Air Rifle",
    "Access & tactical",
    200,
    "High-powered break-barrel air rifle with rifled steel barrel, synthetic stock, fibre-optic sights and scope rail.",
    "78bfef7f-17b1-4902-bc0a-cd3373abbc90.jpg",
    true,
  ),
  item(
    "Whistle",
    "Access & tactical",
    2,
    "High-decibel pealess emergency whistle with a compact weatherproof body, lanyard clip and dual sound chambers.",
    "2546696a-5b42-47b3-8444-687f689f49d0.png",
  ),
  item(
    "Tasergun Cartridges",
    "Access & tactical",
    5,
    "Replacement stun gun cartridges with tethered metal probes, nitrogen propulsion and a durable casing.",
    "38584935-e8b6-493f-ab00-92a5da411e23.png",
  ),
  item(
    "Blankgun Bullets",
    "Access & tactical",
    2,
    "9mm P.A.K. blank ammunition with brass casings and crimped non-projectile tips, for training, signalling and film props.",
    "7c44bd6e-6054-48f1-9015-46ae92f1c674.png",
  ),
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
