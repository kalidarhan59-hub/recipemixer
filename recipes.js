export const INGREDIENTS = [
  // Овощи (vegetable)
  { id: 'tomato', name: 'Помидор', category: 'vegetable', emoji: '🍅', calories: 18, protein: 0.9, fat: 0.2, carbs: 3.9, unit: 'г', defaultQty: 150 },
  { id: 'onion', name: 'Лук', category: 'vegetable', emoji: '🧅', calories: 40, protein: 1.1, fat: 0.1, carbs: 9.3, unit: 'г', defaultQty: 50 },
  { id: 'garlic', name: 'Чеснок', category: 'vegetable', emoji: '🧄', calories: 149, protein: 6.4, fat: 0.5, carbs: 33.1, unit: 'г', defaultQty: 10 },
  { id: 'basil', name: 'Базилик', category: 'vegetable', emoji: '🌿', calories: 23, protein: 3.2, fat: 0.6, carbs: 2.7, unit: 'г', defaultQty: 10 },
  { id: 'bellpepper', name: 'Болгарский перец', category: 'vegetable', emoji: '🫑', calories: 20, protein: 0.8, fat: 0.2, carbs: 4.6, unit: 'г', defaultQty: 100 },
  { id: 'potato', name: 'Картофель', category: 'vegetable', emoji: '🥔', calories: 77, protein: 2.0, fat: 0.4, carbs: 17.5, unit: 'г', defaultQty: 200 },
  { id: 'broccoli', name: 'Брокколи', category: 'vegetable', emoji: '🥦', calories: 34, protein: 2.8, fat: 0.4, carbs: 6.6, unit: 'г', defaultQty: 150 },
  { id: 'carrot', name: 'Морковь', category: 'vegetable', emoji: '🥕', calories: 41, protein: 0.9, fat: 0.1, carbs: 9.6, unit: 'г', defaultQty: 80 },
  { id: 'beetroot', name: 'Свекла', category: 'vegetable', emoji: '🍠', calories: 43, protein: 1.6, fat: 0.2, carbs: 9.6, unit: 'г', defaultQty: 150 },
  { id: 'cabbage', name: 'Капуста', category: 'vegetable', emoji: '🥬', calories: 25, protein: 1.3, fat: 0.1, carbs: 5.8, unit: 'г', defaultQty: 200 },
  { id: 'mushroom', name: 'Шампиньоны', category: 'vegetable', emoji: '🍄', calories: 22, protein: 3.1, fat: 0.3, carbs: 3.3, unit: 'г', defaultQty: 150 },
  { id: 'pumpkin', name: 'Тыква', category: 'vegetable', emoji: '🎃', calories: 26, protein: 1.0, fat: 0.1, carbs: 6.5, unit: 'г', defaultQty: 250 },
  { id: 'lemon', name: 'Лимон', category: 'vegetable', emoji: '🍋', calories: 29, protein: 1.1, fat: 0.3, carbs: 9.3, unit: 'г', defaultQty: 20 },
  { id: 'avocado', name: 'Авокадо', category: 'vegetable', emoji: '🥑', calories: 160, protein: 2.0, fat: 14.7, carbs: 8.5, unit: 'г', defaultQty: 100 },
  { id: 'cucumber', name: 'Огурец', category: 'vegetable', emoji: '🥒', calories: 15, protein: 0.8, fat: 0.1, carbs: 2.8, unit: 'г', defaultQty: 120 },
  { id: 'spinach', name: 'Шпинат', category: 'vegetable', emoji: '🥬', calories: 23, protein: 2.9, fat: 0.4, carbs: 3.6, unit: 'г', defaultQty: 50 },
  { id: 'zucchini', name: 'Кабачок', category: 'vegetable', emoji: '🥒', calories: 17, protein: 1.2, fat: 0.3, carbs: 3.1, unit: 'г', defaultQty: 200 },
  { id: 'eggplant', name: 'Баклажан', category: 'vegetable', emoji: '🍆', calories: 25, protein: 1.0, fat: 0.1, carbs: 5.8, unit: 'г', defaultQty: 200 },
  { id: 'corn', name: 'Кукуруза (конс.)', category: 'vegetable', emoji: '🌽', calories: 86, protein: 3.2, fat: 1.2, carbs: 19.0, unit: 'г', defaultQty: 100 },

  // Белки (protein)
  { id: 'chicken', name: 'Куриное филе', category: 'protein', emoji: '🍗', calories: 120, protein: 23.0, fat: 2.6, carbs: 0.0, unit: 'г', defaultQty: 200 },
  { id: 'egg', name: 'Яйцо', category: 'protein', emoji: '🥚', calories: 155, protein: 13.0, fat: 11.0, carbs: 1.1, unit: 'шт', defaultQty: 2 },
  { id: 'chickpeas', name: 'Нут (консерв.)', category: 'protein', emoji: '🫘', calories: 164, protein: 8.9, fat: 2.6, carbs: 27.4, unit: 'г', defaultQty: 150 },
  { id: 'beef', name: 'Говядина', category: 'protein', emoji: '🥩', calories: 250, protein: 26.0, fat: 17.0, carbs: 0.0, unit: 'г', defaultQty: 200 },
  { id: 'salmon', name: 'Филе лосося', category: 'protein', emoji: '🐟', calories: 208, protein: 20.0, fat: 13.0, carbs: 0.0, unit: 'г', defaultQty: 180 },
  { id: 'shrimp', name: 'Креветки', category: 'protein', emoji: '🍤', calories: 99, protein: 24.0, fat: 0.3, carbs: 0.2, unit: 'г', defaultQty: 150 },
  { id: 'bacon', name: 'Бекон', category: 'protein', emoji: '🥓', calories: 541, protein: 37.0, fat: 42.0, carbs: 1.4, unit: 'г', defaultQty: 50 },
  { id: 'pork', name: 'Свинина', category: 'protein', emoji: '🥩', calories: 260, protein: 18.0, fat: 20.0, carbs: 0.0, unit: 'г', defaultQty: 200 },
  { id: 'turkey', name: 'Филе индейки', category: 'protein', emoji: '🍗', calories: 115, protein: 24.0, fat: 2.0, carbs: 0.0, unit: 'г', defaultQty: 200 },
  { id: 'tuna', name: 'Тунец (консерв.)', category: 'protein', emoji: '🐟', calories: 116, protein: 26.0, fat: 1.0, carbs: 0.0, unit: 'г', defaultQty: 120 },

  // Крупы (grain)
  { id: 'pasta', name: 'Паста', category: 'grain', emoji: '🍝', calories: 350, protein: 12.0, fat: 1.5, carbs: 71.0, unit: 'г', defaultQty: 100 },
  { id: 'rice', name: 'Рис', category: 'grain', emoji: '🍚', calories: 130, protein: 2.7, fat: 0.3, carbs: 28.0, unit: 'г', defaultQty: 100 },
  { id: 'tortilla', name: 'Тортилья', category: 'grain', emoji: '🫓', calories: 297, protein: 8.0, fat: 7.0, carbs: 50.0, unit: 'шт', defaultQty: 2 },
  { id: 'oats', name: 'Овсяные хлопья', category: 'grain', emoji: '🌾', calories: 389, protein: 16.9, fat: 6.9, carbs: 66.3, unit: 'г', defaultQty: 80 },
  { id: 'quinoa', name: 'Киноа', category: 'grain', emoji: '🌾', calories: 120, protein: 4.4, fat: 1.9, carbs: 21.3, unit: 'г', defaultQty: 100 },
  { id: 'buckwheat', name: 'Гречка', category: 'grain', emoji: '🌾', calories: 343, protein: 13.0, fat: 3.3, carbs: 72.0, unit: 'г', defaultQty: 100 },
  { id: 'bread', name: 'Цельнозерновой хлеб', category: 'grain', emoji: '🍞', calories: 247, protein: 13.0, fat: 3.4, carbs: 41.0, unit: 'шт', defaultQty: 2 },

  // Молочные (dairy)
  { id: 'cheese', name: 'Сыр', category: 'dairy', emoji: '🧀', calories: 402, protein: 25.0, fat: 33.0, carbs: 1.3, unit: 'г', defaultQty: 50 },
  { id: 'cream', name: 'Сливки 10%', category: 'dairy', emoji: '🥛', calories: 118, protein: 2.8, fat: 10.0, carbs: 4.1, unit: 'мл', defaultQty: 100 },
  { id: 'butter', name: 'Сливочное масло', category: 'dairy', emoji: '🧈', calories: 717, protein: 0.8, fat: 81.0, carbs: 0.1, unit: 'г', defaultQty: 15 },
  { id: 'milk', name: 'Молоко', category: 'dairy', emoji: '🥛', calories: 64, protein: 3.2, fat: 3.6, carbs: 4.7, unit: 'мл', defaultQty: 200 },
  { id: 'sourcream', name: 'Сметана', category: 'dairy', emoji: '🥣', calories: 198, protein: 2.5, fat: 20.0, carbs: 3.4, unit: 'г', defaultQty: 50 },
  { id: 'coconutmilk', name: 'Кокосовое молоко', category: 'dairy', emoji: '🥥', calories: 230, protein: 2.3, fat: 24.0, carbs: 6.0, unit: 'мл', defaultQty: 150 },
  { id: 'yogurt', name: 'Йогурт натуральный', category: 'dairy', emoji: '🥛', calories: 60, protein: 5.0, fat: 3.2, carbs: 3.5, unit: 'г', defaultQty: 125 },
  { id: 'mozzarella', name: 'Моцарелла', category: 'dairy', emoji: '🧀', calories: 280, protein: 28.0, fat: 17.0, carbs: 3.1, unit: 'г', defaultQty: 100 },

  // Фрукты/Ягоды (попадают в Разное)
  { id: 'apple', name: 'Яблоко', category: 'other', emoji: '🍎', calories: 52, protein: 0.3, fat: 0.2, carbs: 13.8, unit: 'г', defaultQty: 150 },
  { id: 'banana', name: 'Банан', category: 'other', emoji: '🍌', calories: 89, protein: 1.1, fat: 0.3, carbs: 22.8, unit: 'г', defaultQty: 120 },
  { id: 'strawberry', name: 'Клубника', category: 'other', emoji: '🍓', calories: 32, protein: 0.7, fat: 0.3, carbs: 7.7, unit: 'г', defaultQty: 150 },
  { id: 'blueberries', name: 'Черника', category: 'other', emoji: '🫐', calories: 57, protein: 0.7, fat: 0.3, carbs: 14.5, unit: 'г', defaultQty: 100 },

  // Разное (other)
  { id: 'oliveoil', name: 'Оливковое масло', category: 'other', emoji: '🫗', calories: 884, protein: 0.0, fat: 100.0, carbs: 0.0, unit: 'мл', defaultQty: 15 },
  { id: 'curry', name: 'Приправа карри', category: 'other', emoji: '🌶️', calories: 325, protein: 12.7, fat: 14.0, carbs: 58.0, unit: 'г', defaultQty: 5 },
  { id: 'soysauce', name: 'Соевый соус', category: 'other', emoji: '🍶', calories: 53, protein: 6.0, fat: 0.6, carbs: 5.7, unit: 'мл', defaultQty: 20 },
  { id: 'honey', name: 'Натуральный мед', category: 'other', emoji: '🍯', calories: 304, protein: 0.3, fat: 0.0, carbs: 82.4, unit: 'мл', defaultQty: 15 },
  { id: 'mayo', name: 'Майонез', category: 'other', emoji: '🧂', calories: 680, protein: 1.0, fat: 75.0, carbs: 2.8, unit: 'мл', defaultQty: 15 },
  { id: 'ketchup', name: 'Кетчуп', category: 'other', emoji: '🍅', calories: 112, protein: 1.5, fat: 0.1, carbs: 25.0, unit: 'мл', defaultQty: 15 }
];

