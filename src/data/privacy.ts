import contacts from '../content/contacts.json'; // редагується в адмінці
import { withBase } from '../utils/url';
import image from '../assets/images/hero.jpg';

type Link = { text: string; href: string };
type Block = string | string[] | (string | Link)[][]; // абзац, список або абзац з посиланнями: [[текст, {text, href}, …]]

export default {
  meta: {
    title: 'Privacy Policy',
    description: 'How Renova House collects, uses and protects the personal data of visitors to renova-house.ua, and what rights you have over your data.',
  },
  image: { src: image, alt: 'Renovated living room with open kitchen' },
  title: 'Privacy Policy',
  sections: [
    {
      title: '1. Introduction',
      blocks: [
        [[
          'Renova House ("we," "our," or "us") operates ',
          { text: 'renova-house.ua', href: withBase('/') },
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
        [['If you have any questions about this ', { text: 'Privacy Policy', href: withBase('/privacy') }, ', please contact us:']],
        [['By email: ', { text: contacts.email, href: `mailto:${contacts.email}` }]],
        [['By visiting this page on our ', { text: 'website', href: withBase('/#contact') }]],
      ],
    },
  ] as { title: string; blocks: Block[] }[],
};
