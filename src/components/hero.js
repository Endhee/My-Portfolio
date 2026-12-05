
export function renderHero() {
  return `
    <section id="home" class="px-6 md:px-12 pt-16 md:pt-24 pb-12 md:pb-16">

      <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        <!-- Left: Introduction -->
        <div>
          <p class="text-terracotta uppercase tracking-[0.25em] text-xs font-bold mb-6">
            Hello, welcome to my portfolio
          </p>

          <h1 class="font-display text-5xl md:text-7xl leading-tight text-espresso mb-6">
            I create
            <span class="text-terracotta italic">digital</span>
            experiences that matter.
          </h1>

          <p class="text-espresso/70 text-base md:text-lg leading-relaxed max-w-lg mb-9">
            I'm Ndayeobong Obot (EnDee), a frontend developer passionate about creating
            beautiful, functional and user-friendly websites.
            I enjoy turning ideas into meaningful digital experiences.
          </p>

          <div class="flex flex-wrap gap-4">
            <a href="#projects"
              class="bg-terracotta text-cream px-7 py-4 rounded-full text-sm font-semibold hover:bg-espresso transition-colors">
              Explore my work ↗
            </a>

            <a href="#contact"
              class="border border-espresso/30 text-espresso px-7 py-4 rounded-full text-sm font-semibold hover:bg-espresso hover:text-cream transition-colors">
              Get in touch
            </a>
          </div>

          <p class="mt-12 text-xs tracking-widest uppercase text-espresso/50">
            HTML · CSS · JavaScript · Tailwind CSS
          </p>
        </div>

        <!-- Right: Profile visual -->
        <div class="relative flex justify-center items-center min-h-[350px] md:min-h-[480px]">

          <!-- Background circle -->
          <div class="absolute w-64 h-64 md:w-96 md:h-96 rounded-full bg-terracotta/20"></div>

          <!-- Profile photograph -->
          <div class="relative w-64 h-80 md:w-80 md:h-[420px] rounded-t-full rounded-b-3xl overflow-hidden shadow-xl">

            <img
              src="${import.meta.env.BASE_URL}images/profile.jpg"
              alt="Portrait of Ndayeobong Obot"
              class="absolute inset-0 block w-full h-full object-cover object-center"
            />

          </div>

          <!-- Floating caption -->
          <div class="absolute bottom-8 -left-2 md:left-0 bg-cream shadow-lg rounded-full px-5 py-3">
            <p class="text-xs font-semibold text-espresso">
              Turning ideas into reality ✦
            </p>
          </div>

        </div>

      </div>
    </section>
  `
}
