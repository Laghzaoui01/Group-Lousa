import { Service, BlogPost, NavItem } from './types';

export const COMPANY_NAME = "Group Lousa";
export const COMPANY_NAME_EN = "Group Lousa";

export const NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'المقالات', href: '#blog' },
  { label: 'تواصل معنا', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'PASTA CHINO',
    description: 'Pasta Chino هو معجون ديكور راقٍ يُستخدم لإعطاء الجدران لمسات فنية ذات تأثيرات مميزة. مثالي للمنازل، الفنادق، والمكاتب.',
    image: '1-prode.png', // Building/Construction
    delay: 100,
  },
  {
    id: 2,
    title: ' MONOCOUCHE ',
    description: 'Monocouche هو جبس/ملاط جاهز يُطبّق بطبقة واحدة فقط، ويُستخدم لتشطيب الواجهات والجدران. يمتاز بصلابة قوية ومظهر جمالي متجانس..',
    image: '2-prode.png', // Plans/Architecture
    delay: 200,
  },
  {
    id: 3,
    title: "CIMENT COLLE ",
    description: 'إدارة احترافية للمشاريع تضمن التسليم في الوقت المحدد وبأعلى معايير الجودة.',
    image: 'red-prode-finalle.png', // Working
    delay: 300,
  },
  {
    id: 4,
    title: 'CIMENT COLLE ',
    description: 'خدمات متكاملة لترميم المباني القديمة وصيانتها لتعود كالجديدة تماماً.',
    image: 'sfare-prode.png', // Interior/Structure
    delay: 100,
  },
  {
    id: 5,
    title: ' ENDUIT LISSEUR ',
    description: 'تصاميمEnduit Lisseur لتنعيم الأسطح وإعدادها قبل عملية الطلاء. يتميز بقوام ناعم وسهل التطبيق، مما يمنح الجدران مظهرًا متجانسًا وخاليًا من العيوب.',
    image: 'sima-prode.png', // Interior
    delay: 200,
  },
  {
    id: 6,
    title: 'CIMENT COLLE',
    description: 'نوفر أحدث المعدات والآليات الثقيلة اللازمة لإنجاز المشاريع الضخمة.',
    image: 'ble-prode.png', // Machinery
    delay: 300,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'مستقبل البناء المستدام في المنطقة',
    excerpt: 'تعرف على أحدث التقنيات المستخدمة في البناء الأخضر وكيف تساهم في تقليل التكاليف والحفاظ على البيئة.',
    date: '',
    image: 'https://picsum.photos/id/1068/600/400',
    delay: 100,
  },
  {
    id: 2,
    title: 'أفضل أنواع الأسمنت للأساسات',
    excerpt: 'دليل شامل لاختيار نوع الأسمنت المناسب لبناء أساسات قوية ومتينة تقاوم عوامل الزمن.',
    date: '22 نوفمبر 2023',
    image: 'https://picsum.photos/id/114/600/400',
    delay: 200,
  },
  {
    id: 3,
    title: 'نصائح قبل البدء في بناء منزلك',
    excerpt: 'مجموعة من النصائح الذهبية التي يجب عليك معرفتها قبل وضع حجر الأساس لمنزل أحلامك.',
    date: '05 ديسمبر 2023',
    image: 'https://picsum.photos/id/125/600/400',
    delay: 300,
  },
];