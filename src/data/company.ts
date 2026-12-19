
export const company = {
  name: 'MVC Controls Ltd',
  tagline: 'Asset Integrity and Reliability Management at Its Finest',
  description:
    'An engineering and oil & gas service provider incorporated under the laws of the Federal Republic of Nigeria. MVC Controls supports asset performance through project management, fabric maintenance, construction and engineering services.',
  address:
    'No. 4 Wurie Street, off Khana Street, Oroworukwu, D/Line, Port Harcourt, Rivers State, Nigeria',
  phones: ['+234 803 682 7199', '+234 904 908 4944'],
  email: 'info@mvccontrolsltd.com',
  website: 'https://www.mvccontrolsltd.com',

  vision:
    'To be a valued service-oriented company and the first choice of our target stakeholders.',

  mission:
    'Epitomise professionalism and integrity to set a benchmark in generating stakeholder value.',

  values: [
    {
      title: 'Safety',
      text: 'Every accident can be prevented. We think safety and work safely.',
    },
    {
      title: 'Integrity',
      text: 'We strive to maintain the highest ethical standards in all our operations.',
    },
    {
      title: 'Innovation',
      text: 'We invest in new ideas, new technologies and regular team training to solve client challenges economically.',
    },
    {
      title: 'Excellence',
      text: 'We set high standards in everything we do, individually and as a team.',
    },
  ],

  whatsapp:
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    'https://wa.me/2348036827199?text=Hello%20MVC%20Controls%20Ltd%2C%20I%20would%20like%20to%20make%20an%20enquiry.',

  socials: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
    x: process.env.NEXT_PUBLIC_X_URL || '',
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
  },
}

export const clients = [
  'Shell',
  'Chevron',
  'Agip',
  'A.H.Y Group',
  'Addax Petroleum',
  'Ponticelli Nigeria Ltd',
  'Nigeria LNG Limited',
  'Seadrill',
  'Nestoil',
  'HydroDive',
]
 

export const client = [
  {
    name: 'Shell',
    logo: '/images/clients/shell.jpg',
  },
  {
    name: 'Chevron',
    logo: '/images/clients/chevron.jpg',
  },
  {
    name: 'Agip',
    logo: '/images/clients/agip.jpg',
  },
  {
    name: 'A.H.Y Group',
    logo: '/images/clients/ahy-group.jpg',
  },
  {
    name: 'Addax Petroleum',
    logo: '/images/clients/addax-petroleum.jpg',
  },
  {
    name: 'Ponticelli Nigeria Ltd',
    logo: '/images/clients/ponticelli.jpg',
  },
  {
    name: 'Nigeria LNG Limited',
    logo: '/images/clients/lng.jpg',
  },
  {
    name: 'Seadrill',
    logo: '/images/clients/seadrill.jpg',
  },
  {
    name: 'Nestoil',
    logo: '/images/clients/nestoil.jpg',
  },
  {
    name: 'HydroDive',
    logo: '/images/clients/hydrodive.jpg',
  },
]
