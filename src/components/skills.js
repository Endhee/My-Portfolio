
export function renderSkills() {
  return `
    <section id="skills" class="bg-cream px-6 md:px-12 py-24 md:py-32">

      <div class="max-w-7xl mx-auto">

        <div class="mb-16">
          <p class="text-terracotta uppercase tracking-[0.25em] text-xs font-bold mb-5">
            What I work with
          </p>

          <h2 class="font-display text-4xl md:text-6xl text-espresso leading-tight">
            Skills & <span class="italic text-terracotta">tools.</span>
          </h2>

          <p class="text-espresso/65 max-w-xl mt-6 leading-relaxed">
            The technologies and tools I use to bring ideas
            to life and create functional digital experiences.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-12">

          <!-- Core Technologies -->
          <div>
            <h3 class="font-display text-2xl text-espresso mb-8">
              Core technologies
            </h3>

            <div class="space-y-6">

              <div class="flex items-center justify-between border-b border-espresso/15 pb-4">
                <span class="text-espresso font-medium">HTML5</span>
                <span class="text-terracotta text-xs uppercase tracking-widest">01</span>
              </div>

              <div class="flex items-center justify-between border-b border-espresso/15 pb-4">
                <span class="text-espresso font-medium">CSS3</span>
                <span class="text-terracotta text-xs uppercase tracking-widest">02</span>
              </div>

              <div class="flex items-center justify-between border-b border-espresso/15 pb-4">
                <span class="text-espresso font-medium">JavaScript</span>
                <span class="text-terracotta text-xs uppercase tracking-widest">03</span>
              </div>

              <div class="flex items-center justify-between border-b border-espresso/15 pb-4">
                <span class="text-espresso font-medium">Tailwind CSS</span>
                <span class="text-terracotta text-xs uppercase tracking-widest">04</span>
              </div>

            </div>
          </div>

          <!-- Development Workflow -->
          <div>
            <h3 class="font-display text-2xl text-espresso mb-8">
              Development workflow
            </h3>

            <div class="space-y-6">

              <div class="flex items-center justify-between border-b border-espresso/15 pb-4">
                <span class="text-espresso font-medium">Responsive Design</span>
                <span class="text-terracotta text-xs uppercase tracking-widest">05</span>
              </div>

              <div class="flex items-center justify-between border-b border-espresso/15 pb-4">
                <span class="text-espresso font-medium">Git & GitHub</span>
                <span class="text-terracotta text-xs uppercase tracking-widest">06</span>
              </div>

              <div class="flex items-center justify-between border-b border-espresso/15 pb-4">
                <span class="text-espresso font-medium">AI-assisted Development</span>
                <span class="text-terracotta text-xs uppercase tracking-widest">07</span>
              </div>

              <div class="flex items-center justify-between border-b border-espresso/15 pb-4">
                <span class="text-espresso font-medium">VS Code</span>
                <span class="text-terracotta text-xs uppercase tracking-widest">08</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  `
}
