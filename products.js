/* ============================================================
   পিঠাঘর — দাম বদলানোর ফাইল (PRICE FILE)
   ============================================================
   Boss, দাম বদলাতে শুধু এই ফাইলে variants-এর ভিতরে
   price সংখ্যাটা বদলান।
   উদাহরণ: "price": 490  ->  "price": 520
   একই পিঠার হাফ কেজি ও ১ কেজি এক কার্ডেই আছে —
   variants-এ দুইটা অপশন, প্রতিটার আলাদা price।
   oldPrice = আগের দাম (কাটা দাম দেখাবে)। না থাকলে null রাখুন।
   নাম বদলাতে name, ছবি বদলাতে image বদলান।
   নতুন পণ্য যোগ করতে একটা { ... } ব্লক কপি করে নিচে বসান।
   ============================================================ */
const PRODUCTS = [
  {
    "id": 8920,
    "name": "পিঠা স্পেশাল কম্বো 4",
    "image": "https://pithaghar.com/wp-content/uploads/2026/10/Traditional-Snacks-in-a-Rustic-Basket.webp",
    "categories": [
      "কম্বো",
      "পিঠা"
    ],
    "description": "নকশি পিঠা — ২৫০ গ্রাম\nশিরিষ পিঠা — ২৫০ গ্রাম\nপয়সা পিঠা — ২৫০ গ্রাম",
    "freeDelivery": true,
    "variants": [
      {
        "label": "কম্বো প্যাক",
        "price": 790,
        "oldPrice": 1100
      }
    ]
  },
  {
    "id": 8915,
    "name": "পিঠা স্পেশাল কম্বো 3 ( Ready to Eat)",
    "image": "https://pithaghar.com/wp-content/uploads/2026/10/Festive-Traditional-Snack-Platter.webp",
    "categories": [
      "কম্বো",
      "পিঠা"
    ],
    "description": "নকশি পিঠা — ৫০০ গ্রাম\nপুলি পিঠা ২৫০ গ্রাম\nনারিকেল নাড়ু ২৫০ গ্রাম",
    "freeDelivery": true,
    "variants": [
      {
        "label": "কম্বো প্যাক",
        "price": 990,
        "oldPrice": 1300
      }
    ]
  },
  {
    "id": 5515,
    "name": "পিঠা স্পেশাল কম্বো ২",
    "image": "https://pithaghar.com/wp-content/uploads/2026/07/36b547c7-ce09-4e5d-883f-4bebee9a6760.jpg",
    "categories": [
      "কম্বো",
      "পিঠা"
    ],
    "description": "নকশি পিঠা — ৫০০ গ্রাম\nশিরিষ পিঠা — ২৫০ গ্রাম\nপয়সা পিঠা — ২৫০ গ্রাম\nভাতের ঝুরি পিঠা — ২৫০ গ্রাম",
    "freeDelivery": true,
    "variants": [
      {
        "label": "কম্বো প্যাক",
        "price": 1290,
        "oldPrice": 1500
      }
    ]
  },
  {
    "id": 5509,
    "name": "পিঠা স্পেশাল কম্বো ১( Ready to Eat)",
    "image": "https://pithaghar.com/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-02-at-1.14.43-PM.jpeg",
    "categories": [
      "কম্বো",
      "পিঠা"
    ],
    "description": "নকশি পিঠা — ৫০০ গ্রাম\nপুলি পিঠা — ২৫০ গ্রাম\nঝিনুক পিঠা — ২৫০ গ্রাম",
    "freeDelivery": true,
    "variants": [
      {
        "label": "কম্বো প্যাক",
        "price": 890,
        "oldPrice": 1200
      }
    ]
  },
  {
    "id": 2777,
    "name": "শিরা ছাড়া নকশী পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/66666.jpeg",
    "categories": [
      "শুকনো খাবার",
      "পিঠা"
    ],
    "description": "🌾 নকশী পিঠার ইতিহাস\nনকশী পিঠা মূলত গ্রামীণ বাংলার একটি ঐতিহ্যবাহী পিঠা, যা বিশেষ করে শীতকাল এবং উৎসবের সময় তৈরি করা হয়। “নকশী” শব্দটি এসেছে “নকশা” থেকে—মানে ডিজাইন বা অলংকরণ। এই পিঠার সবচেয়ে বিশেষ দিক হলো এর উপর করা সূক্ষ্ম কারুকাজ।\nএই ঐতিহ্যবাহী স্বাদ ও নকশার সৌন্দর্যকে নতুনভাবে তুলে ধরছে পিঠাঘর।\nএই পিঠার ইতিহাস অনেক পুরোনো, যা বাংলার লোকসংস্কৃতি ও নারীদের সৃজনশীলতার সাথে জড়িত। আগে গ্রামের মেয়েরা অবসর সময়ে চালের গুঁড়া দিয়ে পিঠা বানিয়ে তাতে বিভিন্ন ফুল, পাতা, পাখি বা জ্যামিতিক নকশা আঁকত। এটা শুধু খাবার ছিল না, বরং এক ধরনের শিল্প—যা আজও পিঠাঘর ভালোবাসা দিয়ে সংরক্ষণ করছে।\nসারা বাংলাদেশের মধ্যে ব",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 350,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 700,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2751,
    "name": "পাতা পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/WhatsApp-Image-2026-08-03-at-12.02.55-AM-2.webp",
    "categories": [
      "শুকনো খাবার",
      "পিঠা"
    ],
    "description": "পিঠাঘরের পাতা পিঠা অত্যান্ত হালকা পাতা আকৃতির একটি ঐতিহ্যবাহী পিঠা। চালের গুড়ার পাতলা ব্যটার দিয়ে এটি তৈরি করা হয় , যা স্বাদকে আরও বাড়িয়ে তোলে। এটি স্বাস্থ্যকর ও নরম টেক্সচারের জন্য পরিচিত। গ্রামবাংলার ঐতিহ্য ধরে রেখে পিঠাঘর এই পিঠাটি তৈরি করছে, যাতে আপনি পান আসল ঘরের স্বাদ।",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 490,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 990,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2744,
    "name": "নারিকেল পুলি পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/ChatGPT-Image-Jul-30-2026-03_11_43-AM.webp",
    "categories": [
      "পিঠা"
    ],
    "description": " \n🥥 নারিকেল সুস্বাদু পুর\n🍯অথেনটিক গুড়ের স্বাদ\n😋 নরম ও সুস্বাদু\n🚚 সারা বাংলাদেশ হোম ডেলিভারি",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 490,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 990,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2733,
    "name": "ঝিনুক পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/ChatGPT-Image-Aug-2-2026-10_12_20-PM.webp",
    "categories": [
      "পিঠা"
    ],
    "description": "দেখতে ঝিনুক 🐚 আকৃতির\nনরম ও মুচমুচে\nসুন্দর ডিজাইন\nসরাসরি নরসিংদীর গ্রাম থেকে",
    "freeDelivery": false,
    "variants": [
      {
        "label": "১ কেজি",
        "price": 749,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2730,
    "name": "নিমপাতা পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/001.jpeg",
    "categories": [
      "পিঠা"
    ],
    "description": "নকশী পিটার মত স্বাদ\nইউনিক ও নকশা করা\nভিন্ন স্বাদের পিঠা\nসরাসরি নরসিংদীর গ্রাম থেকে",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 390,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 749,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2718,
    "name": "পয়সা পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/WhatsApp-Image-2026-08-03-at-12.02.55-AM.jpeg",
    "categories": [
      "শুকনো খাবার",
      "পিঠা"
    ],
    "description": "💰 কয়েন আকৃতির পিঠা\n😋 ক্রিস্পি ও টেস্টি\n🍳কাচা পিঠা নিয়ে ভেজে খেতে হবে।\n🚚 সারা বাংলাদেশ ডেলিভারি",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 490,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 990,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2712,
    "name": "ভাতের ঝুরি",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/WhatsApp-Image-2026-08-03-at-12.02.55-AM-1.webp",
    "categories": [
      "শুকনো খাবার",
      "পিঠা"
    ],
    "description": "🍚 ভাতের তৈরি\n😋 মুচমুচে ও হালকা\n☕ চায়ের সাথে পারফেক্ট\n🚚 নরসিংদী গ্রাম থেকে সরাসরি",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 490,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 949,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2705,
    "name": "শুটকি ভরা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/WhatsApp-Image-2026-08-03-at-12.02.54-AM.webp",
    "categories": [
      "অর্গানিক",
      "পিঠা"
    ],
    "description": "🌶️ শুটকির স্পেশাল পুর\n😋 ঝাল ও ইউনিক স্বাদ\n🍽️ ভিন্ন স্বাদের পিঠা\n🚚 সরাসরি গ্রাম থেকে",
    "freeDelivery": false,
    "variants": [
      {
        "label": "10 Pcs",
        "price": 649,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2637,
    "name": "ঝিলমিল পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/ChatGPT-Image-Jul-30-2026-01_28_25-AM.webp",
    "categories": [
      "শুকনো খাবার",
      "পিঠা"
    ],
    "description": "",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 549,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 1090,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2618,
    "name": "নারিকেল নাড়ু",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/ChatGPT-Image-Jul-30-2026-01_24_23-AM.webp",
    "categories": [
      "পিঠা"
    ],
    "description": "পিঠাঘরের নারিকেল নাড়ু\nগ্রামীণ দক্ষ হাতে তৈরি।\nসতেজ নারিকেল কুড়ানো ও খাটি গুড় দিয়ে তৈরি।\n১–দেড় মাস পর্যন্ত সংরক্ষণ যোগ্য।\nনরম, মিষ্টি ও স্বাদে ভারসাম্যপূর্ণ।\nসুন্দর ও নিরাপদ প্যাকেজিং।\nসারা বাংলাদেশে দ্রুত ডেলিভারি।",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 649,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 1090,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2610,
    "name": "হাতে কাটা সেমাই",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/ChatGPT-Image-Jul-30-2026-01_20_51-AM.webp",
    "categories": [
      "পিঠা"
    ],
    "description": "🌾 পিঠাঘর – হাতে কাটা সেমাই পিঠা\n🥣 হাতে কাটা সেমাই চালের গুড়া দিয়ে তৈরি\n🥛 দুধ ও খাঁটি গুড় দিয়ে রান্না করতে হয়\n😋 নরম, ক্রিমি ও সুস্বাদু\n🎉 উৎসব, পিঠা উৎসব বা বিশেষ অনুষ্ঠানে পারফেক্ট\n🚚 সরাসরি নরসিংদীর গ্রাম থেকে আপনার বাসায় পৌঁছে যাচ্ছে",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 549,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 990,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2595,
    "name": "সিরিজ পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/ChatGPT-Image-Jul-30-2026-01_15_43-AM-1.webp",
    "categories": [
      "পিঠা"
    ],
    "description": "🌾 পিঠাঘর – মোটা মাথার সিরিন্জ পিঠা\n🌞 রৌদে শুকানো সিরিন্জ পিঠা\n🍯 খাঁটি চালের গুড়ার কাই দিয়ে তৈরি\n🚚 সরাসরি নরসিংদীর গ্রাম থেকে আপনার বাসায়",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 490,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 990,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2471,
    "name": "চিকন ছিদ্রের সিরিজ পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/ChatGPT-Image-Jul-30-2026-01_25_44-AM.webp",
    "categories": [
      "শুকনো খাবার",
      "পিঠা"
    ],
    "description": "",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 490,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 990,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2465,
    "name": "চিপস পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/WhatsApp-Image-2026-08-05-at-4.27.01-PM.webp",
    "categories": [
      "শুকনো খাবার"
    ],
    "description": "",
    "freeDelivery": false,
    "variants": [
      {
        "label": "হাফ কেজি (500g)",
        "price": 340,
        "oldPrice": null
      },
      {
        "label": "১ কেজি (1kg)",
        "price": 590,
        "oldPrice": null
      }
    ]
  },
  {
    "id": 2453,
    "name": "নকশি পিঠা",
    "image": "https://pithaghar.com/wp-content/uploads/2026/04/ChatGPT-Image-Aug-4-2026-11_47_42-PM.webp",
    "categories": [
      "পিঠা"
    ],
    "description": " \n🌾 ঐতিহ্যবাহী নকশী পিঠা – পিঠাঘর এর নিজস্ব সংগ্রহ\n🏡 সরাসরি নরসিংদীর গ্রাম থেকে আপনার বাসায়\n🍯 খাঁটি গুড় ব্যবহার করে তৈরি\n😋 মুচমুচে ও নরম স্বাদের পারফেক্ট কম্বিনেশন\n⏳ ১–১.৫ মাসের বেশি সংরক্ষণ করা যায়\n🚚 ১ কেজি অর্ডারে ফ্রি হোম ডেলিভারি",
    "freeDelivery": false,
    "variants": [
      {
        "label": "১ কেজি",
        "price": 749,
        "oldPrice": null
      }
    ]
  }
];
