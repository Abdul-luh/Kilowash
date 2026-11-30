import VisionImg from '../assets/Vision.png'
import { navigateTo } from '../lib/navigation'

interface Founder {
  name: string
  initials: string
  role: string
  imageUrl?: string // Add founder headshot import here when ready
  bio: string
  tags: string[]
}

const founders: Founder[] = [
  {
    name: 'Odulate Abdullah',
    initials: 'OA',
    role: 'Founder & Lead Systems Engineer',
    imageUrl: undefined,
    bio: 'A Mechanical Engineering student at LASU Epe and full-stack software developer, Abdullah architects the web platform, booking and payment pipelines, kiosk hydraulics, and site operations that power the self-service experience.',
    tags: ['Mechanical Engineering', 'Full-Stack & IoT', 'Kiosk Hydraulics'],
  },
  {
    name: 'Bello Fuhad',
    initials: 'BF',
    role: 'Founding Partner',
    imageUrl: undefined,
    bio: 'Leads business development, fundraising, and campus relations. Fuhad drives investor outreach, non-dilutive grant applications, campus regulatory approvals, and student ambassador coordination to expand Kilowash across university communities.',
    tags: ['Business Development', 'Grants & Fundraising', 'Campus Relations'],
  },
]

export default function About() {
  return (
    <div className="w-full pt-24 sm:pt-28" style={{ background: '#dde8ea' }}>
      {/* 1. Editorial Hero */}
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 pt-6 sm:pt-10 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div
            className="lg:col-span-7 flex flex-col gap-6"
            style={{ animation: 'slideUp 0.65s cubic-bezier(.22,1,.36,1) both' }}
          >
            <div
              className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full"
              style={{
                background: '#dde8ea',
                boxShadow: 'inset 3px 3px 7px #b8c6c9, inset -3px -3px 7px #ffffff',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#fd8451',
                textTransform: 'uppercase',
              }}
            >
              <span className="material-symbols-outlined text-[14px]">bolt</span>
              About Kilowash · LASU Epe Origin
            </div>

            <h1
              style={{
                fontWeight: 800,
                fontSize: 'clamp(2.1rem, 4.8vw, 3.8rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.035em',
                color: '#0b3c42',
              }}
            >
              Giving students their{' '}
              <span style={{ color: '#fd8451' }}>weekends back.</span>
            </h1>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.8,
                color: '#5a7578',
                maxWidth: '600px',
              }}
            >
              Kilowash is an automated, solar-powered, self-service campus launderette built to
              replace hours of manual hand-washing with clean, reliable 30-minute machine cycles.
              Founded at{' '}
              <strong style={{ color: '#0b3c42' }}>
                Lagos State University (LASU), Epe Campus
              </strong>
              , we eliminate the daily friction of unreliable grid electricity, noisy generators,
              water hauling, and awkward laundry handoffs so university students can focus on
              their studies.
            </p>

            {/* 3-Pillar Inset Tray */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-2 max-w-xl">
              {[
                { num: '30m', label: 'Self-service cycle' },
                { num: '100%', label: 'Solar + lithium' },
                { num: 'LASU', label: 'Epe pilot hub' },
              ].map(stat => (
                <div
                  key={stat.label}
                  className="flex flex-col px-3 sm:px-4 py-3 rounded-2xl min-w-0"
                  style={{
                    background: '#dde8ea',
                    boxShadow: 'inset 3px 3px 8px #b8c6c9, inset -3px -3px 8px #ffffff',
                  }}
                >
                  <span
                    style={{
                      fontWeight: 800,
                      fontSize: 'clamp(1.1rem, 2.4vw, 1.45rem)',
                      letterSpacing: '-0.03em',
                      color: '#0b3c42',
                      lineHeight: 1.1,
                    }}
                  >
                    {stat.num}
                  </span>
                  <span className="text-[10px] sm:text-[11px] leading-tight mt-1 text-[#8aa8ab]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Kiosk Visual */}
          <div
            className="lg:col-span-5 flex items-center justify-center"
            style={{ animation: 'slideUp 0.8s cubic-bezier(.22,1,.36,1) 0.15s both' }}
          >
            <div
              className="w-full max-w-[460px] rounded-3xl p-4"
              style={{
                background: '#dde8ea',
                boxShadow: '10px 10px 24px #b0bec0, -10px -10px 24px #ffffff',
              }}
            >
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  boxShadow: 'inset 5px 5px 12px #b8c6c9, inset -5px -5px 12px #ffffff',
                  transform: 'translateZ(0)',
                }}
              >
                <img
                  src={VisionImg}
                  alt="Kilowash off-grid solar campus laundry kiosk"
                  className="w-full h-auto object-cover"
                  style={{
                    transform: 'scale(1.06)',
                    borderRadius: '1rem',
                    transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.13)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1.06)'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Origin Story: Hostel Reality vs Engineering Thesis */}
      <section
        className="w-full py-16 sm:py-20 px-4 sm:px-6 md:px-8"
        style={{
          background: '#dde8ea',
          boxShadow: 'inset 0 6px 16px #b8c6c9, inset 0 -6px 16px #ffffff',
        }}
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mb-12">
            <div
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#fd8451',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Why We Built It
            </div>
            <h2
              style={{
                fontWeight: 800,
                fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#0b3c42',
              }}
            >
              Born out of firsthand hostel experience.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Problem — Inset Card */}
            <div
              className="rounded-3xl p-6 sm:p-8 md:p-9 flex flex-col justify-between gap-6"
              style={{
                background: '#dde8ea',
                boxShadow: 'inset 5px 5px 14px #b8c6c9, inset -5px -5px 14px #ffffff',
              }}
            >
              <div className="flex flex-col gap-4">
                <span
                  className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(11, 60, 66, 0.07)',
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#5a7578',
                  }}
                >
                  The Campus Reality
                </span>

                <h3
                  style={{
                    fontWeight: 800,
                    fontSize: '1.3rem',
                    color: '#0b3c42',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Why traditional laundry fails on Nigerian campuses
                </h3>

                <p style={{ fontSize: '14px', lineHeight: 1.75, color: '#5a7578' }}>
                  Every weekend, students spend hours bent over buckets scrubbing clothes by hand,
                  losing half their study days to a chore that modern engineering solved decades
                  ago. Traditional laundromats are priced for working professionals rather than
                  student budgets, and running commercial machines on fuel generators in Nigeria is
                  financially unsustainable.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                {[
                  'Hours lost every weekend hand-washing over buckets',
                  'Per-garment dry-cleaner pricing out of reach for students',
                  'Diesel & petrol generator costs break commercial unit economics',
                ].map(point => (
                  <div key={point} className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[16px] shrink-0"
                      style={{ color: '#8aa8ab' }}
                    >
                      remove_circle_outline
                    </span>
                    <span style={{ fontSize: '13px', color: '#5a7578', fontWeight: 500 }}>
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Solution — Deep Teal Card */}
            <div
              className="rounded-3xl p-6 sm:p-8 md:p-9 flex flex-col justify-between gap-6"
              style={{
                background: '#0b3c42',
                boxShadow:
                  '10px 10px 24px rgba(11,60,66,0.28), -6px -6px 18px rgba(255,255,255,0.7)',
              }}
            >
              <div className="flex flex-col gap-4">
                <span
                  className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(253, 132, 81, 0.18)',
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#fd8451',
                  }}
                >
                  The Kilowash System
                </span>

                <h3
                  style={{
                    fontWeight: 800,
                    fontSize: '1.3rem',
                    color: '#ffffff',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Engineered specifically for campus realities
                </h3>

                <p style={{ fontSize: '14px', lineHeight: 1.75, color: 'rgba(221,232,234,0.8)' }}>
                  By pairing off-grid solar power and lithium battery storage with smart IoT slot
                  booking and automated water reserves, Kilowash delivers commercial-grade laundry
                  access built from the ground up for student budgets and zero grid dependency.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                {[
                  '100% off-grid solar array & lithium battery autonomy',
                  'Automated water storage & custom kiosk hydraulics',
                  'Smart 4-digit PIN slot access with zero queues',
                ].map(point => (
                  <div key={point} className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[16px] shrink-0"
                      style={{ color: '#fd8451' }}
                    >
                      check_circle
                    </span>
                    <span
                      style={{
                        fontSize: '13px',
                        color: 'rgba(255,255,255,0.88)',
                        fontWeight: 500,
                      }}
                    >
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Founding Team */}
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-xl mb-12">
            <div
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#fd8451',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Founding Team
            </div>
            <h2
              style={{
                fontWeight: 800,
                fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#0b3c42',
              }}
            >
              Engineers &amp; operators on the ground.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {founders.map(person => (
              <div
                key={person.name}
                className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6"
                style={{
                  background: '#dde8ea',
                  boxShadow: '8px 8px 20px #b8c6c9, -8px -8px 20px #ffffff',
                }}
              >
                <div className="flex flex-col gap-5">
                  {/* Top Row: Portrait Placeholder + Name & Role */}
                  <div className="flex items-center gap-4 sm:gap-5">
                    <div
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden flex flex-col items-center justify-center shrink-0 relative"
                      style={{
                        background: '#dde8ea',
                        boxShadow: 'inset 4px 4px 10px #b8c6c9, inset -4px -4px 10px #ffffff',
                      }}
                    >
                      {person.imageUrl ? (
                        <img
                          src={person.imageUrl}
                          alt={person.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <span
                            className="material-symbols-outlined text-[28px]"
                            style={{ color: '#8aa8ab' }}
                          >
                            person
                          </span>
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 800,
                              letterSpacing: '0.08em',
                              color: '#0b3c42',
                              marginTop: '2px',
                            }}
                          >
                            {person.initials}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="min-w-0">
                      <span
                        className="inline-block px-3 py-1 rounded-full mb-2"
                        style={{
                          background: '#dde8ea',
                          boxShadow: 'inset 2px 2px 5px #b8c6c9, inset -2px -2px 5px #ffffff',
                          fontSize: '10px',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          color: '#fd8451',
                        }}
                      >
                        {person.role}
                      </span>
                      <h3
                        style={{
                          fontWeight: 800,
                          fontSize: '1.35rem',
                          color: '#0b3c42',
                          letterSpacing: '-0.02em',
                          lineHeight: 1.15,
                        }}
                      >
                        {person.name}
                      </h3>
                    </div>
                  </div>

                  {/* Bio */}
                  <p style={{ fontSize: '14px', lineHeight: 1.75, color: '#5a7578' }}>
                    {person.bio}
                  </p>
                </div>

                {/* Focus Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {person.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full"
                      style={{
                        background: '#dde8ea',
                        boxShadow: '3px 3px 7px #b8c6c9, -3px -3px 7px #ffffff',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#0b3c42',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nationwide Scale & Partnerships Banner */}
      <section className="w-full pb-20 pt-4 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1280px] mx-auto">
          <div
            className="rounded-3xl p-6 sm:p-10 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
            style={{
              background: '#dde8ea',
              boxShadow: '10px 10px 24px #b0bec0, -10px -10px 24px #ffffff',
            }}
          >
            <div className="max-w-2xl flex flex-col gap-3">
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: '#fd8451',
                  textTransform: 'uppercase',
                }}
              >
                Built to Scale Nationwide
              </div>
              <h2
                style={{
                  fontWeight: 800,
                  fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  color: '#0b3c42',
                }}
              >
                Repeatable infrastructure for campuses across Nigeria.
              </h2>
              <p style={{ fontSize: '14px', lineHeight: 1.75, color: '#5a7578' }}>
                Every hub is built on repeatable infrastructure designed to scale from LASU Epe to
                campuses nationwide — giving investors, university authorities, and corporate
                clean-energy partners a transparent, high-impact model for student-focused campus
                infrastructure.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href="mailto:founders@kilowash.ng?subject=Kilowash%20Partnership%20Inquiry"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full transition-all"
                style={{
                  background: '#fd8451',
                  boxShadow:
                    '5px 5px 12px rgba(253,132,81,0.45), -3px -3px 8px rgba(255,255,255,0.55)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#ffffff',
                  textDecoration: 'none',
                }}
              >
                <span className="material-symbols-outlined text-[18px]">handshake</span>
                <span>Partner With Us</span>
              </a>

              <a
                href="/#waitlist"
                onClick={e => navigateTo('/#waitlist', e)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full transition-all"
                style={{
                  background: '#dde8ea',
                  boxShadow: '5px 5px 12px #b8c6c9, -5px -5px 12px #ffffff',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#0b3c42',
                  textDecoration: 'none',
                }}
              >
                <span className="material-symbols-outlined text-[18px] text-[#fd8451]">
                  sensors
                </span>
                <span>Join Campus Waitlist</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
