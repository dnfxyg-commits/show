
import { Enterprise, GalleryItem, NewsItem } from './types';

export const GALLERY_DATA: GalleryItem[] = [
  { url: 'image_1.jpg', title: '峰飞盛世龙 eVTOL', category: '城市交通' },
  { url: 'image_2.jpg', title: '海蜂水陆两栖飞机', category: '特色飞行' },
  { url: 'image_3.jpg', title: '时代飞鹏 FP-98', category: '物流配送' },
  { url: 'image_7.jpg', title: 'eVTOL 飞行模拟器', category: '体验中心' },
  { url: 'image_9.jpg', title: '空中客车 A320neo 模型', category: '工业设计' },
  { url: 'image_5.jpg', title: '低空安防系统展示', category: '系统集成' },
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'news-1',
    title: '民航局印发《低空经济适航审定指南》',
    date: '2025-05-12',
    summary: '为进一步规范低空经济飞行器的安全性，民航局正式发布新版指南，涵盖eVTOL等多类型航空器。',
    image: 'image_1.jpg',
    category: '政策法规'
  },
  {
    id: 'news-2',
    title: '虹桥国际枢纽低空航线正式首飞',
    date: '2025-05-10',
    summary: '连接虹桥商务区与周边产业园的物流航线完成首飞测试，标志着低空经济试点进入常态化运行。',
    image: 'image_3.jpg',
    category: '行业进展'
  },
  {
    id: 'news-3',
    title: '峰飞航空宣布完成C轮1亿美元融资',
    date: '2025-05-08',
    summary: '本轮融资将主要用于盛世龙系列eVTOL的量产筹备及全球化市场布局。',
    image: 'image_2.jpg',
    category: '企业动态'
  }
];

export const ENTERPRISES: Enterprise[] = [
  {
    id: 'autoflight',
    name: '峰飞航空 (AutoFlight)',
    logo: 'AF',
    slogan: '引领城市空中交通',
    background: '峰飞航空科技是全球领先的eVTOL飞行器研发制造企业，致力于打造安全、智能、静音的空中出行体验。',
    description: '通过先进的垂起转水平飞行技术，峰飞在物流运输、载人交通等领域实现了多项行业突破。',
    location: '上海市金山区 / 虹桥低空经济展贸中心',
    bannerImage: 'image_1.jpg',
    products: [
      {
        name: '盛世龙 (Prosperity)',
        description: '5座载人eVTOL，巡航速度200km/h，航程250km，致力于空中出租车市场。',
        image: 'image_1.jpg',
        specs: {
          '座位数': '5',
          '最大航程': '250km',
          '巡航速度': '200km/h',
          '动力系统': '纯电动'
        }
      }
    ],
    scenarios: ['城市载人通勤', '城际快速交通', '紧急医疗转运']
  },
  {
    id: 'biansoar',
    name: '开飞翔 (BIAN SOAR)',
    logo: 'BS',
    slogan: '专注电动智能航空飞行器',
    background: '开飞翔致力于电动智能航空器的研发与应用，在通航服务及低空物流领域拥有核心竞争力。',
    description: '通过与展贸中心深度合作，展示了B-70GA等高性能轻型直升机及配套服务体系。',
    location: '虹桥核心区',
    bannerImage: 'image_6.jpg',
    products: [
      {
        name: 'B-70GA 轻型直升机',
        description: '高性能民用直升机，适用于观光、培训及巡检。',
        image: 'image_6.jpg',
        specs: {
          '最大起飞重量': '700kg',
          '最大航速': '180km/h',
          '续航时长': '3.5小时',
          '适用范围': '通航作业'
        }
      }
    ],
    scenarios: ['低空游览', '飞行驾驶培训', '森林防火巡察']
  },
  {
    id: 'seabee',
    name: '海蜂航空 (Seabee)',
    logo: 'SB',
    slogan: '水陆两栖飞机的引导者',
    background: '海蜂航空专注于水陆两栖飞行器的研发，为海岛交通、森林灭火及水上搜救提供独特方案。',
    description: 'RC-3 Seabee 海蜂系列是展厅中最受关注的水陆两栖机型之一。',
    location: '虹桥低空经济展贸中心',
    bannerImage: 'image_2.jpg',
    products: [
      {
        name: 'RC-3 Seabee',
        description: '经典水陆两栖飞机，具备极强的环境适应性。',
        image: 'image_2.jpg',
        specs: {
          '起降方式': '水陆两栖',
          '乘员人数': '4',
          '最大载重': '450kg',
          '作业环境': '全地形'
        }
      }
    ],
    scenarios: ['水上应急救援', '海岛物资运输', '高端户外探险']
  },
  {
    id: 'muyutianhang',
    name: '牧羽天航 (Mu Yu)',
    logo: 'MY',
    slogan: '大载重物流无人机先驱',
    background: '牧羽天航致力于构建支线-末端闭环的无人机物流体系，重点展示了重载eVTOL物流机型。',
    description: '在展厅核心区陈列的大型物流机型展示了其在山区、海岛等复杂地形的配送能力。',
    location: '虹桥核心区',
    bannerImage: 'image_8.jpg',
    products: [
      {
        name: 'MY-VTOL 重载机',
        description: '专为物流快递设计的大载重垂起无人机。',
        image: 'image_8.jpg',
        specs: {
          '有效载荷': '100kg',
          '飞行半径': '50km',
          '动力配置': '混合动力',
          '自主导航': '厘米级'
        }
      }
    ],
    scenarios: ['山区快递投送', '紧急血站冷链', '海上钻井平台补给']
  }
];
