const categoriesList = document.querySelector('#categories');
const itemsElements = categoriesList.querySelectorAll('li.item');
console.log(`Number of categories: ${itemsElements.length}`);

itemsElements.forEach(item => {
    const categoryTitle = item.querySelector('h2').textContent;
    const categoryItems = item.querySelectorAll('ul > li');
    console.log(`Category: ${categoryTitle}`);
    console.log(`Elements: ${categoryItems.length}`);
});