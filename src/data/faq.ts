import type { Locale } from '../utils/i18n';
import engineer from '../assets/images/faq-engineer.jpg';

const text = {
  en: {
    title: [{ text: 'Frequently asked' }, { text: 'questions', accent: true }],
    text: 'Answers to what people ask most often before starting a renovation.',
    helpAlt: 'Alex, lead engineer',
    helpText: "Can't find your answer? Our lead engineer Alex will be glad to help you!",
    helpButton: 'Ask our engineer',
    items: [
      { q: 'How much does an apartment renovation cost?', a: 'The price depends on the apartment size, type of renovation and chosen materials. We give you a rough estimate over the phone in 15 minutes and prepare an exact one within 1-2 days after free measurements.' },
      { q: 'Can the price increase during the project?', a: 'No. The price is fixed in the contract. If you decide to add work or change materials, we agree on it in writing beforehand.' },
      { q: 'How long does a renovation take?', a: 'A cosmetic renovation takes from 3 weeks, a full renovation from 2 months. The exact timeline and work schedule are written into the contract.' },
      { q: 'What happens if you miss the deadline?', a: 'For every day of delay caused by us, we pay a penalty, the amount of which is specified in the contract.' },
      { q: 'How does payment work?', a: 'Payments are made stage by stage: you pay for each accepted stage under an act, rather than the full amount upfront.' },
      { q: 'Do I need to be on site during the renovation?', a: 'Not necessarily. Your site manager sends photo and video reports for each stage, and you are welcome to visit at any time.' },
      { q: 'Do you help with design and purchasing materials?', a: 'Yes. We can develop the design project, select materials and furniture, arrange delivery and control quality.' },
      { q: 'What warranty do you offer?', a: 'Up to 5 years. Warranty obligations are written into the contract, and we fix any defects free of charge.' },
      { q: 'Can I live in the apartment during the renovation?', a: 'We recommend avoiding it because of dust, noise and utility shutdowns. If there is no other option, we split the work into stages to minimize inconvenience.' },
      { q: 'Do you handle redevelopment approvals?', a: 'Yes. We prepare the project, submit documents to the relevant authorities and support you until the permit is received.' },
    ],
  },
  uk: {
    title: [{ text: 'Часті' }, { text: 'запитання', accent: true }],
    text: 'Відповіді на те, що найчастіше питають перед початком ремонту.',
    helpAlt: 'Олексій, головний інженер',
    helpText: 'Не знайшли відповіді? Наш головний інженер Олексій охоче вам допоможе!',
    helpButton: 'Запитати інженера',
    items: [
      { q: 'Скільки коштує ремонт квартири?', a: 'Ціна залежить від площі квартири, виду ремонту й обраних матеріалів. Орієнтовну вартість назвемо телефоном за 15 хвилин, а точний кошторис підготуємо за 1–2 дні після безкоштовних замірів.' },
      { q: 'Чи може ціна зрости під час робіт?', a: 'Ні. Ціна зафіксована в договорі. Якщо ви вирішите додати роботи або змінити матеріали, ми заздалегідь погоджуємо це письмово.' },
      { q: 'Скільки триває ремонт?', a: 'Косметичний ремонт — від 3 тижнів, капітальний — від 2 місяців. Точні терміни й графік робіт прописуємо в договорі.' },
      { q: 'Що буде, якщо ви зірвете терміни?', a: 'За кожен день затримки з нашої вини ми сплачуємо неустойку, розмір якої вказаний у договорі.' },
      { q: 'Як відбувається оплата?', a: 'Оплата поетапна: ви платите за кожен прийнятий етап за актом, а не всю суму наперед.' },
      { q: 'Чи потрібно мені бути на об’єкті під час ремонту?', a: 'Не обов’язково. Ваш менеджер об’єкта надсилає фото- та відеозвіти за кожним етапом, а приїхати можна будь-коли.' },
      { q: 'Чи допомагаєте ви з дизайном і закупівлею матеріалів?', a: 'Так. Розробимо дизайн-проєкт, підберемо матеріали й меблі, організуємо доставку та проконтролюємо якість.' },
      { q: 'Яку гарантію ви даєте?', a: 'До 5 років. Гарантійні зобов’язання прописані в договорі, а будь-які недоліки ми виправляємо безкоштовно.' },
      { q: 'Чи можна жити в квартирі під час ремонту?', a: 'Радимо цього уникати через пил, шум і відключення комунікацій. Якщо іншого варіанта немає, розділимо роботи на етапи, щоб мінімізувати незручності.' },
      { q: 'Чи займаєтеся ви погодженням перепланування?', a: 'Так. Підготуємо проєкт, подамо документи до відповідних органів і супроводжуватимемо вас до отримання дозволу.' },
    ],
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  return {
    title: t.title,
    text: t.text,
    help: {
      image: { src: engineer, alt: t.helpAlt },
      text: t.helpText,
      button: { label: t.helpButton, formTopic: 'engineer' },
    },
    // Перший відкритий за замовчуванням, як у макеті
    items: t.items,
  };
};
