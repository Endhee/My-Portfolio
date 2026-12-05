
export function renderNavbar() {
  return `
    <header class="w-full px-6 md:px-12 py-6">
      <nav class="max-w-7xl mx-auto flex items-center justify-between">

        <a href="#" class="font-display text-2xl font-bold text-espresso">
          Ndayeobong Obot<span class="text-terracotta">.</span>
        </a>

        <div class="hidden md:flex items-center gap-10">
          <a href="#home" class="text-sm text-espresso hover:text-terracotta transition-colors">Home</a>
          <a href="#about" class="text-sm text-espresso hover:text-terracotta transition-colors">About</a>
          <a href="#projects" class="text-sm text-espresso hover:text-terracotta transition-colors">Projects</a>
          <a href="#contact" class="text-sm text-espresso hover:text-terracotta transition-colors">Contact</a>
        </div>

        <a href="#contact" class="bg-terracotta text-cream px-5 py-3 rounded-full text-sm font-medium hover:bg-espresso transition-colors">
          Let's Talk ↗
        </a>

      </nav>
    </header>
  `
}
