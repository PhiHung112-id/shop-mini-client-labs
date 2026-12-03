export type Product = {
  id: number
  name: string
  price: number
  image: string
  category: string
  stock: number
  description?: string
  year?: number
  odo?: number
  fuel?: string
  stockCode?: string
  photos?: { rear?: string; interior?: string }
  specs?: Record<string, string>
}

// Dữ liệu xe minh họa từ template Đường Đua; stock là số lượng mẫu dùng cho Lab.
export const products: Product[] = [
  {
    "id": 1,
    "name": "Porsche 911 GT3",
    "price": 15900000000,
    "image": "/images/cars/porsche-911-gt3-exterior.jpg",
    "category": "Porsche",
    "stock": 12
  },
  {
    "id": 2,
    "name": "Porsche Taycan Turbo S",
    "price": 6490000000,
    "image": "/images/cars/porsche-taycan-turbo-s-exterior.jpg",
    "category": "Porsche",
    "stock": 5
  },
  {
    "id": 3,
    "name": "BMW M4 Competition",
    "price": 5290000000,
    "image": "/images/cars/bmw-m4-silver-exterior.jpg",
    "category": "BMW",
    "stock": 0
  },
  {
    "id": 4,
    "name": "Toyota Corolla Cross Hybrid",
    "price": 799000000,
    "image": "/images/cars/toyota-corolla-cross-exterior.jpg",
    "category": "Toyota",
    "stock": 20
  },
  {
    "id": 5,
    "name": "VinFast VF 6",
    "price": 669000000,
    "image": "/images/cars/vinfast-vf-6-exterior.jpg",
    "category": "VinFast",
    "stock": 8
  },
  {
    "id": 6,
    "name": "Mazda 3 Sedan",
    "price": 715000000,
    "image": "/images/cars/mazda-3-exterior.jpg",
    "category": "Mazda",
    "stock": 15
  },
  {
    "id": 7,
    "name": "BMW X5 M Competition",
    "price": 7390000000,
    "image": "/images/cars/bmw-x5-m-exterior.jpg",
    "category": "BMW",
    "stock": 5
  },
  {
    "id": 8,
    "name": "BMW M340i xDrive",
    "price": 3250000000,
    "image": "/images/cars/bmw-m340i-exterior.jpg",
    "category": "BMW",
    "stock": 3
  },
  {
    "id": 9,
    "name": "Mercedes-AMG GT 63 4MATIC+",
    "price": 12900000000,
    "image": "/images/cars/amg-gt-63-exterior.jpg",
    "category": "Mercedes-AMG",
    "stock": 0
  },
  {
    "id": 10,
    "name": "Mercedes-AMG C 63 S E PERFORMANCE",
    "price": 5190000000,
    "image": "/images/cars/amg-c-63-exterior.jpg",
    "category": "Mercedes-AMG",
    "stock": 2
  },
  {
    "id": 11,
    "name": "Audi RS 5 Sportback",
    "price": 4620000000,
    "image": "/images/cars/audi-rs-5-exterior.jpg",
    "category": "Audi",
    "stock": 1
  },
  {
    "id": 12,
    "name": "Lexus LC 500",
    "price": 8290000000,
    "image": "/images/cars/lexus-lc-500-exterior.jpg",
    "category": "Lexus",
    "stock": 4
  },
  {
    "id": 13,
    "name": "Ford Mustang GT",
    "price": 2890000000,
    "image": "/images/cars/ford-mustang-gt-exterior.jpg",
    "category": "Ford",
    "stock": 5
  },
  {
    "id": 14,
    "name": "Toyota Camry Hybrid",
    "price": 1560000000,
    "image": "/images/cars/toyota-camry-hybrid-exterior.jpg",
    "category": "Toyota",
    "stock": 3
  },
  {
    "id": 15,
    "name": "Honda Civic Type R",
    "price": 2420000000,
    "image": "/images/cars/honda-civic-type-r-exterior.jpg",
    "category": "Honda",
    "stock": 0
  },
  {
    "id": 16,
    "name": "Mazda MX-5 RF",
    "price": 1590000000,
    "image": "/images/cars/mazda-mx-5-exterior.jpg",
    "category": "Mazda",
    "stock": 2
  },
  {
    "id": 17,
    "name": "Hyundai IONIQ 5 N",
    "price": 2790000000,
    "image": "/images/cars/hyundai-ioniq-5-exterior.jpg",
    "category": "Hyundai",
    "stock": 1
  },
  {
    "id": 18,
    "name": "Kia EV6 GT",
    "price": 2530000000,
    "image": "/images/cars/kia-ev6-exterior.jpg",
    "category": "Kia",
    "stock": 4
  },
  {
    "id": 19,
    "name": "Nissan Z Performance",
    "price": 2950000000,
    "image": "/images/cars/nissan-z-exterior.jpg",
    "category": "Nissan",
    "stock": 5
  },
  {
    "id": 20,
    "name": "Mitsubishi Outlander PHEV",
    "price": 1390000000,
    "image": "/images/cars/mitsubishi-outlander-exterior.jpg",
    "category": "Mitsubishi",
    "stock": 3
  },
  {
    "id": 21,
    "name": "Subaru WRX",
    "price": 1980000000,
    "image": "/images/cars/subaru-wrx-exterior.jpg",
    "category": "Subaru",
    "stock": 0
  },
  {
    "id": 22,
    "name": "Suzuki Jimny",
    "price": 790000000,
    "image": "/images/cars/suzuki-jimny-exterior.jpg",
    "category": "Suzuki",
    "stock": 2
  },
  {
    "id": 23,
    "name": "Volkswagen Golf R",
    "price": 2190000000,
    "image": "/images/cars/volkswagen-golf-r-exterior.jpg",
    "category": "Volkswagen",
    "stock": 1
  },
  {
    "id": 24,
    "name": "Volvo EX30",
    "price": 1420000000,
    "image": "/images/cars/volvo-ex30-exterior.jpg",
    "category": "Volvo",
    "stock": 4
  },
  {
    "id": 25,
    "name": "Land Rover Defender 110 P400",
    "price": 5190000000,
    "image": "/images/cars/land-rover-defender-exterior.jpg",
    "category": "Land Rover",
    "stock": 5
  },
  {
    "id": 26,
    "name": "Peugeot 408 GT",
    "price": 1190000000,
    "image": "/images/cars/peugeot-408-exterior.jpg",
    "category": "Peugeot",
    "stock": 3
  },
  {
    "id": 27,
    "name": "MG Cyberster GT",
    "price": 2670000000,
    "image": "/images/cars/mg-cyberster-exterior.jpg",
    "category": "MG",
    "stock": 0
  },
  {
    "id": 28,
    "name": "VinFast VF 8 Plus",
    "price": 1099000000,
    "image": "/images/cars/vinfast-vf-8-exterior.jpg",
    "category": "VinFast",
    "stock": 2
  },
  {
    "id": 29,
    "name": "BYD SEAL",
    "price": 1360000000,
    "image": "/images/cars/byd-seal-exterior.jpg",
    "category": "BYD",
    "stock": 1
  },
  {
    "id": 30,
    "name": "Tesla Model 3 Performance",
    "price": 2450000000,
    "image": "/images/cars/tesla-model-3-exterior.jpg",
    "category": "Tesla",
    "stock": 4
  },
  {
    "id": 31,
    "name": "Jeep Wrangler Rubicon 4xe",
    "price": 3790000000,
    "image": "/images/cars/jeep-wrangler-exterior.jpg",
    "category": "Jeep",
    "stock": 5
  },
  {
    "id": 32,
    "name": "Ferrari 296 GTB",
    "price": 20900000000,
    "image": "/images/cars/ferrari-296-gtb-exterior.jpg",
    "category": "Ferrari",
    "stock": 3
  },
  {
    "id": 33,
    "name": "Lamborghini Revuelto",
    "price": 35600000000,
    "image": "/images/cars/lamborghini-revuelto-exterior.jpg",
    "category": "Lamborghini",
    "stock": 0
  },
  {
    "id": 34,
    "name": "McLaren 750S",
    "price": 29500000000,
    "image": "/images/cars/mclaren-750s-exterior.jpg",
    "category": "McLaren",
    "stock": 2
  },
  {
    "id": 35,
    "name": "Aston Martin DB12",
    "price": 19500000000,
    "image": "/images/cars/aston-martin-db12-exterior.jpg",
    "category": "Aston Martin",
    "stock": 1
  },
  {
    "id": 36,
    "name": "Bentley Continental GT Speed",
    "price": 26900000000,
    "image": "/images/cars/bentley-continental-gt-exterior.jpg",
    "category": "Bentley",
    "stock": 4
  },
  {
    "id": 37,
    "name": "Rolls-Royce Spectre",
    "price": 42900000000,
    "image": "/images/cars/rolls-royce-spectre-exterior.jpg",
    "category": "Rolls-Royce",
    "stock": 5
  },
  {
    "id": 38,
    "name": "Chevrolet Corvette Stingray",
    "price": 5890000000,
    "image": "/images/cars/chevrolet-corvette-exterior.jpg",
    "category": "Chevrolet",
    "stock": 3
  },
  {
    "id": 39,
    "name": "MINI Cooper S",
    "price": 2390000000,
    "image": "/images/cars/mini-cooper-exterior.jpg",
    "category": "MINI",
    "stock": 0
  },
  {
    "id": 40,
    "name": "Maserati MC20",
    "price": 13900000000,
    "image": "/images/cars/maserati-mc20-exterior.jpg",
    "category": "Maserati",
    "stock": 2
  },
  {
    "id": 41,
    "name": "Lexus RX 350h",
    "price": 3470000000,
    "image": "/images/cars/lexus-rx-350h-exterior.jpg",
    "category": "Lexus",
    "stock": 1
  },
  {
    "id": 42,
    "name": "Lexus NX 350h",
    "price": 2630000000,
    "image": "/images/cars/lexus-nx-350h-exterior.jpg",
    "category": "Lexus",
    "stock": 4
  },
  {
    "id": 43,
    "name": "Lexus ES 300h",
    "price": 2570000000,
    "image": "/images/cars/lexus-es-300h-exterior.jpg",
    "category": "Lexus",
    "stock": 5
  },
  {
    "id": 44,
    "name": "Lexus GX 550",
    "price": 6850000000,
    "image": "/images/cars/lexus-gx-550-exterior.jpg",
    "category": "Lexus",
    "stock": 3
  },
  {
    "id": 45,
    "name": "Lexus RZ 450e",
    "price": 2390000000,
    "image": "/images/cars/lexus-rz-450e-exterior.jpg",
    "category": "Lexus",
    "stock": 0
  },
  {
    "id": 46,
    "name": "Toyota RAV4 Hybrid",
    "price": 1730000000,
    "image": "/images/cars/toyota-rav4-exterior.jpg",
    "category": "Toyota",
    "stock": 2
  },
  {
    "id": 47,
    "name": "Toyota Land Cruiser 250",
    "price": 3490000000,
    "image": "/images/cars/toyota-land-cruiser-250-exterior.jpg",
    "category": "Toyota",
    "stock": 1
  },
  {
    "id": 48,
    "name": "Mitsubishi Xpander Cross",
    "price": 599000000,
    "image": "/images/cars/mitsubishi-xpander-cross-exterior.jpg",
    "category": "Mitsubishi",
    "stock": 4
  },
  {
    "id": 49,
    "name": "Mitsubishi Triton",
    "price": 849000000,
    "image": "/images/cars/mitsubishi-triton-exterior.jpg",
    "category": "Mitsubishi",
    "stock": 5
  },
  {
    "id": 50,
    "name": "Mitsubishi Xforce",
    "price": 639000000,
    "image": "/images/cars/mitsubishi-xforce-exterior.jpg",
    "category": "Mitsubishi",
    "stock": 3
  },
  {
    "id": 51,
    "name": "Ford Ranger Raptor",
    "price": 1209000000,
    "image": "/images/cars/ford-ranger-raptor-exterior.jpg",
    "category": "Ford",
    "stock": 0
  },
  {
    "id": 52,
    "name": "Ford Everest",
    "price": 1349000000,
    "image": "/images/cars/ford-everest-exterior.jpg",
    "category": "Ford",
    "stock": 2
  },
  {
    "id": 53,
    "name": "Ford Mustang Mach-E",
    "price": 1770000000,
    "image": "/images/cars/ford-mustang-mach-e-exterior.jpg",
    "category": "Ford",
    "stock": 1
  },
  {
    "id": 54,
    "name": "Porsche Macan 4 Electric",
    "price": 3660000000,
    "image": "/images/cars/porsche-macan-4-exterior.jpg",
    "category": "Porsche",
    "stock": 4
  },
  {
    "id": 55,
    "name": "Mercedes-AMG G 63",
    "price": 10990000000,
    "image": "/images/cars/amg-g-63-exterior.jpg",
    "category": "Mercedes-AMG",
    "stock": 5
  },
  {
    "id": 56,
    "name": "Audi RS 6 Avant performance",
    "price": 5650000000,
    "image": "/images/cars/audi-rs-6-exterior.jpg",
    "category": "Audi",
    "stock": 3
  },
  {
    "id": 57,
    "name": "Audi Q7 55 TFSI",
    "price": 3040000000,
    "image": "/images/cars/audi-q7-exterior.jpg",
    "category": "Audi",
    "stock": 0
  },
  {
    "id": 58,
    "name": "Honda CR-V Hybrid",
    "price": 1190000000,
    "image": "/images/cars/honda-cr-v-exterior.jpg",
    "category": "Honda",
    "stock": 2
  },
  {
    "id": 59,
    "name": "Honda Accord Hybrid",
    "price": 1450000000,
    "image": "/images/cars/honda-accord-exterior.jpg",
    "category": "Honda",
    "stock": 1
  },
  {
    "id": 60,
    "name": "Mazda CX-5 2.5 Turbo",
    "price": 985000000,
    "image": "/images/cars/mazda-cx-5-exterior.jpg",
    "category": "Mazda",
    "stock": 4
  },
  {
    "id": 61,
    "name": "Hyundai Tucson Hybrid",
    "price": 1040000000,
    "image": "/images/cars/hyundai-tucson-exterior.jpg",
    "category": "Hyundai",
    "stock": 5
  },
  {
    "id": 62,
    "name": "Hyundai Santa Fe Hybrid",
    "price": 1335000000,
    "image": "/images/cars/hyundai-santa-fe-exterior.jpg",
    "category": "Hyundai",
    "stock": 3
  },
  {
    "id": 63,
    "name": "Kia Sportage Hybrid",
    "price": 970000000,
    "image": "/images/cars/kia-sportage-exterior.jpg",
    "category": "Kia",
    "stock": 0
  },
  {
    "id": 64,
    "name": "Kia Carnival Hybrid",
    "price": 1490000000,
    "image": "/images/cars/kia-carnival-exterior.jpg",
    "category": "Kia",
    "stock": 2
  },
  {
    "id": 65,
    "name": "Nissan Rogue",
    "price": 1095000000,
    "image": "/images/cars/nissan-rogue-exterior.jpg",
    "category": "Nissan",
    "stock": 1
  },
  {
    "id": 66,
    "name": "Nissan Ariya",
    "price": 1380000000,
    "image": "/images/cars/nissan-ariya-exterior.jpg",
    "category": "Nissan",
    "stock": 4
  },
  {
    "id": 67,
    "name": "Subaru Forester Sport",
    "price": 1135000000,
    "image": "/images/cars/subaru-forester-exterior.jpg",
    "category": "Subaru",
    "stock": 5
  },
  {
    "id": 68,
    "name": "Subaru Outback Wilderness",
    "price": 1780000000,
    "image": "/images/cars/subaru-outback-exterior.jpg",
    "category": "Subaru",
    "stock": 3
  },
  {
    "id": 69,
    "name": "Suzuki Swift Hybrid",
    "price": 505000000,
    "image": "/images/cars/suzuki-swift-exterior.jpg",
    "category": "Suzuki",
    "stock": 0
  },
  {
    "id": 70,
    "name": "Suzuki XL7 Hybrid",
    "price": 549000000,
    "image": "/images/cars/suzuki-xl7-exterior.jpg",
    "category": "Suzuki",
    "stock": 2
  },
  {
    "id": 71,
    "name": "Volkswagen Tiguan",
    "price": 1460000000,
    "image": "/images/cars/volkswagen-tiguan-exterior.jpg",
    "category": "Volkswagen",
    "stock": 1
  },
  {
    "id": 72,
    "name": "Volkswagen ID.4",
    "price": 1220000000,
    "image": "/images/cars/volkswagen-id-4-exterior.jpg",
    "category": "Volkswagen",
    "stock": 4
  },
  {
    "id": 73,
    "name": "Volvo XC60",
    "price": 2490000000,
    "image": "/images/cars/volvo-xc60-exterior.jpg",
    "category": "Volvo",
    "stock": 5
  },
  {
    "id": 74,
    "name": "Volvo XC90",
    "price": 3290000000,
    "image": "/images/cars/volvo-xc90-exterior.jpg",
    "category": "Volvo",
    "stock": 3
  },
  {
    "id": 75,
    "name": "Land Rover Range Rover Sport",
    "price": 6540000000,
    "image": "/images/cars/land-rover-range-rover-sport-exterior.jpg",
    "category": "Land Rover",
    "stock": 0
  },
  {
    "id": 76,
    "name": "Land Rover Discovery",
    "price": 3890000000,
    "image": "/images/cars/land-rover-discovery-exterior.jpg",
    "category": "Land Rover",
    "stock": 2
  },
  {
    "id": 77,
    "name": "Peugeot 3008",
    "price": 1160000000,
    "image": "/images/cars/peugeot-3008-exterior.jpg",
    "category": "Peugeot",
    "stock": 1
  },
  {
    "id": 78,
    "name": "Peugeot 5008",
    "price": 1240000000,
    "image": "/images/cars/peugeot-5008-exterior.jpg",
    "category": "Peugeot",
    "stock": 4
  },
  {
    "id": 79,
    "name": "MG MG4 EV",
    "price": 805000000,
    "image": "/images/cars/mg-4-exterior.jpg",
    "category": "MG",
    "stock": 5
  },
  {
    "id": 80,
    "name": "MG HS",
    "price": 688000000,
    "image": "/images/cars/mg-hs-exterior.jpg",
    "category": "MG",
    "stock": 3
  },
  {
    "id": 81,
    "name": "VinFast VF 7",
    "price": 859000000,
    "image": "/images/cars/vinfast-vf-7-exterior.jpg",
    "category": "VinFast",
    "stock": 0
  },
  {
    "id": 82,
    "name": "BYD ATTO 3",
    "price": 805000000,
    "image": "/images/cars/byd-atto-3-exterior.jpg",
    "category": "BYD",
    "stock": 2
  },
  {
    "id": 83,
    "name": "BYD DOLPHIN",
    "price": 595000000,
    "image": "/images/cars/byd-dolphin-exterior.jpg",
    "category": "BYD",
    "stock": 1
  },
  {
    "id": 84,
    "name": "Tesla Model Y",
    "price": 1870000000,
    "image": "/images/cars/tesla-model-y-exterior.jpg",
    "category": "Tesla",
    "stock": 4
  },
  {
    "id": 85,
    "name": "Tesla Model S",
    "price": 3160000000,
    "image": "/images/cars/tesla-model-s-exterior.jpg",
    "category": "Tesla",
    "stock": 5
  },
  {
    "id": 86,
    "name": "Jeep Grand Cherokee",
    "price": 5990000000,
    "image": "/images/cars/jeep-grand-cherokee-exterior.jpg",
    "category": "Jeep",
    "stock": 3
  },
  {
    "id": 87,
    "name": "Jeep Gladiator",
    "price": 3380000000,
    "image": "/images/cars/jeep-gladiator-exterior.jpg",
    "category": "Jeep",
    "stock": 0
  },
  {
    "id": 88,
    "name": "Ferrari Roma",
    "price": 14860000000,
    "image": "/images/cars/ferrari-roma-exterior.jpg",
    "category": "Ferrari",
    "stock": 2
  },
  {
    "id": 89,
    "name": "Ferrari Purosangue",
    "price": 31800000000,
    "image": "/images/cars/ferrari-purosangue-exterior.jpg",
    "category": "Ferrari",
    "stock": 1
  },
  {
    "id": 90,
    "name": "Lamborghini Urus SE",
    "price": 20690000000,
    "image": "/images/cars/lamborghini-urus-se-exterior.jpg",
    "category": "Lamborghini",
    "stock": 4
  },
  {
    "id": 91,
    "name": "Lamborghini Temerario",
    "price": 22150000000,
    "image": "/images/cars/lamborghini-temerario-exterior.jpg",
    "category": "Lamborghini",
    "stock": 5
  },
  {
    "id": 92,
    "name": "McLaren Artura",
    "price": 14250000000,
    "image": "/images/cars/mclaren-artura-exterior.jpg",
    "category": "McLaren",
    "stock": 3
  },
  {
    "id": 93,
    "name": "McLaren GTS",
    "price": 11790000000,
    "image": "/images/cars/mclaren-gts-exterior.jpg",
    "category": "McLaren",
    "stock": 0
  },
  {
    "id": 94,
    "name": "Aston Martin Vantage",
    "price": 13490000000,
    "image": "/images/cars/aston-martin-vantage-exterior.jpg",
    "category": "Aston Martin",
    "stock": 2
  },
  {
    "id": 95,
    "name": "Aston Martin DBX707",
    "price": 21750000000,
    "image": "/images/cars/aston-martin-dbx707-exterior.jpg",
    "category": "Aston Martin",
    "stock": 1
  },
  {
    "id": 96,
    "name": "Bentley Bentayga EWB",
    "price": 18190000000,
    "image": "/images/cars/bentley-bentayga-exterior.jpg",
    "category": "Bentley",
    "stock": 4
  },
  {
    "id": 97,
    "name": "Bentley Flying Spur Speed",
    "price": 20350000000,
    "image": "/images/cars/bentley-flying-spur-exterior.jpg",
    "category": "Bentley",
    "stock": 5
  },
  {
    "id": 98,
    "name": "Rolls-Royce Ghost",
    "price": 36790000000,
    "image": "/images/cars/rolls-royce-ghost-exterior.jpg",
    "category": "Rolls-Royce",
    "stock": 3
  },
  {
    "id": 99,
    "name": "Rolls-Royce Cullinan",
    "price": 42590000000,
    "image": "/images/cars/rolls-royce-cullinan-exterior.jpg",
    "category": "Rolls-Royce",
    "stock": 0
  },
  {
    "id": 100,
    "name": "Chevrolet Tahoe",
    "price": 3380000000,
    "image": "/images/cars/chevrolet-tahoe-exterior.jpg",
    "category": "Chevrolet",
    "stock": 2
  },
  {
    "id": 101,
    "name": "Chevrolet Silverado 1500",
    "price": 3170000000,
    "image": "/images/cars/chevrolet-silverado-exterior.jpg",
    "category": "Chevrolet",
    "stock": 1
  },
  {
    "id": 102,
    "name": "MINI Countryman S ALL4",
    "price": 2120000000,
    "image": "/images/cars/mini-countryman-exterior.jpg",
    "category": "MINI",
    "stock": 4
  },
  {
    "id": 103,
    "name": "MINI Aceman SE",
    "price": 1710000000,
    "image": "/images/cars/mini-aceman-exterior.jpg",
    "category": "MINI",
    "stock": 5
  },
  {
    "id": 104,
    "name": "Maserati Grecale Trofeo",
    "price": 4980000000,
    "image": "/images/cars/maserati-grecale-exterior.jpg",
    "category": "Maserati",
    "stock": 3
  },
  {
    "id": 105,
    "name": "Maserati GranTurismo Trofeo",
    "price": 9490000000,
    "image": "/images/cars/maserati-granturismo-exterior.jpg",
    "category": "Maserati",
    "stock": 0
  },
  {
    "id": 106,
    "name": "BMW X5 M Competition",
    "price": 7200000000,
    "image": "/images/cars/bmw-x5-m-exterior.jpg",
    "category": "BMW",
    "stock": 2
  },
  {
    "id": 107,
    "name": "BMW M340i xDrive",
    "price": 3140000000,
    "image": "/images/cars/bmw-m340i-exterior.jpg",
    "category": "BMW",
    "stock": 1
  },
  {
    "id": 108,
    "name": "BMW M4 Competition",
    "price": 5050000000,
    "image": "/images/cars/bmw-m4-silver-exterior.jpg",
    "category": "BMW",
    "stock": 4
  },
  {
    "id": 109,
    "name": "Porsche Taycan Turbo S",
    "price": 6310000000,
    "image": "/images/cars/porsche-taycan-turbo-s-exterior.jpg",
    "category": "Porsche",
    "stock": 5
  },
  {
    "id": 110,
    "name": "Porsche Macan 4 Electric",
    "price": 3540000000,
    "image": "/images/cars/porsche-macan-4-exterior.jpg",
    "category": "Porsche",
    "stock": 3
  },
  {
    "id": 111,
    "name": "Porsche 911 GT3",
    "price": 15000000000,
    "image": "/images/cars/porsche-911-gt3-exterior.jpg",
    "category": "Porsche",
    "stock": 0
  },
  {
    "id": 112,
    "name": "Mercedes-AMG C 63 S E PERFORMANCE",
    "price": 5170000000,
    "image": "/images/cars/amg-c-63-exterior.jpg",
    "category": "Mercedes-AMG",
    "stock": 2
  },
  {
    "id": 113,
    "name": "Mercedes-AMG G 63",
    "price": 10170000000,
    "image": "/images/cars/amg-g-63-exterior.jpg",
    "category": "Mercedes-AMG",
    "stock": 1
  },
  {
    "id": 114,
    "name": "Mercedes-AMG GT 63 4MATIC+",
    "price": 12370000000,
    "image": "/images/cars/amg-gt-63-exterior.jpg",
    "category": "Mercedes-AMG",
    "stock": 4
  },
  {
    "id": 115,
    "name": "Audi RS 6 Avant performance",
    "price": 5440000000,
    "image": "/images/cars/audi-rs-6-exterior.jpg",
    "category": "Audi",
    "stock": 5
  },
  {
    "id": 116,
    "name": "Audi Q7 55 TFSI",
    "price": 2950000000,
    "image": "/images/cars/audi-q7-exterior.jpg",
    "category": "Audi",
    "stock": 3
  },
  {
    "id": 117,
    "name": "Audi RS 5 Sportback",
    "price": 4350000000,
    "image": "/images/cars/audi-rs-5-exterior.jpg",
    "category": "Audi",
    "stock": 0
  },
  {
    "id": 118,
    "name": "Ford Ranger Raptor",
    "price": 1190000000,
    "image": "/images/cars/ford-ranger-raptor-exterior.jpg",
    "category": "Ford",
    "stock": 2
  },
  {
    "id": 119,
    "name": "Ford Everest",
    "price": 1300000000,
    "image": "/images/cars/ford-everest-exterior.jpg",
    "category": "Ford",
    "stock": 1
  },
  {
    "id": 120,
    "name": "Toyota Corolla Cross Hybrid",
    "price": 798000000,
    "image": "/images/cars/toyota-corolla-cross-exterior.jpg",
    "category": "Toyota",
    "stock": 4
  },
  {
    "id": 121,
    "name": "Toyota RAV4 Hybrid",
    "price": 1650000000,
    "image": "/images/cars/toyota-rav4-exterior.jpg",
    "category": "Toyota",
    "stock": 5
  },
  {
    "id": 122,
    "name": "Honda CR-V Hybrid",
    "price": 1150000000,
    "image": "/images/cars/honda-cr-v-exterior.jpg",
    "category": "Honda",
    "stock": 3
  },
  {
    "id": 123,
    "name": "Honda Accord Hybrid",
    "price": 1380000000,
    "image": "/images/cars/honda-accord-exterior.jpg",
    "category": "Honda",
    "stock": 0
  },
  {
    "id": 124,
    "name": "Honda Civic Type R",
    "price": 2220000000,
    "image": "/images/cars/honda-civic-type-r-exterior.jpg",
    "category": "Honda",
    "stock": 2
  },
  {
    "id": 125,
    "name": "Mazda CX-5 2.5 Turbo",
    "price": 966000000,
    "image": "/images/cars/mazda-cx-5-exterior.jpg",
    "category": "Mazda",
    "stock": 1
  },
  {
    "id": 126,
    "name": "Mazda 3 Sedan",
    "price": 682000000,
    "image": "/images/cars/mazda-3-exterior.jpg",
    "category": "Mazda",
    "stock": 4
  },
  {
    "id": 127,
    "name": "Mazda MX-5 RF",
    "price": 1520000000,
    "image": "/images/cars/mazda-mx-5-exterior.jpg",
    "category": "Mazda",
    "stock": 5
  },
  {
    "id": 128,
    "name": "Hyundai Tucson Hybrid",
    "price": 1030000000,
    "image": "/images/cars/hyundai-tucson-exterior.jpg",
    "category": "Hyundai",
    "stock": 3
  },
  {
    "id": 129,
    "name": "Hyundai Santa Fe Hybrid",
    "price": 1340000000,
    "image": "/images/cars/hyundai-santa-fe-exterior.jpg",
    "category": "Hyundai",
    "stock": 0
  },
  {
    "id": 130,
    "name": "Hyundai IONIQ 5 N",
    "price": 2810000000,
    "image": "/images/cars/hyundai-ioniq-5-exterior.jpg",
    "category": "Hyundai",
    "stock": 2
  },
  {
    "id": 131,
    "name": "Kia Sportage Hybrid",
    "price": 921000000,
    "image": "/images/cars/kia-sportage-exterior.jpg",
    "category": "Kia",
    "stock": 1
  },
  {
    "id": 132,
    "name": "Kia Carnival Hybrid",
    "price": 1430000000,
    "image": "/images/cars/kia-carnival-exterior.jpg",
    "category": "Kia",
    "stock": 4
  },
  {
    "id": 133,
    "name": "Kia EV6 GT",
    "price": 2520000000,
    "image": "/images/cars/kia-ev6-exterior.jpg",
    "category": "Kia",
    "stock": 5
  },
  {
    "id": 134,
    "name": "Nissan Rogue",
    "price": 1050000000,
    "image": "/images/cars/nissan-rogue-exterior.jpg",
    "category": "Nissan",
    "stock": 3
  },
  {
    "id": 135,
    "name": "Nissan Ariya",
    "price": 1350000000,
    "image": "/images/cars/nissan-ariya-exterior.jpg",
    "category": "Nissan",
    "stock": 0
  },
  {
    "id": 136,
    "name": "Nissan Z Performance",
    "price": 2760000000,
    "image": "/images/cars/nissan-z-exterior.jpg",
    "category": "Nissan",
    "stock": 2
  },
  {
    "id": 137,
    "name": "Mitsubishi Xpander Cross",
    "price": 568000000,
    "image": "/images/cars/mitsubishi-xpander-cross-exterior.jpg",
    "category": "Mitsubishi",
    "stock": 1
  },
  {
    "id": 138,
    "name": "Mitsubishi Triton",
    "price": 821000000,
    "image": "/images/cars/mitsubishi-triton-exterior.jpg",
    "category": "Mitsubishi",
    "stock": 4
  },
  {
    "id": 139,
    "name": "Subaru Forester Sport",
    "price": 1090000000,
    "image": "/images/cars/subaru-forester-exterior.jpg",
    "category": "Subaru",
    "stock": 5
  },
  {
    "id": 140,
    "name": "Subaru Outback Wilderness",
    "price": 1740000000,
    "image": "/images/cars/subaru-outback-exterior.jpg",
    "category": "Subaru",
    "stock": 3
  },
  {
    "id": 141,
    "name": "Subaru WRX",
    "price": 1930000000,
    "image": "/images/cars/subaru-wrx-exterior.jpg",
    "category": "Subaru",
    "stock": 0
  },
  {
    "id": 142,
    "name": "Suzuki Swift Hybrid",
    "price": 484000000,
    "image": "/images/cars/suzuki-swift-exterior.jpg",
    "category": "Suzuki",
    "stock": 2
  },
  {
    "id": 143,
    "name": "Suzuki XL7 Hybrid",
    "price": 552000000,
    "image": "/images/cars/suzuki-xl7-exterior.jpg",
    "category": "Suzuki",
    "stock": 1
  },
  {
    "id": 144,
    "name": "Suzuki Jimny",
    "price": 757000000,
    "image": "/images/cars/suzuki-jimny-exterior.jpg",
    "category": "Suzuki",
    "stock": 4
  },
  {
    "id": 145,
    "name": "Volkswagen Tiguan",
    "price": 1390000000,
    "image": "/images/cars/volkswagen-tiguan-exterior.jpg",
    "category": "Volkswagen",
    "stock": 5
  },
  {
    "id": 146,
    "name": "Volkswagen ID.4",
    "price": 1170000000,
    "image": "/images/cars/volkswagen-id-4-exterior.jpg",
    "category": "Volkswagen",
    "stock": 3
  },
  {
    "id": 147,
    "name": "Volkswagen Golf R",
    "price": 2120000000,
    "image": "/images/cars/volkswagen-golf-r-exterior.jpg",
    "category": "Volkswagen",
    "stock": 0
  },
  {
    "id": 148,
    "name": "Volvo XC60",
    "price": 2460000000,
    "image": "/images/cars/volvo-xc60-exterior.jpg",
    "category": "Volvo",
    "stock": 2
  },
  {
    "id": 149,
    "name": "Volvo XC90",
    "price": 3160000000,
    "image": "/images/cars/volvo-xc90-exterior.jpg",
    "category": "Volvo",
    "stock": 1
  },
  {
    "id": 150,
    "name": "Volvo EX30",
    "price": 1370000000,
    "image": "/images/cars/volvo-ex30-exterior.jpg",
    "category": "Volvo",
    "stock": 4
  },
  {
    "id": 151,
    "name": "Land Rover Range Rover Sport",
    "price": 6240000000,
    "image": "/images/cars/land-rover-range-rover-sport-exterior.jpg",
    "category": "Land Rover",
    "stock": 5
  },
  {
    "id": 152,
    "name": "Land Rover Discovery",
    "price": 3700000000,
    "image": "/images/cars/land-rover-discovery-exterior.jpg",
    "category": "Land Rover",
    "stock": 3
  },
  {
    "id": 153,
    "name": "Land Rover Defender 110 P400",
    "price": 5230000000,
    "image": "/images/cars/land-rover-defender-exterior.jpg",
    "category": "Land Rover",
    "stock": 0
  },
  {
    "id": 154,
    "name": "Peugeot 3008",
    "price": 1100000000,
    "image": "/images/cars/peugeot-3008-exterior.jpg",
    "category": "Peugeot",
    "stock": 2
  },
  {
    "id": 155,
    "name": "Peugeot 5008",
    "price": 1180000000,
    "image": "/images/cars/peugeot-5008-exterior.jpg",
    "category": "Peugeot",
    "stock": 1
  },
  {
    "id": 156,
    "name": "Peugeot 408 GT",
    "price": 1110000000,
    "image": "/images/cars/peugeot-408-exterior.jpg",
    "category": "Peugeot",
    "stock": 4
  },
  {
    "id": 157,
    "name": "MG MG4 EV",
    "price": 817000000,
    "image": "/images/cars/mg-4-exterior.jpg",
    "category": "MG",
    "stock": 5
  },
  {
    "id": 158,
    "name": "MG HS",
    "price": 681000000,
    "image": "/images/cars/mg-hs-exterior.jpg",
    "category": "MG",
    "stock": 3
  },
  {
    "id": 159,
    "name": "MG Cyberster GT",
    "price": 2610000000,
    "image": "/images/cars/mg-cyberster-exterior.jpg",
    "category": "MG",
    "stock": 0
  },
  {
    "id": 160,
    "name": "VinFast VF 6",
    "price": 643000000,
    "image": "/images/cars/vinfast-vf-6-exterior.jpg",
    "category": "VinFast",
    "stock": 2
  },
  {
    "id": 161,
    "name": "VinFast VF 7",
    "price": 833000000,
    "image": "/images/cars/vinfast-vf-7-exterior.jpg",
    "category": "VinFast",
    "stock": 1
  },
  {
    "id": 162,
    "name": "VinFast VF 8 Plus",
    "price": 1060000000,
    "image": "/images/cars/vinfast-vf-8-exterior.jpg",
    "category": "VinFast",
    "stock": 4
  },
  {
    "id": 163,
    "name": "BYD ATTO 3",
    "price": 771000000,
    "image": "/images/cars/byd-atto-3-exterior.jpg",
    "category": "BYD",
    "stock": 5
  },
  {
    "id": 164,
    "name": "BYD DOLPHIN",
    "price": 576000000,
    "image": "/images/cars/byd-dolphin-exterior.jpg",
    "category": "BYD",
    "stock": 3
  },
  {
    "id": 165,
    "name": "BYD SEAL",
    "price": 1310000000,
    "image": "/images/cars/byd-seal-exterior.jpg",
    "category": "BYD",
    "stock": 0
  },
  {
    "id": 166,
    "name": "Tesla Model Y",
    "price": 1820000000,
    "image": "/images/cars/tesla-model-y-exterior.jpg",
    "category": "Tesla",
    "stock": 2
  },
  {
    "id": 167,
    "name": "Tesla Model S",
    "price": 3070000000,
    "image": "/images/cars/tesla-model-s-exterior.jpg",
    "category": "Tesla",
    "stock": 1
  },
  {
    "id": 168,
    "name": "Tesla Model 3 Performance",
    "price": 2360000000,
    "image": "/images/cars/tesla-model-3-exterior.jpg",
    "category": "Tesla",
    "stock": 4
  },
  {
    "id": 169,
    "name": "Jeep Grand Cherokee",
    "price": 5510000000,
    "image": "/images/cars/jeep-grand-cherokee-exterior.jpg",
    "category": "Jeep",
    "stock": 5
  },
  {
    "id": 170,
    "name": "Jeep Gladiator",
    "price": 3400000000,
    "image": "/images/cars/jeep-gladiator-exterior.jpg",
    "category": "Jeep",
    "stock": 3
  },
  {
    "id": 171,
    "name": "Jeep Wrangler Rubicon 4xe",
    "price": 3590000000,
    "image": "/images/cars/jeep-wrangler-exterior.jpg",
    "category": "Jeep",
    "stock": 0
  },
  {
    "id": 172,
    "name": "Ferrari Roma",
    "price": 14140000000,
    "image": "/images/cars/ferrari-roma-exterior.jpg",
    "category": "Ferrari",
    "stock": 2
  },
  {
    "id": 173,
    "name": "Ferrari Purosangue",
    "price": 32570000000,
    "image": "/images/cars/ferrari-purosangue-exterior.jpg",
    "category": "Ferrari",
    "stock": 1
  },
  {
    "id": 174,
    "name": "Ferrari 296 GTB",
    "price": 19210000000,
    "image": "/images/cars/ferrari-296-gtb-exterior.jpg",
    "category": "Ferrari",
    "stock": 4
  },
  {
    "id": 175,
    "name": "Lamborghini Urus SE",
    "price": 20640000000,
    "image": "/images/cars/lamborghini-urus-se-exterior.jpg",
    "category": "Lamborghini",
    "stock": 5
  },
  {
    "id": 176,
    "name": "Lamborghini Temerario",
    "price": 21050000000,
    "image": "/images/cars/lamborghini-temerario-exterior.jpg",
    "category": "Lamborghini",
    "stock": 3
  },
  {
    "id": 177,
    "name": "Lamborghini Revuelto",
    "price": 32800000000,
    "image": "/images/cars/lamborghini-revuelto-exterior.jpg",
    "category": "Lamborghini",
    "stock": 0
  },
  {
    "id": 178,
    "name": "McLaren Artura",
    "price": 13220000000,
    "image": "/images/cars/mclaren-artura-exterior.jpg",
    "category": "McLaren",
    "stock": 2
  },
  {
    "id": 179,
    "name": "McLaren GTS",
    "price": 11890000000,
    "image": "/images/cars/mclaren-gts-exterior.jpg",
    "category": "McLaren",
    "stock": 1
  },
  {
    "id": 180,
    "name": "McLaren 750S",
    "price": 26800000000,
    "image": "/images/cars/mclaren-750s-exterior.jpg",
    "category": "McLaren",
    "stock": 4
  },
  {
    "id": 181,
    "name": "Aston Martin Vantage",
    "price": 13790000000,
    "image": "/images/cars/aston-martin-vantage-exterior.jpg",
    "category": "Aston Martin",
    "stock": 5
  },
  {
    "id": 182,
    "name": "Aston Martin DBX707",
    "price": 19990000000,
    "image": "/images/cars/aston-martin-dbx707-exterior.jpg",
    "category": "Aston Martin",
    "stock": 3
  },
  {
    "id": 183,
    "name": "Aston Martin DB12",
    "price": 19870000000,
    "image": "/images/cars/aston-martin-db12-exterior.jpg",
    "category": "Aston Martin",
    "stock": 0
  },
  {
    "id": 184,
    "name": "Bentley Bentayga EWB",
    "price": 17570000000,
    "image": "/images/cars/bentley-bentayga-exterior.jpg",
    "category": "Bentley",
    "stock": 2
  },
  {
    "id": 185,
    "name": "Bentley Flying Spur Speed",
    "price": 18670000000,
    "image": "/images/cars/bentley-flying-spur-exterior.jpg",
    "category": "Bentley",
    "stock": 1
  },
  {
    "id": 186,
    "name": "Bentley Continental GT Speed",
    "price": 25830000000,
    "image": "/images/cars/bentley-continental-gt-exterior.jpg",
    "category": "Bentley",
    "stock": 4
  },
  {
    "id": 187,
    "name": "Rolls-Royce Ghost",
    "price": 36810000000,
    "image": "/images/cars/rolls-royce-ghost-exterior.jpg",
    "category": "Rolls-Royce",
    "stock": 5
  },
  {
    "id": 188,
    "name": "Rolls-Royce Cullinan",
    "price": 39320000000,
    "image": "/images/cars/rolls-royce-cullinan-exterior.jpg",
    "category": "Rolls-Royce",
    "stock": 3
  },
  {
    "id": 189,
    "name": "Rolls-Royce Spectre",
    "price": 43100000000,
    "image": "/images/cars/rolls-royce-spectre-exterior.jpg",
    "category": "Rolls-Royce",
    "stock": 0
  },
  {
    "id": 190,
    "name": "Chevrolet Tahoe",
    "price": 3240000000,
    "image": "/images/cars/chevrolet-tahoe-exterior.jpg",
    "category": "Chevrolet",
    "stock": 2
  },
  {
    "id": 191,
    "name": "Chevrolet Silverado 1500",
    "price": 3080000000,
    "image": "/images/cars/chevrolet-silverado-exterior.jpg",
    "category": "Chevrolet",
    "stock": 1
  },
  {
    "id": 192,
    "name": "Chevrolet Corvette Stingray",
    "price": 5660000000,
    "image": "/images/cars/chevrolet-corvette-exterior.jpg",
    "category": "Chevrolet",
    "stock": 4
  },
  {
    "id": 193,
    "name": "MINI Countryman S ALL4",
    "price": 2000000000,
    "image": "/images/cars/mini-countryman-exterior.jpg",
    "category": "MINI",
    "stock": 5
  },
  {
    "id": 194,
    "name": "MINI Aceman SE",
    "price": 1730000000,
    "image": "/images/cars/mini-aceman-exterior.jpg",
    "category": "MINI",
    "stock": 3
  },
  {
    "id": 195,
    "name": "MINI Cooper S",
    "price": 2300000000,
    "image": "/images/cars/mini-cooper-exterior.jpg",
    "category": "MINI",
    "stock": 0
  },
  {
    "id": 196,
    "name": "Maserati Grecale Trofeo",
    "price": 4790000000,
    "image": "/images/cars/maserati-grecale-exterior.jpg",
    "category": "Maserati",
    "stock": 2
  },
  {
    "id": 197,
    "name": "Maserati GranTurismo Trofeo",
    "price": 9480000000,
    "image": "/images/cars/maserati-granturismo-exterior.jpg",
    "category": "Maserati",
    "stock": 1
  },
  {
    "id": 198,
    "name": "Maserati MC20",
    "price": 13310000000,
    "image": "/images/cars/maserati-mc20-exterior.jpg",
    "category": "Maserati",
    "stock": 4
  }
]
