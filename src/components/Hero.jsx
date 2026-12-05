import { about, contact } from '../portfolio'

const Hero = () => {
  const [first, ...rest] = about.name.split(' ')
  const { social } = about
  const links = [
    ['GitHub', social.github],
    ['LinkedIn', social.linkedin],
    ['TryHackMe', social.tryhackme],
    ['HackerRank', social.hackerrank],
  ].filter(([, href]) => href)

  return (
    <section id='top' className='hero'>
      <h1>
        <span>{first}</span>
        <span>{rest.join(' ')}</span>
      </h1>
      <div>
        <p className='status'>
          <i aria-hidden='true' />
          {about.status}
        </p>
        <p className='role'>{about.role}</p>
        <p className='lede'>{about.description}</p>
        <p className='actions'>
          <a className='btn primary' href={about.resume}>
            Read the resume
          </a>
          <a className='btn' href={`mailto:${contact.email}`}>
            Email me
          </a>
        </p>
        <p className='social'>
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </p>
      </div>
    </section>
  )
}

export default Hero
