
export function renderContact() {
  return `
    <section id="contact" class="bg-espresso text-cream px-6 md:px-12 py-24 md:py-32">

      <div class="max-w-7xl mx-auto">

        <p class="text-sand uppercase tracking-[0.25em] text-xs font-bold mb-6">
          Let's work together
        </p>

        <div class="grid md:grid-cols-2 gap-16 items-end">

          <div>
            <h2 class="font-display text-5xl md:text-7xl leading-tight mb-8">
              Have a project
              <span class="italic text-sand">in mind?</span>
            </h2>

            <p class="text-cream/70 text-base md:text-lg leading-relaxed max-w-lg">
              I'm always open to meaningful projects, creative
              collaborations and opportunities to build something
              thoughtful together.
            </p>
          </div>

          <div class="md:justify-self-end w-full">

            <p class="text-cream/50 text-xs uppercase tracking-widest mb-4">
              Get in touch
            </p>

            <a
              href="mailto:obotndayeobong2002@gmail.com"
              class="text-lg md:text-2xl font-medium text-sand hover:text-cream transition-colors break-all">
              obotndayeobong2002@gmail.com ↗
            </a>

            <div class="mt-10 flex flex-wrap gap-6 text-sm font-medium">
              <a href="https://www.linkedin.com/in/ndayeobong-obot-956397382/"
                target="_blank" rel="noopener noreferrer"
                class="text-cream hover:text-sand transition-colors">
                LinkedIn ↗
              </a>

              <a href="https://github.com/Endhee"
                target="_blank" rel="noopener noreferrer"
                class="text-cream hover:text-sand transition-colors">
                GitHub ↗
              </a>
            </div>

          </div>

        </div>

        <div class="border-t border-cream/15 mt-24 pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs text-cream/50">
          <p>© 2026 Endhee. All rights reserved.</p>
          <p>Designed & built with intention.</p>
        </div>

      </div>
    </section>
  `
}
