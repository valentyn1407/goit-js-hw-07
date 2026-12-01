function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const randomBtn = document.querySelector('.change-color');
const bgColor = document.querySelector('.color');

randomBtn.addEventListener('click', () => {
  const color = getRandomHexColor();

  document.body.style.backgroundColor = color;
  bgColor.textContent = color;
});