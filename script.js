const imgs = document.querySelectorAll('.small-img')
const largeImg = document.querySelector("#large-img")


imgs.forEach((img, index) => {
    img.addEventListener('click', () => {
   imgs.forEach(img => img.classList.remove('selected'))

    largeImg.src = `./large/large_0${index + 1}.png`

        img.classList.add('selected')
    })
})