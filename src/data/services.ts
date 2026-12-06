import cosmetics from '../assets/icons/big-cosmetics.svg';
import fullRenovation from '../assets/icons/big-full-renovation.svg';
import design from '../assets/icons/big-design.svg';
import drawing from '../assets/icons/big-drawing.svg';
import badge from '../assets/icons/big-badge.svg';
import cog from '../assets/icons/big-cog.svg';
import question from '../assets/icons/big-question.svg';
import ctaImage from '../assets/images/services-cta.png';

export default {
  title: [{ text: 'What' }, { text: 'we do', accent: true }],
  text: 'Choose the renovation format that fits you, from a light interior refresh to a full redesign of the layout.',
  items: [
    {
      icon: cosmetics,
      title: 'Cosmetic renovation',
      text: 'We refresh walls, ceilings and floors, and replace doors and plumbing fixtures. Ideal when you like the layout but the interior looks outdated.',
      tag: 'From 3 weeks',
    },
    {
      icon: fullRenovation,
      title: 'Full renovation',
      text: 'We replace utilities, level all surfaces, install screed and complete the finishing.',
      tag: 'From 2 months',
    },
    {
      icon: design,
      title: 'Designer renovation',
      text: 'We develop the design project, select materials and furniture, and supervise implementation. The result matches the visualization.',
      tag: 'From 6 weeks',
    },
    {
      icon: drawing,
      title: 'New-build renovation',
      text: 'We work with apartments from developers, from rough shell to full finishing.',
      tag: 'From 3 months',
    },
    {
      icon: badge,
      title: 'Redevelopment and permits',
      text: 'We prepare the project, obtain approvals and support you through the paperwork.',
      tag: 'From 6 weeks',
    },
    {
      icon: cog,
      title: 'Electrical, plumbing, ceilings and flooring',
      text: "Individual types of work when you don't need a full renovation.",
      tag: 'From 1 month',
    },
  ],
  cta: {
    icon: question,
    image: { src: ctaImage, alt: '' },
    title: 'Not sure what to choose?',
    button: { label: 'Talk to our engineer', formTopic: 'engineer' },
  },
};
