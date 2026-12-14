import * as images from '../../assets/images/projectPreviews/index.js';

export const projects = [
  {
    id: 1,
    header: 'Portfolio',
    description: 'Personal site with a CV, a project list, and a contact form.',
    image: images.img1,
    stack: ['React', 'TypeScript', 'Formik'],
    linkGithub: 'https://github.com/RockStar666by/portfolio',
    linkDemo: 'https://a-sauchuk.vercel.app/',
  },
  {
    id: 2,
    header: 'Online Store',
    description: 'Online store with filters and a cart.',
    image: images.img2,
    stack: ['React', 'Redux', 'Apollo'],
    linkGithub: 'https://github.com/RockStar666by/entry-react-developer-test',
    linkDemo: 'https://react-ecommerce2-phi.vercel.app/',
  },
];
