import { renderAbout } from './components/about.js'
import { renderSkills } from './components/skills.js'
import './style.css'
import { renderNavbar } from './components/navbar.js'
import { renderHero } from './components/hero.js'
import { renderProjects } from './components/projects.js'
import { renderContact } from './components/contact.js'
document.querySelector('#app').innerHTML = `
  ${renderNavbar()}
  ${renderHero()}
  ${renderAbout()}
  ${renderSkills()}
  ${renderProjects()}
  ${renderContact()}
`

console.log('Portfolio is running!')