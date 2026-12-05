
export function renderProjects() {
  return `
    <section id="projects" class="bg-cream px-6 md:px-12 py-24 md:py-32">

      <div class="max-w-7xl mx-auto">

        <div class="mb-16">
          <p class="text-terracotta uppercase tracking-[0.25em] text-xs font-bold mb-5">
            Selected work
          </p>

          <h2 class="font-display text-4xl md:text-6xl text-espresso">
            Things I've <span class="italic text-terracotta">built.</span>
          </h2>

          <p class="text-espresso/65 max-w-xl mt-6 leading-relaxed">
            A collection of projects where I've explored ideas,
            developed my skills and brought digital experiences to life.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-12">

          <!-- Project One -->
          <article class="group">

            <div class="bg-[#E6D5C4] aspect-[4/3] rounded-2xl overflow-hidden flex items-center justify-center p-8 mb-7">

              <div class="w-full h-full bg-[#141414] rounded-lg flex flex-col justify-center items-center text-white p-6 shadow-xl transition-transform duration-500 group-hover:scale-[1.03]">

                <p class="text-red-500 font-bold text-3xl md:text-5xl tracking-tight">
                  NETFLIX
                </p>

                <p class="text-white/70 text-xs mt-4 tracking-widest uppercase">
                  A streaming experience
                </p>

                <div class="mt-8 flex gap-2">
                  <span class="w-12 h-1 bg-red-600 rounded"></span>
                  <span class="w-12 h-1 bg-white/30 rounded"></span>
                  <span class="w-12 h-1 bg-white/30 rounded"></span>
                </div>

              </div>
            </div>

            <p class="text-terracotta text-xs uppercase tracking-widest font-bold mb-3">
              01 / Frontend Development
            </p>

            <h3 class="font-display text-3xl text-espresso mb-4">
              Netflix Landing Page
            </h3>

            <p class="text-espresso/70 leading-relaxed mb-5">
              A responsive streaming-platform landing page built
              with Tailwind CSS, featuring interactive elements,
              responsive layouts and a sign-in interface.
            </p>

            <p class="text-xs text-espresso/55 mb-6">
              HTML · JavaScript · Tailwind CSS · Vite
            </p>

            <div class="flex gap-6 text-sm font-semibold">
              <a href="https://endhee.github.io/netflix-tailwind-landing-page/"
                target="_blank" rel="noopener noreferrer"
                class="text-terracotta hover:text-espresso transition-colors">
                Live Preview ↗
              </a>

              <a href="https://github.com/Endhee/netflix-tailwind-landing-page"
                target="_blank" rel="noopener noreferrer"
                class="text-espresso hover:text-terracotta transition-colors">
                GitHub ↗
              </a>
            </div>

          </article>

          
<!-- Project Two: The 32nd Floor -->
<article class="group">

  <!-- Birthday Website Screenshot -->
  <div class="aspect-[4/3] rounded-2xl overflow-hidden mb-7 bg-[#D6A078]">

  <img
    src="${import.meta.env.BASE_URL}images/birthday.png"
    alt="The 32nd Floor interactive birthday website"
    class="w-full h-full object-cover object-top scale-[1.12] transition-transform duration-500 group-hover:scale-[1.16]"
  />

</div>

  <!-- Project Information -->
  <p class="text-terracotta text-xs uppercase tracking-widest font-bold mb-3">
    02 / Creative Development
  </p>

  <h3 class="font-display text-3xl text-espresso mb-4">
    The 32nd Floor
  </h3>

  <p class="text-espresso/70 leading-relaxed mb-5">
    A personalised interactive birthday website featuring
    digital storytelling, photo memories, audio playback
    and a custom recipe game.
  </p>

  <p class="text-xs text-espresso/55 mb-6">
    HTML · CSS · JavaScript
  </p>

  <!-- Live Project Link -->
  <div class="flex gap-6 text-sm font-semibold">
  <a
    href="https://endhee.github.io/The-32nd-Floor/"
    target="_blank"
    rel="noopener noreferrer"
    class="text-terracotta hover:text-espresso transition-colors"
  >
    Live Preview ↗
  </a>
</div>

</article>

<!-- Project Three -->
<article class="group">

  <!-- Project Screenshot -->
  <div class="aspect-[4/3] rounded-2xl overflow-hidden mb-7 bg-[#E6D5C4]">

    <img
      src="${import.meta.env.BASE_URL}images/restaurant.png"
      alt="Urban Bite restaurant food menu featuring pizza, burgers and pancakes"
      class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />

  </div>

  <!-- Project Details -->
  <p class="text-terracotta text-xs uppercase tracking-widest font-bold mb-3">
    03 / Web Design & Development
  </p>

  <h3 class="font-display text-3xl text-espresso mb-4">
    Urban Bite Restaurant
  </h3>

  <p class="text-espresso/70 leading-relaxed mb-5">
    A restaurant website developed as a final-year project,
    featuring food displays, menu sections and an interactive
    ordering interface.
  </p>

  <p class="text-xs text-espresso/55 mb-6">
    HTML · CSS · JavaScript
  </p>

  <!-- Project Links -->
  <div class="flex gap-6 text-sm font-semibold">

    <a href="https://endhee.github.io/Urban-Bite-Restaurant/"
      target="_blank" rel="noopener noreferrer"
      class="text-terracotta hover:text-espresso transition-colors">
      Live Preview ↗
    </a>

    <a href="https://github.com/Endhee/Urban-Bite-Restaurant"
      target="_blank" rel="noopener noreferrer"
      class="text-espresso hover:text-terracotta transition-colors">
      GitHub ↗
    </a>

  </div>

</article>
        </div>
      </div>
    </section>
  `
}