import HeroLanding from '../components/HeroLanding'
import AboutUsLanding from '../components/AboutUsLanding'
import TherapiesLanding from '../components/TherapiesLanding'
import Teachers from '../components/Teachers'
import DailyQuote from '../components/DailyQuote'
import GalleryLanding from '../components/GalleryLanding'
import UpcomingEvents from '../components/UpcomingEvents'
import Layout from '../components/Layout'

export default function Landing() {
  return (
    <Layout>
      <HeroLanding />
      <AboutUsLanding />
      <TherapiesLanding />
      <Teachers />
      <DailyQuote />
      <GalleryLanding />
      <UpcomingEvents />
    </Layout>
  )
}
