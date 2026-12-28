// Vercel gives the production domain at build time, so links stay right if it changes.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'webportfolio-tawny.vercel.app'

export const site = {
  name: 'Guillermo Balastegui',
  url: `https://${domain}`,
  email: 'gbg.balas@gmail.com',
  linkedin: 'https://www.linkedin.com/in/guillermobalasteguigarcia/',
  github: 'https://github.com/Balasteguisson'
}
