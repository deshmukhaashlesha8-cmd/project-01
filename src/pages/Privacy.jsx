import { Link } from 'react-router-dom'

const CONTACT = 'YOUR_EMAIL' // put your real email here

export default function Privacy() {
  return (
    <>
      <header className="header">
        <Link to="/" className="logo">p-01</Link>
        <Link to="/signup" className="btn btn-small">make yours</Link>
      </header>
      <main>
        <section className="page legal">
          <h2>privacy &amp; rules</h2>
          <p>My little universe is a place to keep photos, songs and small thoughts. This page explains, in plain words, what happens to them.</p>

          <h3>What we store</h3>
          <p>Your email, your username, and what you add: photos, memories, songs, notes, stickers, your profile photo and your text. Photos are stored privately and are shown only through your universe.</p>

          <h3>Who can see your universe</h3>
          <p>You choose. <b>Private</b> means only you. <b>Link only</b> means anyone who has your link. <b>Public</b> means anyone with your link, and your universe can appear on the Discover page. You can change this at any time.</p>

          <h3>Who we share data with</h3>
          <p>We do not sell your data and we do not show ads. Your data is kept with our service providers: Supabase (database and photo storage) and Vercel (hosting).</p>

          <h3>Age</h3>
          <p>You must be at least 13 to use this site. If you are under 18, please use it with a parent or guardian's knowledge.</p>

          <h3>Be kind</h3>
          <p>Do not post anything that harms, harasses or exposes other people. Do not upload photos of other people's private moments without their permission. Do not post sexual content or anything illegal. Anyone can report a universe, and universes that break these rules can be removed.</p>

          <h3>Delete your data</h3>
          <p>You can ask us to delete your account and everything in it at any time by emailing <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. You can also remove your memories, songs and board items yourself on your page.</p>

          <h3>Contact</h3>
          <p>Questions or problems: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
          <p className="mono">Last updated December 2026</p>
        </section>
      </main>
    </>
  )
}
