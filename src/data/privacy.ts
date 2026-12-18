import en from '../content/contacts.json'; // редагується в адмінці
import uk from '../content/uk/contacts.json';
import { localePath, type Locale } from '../utils/i18n';
import image from '../assets/images/hero.jpg';

type Link = { text: string; href: string };
type Block = string | string[] | (string | Link)[][]; // абзац, список або абзац з посиланнями: [[текст, {text, href}, …]]
type Section = { title: string; blocks: Block[] };

const sections = (locale: Locale): Section[] => {
  const email = { en, uk }[locale].email;
  const home = { text: 'renova-house.ua', href: localePath(locale, '/') };
  const mail = { text: email, href: `mailto:${email}` };

  if (locale === 'uk') return [
    {
      title: '1. Вступ',
      blocks: [
        [[
          'Renova House («ми», «наш» або «нас») керує сайтом ',
          home,
          ' («Сервіс»). На цій сторінці описано, як ми збираємо, використовуємо та розкриваємо персональні дані під час користування Сервісом, а також які у вас є можливості щодо цих даних.',
        ]],
      ],
    },
    {
      title: '2. Які дані ми збираємо',
      blocks: [
        'Ми збираємо різні типи інформації, щоб надавати та покращувати наш Сервіс:',
        'Персональні дані: користуючись Сервісом, ви можете надати нам інформацію, за якою з вами можна зв’язатися або вас ідентифікувати, зокрема:',
        ['Адреса електронної пошти', 'Ім’я та прізвище', 'Номер телефону', 'Адреса, область, поштовий індекс, місто', 'Cookies і дані про використання'],
        'Дані про використання: ми можемо збирати інформацію про те, як ви користуєтеся Сервісом. Це може бути IP-адреса вашого пристрою, тип і версія браузера, сторінки Сервісу, які ви відвідуєте, дата й час відвідування та діагностичні дані.',
      ],
    },
    {
      title: '3. Відстеження та cookies',
      blocks: [
        'Ми використовуємо cookies та подібні технології, щоб відстежувати активність на Сервісі й зберігати певну інформацію. Cookies — це невеликі файли з даними, які можуть містити анонімний унікальний ідентифікатор. Ви можете налаштувати браузер так, щоб він відхиляв усі cookies або повідомляв про їх надсилання.',
      ],
    },
    {
      title: '4. Як ми використовуємо дані',
      blocks: [
        'Renova House використовує зібрані дані, щоб:',
        [
          'Надавати та підтримувати роботу Сервісу',
          'Повідомляти вас про зміни в Сервісі',
          'Дати вам змогу користуватися інтерактивними функціями Сервісу, коли ви цього бажаєте',
          'Надавати підтримку клієнтам',
          'Аналізувати дані й покращувати Сервіс',
          'Стежити за використанням Сервісу',
          'Виявляти, запобігати та усувати технічні проблеми',
        ],
      ],
    },
    {
      title: '5. Передавання даних',
      blocks: [
        'Ваша інформація, зокрема персональні дані, може передаватися на комп’ютери та зберігатися на них поза межами вашої області, країни чи іншої юрисдикції, де закони про захист даних можуть відрізнятися від законів вашої юрисдикції.',
      ],
    },
    {
      title: '6. Розкриття даних',
      blocks: [
        'Ми можемо розкрити ваші персональні дані, якщо добросовісно вважаємо, що це необхідно, щоб:',
        [
          'Виконати вимоги закону',
          'Захистити права чи майно Renova House',
          'Запобігти можливим порушенням, пов’язаним із Сервісом, або розслідувати їх',
          'Захистити особисту безпеку користувачів Сервісу чи інших людей',
          'Захиститися від юридичної відповідальності',
        ],
      ],
    },
    {
      title: '7. Безпека даних',
      blocks: [
        'Безпека ваших даних важлива для нас, але жоден спосіб передавання даних через інтернет чи електронного зберігання не є на 100% безпечним. Ми застосовуємо комерційно прийнятні засоби захисту ваших персональних даних, але не можемо гарантувати їхню абсолютну безпеку.',
      ],
    },
    {
      title: '8. Ваші права щодо захисту даних (зокрема GDPR / CCPA)',
      blocks: [
        'Залежно від вашого місця перебування ви можете мати такі права:',
        [
          'Право отримати доступ до своїх даних, оновити або видалити їх.',
          'Право на виправлення неточної інформації.',
          'Право заперечити проти обробки своїх даних або обмежити її.',
          'Право на перенесення даних.',
          'Право будь-коли відкликати згоду.',
        ],
      ],
    },
    {
      title: '9. Посилання на інші сайти',
      blocks: [
        'Наш Сервіс може містити посилання на сайти, якими ми не керуємо. Перейшовши за посиланням третьої сторони, ви потрапите на її сайт. Радимо ознайомитися з Політикою конфіденційності кожного сайту, який ви відвідуєте.',
      ],
    },
    {
      title: '10. Зміни до цієї Політики конфіденційності',
      blocks: [
        'Ми можемо час від часу оновлювати Політику конфіденційності. Про зміни ми повідомимо, опублікувавши нову версію на цій сторінці та оновивши дату «Останнє оновлення».',
      ],
    },
    {
      title: '11. Зв’язатися з нами',
      blocks: [
        [['Якщо у вас є запитання щодо цієї ', { text: 'Політики конфіденційності', href: localePath(locale, '/privacy') }, ', зв’яжіться з нами:']],
        [['Електронною поштою: ', mail]],
        [['Через цю сторінку на нашому ', { text: 'сайті', href: localePath(locale, '/#contact') }]],
      ],
    },
  ];

  return [
    {
      title: '1. Introduction',
      blocks: [
        [[
          'Renova House ("we," "our," or "us") operates ',
          home,
          ' (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.',
        ]],
      ],
    },
    {
      title: '2. Information We Collect',
      blocks: [
        'We collect several different types of information for various purposes to provide and improve our Service to you:',
        'Personal Data: While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you, including but not limited to:',
        ['Email address', 'First name and last name', 'Phone number', 'Address, State, Province, ZIP/Postal code, City', 'Cookies and Usage Data'],
        "Usage Data: We may also collect information on how the Service is accessed and used. This Usage Data may include information such as your computer's Internet Protocol address (e.g., IP address), browser type, browser version, the pages of our Service that you visit, the time and date of your visit, and diagnostic data.",
      ],
    },
    {
      title: '3. Tracking & Cookies Data',
      blocks: [
        'We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.',
      ],
    },
    {
      title: '4. Use of Data',
      blocks: [
        'Renova House uses the collected data for various purposes:',
        [
          'To provide and maintain the Service',
          'To notify you about changes to our Service',
          'To allow you to participate in interactive features of our Service when you choose to do so',
          'To provide customer care and support',
          'To provide analysis or valuable information so that we can improve the Service',
          'To monitor the usage of the Service',
          'To detect, prevent, and address technical issues',
        ],
      ],
    },
    {
      title: '5. Transfer of Data',
      blocks: [
        'Your information, including Personal Data, may be transferred to — and maintained on — computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ from those from your jurisdiction.',
      ],
    },
    {
      title: '6. Disclosure of Data',
      blocks: [
        'We may disclose your Personal Data in the good faith belief that such action is necessary to:',
        [
          'To comply with a legal obligation',
          'To protect and defend the rights or property of Renova House',
          'To prevent or investigate possible wrongdoing in connection with the Service',
          'To protect the personal safety of users of the Service or the public',
          'To protect against legal liability',
        ],
      ],
    },
    {
      title: '7. Security of Data',
      blocks: [
        'The security of your data is important to us, but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.',
      ],
    },
    {
      title: '8. Your Data Protection Rights (e.g., GDPR / CCPA)',
      blocks: [
        'Depending on your location, you may have the following data protection rights:',
        [
          'The right to access, update, or delete the information we have on you.',
          'The right of rectification (to correct inaccurate information).',
          'The right to object to or restrict the processing of your data.',
          'The right to data portability.',
          'The right to withdraw consent at any time.',
        ],
      ],
    },
    {
      title: '9. Links to Other Sites',
      blocks: [
        "Our Service may contain links to other sites that are not operated by us. If you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit.",
      ],
    },
    {
      title: '10. Changes to This Privacy Policy',
      blocks: [
        'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.',
      ],
    },
    {
      title: '11. Contact Us',
      blocks: [
        [['If you have any questions about this ', { text: 'Privacy Policy', href: localePath(locale, '/privacy') }, ', please contact us:']],
        [['By email: ', mail]],
        [['By visiting this page on our ', { text: 'website', href: localePath(locale, '/#contact') }]],
      ],
    },
  ];
};

const text = {
  en: {
    meta: {
      title: 'Privacy Policy',
      description: 'How Renova House collects, uses and protects the personal data of visitors to renova-house.ua, and what rights you have over your data.',
    },
    imageAlt: 'Renovated living room with open kitchen',
    title: 'Privacy Policy',
  },
  uk: {
    meta: {
      title: 'Політика конфіденційності',
      description: 'Як Renova House збирає, використовує та захищає персональні дані відвідувачів renova-house.ua і які права ви маєте щодо своїх даних.',
    },
    imageAlt: 'Вітальня з відкритою кухнею після ремонту',
    title: 'Політика конфіденційності',
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  return {
    meta: t.meta,
    image: { src: image, alt: t.imageAlt },
    title: t.title,
    sections: sections(locale),
  };
};
