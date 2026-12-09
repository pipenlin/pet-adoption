export type PetSpecies = 'dog' | 'cat';

export interface PetPalette {
  coatPrimary: string;
  coatSecondary: string;
  earFill: string;
  noseFill: string;
  blushFill: string;
  collarColor: string;
}

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  speciesLabel: string;
  breed: string;
  age: string;
  gender: '男生' | '女生';
  personality: string;
  healthStatus: string[];
  photoUrl: string;
  photoAlt: string;
  slideCaptions: [string, string, string];
  earStyle?: 'pointy' | 'floppy';
  coatPattern?: 'tabby' | 'calico' | 'solid';
  palette: PetPalette;
}

export const PETS_DATA: Pet[] = [
  {
    id: 'mochi',
    name: '麻糬',
    species: 'dog',
    speciesLabel: '狗狗',
    breed: '威爾斯柯基犬',
    age: '2 歲',
    gender: '男生',
    personality:
      '腿短志氣高的陽光小男孩！最愛追著橘色網球跑，每次散步都會露出大大的微笑，親人又愛撒嬌，適合喜歡戶外散步的家庭。',
    healthStatus: ['三合一疫苗完成', '已結紮', '晶片已植入', '定期體內外驅蟲'],
    photoUrl: '/src/assets/images/pet_corgi_mochi_1796781905128.jpg',
    photoAlt: '陽光微笑的威爾斯柯基犬麻糬坐在木地板與亞麻抱枕旁',
    slideCaptions: ['陽光客廳寫真', '草地追球日常', '抱枕午睡時光'],
    earStyle: 'pointy',
    coatPattern: 'solid',
    palette: {
      coatPrimary: '#E4964E',
      coatSecondary: '#FFFDF9',
      earFill: '#CE7E35',
      noseFill: '#2C2320',
      blushFill: '#F28B82',
      collarColor: '#E86A17',
    },
  },
  {
    id: 'tangerine',
    name: '橘子',
    species: 'cat',
    speciesLabel: '貓咪',
    breed: '米克斯橘貓',
    age: '1 歲',
    gender: '男生',
    personality:
      '傳說中十隻橘貓九隻胖的吃貨擔當！個性溫柔愛呼嚕，最喜歡在午後陽光下窩在人類大腿上一起追劇打盹。',
    healthStatus: ['核心疫苗完成', '已結紮', '貓愛滋白血陰性', '定期驅蟲健康'],
    photoUrl: '/src/assets/images/pet_orange_tabby_tangerine_1796781905489.jpg',
    photoAlt: '毛茸茸的橘貓橘子坐在充滿陽光與綠植的窗台亞麻布上',
    slideCaptions: ['窗邊陽光肖像', '毛線球大作戰', '暖呼呼呼嚕時間'],
    coatPattern: 'tabby',
    palette: {
      coatPrimary: '#F39C4A',
      coatSecondary: '#FFF8EE',
      earFill: '#E28632',
      noseFill: '#F28B95',
      blushFill: '#F48B94',
      collarColor: '#2A9D8F',
    },
  },
  {
    id: 'milkshake',
    name: '奶昔',
    species: 'dog',
    speciesLabel: '狗狗',
    breed: '黃金獵犬',
    age: '1 歲半',
    gender: '女生',
    personality:
      '溫柔體貼的小天使，對小朋友與其他毛孩都非常友善。已經學會坐下、握手與等待，牽繩散步穩定不暴衝。',
    healthStatus: ['八合一疫苗完成', '已結紮', '心絲蟲預防中', '髖關節檢查正常'],
    photoUrl: '/src/assets/images/pet_golden_milkshake_1796781906192.jpg',
    photoAlt: '戴著鼠尾草綠領巾的黃金獵犬奶昔在陽光草地上微笑',
    slideCaptions: ['草地微笑寫真', '接球放電時刻', '花園午後小憩'],
    earStyle: 'floppy',
    coatPattern: 'solid',
    palette: {
      coatPrimary: '#EBBF6B',
      coatSecondary: '#FFF8E8',
      earFill: '#D4A148',
      noseFill: '#3B2D28',
      blushFill: '#F39A9D',
      collarColor: '#5B8E7D',
    },
  },
  {
    id: 'puff',
    name: '泡芙',
    species: 'cat',
    speciesLabel: '貓咪',
    breed: '三花貓',
    age: '2 歲',
    gender: '女生',
    personality:
      '帶點小傲嬌的氣質美少女，剛見面會先害羞觀察，熟了之後每天早上都會用軟綿綿的小肉球輕拍叫你起床。',
    healthStatus: ['基礎三合一疫苗', '已結紮', '晶片植入完成', '體檢數值良好'],
    photoUrl: '/src/assets/images/pet_calico_puff_1796781906148.jpg',
    photoAlt: '三花貓泡芙舒適地趴在窗邊實木長椅上曬太陽小睡',
    slideCaptions: ['窗台日光浴', '蝴蝶逗貓棒時光', '針織毯甜睡中'],
    coatPattern: 'calico',
    palette: {
      coatPrimary: '#FFFDF9',
      coatSecondary: '#FFFFFF',
      earFill: '#F2994A',
      noseFill: '#F28B95',
      blushFill: '#F48B94',
      collarColor: '#E86A17',
    },
  },
  {
    id: 'soymilk',
    name: '豆漿',
    species: 'dog',
    speciesLabel: '狗狗',
    breed: '米克斯（柴犬系）',
    age: '3 歲',
    gender: '男生',
    personality:
      '冷靜忠誠的小紳士，不亂吠叫且定點如廁習慣極佳。很懂得陪伴在安靜閱讀或工作的主人身邊，適合室內公寓生活。',
    healthStatus: ['狂犬與八合一完成', '已結紮', '晶片已植入', '牙齒潔淨健康'],
    photoUrl: '/src/assets/images/pet_shiba_soymilk_1796781906233.jpg',
    photoAlt: '奶油色米克斯柴犬豆漿端坐在陽光露台的編織地毯上',
    slideCaptions: ['露台陽光紳士', '啃咬潔牙骨日常', '暖墊放空時光'],
    earStyle: 'pointy',
    coatPattern: 'solid',
    palette: {
      coatPrimary: '#F5E7CE',
      coatSecondary: '#FFFFFF',
      earFill: '#DFC59F',
      noseFill: '#2C2320',
      blushFill: '#F39A9D',
      collarColor: '#B5653B',
    },
  },
  {
    id: 'sesame',
    name: '芝麻',
    species: 'cat',
    speciesLabel: '貓咪',
    breed: '英國短毛貓',
    age: '8 個月',
    gender: '女生',
    personality:
      '圓滾滾包子臉的小妹妹，好奇心滿滿，看到逗貓棒就會化身小砲彈衝刺！玩累了就喜歡靠在毯子旁呼呼大睡。',
    healthStatus: ['五合一疫苗完成', '已預約結紮', '定期體內外驅蟲', '血液檢查正常'],
    photoUrl: '/src/assets/images/pet_shorthair_sesame_1796781907300.jpg',
    photoAlt: '灰藍色英國短毛貓芝麻歪著頭靠在奶油色針織毛毯旁',
    slideCaptions: ['毛毯萌臉特寫', '逗貓棒衝刺模式', '軟綿綿夢鄉時間'],
    coatPattern: 'solid',
    palette: {
      coatPrimary: '#8E97A8',
      coatSecondary: '#E7EBF2',
      earFill: '#747D8F',
      noseFill: '#F28B95',
      blushFill: '#F39A9D',
      collarColor: '#E86A17',
    },
  },
];
