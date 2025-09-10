// Simple slider
const slider = document.getElementById('slider')
const slides = slider ? slider.children : []
let current = 0

function showSlide(idx){
  if(!slider) return
  current = (idx + slides.length) % slides.length
  slider.style.transform = `translateX(-${current * 100}%)`
}

document.getElementById('prev')?.addEventListener('click', ()=> showSlide(current-1))
document.getElementById('next')?.addEventListener('click', ()=> showSlide(current+1))

// Auto-play
setInterval(()=> showSlide(current+1), 6000)

// Set footer year (for index page)
document.getElementById('year')?.textContent = new Date().getFullYear()
