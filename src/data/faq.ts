import engineer from '../assets/images/faq-engineer.jpg';

export default {
  title: [{ text: 'Frequently asked' }, { text: 'questions', accent: true }],
  text: 'Answers to what people ask most often before starting a renovation.',
  help: {
    image: { src: engineer, alt: 'Alex, lead engineer' },
    text: "Can't find your answer? Our lead engineer Alex will be glad to help you!",
    button: { label: 'Ask our engineer', formTopic: 'engineer' },
  },
  // Перший відкритий за замовчуванням, як у макеті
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
};
