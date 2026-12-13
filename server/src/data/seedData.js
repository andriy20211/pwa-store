const INITIAL_PRODUCTS = [
  {
    _id: '65f1a0010000000000000001',
    sku: 'SF-JK-01',
    title: 'Куртка-бомбер утеплена TechShell',
    category: 'Верхній одяг',
    brand: 'URBAN CORE',
    price: 3490,
    fitType: 'regular',
    colorName: 'Чорний',
    colorHex: '#1F2937',
    fabric: '100% водовідштовхувальний поліестер, утеплювач Hollowsoft 150 г/м²',
    description: 'Вітрозахисний демісезонний бомбер із анатомічним кроєм рукава та прихованими кишенями на блискавці.',
    tags: ['осінь', 'весна', 'куртка', 'streetwear', 'чорний', 'вологозахист'],
    images: [
      { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80' },
      { label: 'Посадка на моделі', url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80' }
    ],
    sizeChart: [
      { size: 'S', chestMin: 90, chestMax: 95, heightMin: 166, heightMax: 173 },
      { size: 'M', chestMin: 96, chestMax: 101, heightMin: 172, heightMax: 179 },
      { size: 'L', chestMin: 102, chestMax: 107, heightMin: 178, heightMax: 185 },
      { size: 'XL', chestMin: 108, chestMax: 114, heightMin: 183, heightMax: 192 }
    ],
    variants: [
      { size: 'S', stock: 3, reserved: 0 },
      { size: 'M', stock: 5, reserved: 0 },
      { size: 'L', stock: 2, reserved: 0 },
      { size: 'XL', stock: 0, reserved: 0 }
    ],
    fitStats: { runsSmallCount: 2, trueToSizeCount: 18, runsLargeCount: 1 },
    reviews: [
      { author: 'Олександр К.', height: 178, weight: 75, size: 'M', fit: 'true_to_size', text: 'Сіла ідеально по плечах, під низ ще спокійно влазить худі.' }
    ]
  },
  {
    _id: '65f1a0010000000000000002',
    sku: 'SF-HD-02',
    title: 'Худі важке Heavyweight 460g',
    category: 'Худі',
    brand: 'MONOLITH',
    price: 2190,
    fitType: 'oversize',
    colorName: 'Графіт',
    colorHex: '#374151',
    fabric: '100% органічна бавовна (трьохнитка петля без начосу, 460 г/м²)',
    description: 'Об’ємне худі зі спущеною лінією плеча та подвійним капюшоном, що тримає форму після прання.',
    tags: ['осінь', 'зима', 'худі', 'oversize', 'бавовна', 'база'],
    images: [
      { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80' },
      { label: 'Посадка Oversize', url: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=80' }
    ],
    sizeChart: [
      { size: 'XS', chestMin: 86, chestMax: 92, heightMin: 160, heightMax: 168 },
      { size: 'S', chestMin: 92, chestMax: 98, heightMin: 167, heightMax: 175 },
      { size: 'M', chestMin: 98, chestMax: 105, heightMin: 174, heightMax: 182 },
      { size: 'L', chestMin: 105, chestMax: 112, heightMin: 180, heightMax: 190 }
    ],
    variants: [
      { size: 'XS', stock: 4, reserved: 0 },
      { size: 'S', stock: 6, reserved: 0 },
      { size: 'M', stock: 4, reserved: 0 },
      { size: 'L', stock: 1, reserved: 0 }
    ],
    fitStats: { runsSmallCount: 1, trueToSizeCount: 14, runsLargeCount: 9 },
    reviews: [
      { author: 'Максим Р.', height: 176, weight: 72, size: 'M', fit: 'runs_large', text: 'Доволі вільне, якщо любите ближче до тіла — беріть на розмір менше.' }
    ]
  },
  {
    _id: '65f1a0010000000000000003',
    sku: 'SF-JN-03',
    title: 'Джинси прямі Selvedge Raw Denim',
    category: 'Джинси',
    brand: 'KINETIC',
    price: 2450,
    fitType: 'regular',
    colorName: 'Синій',
    colorHex: '#1E3A8A',
    fabric: '99% бавовна денім 13.5 oz, 1% еластан',
    description: 'Класичні прямі джинси середньої посадки зі щільного темно-синього деніму.',
    tags: ['денім', 'джинси', 'база', 'осінь', 'весна', 'streetwear'],
    images: [
      { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80' },
      { label: 'Крій та посадка', url: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80' }
    ],
    sizeChart: [
      { size: 'S', chestMin: 88, chestMax: 94, heightMin: 168, heightMax: 175 },
      { size: 'M', chestMin: 95, chestMax: 101, heightMin: 174, heightMax: 181 },
      { size: 'L', chestMin: 102, chestMax: 108, heightMin: 180, heightMax: 188 },
      { size: 'XL', chestMin: 109, chestMax: 115, heightMin: 185, heightMax: 194 }
    ],
    variants: [
      { size: 'S', stock: 2, reserved: 0 },
      { size: 'M', stock: 7, reserved: 0 },
      { size: 'L', stock: 5, reserved: 0 },
      { size: 'XL', stock: 3, reserved: 0 }
    ],
    fitStats: { runsSmallCount: 11, trueToSizeCount: 5, runsLargeCount: 0 },
    reviews: [
      { author: 'Андрій Л.', height: 179, weight: 76, size: 'L', fit: 'runs_small', text: 'Трохи маломірять у поясі! На свої звичні M взяв L — сіли супер.' }
    ]
  },
  {
    _id: '65f1a0010000000000000004',
    sku: 'SF-TS-04',
    title: 'Футболка базова Supima Cotton',
    category: 'Футболки',
    brand: 'MONOLITH',
    price: 890,
    fitType: 'regular',
    colorName: 'Сірий',
    colorHex: '#4B5563',
    fabric: '100% довговолокниста бавовна Supima, щільність 220 г/м²',
    description: 'Базова футболка з посиленим коміром-рибаною, не втрачає колір та форму після 50+ циклів прання.',
    tags: ['літо', 'весна', 'футболка', 'база', 'бавовна'],
    images: [
      { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80' },
      { label: 'Посадка Regular', url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80' }
    ],
    sizeChart: [
      { size: 'XS', chestMin: 84, chestMax: 90, heightMin: 160, heightMax: 168 },
      { size: 'S', chestMin: 90, chestMax: 96, heightMin: 167, heightMax: 174 },
      { size: 'M', chestMin: 96, chestMax: 102, heightMin: 173, heightMax: 180 },
      { size: 'L', chestMin: 102, chestMax: 108, heightMin: 179, heightMax: 187 },
      { size: 'XL', chestMin: 108, chestMax: 114, heightMin: 185, heightMax: 193 }
    ],
    variants: [
      { size: 'XS', stock: 5, reserved: 0 },
      { size: 'S', stock: 8, reserved: 0 },
      { size: 'M', stock: 10, reserved: 0 },
      { size: 'L', stock: 6, reserved: 0 },
      { size: 'XL', stock: 4, reserved: 0 }
    ],
    fitStats: { runsSmallCount: 1, trueToSizeCount: 24, runsLargeCount: 2 },
    reviews: [
      { author: 'Олег Т.', height: 177, weight: 73, size: 'M', fit: 'true_to_size', text: 'Ідеальна база, M сів чітко по фігурі.' }
    ]
  }
];

module.exports = { INITIAL_PRODUCTS };