import { withBase } from '../utils/url';
export default {
  meta: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist. Go back to the Renova House home page.',
  },
  code: '404',
  text: 'Page doesn’t exist',
  button: { label: 'Back home', href: withBase('/') },
};
