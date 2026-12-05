export function renderAbout() {
  return `
    <section id="about" class="bg-espresso text-cream px-6 md:px-12 py-24 md:py-32">

      <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <div>
          <p class="text-sand uppercase tracking-[0.25em] text-xs font-bold mb-6">
            A little about me
          </p>

          <h2 class="font-display text-4xl md:text-6xl leading-tight mb-8">
            Building with
            <span class="italic text-sand">purpose</span>
            and curiosity.
          </h2>
        </div>

        <div>
          <p class="text-cream/80 leading-relaxed text-base md:text-lg mb-6">
            I'm a frontend developer focused on building clean,
            responsive and user-friendly websites. I enjoy transforming
            ideas into functional digital experiences, paying attention
            to both visual details and usability.
          </p>

          <p class="text-cream/80 leading-relaxed text-base md:text-lg mb-6">
            I work with HTML, CSS, JavaScript and Tailwind CSS,
            and leverage AI tools to support my development workflow,
            explore solutions and improve efficiency.
          </p>

          <p class="text-cream/80 leading-relaxed text-base md:text-lg">
            I'm continuously learning, experimenting and building
            projects that strengthen my ability to create meaningful
            experiences on the web.
          </p>
        </div>

      </div>
    </section>
  `
}