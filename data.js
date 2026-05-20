const products = [
    // 狗狗區 (Dogs)
    { id: 'dog-1', category: 'dogs', name: '天然無穀雞肉犬糧', price: 1200, img: 'https://loremflickr.com/600/800/dog,food,pet/all', desc: '選用優質放山雞，無穀配方降低過敏原，強健骨骼發展。' },
    { id: 'dog-2', category: 'dogs', name: '耐咬乳酪骨頭玩具', price: 350, img: 'https://loremflickr.com/600/800/dog,toy,pet/all', desc: '進口天然乳酪製作，堅固耐咬，同時幫助狗狗潔牙。' },
    { id: 'dog-3', category: 'dogs', name: '全自動智慧餵食機', price: 3800, img: 'https://loremflickr.com/600/800/dog,feeder,pet/all', desc: 'APP 遠端遙控定時定量，出差旅遊也能安心照顧寶貝。' },

    // 貓貓區 (Cats)
    { id: 'cat-1', category: 'cats', name: '頂級原木貓跳台', price: 5600, img: 'https://loremflickr.com/600/800/cat,tree,pet/all', desc: '採用高品質松木製作，穩固安全，讓主子盡情攀爬與休息。' },
    { id: 'cat-2', category: 'cats', name: '極細豆腐貓砂 (6包入)', price: 1100, img: 'https://loremflickr.com/600/800/cat,litter,pet/all', desc: '超強吸水力，快速凝結，可直接沖入馬桶，清爽無異味。' },
    { id: 'cat-3', category: 'cats', name: '紅外線自動逗貓器', price: 850, img: 'https://loremflickr.com/600/800/cat,toy,pet/all', desc: '隨機雷射路徑激發貓咪狩獵本能，就算沒人在家也不無聊。' },

    // 倉鼠區 (Hamsters)
    { id: 'ham-1', category: 'hamsters', name: '全透明倉鼠景觀籠', price: 1500, img: 'https://loremflickr.com/600/800/hamster,cage,pet/all', desc: '360度透視設計，輕鬆觀察小寶貝的一舉一動。' },
    { id: 'ham-2', category: 'hamsters', name: '靜音滾輪 (直徑21cm)', price: 450, img: 'https://loremflickr.com/600/800/hamster,wheel,pet/all', desc: '專利滾動設計，深夜運動也不會吵到主人睡眠。' },
    { id: 'ham-3', category: 'hamsters', name: '綜合五穀營養主食', price: 280, img: 'https://loremflickr.com/600/800/hamster,food,seeds/all', desc: '豐富穀物與蔬果乾，提供日常所需的維生素與能量。' },

    // 兔子區 (Rabbits)
    { id: 'rab-1', category: 'rabbits', name: '特選提摩西草 (5kg)', price: 950, img: 'https://loremflickr.com/600/800/rabbit,hay,pet/all', desc: '高品質首割提摩西草，高纖維幫助磨牙與維持腸道健康。' },
    { id: 'rab-2', category: 'rabbits', name: '兔子專業陶瓷食盆', price: 320, img: 'https://loremflickr.com/600/800/rabbit,bowl,pet/all', desc: '厚重陶瓷材質不易翻覆，清洗方便且不易滋生細菌。' },
    { id: 'rab-3', category: 'rabbits', name: '舒適棉麻兔用睡墊', price: 580, img: 'https://loremflickr.com/600/800/rabbit,bed,pet/all', desc: '柔軟親膚材質，讓兔子在午睡時享受最極致的舒適感。' },

    // 魚類區 (Fish)
    { id: 'fish-1', category: 'fish', name: '極簡風 1.5 尺玻璃魚缸', price: 2200, img: 'https://loremflickr.com/600/800/aquarium,fish,tank/all', desc: '超白玻璃材質，透光率極高，打造室內微景觀。' },
    { id: 'fish-2', category: 'fish', name: 'LED 水草生長專用燈', price: 1600, img: 'https://loremflickr.com/600/800/aquarium,light,pet/all', desc: '全光譜光照，模擬自然日光，促進水草光合作用。' },
    { id: 'fish-3', category: 'fish', name: '沉水式外掛過濾器', price: 750, img: 'https://loremflickr.com/600/800/aquarium,filter,pet/all', desc: '多重過濾系統，保持水質清澈透明，運轉極靜音。' },
    { id: 'fish-4', category: 'fish', name: '增色營養魚飼料', price: 320, img: 'https://loremflickr.com/600/800/fish,food,pet/all', desc: '富含蝦紅素，幫助觀賞魚色彩更加鮮豔自然。' }
];

const categories = {
    'dogs': '狗狗用品',
    'cats': '貓貓用品',
    'hamsters': '倉鼠用品',
    'rabbits': '兔子用品',
    'fish': '水族用品'
};