export const RECIPES = [
  {
    id: 'classic-borscht',
    name: 'Классический наваристый борщ',
    description: 'Традиционный восточнославянский суп на мясном бульоне со свеклой, капустой и сметаной.',
    category: 'Супы',
    prepTime: 15,
    cookTime: 40,
    ingredients: [
      { id: 'beef', qty: 200 },
      { id: 'beetroot', qty: 150 },
      { id: 'cabbage', qty: 150 },
      { id: 'potato', qty: 150 },
      { id: 'carrot', qty: 80 },
      { id: 'onion', qty: 50 },
      { id: 'garlic', qty: 10 },
      { id: 'sourcream', qty: 50 },
      { id: 'butter', qty: 15 }
    ],
    steps: [
      {
        text: 'Нарежьте говядину небольшими кусочками, залейте водой, доведите до кипения и варите на медленном огне, периодически снимая пену.',
        timer: 1500 // 25 минут
      },
      {
        text: 'Натрите свеклу и морковь на крупной терке, лук мелко нашинкуйте. Обжарьте на сливочном масле лук с морковью, затем добавьте свеклу, сбрызните лимонным соком (чтобы сохранить цвет) и тушите 10 минут.',
        timer: 600 // 10 минут
      },
      {
        text: 'В кипящий бульон с готовым мясом добавьте нарезанный кубиками картофель и тонко нашинкованную капусту. Варите 10 минут.',
        timer: 600 // 10 минут
      },
      {
        text: 'Выложите тушеную свеклу с овощами в кастрюлю. Добавьте соль, специи, измельченный чеснок и варите еще 5 минут. Дайте настояться.',
        timer: 300 // 5 минут
      },
      {
        text: 'Подавайте горячим, обязательно добавив в тарелку ложку прохладной свежей сметаны.'
      }
    ]
  },
  {
    id: 'tom-yum',
    name: 'Острый тайский суп Том Ям',
    description: 'Популярный кисло-острый азиатский суп с креветками, грибами и нежным кокосовым молоком.',
    category: 'Супы',
    prepTime: 10,
    cookTime: 10,
    ingredients: [
      { id: 'shrimp', qty: 150 },
      { id: 'coconutmilk', qty: 150 },
      { id: 'mushroom', qty: 100 },
      { id: 'tomato', qty: 80 },
      { id: 'garlic', qty: 10 },
      { id: 'lemon', qty: 20 },
      { id: 'soysauce', qty: 15 }
    ],
    steps: [
      {
        text: 'Очистите креветки. Нарежьте шампиньоны пластинками, томаты — крупными кубиками, измельчите чеснок.',
        timer: 120 // 2 минуты
      },
      {
        text: 'Вскипятите в кастрюле воду или бульон (около 250 мл), добавьте измельченный чеснок, соевый соус и варите одну минуту.',
        timer: 60 // 1 минута
      },
      {
        text: 'Добавьте нарезанные грибы и варите на среднем огне.',
        timer: 180 // 3 минуты
      },
      {
        text: 'Влейте кокосовое молоко, выложите подготовленные креветки и томаты. Варите до изменения цвета креветок.',
        timer: 180 // 3 минуты
      },
      {
        text: 'Снимите суп с огня, выжмите сок лимона, тщательно перемешайте и дайте постоять под крышкой перед подачей.',
        timer: 120 // 2 минуты
      }
    ]
  },
  {
    id: 'greek-salad',
    name: 'Классический греческий салат',
    description: 'Свежий средиземноморский салат со спелыми томатами, хрустящими огурцами, болгарским перцем и моцареллой.',
    category: 'Салаты',
    prepTime: 5,
    cookTime: 0,
    ingredients: [
      { id: 'tomato', qty: 150 },
      { id: 'cucumber', qty: 120 },
      { id: 'bellpepper', qty: 100 },
      { id: 'mozzarella', qty: 100 },
      { id: 'oliveoil', qty: 15 },
      { id: 'basil', qty: 5 }
    ],
    steps: [
      {
        text: 'Нарежьте помидоры, огурцы и болгарский перец крупными кубиками.'
      },
      {
        text: 'Нарежьте моцареллу небольшими кубиками и добавьте в салатник к овощам.'
      },
      {
        text: 'Сбрызните салат оливковым маслом, посолите по вкусу, аккуратно перемешайте лопаткой и украсьте свежими листиками базилика.'
      }
    ]
  },
  {
    id: 'tuna-avocado-salad',
    name: 'Сытный салат с тунцом и авокадо',
    description: 'Быстрый и питательный салат с нежным спелым авокадо, консервированным тунцом и огурцом.',
    category: 'Салаты',
    prepTime: 8,
    cookTime: 0,
    ingredients: [
      { id: 'tuna', qty: 120 },
      { id: 'avocado', qty: 100 },
      { id: 'cucumber', qty: 100 },
      { id: 'onion', qty: 30 },
      { id: 'oliveoil', qty: 10 },
      { id: 'lemon', qty: 10 }
    ],
    steps: [
      {
        text: 'Вскройте баночку консервированного тунца, слейте лишнюю жидкость и слегка разомните рыбу вилкой в глубоком салатнике.'
      },
      {
        text: 'Очистите авокадо от кожуры, удалите косточку и нарежьте мякоть кубиками. Огурец и лук нашинкуйте мелкими кубиками.'
      },
      {
        text: 'Объедините все ингредиенты, заправьте оливковым маслом и свежим лимонным соком, перемешайте.'
      }
    ]
  },
  {
    id: 'protein-berry-bowl',
    name: 'Ягодный боул с натуральным йогуртом',
    description: 'Легкий, сбалансированный завтрак из нежного йогурта со свежими ягодами, бананом и медом.',
    category: 'Завтрак',
    prepTime: 5,
    cookTime: 0,
    ingredients: [
      { id: 'yogurt', qty: 125 },
      { id: 'banana', qty: 120 },
      { id: 'strawberry', qty: 100 },
      { id: 'blueberries', qty: 50 },
      { id: 'honey', qty: 15 }
    ],
    steps: [
      {
        text: 'Выложите натуральный густой йогурт в глубокую пиалу или боул.'
      },
      {
        text: 'Нарежьте спелый банан кружочками. Промойте клубнику и чернику, обсушите бумажным полотенцем.'
      },
      {
        text: 'Красиво выложите ягоды и бананы поверх йогурта, полейте сверху ароматным натуральным медом.'
      }
    ]
  },
  {
    id: 'pumpkin-soup',
    name: 'Нежный тыквенный крем-суп',
    description: 'Бархатистый, согревающий суп-пюре из сладкой тыквы со сливками и специями.',
    category: 'Супы',
    prepTime: 10,
    cookTime: 20,
    ingredients: [
      { id: 'pumpkin', qty: 400 },
      { id: 'potato', qty: 100 },
      { id: 'onion', qty: 50 },
      { id: 'garlic', qty: 10 },
      { id: 'cream', qty: 100 },
      { id: 'butter', qty: 15 },
      { id: 'oliveoil', qty: 10 }
    ],
    steps: [
      {
        text: 'Очистите тыкву и картофель, нарежьте их небольшими кубиками. Лук и чеснок мелко порубите.',
        timer: 180 // 3 минуты
      },
      {
        text: 'В кастрюле с толстым дном разогрейте оливковое и сливочное масло. Обжарьте лук и чеснок до прозрачности.',
        timer: 180 // 3 минуты
      },
      {
        text: 'Добавьте тыкву и картофель, залейте горячей водой так, чтобы она едва покрывала овощи. Варите до полной мягкости овощей.',
        timer: 900 // 15 минут
      },
      {
        text: 'Тщательно пюрируйте суп погружным блендером. Влейте сливки, посолите по вкусу, добавьте щепотку специй и прогрейте на огне еще минуту (не доводя до кипения).',
        timer: 120 // 2 минуты
      }
    ]
  },
  {
    id: 'mushroom-soup',
    name: 'Сливочный грибной крем-суп',
    description: 'Ароматный густой суп из лесных грибов или шампиньонов на сливках с картофелем.',
    category: 'Супы',
    prepTime: 10,
    cookTime: 20,
    ingredients: [
      { id: 'mushroom', qty: 250 },
      { id: 'potato', qty: 150 },
      { id: 'onion', qty: 50 },
      { id: 'garlic', qty: 10 },
      { id: 'cream', qty: 100 },
      { id: 'butter', qty: 20 }
    ],
    steps: [
      {
        text: 'Нарежьте шампиньоны ломтиками, лук — мелкими кубиками. Обжарьте их на сливочном масле до золотистого цвета и полного испарения влаги.',
        timer: 480 // 8 минут
      },
      {
        text: 'Параллельно нарежьте картофель кубиками и отварите в подсоленной воде (около 300 мл) до готовности.',
        timer: 900 // 15 минут
      },
      {
        text: 'Добавьте обжаренные грибы с луком к картофелю в кастрюлю. Взбейте блендером до получения однородной кремовой консистенции.',
        timer: 120 // 2 минуты
      },
      {
        text: 'Влейте сливки, добавьте пропущенный через пресс чеснок, специи по вкусу и томите на медленном огне еще пару минут.',
        timer: 180 // 3 минуты
      }
    ]
  },
  {
    id: 'salmon-broccoli',
    name: 'Лосось с брокколи под лимоном',
    description: 'Изысканное и полезное диетическое блюдо: филе лосося с капустой брокколи на пару.',
    category: 'Горячее',
    prepTime: 5,
    cookTime: 15,
    ingredients: [
      { id: 'salmon', qty: 180 },
      { id: 'broccoli', qty: 150 },
      { id: 'lemon', qty: 20 },
      { id: 'oliveoil', qty: 15 },
      { id: 'garlic', qty: 10 }
    ],
    steps: [
      {
        text: 'Замаринуйте лосось: сбрызните соком лимона, оливковым маслом, натрите измельченным чесноком и щепоткой соли. Оставьте на 5 минут.',
        timer: 300 // 5 минут
      },
      {
        text: 'Выложите филе лосося в пароварку или на разогретую гриль-сковороду. Готовьте на среднем огне.',
        timer: 480 // 8 минут
      },
      {
        text: 'Брокколи разделите на соцветия. Выложите брокколи к лососю и готовьте вместе оставшееся время до мягкости капусты.',
        timer: 300 // 5 минут
      }
    ]
  },
  {
    id: 'chicken-quesadilla',
    name: 'Хрустящая куриная кесадилья',
    description: 'Мексиканская закуска: лепешка тортилья с сочной начинкой из обжаренной курицы, овощей и обилием сыра.',
    category: 'Завтрак',
    prepTime: 10,
    cookTime: 10,
    ingredients: [
      { id: 'tortilla', qty: 2 },
      { id: 'chicken', qty: 150 },
      { id: 'bellpepper', qty: 80 },
      { id: 'onion', qty: 30 },
      { id: 'cheese', qty: 60 },
      { id: 'oliveoil', qty: 15 }
    ],
    steps: [
      {
        text: 'Нарежьте куриное филе, лук и перец тонкими полосками. Обжарьте все на оливковом масле до полной готовности курицы.',
        timer: 480 // 8 минут
      },
      {
        text: 'На чистую сухую сковороду выложите тортилью, посыпьте тертым сыром. Сверху выложите обжаренную куриную начинку с овощами и снова присыпьте сыром. Накройте второй тортильей.',
        timer: 120 // 2 минуты
      },
      {
        text: 'Обжаривайте на среднем огне с двух сторон по 2-3 минуты, пока сыр внутри полностью не расплавится, а тортилья не станет золотистой и хрустящей.',
        timer: 180 // 3 минуты
      }
    ]
  },
  {
    id: 'pumpkin-oatmeal',
    name: 'Тыквенная овсяная каша с медом',
    description: 'Полезный, сытный и сладкий завтрак: овсянка на молоке с нежной тыквой и сливочным маслом.',
    category: 'Завтрак',
    prepTime: 5,
    cookTime: 12,
    ingredients: [
      { id: 'oats', qty: 80 },
      { id: 'pumpkin', qty: 100 },
      { id: 'milk', qty: 200 },
      { id: 'butter', qty: 15 },
      { id: 'honey', qty: 15 }
    ],
    steps: [
      {
        text: 'Тыкву очистите от кожуры и семян, натрите на мелкой терке.',
        timer: 120 // 2 минуты
      },
      {
        text: 'В небольшом сотейнике залейте натертую тыкву молоком, доведите до кипения и варите на слабом огне до мягкости тыквы.',
        timer: 300 // 5 минут
      },
      {
        text: 'Всыпьте овсяные хлопья, тщательно перемешайте и варите на медленном огне, постоянно помешивая, до готовности хлопьев.',
        timer: 420 // 7 минут
      },
      {
        text: 'Снимите кашу с огня, добавьте сливочное масло, перемешайте и дайте постоять под крышкой 2 минуты. При подаче щедро полейте медом.'
      }
    ]
  },
  {
    id: 'tomato-pasta',
    name: 'Сливочно-томатная паста',
    description: 'Итальянская классика с нежным сливочным соусом, ароматным чесноком и базиликом.',
    category: 'Паста',
    prepTime: 5,
    cookTime: 15,
    ingredients: [
      { id: 'pasta', qty: 100 },
      { id: 'tomato', qty: 150 },
      { id: 'garlic', qty: 10 },
      { id: 'cream', qty: 100 },
      { id: 'cheese', qty: 30 },
      { id: 'oliveoil', qty: 15 },
      { id: 'basil', qty: 5 }
    ],
    steps: [
      {
        text: 'Отварите пасту в кипящей подсоленной воде до состояния аль денте.',
        timer: 540 // 9 минут
      },
      {
        text: 'Мелко нарежьте чеснок и помидоры. Разогрейте оливковое масло на сковороде и обжарьте чеснок до аромата, затем добавьте помидоры.',
        timer: 240 // 4 минуты
      },
      {
        text: 'Влейте сливки в сковороду, добавьте натертый сыр. Помешивайте на слабом огне до расплавления сыра и загустения соуса.',
        timer: 120 // 2 минуты
      },
      {
        text: 'Смешайте отваренную пасту с соусом. Украсьте листиками свежего базилика перед подачей.'
      }
    ]
  },
  {
    id: 'veggie-curry',
    name: 'Пряное вегетарианское карри',
    description: 'Ароматное индийское карри с овощами и нутом на сливках.',
    category: 'Горячее',
    prepTime: 10,
    cookTime: 20,
    ingredients: [
      { id: 'chickpeas', qty: 150 },
      { id: 'bellpepper', qty: 100 },
      { id: 'carrot', qty: 80 },
      { id: 'broccoli', qty: 100 },
      { id: 'onion', qty: 50 },
      { id: 'oliveoil', qty: 15 },
      { id: 'cream', qty: 100 },
      { id: 'curry', qty: 5 }
    ],
    steps: [
      {
        text: 'Нарежьте лук, морковь и болгарский перец кубиками. Обжарьте лук и морковь на оливковом масле в глубокой сковороде до мягкости.',
        timer: 300 // 5 минут
      },
      {
        text: 'Добавьте болгарский перец, разделенную на мелкие соцветия брокколи и приправу карри. Обжаривайте, постоянно помешивая.',
        timer: 120 // 2 минуты
      },
      {
        text: 'Выложите в сковороду нут, влейте сливки и добавьте немного воды (около 50 мл). Доведите до кипения и тушите на медленном огне.',
        timer: 480 // 8 минут
      },
      {
        text: 'Подавайте горячим. Рекомендуется подавать с отварным рисом.'
      }
    ]
  },
  {
    id: 'cheese-omelet',
    name: 'Пышный омлет с сыром и томатами',
    description: 'Быстрый и питательный завтрак с расплавленным сыром внутри и свежими помидорами.',
    category: 'Завтрак',
    prepTime: 3,
    cookTime: 7,
    ingredients: [
      { id: 'egg', qty: 3 },
      { id: 'cheese', qty: 50 },
      { id: 'butter', qty: 15 },
      { id: 'tomato', qty: 80 },
      { id: 'basil', qty: 5 }
    ],
    steps: [
      {
        text: 'Разбейте яйца в миску, добавьте щепотку соли и перца, слегка взбейте вилкой.',
        timer: 60 // 1 минута
      },
      {
        text: 'Растопите сливочное масло на среднем огне. Вылейте яичную смесь на сковороду. Готовьте, пока края не схватятся.',
        timer: 180 // 3 минуты
      },
      {
        text: 'Посыпьте одну половину омлета тертым сыром и нарезанным томатом. Сложите омлет пополам лопаткой, накройте крышкой и томите на минимальном огне.',
        timer: 120 // 2 минуты
      },
      {
        text: 'Украсьте листиками базилика и подавайте горячим, пока сыр тянется.'
      }
    ]
  }
];
