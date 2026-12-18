import { LuxuryBook } from './pages/Book'
import { LuxuryDoctorProfile, LuxuryDoctors } from './pages/Doctors'
import { LuxuryHome } from './pages/Home'
import { LuxuryHomeV3 } from './pages/HomeV3'
import { LuxuryHomeV4 } from './pages/HomeV4'
import { LuxuryMIS } from './pages/MIS'
import { LuxuryPharmacy } from './pages/Pharmacy'
import { LuxuryFeedback, LuxurySelect } from './pages/SelectFeedback'
import { LuxuryFrame, Label, P, TextLink, wrap } from './components/luxury'
import { useDocTitle } from './components/chrome'
import { usePath } from './router'
import { useLang } from './i18n'

/** Pages not yet designed in the new direction land here instead of a dead link. */
function NotBuilt({ path }: { path: string }) {
  useDocTitle('Page in progress')
  return (
    <LuxuryFrame>
      <section className={`${wrap} py-32`} aria-labelledby="nb">
        <Label>In progress</Label>
        <h1 id="nb" className="mt-8 max-w-[18ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">This page is not designed yet.</h1>
        <P className="mt-6">The page <code className="font-mono text-[0.9375rem]">{path}</code> is part of the site map and will be designed in this direction.</P>
        <div className="mt-8"><TextLink to="/">Back to the home page</TextLink></div>
      </section>
    </LuxuryFrame>
  )
}

export default function App() {
  useLang() // re-renders the whole page when the language changes
  const path = usePath()
  if (path.startsWith('/doctors/')) return <LuxuryDoctorProfile slug={path.slice('/doctors/'.length)} />
  switch (path) {
    case '/book': return <LuxuryBook key={window.location.hash} />
    case '/doctors': return <LuxuryDoctors key={window.location.hash} />
    case '/mis': return <LuxuryMIS />
    case '/pharmacy': return <LuxuryPharmacy />
    case '/select': return <LuxurySelect />
    case '/feedback': return <LuxuryFeedback />
    case '/v1': return <LuxuryHome version={1} />
    case '/v3': return <LuxuryHomeV3 />
    case '/v4': return <LuxuryHomeV4 />
    case '/v2':
    case '/': return <LuxuryHome version={2} />
    default: return <NotBuilt path={path} />
  }
}
