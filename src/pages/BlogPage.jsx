function BlogPage() {
  return (
    <section className="blog-page">
      <header className="blog-page-header">
        <p className="blog-page-eyebrow">Internship journal</p>
        <h1>Experiences, observations &amp; reflections</h1>
        <p className="blog-page-intro">
          A place to document what I experience during my internship and reflect on what I learn along the way.
        </p>
      </header>
      <div className="blog-columns">
        <article className="blog-column">
          <p className="blog-column-number">01</p>
          <h2>Experiences &amp; observations</h2>
          <p>
            Notes about the projects, people, and moments I encounter during my internship will be collected here.
          </p>
        </article>
        <article className="blog-column">
          <p className="blog-column-number">02</p>
          <h2>Reflections</h2>
          <p>
            Thoughts on what I learn, the challenges I meet, and how the experience shapes the way I think and work.
          </p>
        </article>
      </div>
      <a className="blog-contact-link" href="#contact">Get in touch</a>
    </section>
  )
}

export default BlogPage
