// src/data/houses.js

// Curated Unsplash images for stunning visual styling (swappable with local paths when actual photos are available)
const roomImages = {
  master: [
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=800&q=80"
  ],
  medium: [
    "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
  ],
  single: [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=800&q=80"
  ],
  sharing: [
    "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80"
  ]
};

const houses = [
  {
    "id": "hs1",
    "code": "HS 1",
    "name": "Blok B2 Kangkar Pulai",
    "fullTitle": "HS 1 - Blok B2 Kangkar Pulai",
    "address": "04-01, Blok B2, Flat Jentayu, Kangkar Pulai, Johor Bahru, Johor",
    "coverImages": [
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/a7df5718-62da-4cce-aad1-062dcc073cd8.jpg",
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/1c496123-8a05-436f-a8ca-4831054168a1.jpg",
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/7e4b90dc-3e5a-4c1d-badd-5d8a18a4e0a0.jpg",
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/7ec32d3d-be68-4ac5-8afc-1e94ca4228d1.jpg",
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/bfc266c1-d035-43e8-b783-f0fa735d567c.jpg"
    ],
    "description": "Rumah sewa berkongsi yang selesa di kawasan kejiranan yang tenang di Kangkar Pulai. Sangat sesuai untuk pelajar UTM atau pekerja berhampiran, dengan akses mudah ke kedai-kedai tempatan, kedai makan dan pengangkutan awam.",
    "location": {
      "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.3529902909468!2d103.58221007496616!3d1.5528949984325942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMzMnMTAuNCJOIDEwM8KwMzUnMDUuMiJF!5e0!3m2!1sen!2smy!4v1782544133447!5m2!1sen!2smy"
    },
    "facilities": [
      "Parking Available",
      "Washing Machine",
      "WiFi-ready",
      "Refrigerator",
      "Kitchen / Light Cooking Allowed"
    ],
    "rooms": [
      {
        "id": "hs1-r1",
        "roomNo": "Bilik Twin Sharing",
        "type": "Dua Katil Single",
        "price": 550,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Wardrobe",
          "Window",
          "Two Single Bed"
        ],
        "images": [
          "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Bilik Twin RM290 Rm550/d2de46f2-6626-49eb-ae9b-1fa3cec14a06.jpg",
          "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Bilik Twin RM290 Rm550/b285d6e4-065f-484a-a2bb-58390afded36.jpg"
        ],
        "description": "Bilik master yang luas dilengkapi bilik air peribadi, liputan WiFi berkelajuan tinggi dan pencahayaan semula jadi yang baik.",
        "pricePerPerson": 290
      },
      {
        "id": "hs1-r2",
        "roomNo": "Bilik Biasa",
        "type": "Katil Single",
        "price": 390,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Shared Bathroom",
          "Wardrobe",
          "Single Bed",
          "Window",
          "Study Desk"
        ],
        "images": [
          "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Bilik Biasa RM390/a34a33f0-4bcb-48d7-aa50-7f66b063cb12.jpg",
          "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Bilik Biasa RM390/fd8db5eb-cba4-44f9-a6f3-4627a8849750.jpg"
        ],
        "description": "Bilik sederhana yang selesa dengan pengudaraan yang baik. Sesuai untuk pekerja atau pelajar senior yang inginkan suasana tenang."
      },
      {
        "id": "hs1-r3",
        "roomNo": "Bilik Besar",
        "type": "Katil Single",
        "price": 450,
        "availability": "Not Available",
        "amenities": [
          "Fan",
          "Shared Bathroom",
          "Single Bed",
          "Wardrobe"
        ],
        "images": [
          "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Bilik Besar Rm450/f83e7765-9d05-47a1-92d9-541c70ff5457.jpg",
          "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Bilik Besar Rm450/614006a9-a79b-4380-8fe9-4c8d0741c495.jpg"
        ],
        "description": "Bilik single bajet yang kompak. Kelengkapan asas disediakan, sesuai untuk mereka yang inginkan kehidupan minimalis."
      },
      {
        "id": "hs1-r4",
        "roomNo": "Bilik Kecil",
        "type": "Katil Single",
        "price": 350,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Shared Bathroom",
          "Wardrobe",
          "Single Bed",
          "Window"
        ],
        "images": [
          "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Bilik Kecil RM350/2d3d204b-e3c1-4fa9-9ff4-2b847cf5ecea.jpg",
          "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Bilik Kecil RM350/6ef19df0-7243-4604-a948-f5cf7ff7a6e8.jpg"
        ],
        "description": "Bilik single berhawa dingin yang cerah dan lengkap perabot. Terletak berdekatan dengan dapur dan ruang makan kongsi."
      }
    ],
    "facilityImages": [
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/1c496123-8a05-436f-a8ca-4831054168a1.jpg",
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/7e4b90dc-3e5a-4c1d-badd-5d8a18a4e0a0.jpg",
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/7ec32d3d-be68-4ac5-8afc-1e94ca4228d1.jpg",
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/a7df5718-62da-4cce-aad1-062dcc073cd8.jpg",
      "/images/HS 1 - Jentayu Blok B2 Kangkar Pulai/Ruang luar/bfc266c1-d035-43e8-b783-f0fa735d567c.jpg"
    ]
  },
  {
    "id": "hs2",
    "code": "HS 2",
    "name": "Blok D Pulai Utama",
    "fullTitle": "HS 2 - Blok D Pulai Utama",
    "address": "D04-11, Jalan Pulai 84/3, Taman Pulai Utama",
    "coverImages": [
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/photo_2026-07-03_10-52-43.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/23e6ef66-96aa-4ec9-9c8f-d1b27aecbf9e.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/370337cd-ec6b-4dfb-90f0-848d9f5ce4cf.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/58baee7d-4fb6-458e-92b8-6e3cdc816ef1.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/9fd9321c-60ed-4bc7-8bd5-08951a979562.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/a0f11720-90b8-470b-8aef-f2ea4bf08fe0.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/cd5bd1e3-e62d-4d81-b987-14c5705a9fd8.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/d090144d-21df-46f1-bf48-7cbbc6f9caf0.jpg"
    ],
    "description": "Unit apartmen di lokasi strategik di Taman Pulai Utama, Johor Bahru. Sangat dekat dengan AEON Taman Universiti, medan selera, dan kurang daripada 5 minit pemanduan ke Kampus Utama UTM.",
    "location": {
      "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.378147884128!2d103.6154060749661!3d1.539505998446092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMzInMjIuMiJOIDEwM8KwMzcnMDQuNyJF!5e0!3m2!1sen!2smy!4v1782567730229!5m2!1sen!2smy"
    },
    "facilities": [
      "Washing Machine",
      "Cooker",
      "Gated Security",
      "Refrigerator",
      "Parking Available"
    ],
    "rooms": [
      {
        "id": "hs2-r1",
        "roomNo": "Bilik Master Twin",
        "type": "Dua Katil Single",
        "price": 290,
        "availability": "Available",
        "amenities": [
          "Air-Conditioning",
          "Wardrobe",
          "Comforter & mattress",
          "Portable fan"
        ],
        "images": [
          "/images/HS 2 - Blok D Pulai Utama/Bilik Master Twin/053338ea-b91d-49ed-911d-8828d2bae3f0.jpg",
          "/images/HS 2 - Blok D Pulai Utama/Bilik Master Twin/6f664f00-1f32-4f30-a8a2-e3f8dc9c1f64.jpg"
        ],
        "description": "Harga mampu milik untuk pelajar. Bil utiliti air dan elektrik termasuk sekali (+ berhawa dingin). Nota: Bilik ini sudah dihuni oleh seorang penyewa. Hanya satu katil kosong ditawarkan kepada penyewa lain pada harga RM290 sebulan (seorang). Harga penuh bilik: RM500 sebulan.",
        "bedOnly": true,
        "fullRoomPrice": 500
      },
      {
        "id": "hs2-r2",
        "roomNo": "Bilik Biasa",
        "type": "Katil Single",
        "price": 390,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Single Bed",
          "Wardrobe"
        ],
        "images": [
          "/images/HS 2 - Blok D Pulai Utama/Bilik Biasa RM390/697797ca-3912-4820-8408-9e39c7ca941b.jpg"
        ],
        "description": "Bilik bersaiz sederhana dilengkapi meja belajar dan almari pakaian tinggi."
      },
      {
        "id": "hs2-r3",
        "roomNo": "Bilik Kecil (Rooftop)",
        "type": "Katil Single",
        "price": 350,
        "availability": "Available",
        "amenities": [
          "Air-conditioning",
          "Portable Fan",
          "Wardrobe"
        ],
        "images": [
          "/images/HS 2 - Blok D Pulai Utama/Bilik Rooftop RM350/ac3ce0df-0543-4ecc-a496-2e54f4a520e5.jpg",
          "/images/HS 2 - Blok D Pulai Utama/Bilik Rooftop RM350/52981de9-3c51-4799-9fcf-d40a9033e9b6.jpg",
          "/images/HS 2 - Blok D Pulai Utama/Bilik Rooftop RM350/ab4e0c21-6ea9-4832-92b8-c06b13e4091a.jpg",
          "/images/HS 2 - Blok D Pulai Utama/Bilik Rooftop RM350/07e95f31-02d0-4101-a31e-66d209e805ed.jpg"
        ],
        "description": "Bilik kecil di rooftop. Keluasan bilik agak sempit dan panas pada waktu siang tetapi air-conditioning disediakan."
      },
      {
        "id": "hs2-r4",
        "roomNo": "Bilik Medium",
        "type": "Katil Single",
        "price": 450,
        "availability": "Not Available",
        "amenities": [
          "Fan",
          "Wardrobe",
          "Window",
          "Portable Fan",
          "Comforter & mattress"
        ],
        "images": [
          "/images/HS 2 - Blok D Pulai Utama/Bilik Bawah RM450/081d1a68-f29c-4e81-9170-4ad3969e6e41.jpg",
          "/images/HS 2 - Blok D Pulai Utama/Bilik Bawah RM450/91a1f0f2-d9c2-46f8-8cbb-b52b65fce065.jpg",
          "/images/HS 2 - Blok D Pulai Utama/Bilik Bawah RM450/f095f476-f84d-4908-8f91-4b3fa10e3a8c.jpg"
        ],
        "description": "Bilik saiz medium yang selesa dan mepunyai air-conditioning dan kipas angin membantu pengudaraan dengan baik."
      }
    ],
    "facilityImages": [
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/23e6ef66-96aa-4ec9-9c8f-d1b27aecbf9e.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/370337cd-ec6b-4dfb-90f0-848d9f5ce4cf.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/58baee7d-4fb6-458e-92b8-6e3cdc816ef1.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/9fd9321c-60ed-4bc7-8bd5-08951a979562.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/a0f11720-90b8-470b-8aef-f2ea4bf08fe0.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/cd5bd1e3-e62d-4d81-b987-14c5705a9fd8.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/d090144d-21df-46f1-bf48-7cbbc6f9caf0.jpg",
      "/images/HS 2 - Blok D Pulai Utama/Ruang Luar/photo_2026-07-03_10-52-43.jpg"
    ]
  },
  {
    "id": "hs3",
    "code": "HS 3",
    "name": "Blok C Pulai Flora",
    "fullTitle": "HS 3 - Blok C Pulai Flora",
    "address": "Jalan Flora 1, Taman Pulai Flora, 81300 Skudai, Johor",
    "coverImages": [
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/055136a0-62ac-4553-aaf3-87ef92cbefe8.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/134ec825-3ef7-4189-a7a2-0f421bfca6b0.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/1a2477e3-2c06-4491-bb20-2d93df750401.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/26e63597-bc61-46f8-8120-6773be626543.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/d1ad9a8e-fef2-457e-ac95-d75ce5f741be.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/f31fca27-b84f-4fc2-af49-db94ebe850f7.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/fe3f34cf-cac2-4fd2-9ec3-a94abb241544.jpg"
    ],
    "description": "Flat kediaman yang tenang di kawasan perumahan premium Pulai Flora. Jarak berjalan kaki ke Pulai Springs Resort dan kawasan kedai berhampiran yang menawarkan kedai runcit, klinik serta restoran.",
    "location": {
      "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.3579567190905!2d103.61943407496615!3d1.5502609984352513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMzMnMDAuOSJOIDEwM8KwMzcnMTkuMiJF!5e0!3m2!1sen!2smy!4v1782569739416!5m2!1sen!2smy"
    },
    "facilities": [
      "Parking Available",
      "Washing Machine",
      "Kitchen Stove",
      "Shared bathroom"
    ],
    "rooms": [
      {
        "id": "hs3-r1",
        "roomNo": "Bilik Master",
        "type": "Katil Single",
        "price": 650,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Private Bathroom",
          "Single Bed",
          "Window",
          "Wardrobe",
          "Floor Lamp"
        ],
        "images": [
          "/images/HS 3 - Blok C Pulai Flora/Bilik Master RM650/55c309d7-677d-4201-9a7b-32cbaaaee8b1.jpg",
          "/images/HS 3 - Blok C Pulai Flora/Bilik Master RM650/5ab1238d-428d-421e-a519-c3c924e7c657.jpg",
          "/images/HS 3 - Blok C Pulai Flora/Bilik Master RM650/90f3664d-6c59-45d5-8406-78e573ea0529.jpg"
        ],
        "description": "Bilik master premium dengan bilik air dalam. Dilengkapi dengan meja kerja moden dan set almari pakaian."
      },
      {
        "id": "hs3-r2",
        "roomNo": "Bilik Besar",
        "type": "Katil Queen",
        "price": 590,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Queen Bed",
          "Wardrobe",
          "Window"
        ],
        "images": [
          "/images/HS 3 - Blok C Pulai Flora/Bilik Queen RM590/71c0f843-d26d-4c06-b28a-c28df948a86f.jpg",
          "/images/HS 3 - Blok C Pulai Flora/Bilik Queen RM590/ffcfa587-3914-42f3-b697-784e4e81ab19.jpg"
        ],
        "description": "Bilik besar katil queen bed sesuai untuk 2 orang. Bilik ini mempunyai air-conditioning dan kipas angin. Harga mampu milik."
      },
      {
        "id": "hs3-r3",
        "roomNo": "Bilik Kecil",
        "type": "Katil Single",
        "price": 450,
        "availability": "Not Available",
        "amenities": [
          "No air-conditioning",
          "Single Bed",
          "Wardrobe",
          "Window",
          "Floor Lamp"
        ],
        "images": [
          "/images/HS 3 - Blok C Pulai Flora/Bilik Single RM450/474ab762-1baa-4b82-93b0-6024c92af9b3.jpg"
        ],
        "description": "Bilik kecil katil single harga mampu milik dan selesa"
      },
      {
        "id": "hs3-r4",
        "roomNo": "Bilik Twin Sharing",
        "type": "Dua Katil Single",
        "price": 350,
        "availability": "Available",
        "amenities": [
          "Air-conditioning",
          "Two Single Beds",
          "Wardrobe",
          "Ceiling Fan",
          "Windows"
        ],
        "images": [
          "/images/HS 3 - Blok C Pulai Flora/Bilik Twin Sharing RM350 650/49e4d6f1-54c2-45a5-9847-b3bf13cb8ed8.jpg",
          "/images/HS 3 - Blok C Pulai Flora/Bilik Twin Sharing RM350 650/f20089c7-0a4e-4ac9-b5ef-13e73d3d0590.jpg"
        ],
        "description": "Bilik harga berpatutan sesuai untuk 2 pax. Harga untuk seorang RM 350 jika ambil whole room. Nota: Bilik ini sudah dihuni oleh seorang penyewa. Hanya satu katil kosong ditawarkan kepada penyewa lain pada harga RM350 sebulan (seorang). Harga penuh bilik: RM650 sebulan.",
        "bedOnly": true,
        "fullRoomPrice": 650
      }
    ],
    "facilityImages": [
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/055136a0-62ac-4553-aaf3-87ef92cbefe8.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/134ec825-3ef7-4189-a7a2-0f421bfca6b0.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/1a2477e3-2c06-4491-bb20-2d93df750401.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/26e63597-bc61-46f8-8120-6773be626543.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/d1ad9a8e-fef2-457e-ac95-d75ce5f741be.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/f31fca27-b84f-4fc2-af49-db94ebe850f7.jpg",
      "/images/HS 3 - Blok C Pulai Flora/Ruang Luar/fe3f34cf-cac2-4fd2-9ec3-a94abb241544.jpg"
    ]
  },
  {
    "id": "hs4",
    "code": "HS 4",
    "name": "Blok J Pulai Utama",
    "fullTitle": "HS 4 - Blok J Pulai Utama",
    "address": "J03-03, Jalan Pulai 83/2, Taman Pulai Utama, 81300 Skudai, Johor Bahru, Johor",
    "coverImages": [
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/photo_2026-07-03_10-52-44.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/083cf71b-d2ce-495c-82ab-9c21f49e21a9.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/97b30a8f-4601-4baa-adf2-781995e7e3fb.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/9dc680f4-0a01-4094-8d6b-db17746cdb97.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/b2803f5c-c109-4360-b155-e108aaa6c6cf.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/b77ae6ee-8909-4a52-b033-8acfa9b1717e.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/cf975ece-bb56-41f4-9467-c514f51e869a.jpg"
    ],
    "description": "Apartmen bandar yang luas terletak di kawasan popular Taman Pulai Utama. Jarak berjalan kaki ke Pusat Membeli-belah U-Mall, pasar raya, kedai dobi dan laluan bas UTM.",
    "location": {
      "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.376136027578!2d103.61562007496609!3d1.5405809984450058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMzInMjYuMSJOIDEwM8KwMzcnMDUuNSJF!5e0!3m2!1sen!2smy!4v1782571334582!5m2!1sen!2smy"
    },
    "facilities": [
      "Water Filter",
      "Refrigerator",
      "Shared bathroom with water heater"
    ],
    "rooms": [
      {
        "id": "hs4-r1",
        "roomNo": "Bilik Twin Sharing",
        "type": "Dua Katil Single",
        "price": 550,
        "availability": "Not Available",
        "amenities": [
          "Ceiling Fan",
          "Wardrobe",
          "Window"
        ],
        "images": [
          "/images/HS 4 - Blok J Pulai Utama/Bilik Twin Sharing RM290 550/01bc6430-264c-4b58-b72b-8d5e2860a911.jpg",
          "/images/HS 4 - Blok J Pulai Utama/Bilik Twin Sharing RM290 550/957a622f-2f5d-494e-b4c5-6c87df08460a.jpg",
          "/images/HS 4 - Blok J Pulai Utama/Bilik Twin Sharing RM290 550/c85ddeea-9089-4de7-bfd3-3b50d60dedac.jpg"
        ],
        "description": "Bilik katil single untuk 2 orang dan ruang yang selesa beserta wardrobe untuk setiap sorang.",
        "pricePerPerson": 290
      },
      {
        "id": "hs4-r2",
        "roomNo": "Bilik Besar",
        "type": "Katil Queen",
        "price": 590,
        "availability": "Not Available",
        "amenities": [
          "Queen Bed",
          "Ceiling Fan",
          "Wardrobe",
          "Window"
        ],
        "images": [
          "/images/HS 4 - Blok J Pulai Utama/Bilik Queen RM590/05c9891f-d0af-4c60-98bd-c06c84f8c4ae.jpg",
          "/images/HS 4 - Blok J Pulai Utama/Bilik Queen RM590/861ea790-c8fa-4489-956f-79947e8540d0.jpg"
        ],
        "description": "Bilik katil queen bed sesuai untuk 2 orang dan mempunyai ruang yang selesa dengan harga berpatutan."
      },
      {
        "id": "hs4-r3",
        "roomNo": "Bilik Kecil 1",
        "type": "Bilik Single",
        "price": 490,
        "availability": "Available",
        "amenities": [
          "Fan",
          "Single Bed",
          "Wardrobe"
        ],
        "images": [
          "/images/HS 4 - Blok J Pulai Utama/Bilik Single RM490/1d2f7711-2466-45f8-9913-dbca3193ae7b.jpg",
          "/images/HS 4 - Blok J Pulai Utama/Bilik Single RM490/a39d85a4-7e76-4149-93b3-4495e800b6c8.jpg"
        ],
        "description": "Bilik saiz kecil sesuai dengan harga berpatutan."
      },
      {
        "id": "hs4-r4",
        "roomNo": "Bilik Kecil 2",
        "type": "Bilik Single",
        "price": 450,
        "availability": "Not Available",
        "amenities": [
          "Portable Fan",
          "Single Bed",
          "Wardrobe",
          "Window"
        ],
        "images": [
          "/images/HS 4 - Blok J Pulai Utama/Bilik Single RM450/06ce7811-6826-49f6-b996-4477f3888811.jpg"
        ],
        "description": "Bilik single bajet yang dilengkapi dengan tilam selesa, rak penyangkut baju dan meja serbaguna."
      }
    ],
    "facilityImages": [
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/083cf71b-d2ce-495c-82ab-9c21f49e21a9.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/97b30a8f-4601-4baa-adf2-781995e7e3fb.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/9dc680f4-0a01-4094-8d6b-db17746cdb97.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/b2803f5c-c109-4360-b155-e108aaa6c6cf.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/b77ae6ee-8909-4a52-b033-8acfa9b1717e.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/cf975ece-bb56-41f4-9467-c514f51e869a.jpg",
      "/images/HS 4 - Blok J Pulai Utama/Ruang Luar/photo_2026-07-03_10-52-44.jpg"
    ]
  },
  {
    "id": "hs5",
    "code": "HS 5",
    "name": "Blok B Villa Krystal",
    "fullTitle": "HS 5 - Blok B Villa Krystal",
    "address": "Blok B-18-13, Villa Krystal, Jalan Silat Lincah, Bandar Selesa Jaya, 81300 Skudai, Johor Bahru, Johor",
    "coverImages": [
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/photo_2026-06-29_10-40-45.jpg",
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/61dcb067-a7af-46bb-b1ce-3031dead9129.jpg",
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/8c4e27c8-378d-40ff-b7d0-661ab51f174b.jpg",
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/9761affb-d8ce-4b0e-844b-fd49c2f7c64c.jpg",
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/bf97d73c-4f7d-4d8b-a550-91dfcb4828f0.jpg"
    ],
    "description": "Apartmen di Selesa Jaya, Johor. Penduduk menikmati kawalan keselamatan kad akses 24/7 yang ketat, angin di tingkat tinggi, kolam renang luaran dan kemudahan tempat letak kereta.",
    "location": {
      "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.4690143842854!2d103.63210707496606!3d1.490144998495875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMjknMjQuNSJOIDEwM8KwMzgnMDQuOSJF!5e0!3m2!1sen!2smy!4v1782572586642!5m2!1sen!2smy"
    },
    "facilities": [
      "Swimming Pool",
      "24/7 Security Guards",
      "24/7 Self-Laundry",
      "Convenience Store",
      "Washing Machine",
      "Refrigerator",
      "Water Filter"
    ],
    "rooms": [
      {
        "id": "hs5-r1",
        "roomNo": "Bilik Master",
        "type": "Katil Queen",
        "price": 650,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Private Bathroom with water heater",
          "Queen Bed",
          "Window",
          "Wardrobe"
        ],
        "images": [
          "/images/HS 5 - Blok B Villa Krystal/Bilik Master RM650/0ca3963d-c8e1-415b-a29a-32b2f2f5cbde.jpg",
          "/images/HS 5 - Blok B Villa Krystal/Bilik Master RM650/48aa9a25-c554-46f0-a007-b0727cced021.jpg"
        ],
        "description": "Bilik master mempunyai bilik air sendiri dan air-conditioning."
      },
      {
        "id": "hs5-r2",
        "roomNo": "Bilik Besar 1 (Balkoni)",
        "type": "Katil Queen",
        "price": 650,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Shared Bathroom with water heater",
          "Queen Bed",
          "Wardrobe",
          "Balkoni"
        ],
        "images": [
          "/images/HS 5 - Blok B Villa Krystal/Bilik Besar (Balkoni) RM650/04c522f6-6509-452c-9a1f-8cee2ad6df57.jpg",
          "/images/HS 5 - Blok B Villa Krystal/Bilik Besar (Balkoni) RM650/921aa7e2-6829-4bcf-abdf-8e1493ab4c71.jpg"
        ],
        "description": "Bilik sederhana premium dengan katil bersaiz queen, pendingin hawa dan balkoni."
      },
      {
        "id": "hs5-r3",
        "roomNo": "Bilik Besar 2",
        "type": "Katil Queen",
        "price": 590,
        "availability": "Not Available",
        "amenities": [
          "Study desk",
          "Queen Bed",
          "Wardrobe"
        ],
        "images": [
          "/images/HS 5 - Blok B Villa Krystal/Bilik Queen RM590/1d7d38f6-4bff-4a06-b7c3-46d477622fad.jpg",
          "/images/HS 5 - Blok B Villa Krystal/Bilik Queen RM590/403f6255-5bce-4cf3-8bdd-38e88dc7451d.jpg",
          "/images/HS 5 - Blok B Villa Krystal/Bilik Queen RM590/49e300f0-ae4b-4b38-b683-058ec5ebf58f.jpg"
        ],
        "description": "Bilik katil queen sesuai untuk 2 orang dengan keluasan bilik yang sangat selesa."
      },
      {
        "id": "hs5-r4",
        "roomNo": "Bilik Single 1",
        "type": "Bilik Single",
        "price": 490,
        "availability": "Not Available",
        "amenities": [
          "Ceiling Fan",
          "Single Bed",
          "Clothing Rack Wall Mounted"
        ],
        "images": [
          "/images/HS 5 - Blok B Villa Krystal/Bilik Single RM490/76a76a99-4035-4f57-8d11-21e8f3850a20.jpg"
        ],
        "description": "Bilik kecil cozy dengan harga bajet untuk seorang"
      }
    ],
    "facilityImages": [
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/61dcb067-a7af-46bb-b1ce-3031dead9129.jpg",
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/8c4e27c8-378d-40ff-b7d0-661ab51f174b.jpg",
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/9761affb-d8ce-4b0e-844b-fd49c2f7c64c.jpg",
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/bf97d73c-4f7d-4d8b-a550-91dfcb4828f0.jpg",
      "/images/HS 5 - Blok B Villa Krystal/Ruang Luar/photo_2026-06-29_10-40-45.jpg"
    ]
  },
  {
    "id": "hs6",
    "code": "HS 6",
    "name": "Blok C Villa Krystal",
    "fullTitle": "HS 6 - Blok C Villa Krystal",
    "address": "Blok C-16-01, Villa Krystal, Jalan Silat Lincah, Bandar Selesa Jaya, 81300 Skudai, Johor Bahru, Johor",
    "coverImages": [
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/photo_2026-06-29_10-40-45 (2).jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/05a52b86-1347-4de5-9568-411738f4eb94.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/6723f2c7-f236-44cf-af20-72ab1be40e3a.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/70bdc364-5d1e-4774-8412-e5c3066b274a.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/b5064939-07be-4d87-b110-ebdb34defb59.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/dca42ddf-afde-4427-8b2e-815f14f5ea70.jpg"
    ],
    "description": "Apartmen di Selesa Jaya, Johor. Penduduk menikmati kawalan keselamatan kad akses 24/7 yang ketat, angin di tingkat tinggi, kolam renang luaran dan kemudahan tempat letak kereta.",
    "location": {
      "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.4690143842854!2d103.63210707496606!3d1.490144998495875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMjknMjQuNSJOIDEwM8KwMzgnMDQuOSJF!5e0!3m2!1sen!2smy!4v1782572586642!5m2!1sen!2smy"
    },
    "facilities": [
      "Swimming Pool",
      "24/7 Security Guards",
      "24/7 Self-Laundry",
      "Convenience Store",
      "Washing Machine",
      "Refrigerator",
      "Water Filter",
      "Wi-Fi"
    ],
    "rooms": [
      {
        "id": "hs6-r1",
        "roomNo": "Bilik Master",
        "type": "Katil Queen",
        "price": 650,
        "availability": "Not Available",
        "amenities": [
          "WiFi",
          "Air-Conditioning",
          "Private Bathroom with water heater",
          "Queen Bed",
          "Window",
          "Wardrobe"
        ],
        "images": [
          "/images/HS 6 - Blok C Villa Krystal/Bilik Master RM650/18e719b8-d5c7-43c7-8d5a-782df597416e.jpg",
          "/images/HS 6 - Blok C Villa Krystal/Bilik Master RM650/3ad86189-3ea4-4ad6-a09b-b46b3ee7f159.jpg",
          "/images/HS 6 - Blok C Villa Krystal/Bilik Master RM650/fae982f8-4255-4fe8-8609-57b2d5cfb9de.jpg"
        ],
        "description": "Bilik master mempunyai bilik air sendiri dan air-conditioning."
      },
      {
        "id": "hs6-r2",
        "roomNo": "Bilik Besar 1 (Balkoni)",
        "type": "Katil Queen",
        "price": 650,
        "availability": "Not Available",
        "amenities": [
          "Air-Conditioning",
          "Shared Bathroom with water heater",
          "Queen Bed",
          "Wardrobe",
          "Balkoni"
        ],
        "images": [
          "/images/HS 6 - Blok C Villa Krystal/Bilik Besar (Balkoni) RM650/97931ee5-430d-470e-966e-0259153dae10.jpg"
        ],
        "description": "Bilik sederhana premium dengan katil bersaiz queen, pendingin hawa dan balkoni."
      },
      {
        "id": "hs6-r3",
        "roomNo": "Bilik Besar 2",
        "type": "Katil Queen",
        "price": 590,
        "availability": "Not Available",
        "amenities": [
          "Study desk",
          "Queen Bed",
          "Wardrobe"
        ],
        "images": [
          "/images/HS 6 - Blok C Villa Krystal/Bilik Queen RM590/47318bd4-61d0-48f6-9def-165b3a872204.jpg",
          "/images/HS 6 - Blok C Villa Krystal/Bilik Queen RM590/69e17656-5dbd-4a1c-99ec-e5710ded6133.jpg"
        ],
        "description": "Bilik katil queen sesuai untuk 2 orang dengan keluasan bilik yang sangat selesa."
      },
      {
        "id": "hs6-r4",
        "roomNo": "Bilik Single 1",
        "type": "Bilik Single",
        "price": 490,
        "availability": "Not Available",
        "amenities": [
          "Ceiling Fan",
          "Single Bed",
          "Clothing Rack Wall Mounted"
        ],
        "images": [
          "/images/HS 6 - Blok C Villa Krystal/Bilik Single RM490/cd22b570-74ca-4352-a95e-4ae57835a6c6.jpg"
        ],
        "description": "Bilik kecil cozy dengan harga bajet untuk seorang"
      },
      {
        "id": "hs6-r5",
        "roomNo": "Bilik Medium",
        "type": "Katil Single",
        "price": 550,
        "availability": "Available",
        "amenities": [
          "Ceiling Fan",
          "Wardrobe",
          "Window",
          "Single Bed"
        ],
        "images": [
          "/images/HS 6 - Blok C Villa Krystal/Bilik Medium RM550/WhatsApp Image 2026-10-12 at 5.37.39 PM.jpeg"
        ],
        "description": "Bilik saiz medium dengan harga bajet untuk seorang"
      }
    ],
    "facilityImages": [
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/05a52b86-1347-4de5-9568-411738f4eb94.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/6723f2c7-f236-44cf-af20-72ab1be40e3a.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/70bdc364-5d1e-4774-8412-e5c3066b274a.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/b5064939-07be-4d87-b110-ebdb34defb59.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/dca42ddf-afde-4427-8b2e-815f14f5ea70.jpg",
      "/images/HS 6 - Blok C Villa Krystal/Ruang Luar/photo_2026-06-29_10-40-45 (2).jpg"
    ]
  },
  {
    "id": "hs7",
    "code": "HS 7",
    "name": "Landed Plentong",
    "fullTitle": "HS 7 - Landed Plentong",
    "address": "112, Jalan Cempaka, Taman Plentong Baru, 81750 Masai, Johor",
    "coverImages": [
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.00.jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.01 (1).jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.01.jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.02 (1).jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.02 (2).jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.02.jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.03 (1).jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.03.jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.04.jpeg"
    ],
    "description": "Rumah Landed di Plentong dengan total 5 bilik yang berkonsepkan modern minimalist.",
    "location": {
      "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.4690143842854!2d103.63210707496606!3d1.490144998495875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMjknMjQuNSJOIDEwM8KwMzgnMDQuOSJF!5e0!3m2!1sen!2smy!4v1782572586642!5m2!1sen!2smy"
    },
    "facilities": [
      "Washing machine",
      "Sharing toilet & shower room",
      "Wi-Fi",
      "Kitchen",
      "Refrigerator"
    ],
    "rooms": [
      {
        "id": "hs7-r1",
        "roomNo": "Bilik Besar Bawah",
        "type": "Katil Queen",
        "price": 650,
        "availability": "Not Available",
        "amenities": [
          "WiFi",
          "Wall fan",
          "Queen Bed",
          "Window",
          "Wardrobe",
          "Study desk and chair"
        ],
        "images": [
          "/images/HS 7 - Landed Plentong/Bilik Besar Bawah RM650/PHOTO-2026-08-17-10-44-13 (1).jpg",
          "/images/HS 7 - Landed Plentong/Bilik Besar Bawah RM650/PHOTO-2026-08-17-10-44-13.jpg"
        ],
        "description": "Bilik yang luas dan selesa di tingkat bawah serta mempunyai wifi."
      },
      {
        "id": "hs7-r2",
        "roomNo": "Bilik Kecil Bawah",
        "type": "Katil Single",
        "price": 550,
        "availability": "Not Available",
        "amenities": [
          "WiFi",
          "Wall fan",
          "Single Bed",
          "Window",
          "Wardrobe",
          "Study desk and chair"
        ],
        "images": [
          "/images/HS 7 - Landed Plentong/Bilik Kecil Bawah RM550/PHOTO-2026-08-17-15-11-39 (1).jpg",
          "/images/HS 7 - Landed Plentong/Bilik Kecil Bawah RM550/PHOTO-2026-08-17-15-11-39.jpg"
        ],
        "description": "Bilik katil single di tingkat bawah berdekatan dengan dapur dan tandas."
      },
      {
        "id": "hs7-r3",
        "roomNo": "Bilik Besar Atas",
        "type": "Katil Queen",
        "price": 650,
        "availability": "Not Available",
        "amenities": [
          "WiFi",
          "Wall fan",
          "Queen Bed",
          "Window",
          "Wardrobe",
          "Study desk and chair"
        ],
        "images": [
          "/images/HS 7 - Landed Plentong/Bilik Besar Atas RM650/PHOTO-2026-08-17-15-11-54 (1).jpg",
          "/images/HS 7 - Landed Plentong/Bilik Besar Atas RM650/PHOTO-2026-08-17-15-11-54.jpg"
        ],
        "description": "Bilik di tingkat atas yang sangat luas dan selesa sesuai untuk 2 orang. Bilik yang lengkap dengan meja, wardrobe dan tilam baru."
      },
      {
        "id": "hs7-r4",
        "roomNo": "Bilik Tengah Atas",
        "type": "Katil Queen",
        "price": 590,
        "availability": "Not Available",
        "amenities": [
          "WiFi",
          "Wall fan",
          "Queen Bed",
          "Window",
          "Wardrobe",
          "Study desk and chair"
        ],
        "images": [
          "/images/HS 7 - Landed Plentong/Bilik Tengah Atas RM590/PHOTO-2026-08-17-15-12-10 (1).jpg",
          "/images/HS 7 - Landed Plentong/Bilik Tengah Atas RM590/PHOTO-2026-08-17-15-12-10.jpg"
        ],
        "description": "Bilik katil queen yang luas dan selesa berkonsepkan modern minimalist dan mempunyai wifi"
      },
      {
        "id": "hs7-r5",
        "roomNo": "Bilik Kecil Atas",
        "type": "Katil Single",
        "price": 490,
        "availability": "Not Available",
        "amenities": [
          "WiFi",
          "Wall fan",
          "Single Bed",
          "Window",
          "Wardrobe",
          "Study desk and chair"
        ],
        "images": [
          "/images/HS 7 - Landed Plentong/Bilik Kecil Atas RM490/PHOTO-2026-08-17-15-12-21.jpg"
        ],
        "description": "Bilik saiz kecil dengan harga bajet untuk seorang"
      }
    ],
    "facilityImages": [
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.00.jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.01 (1).jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.01.jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.02 (1).jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.02 (2).jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.02.jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.03 (1).jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.03.jpeg",
      "/images/HS 7 - Landed Plentong/Ruang Luar/WhatsApp Image 2026-09-27 at 23.57.04.jpeg"
    ]
  }
];

export default houses;
