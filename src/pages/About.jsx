export default function About({ profile, isOwner }) {
  const text = profile.about || (isOwner ? 'Your story goes here.' : 'Nothing written here yet.')
  return (
    <section className="page" id="about">
      <h2>about</h2>
      <p className="about-text">{text}</p>
    </section>
  )
}
