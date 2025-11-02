import refs from './refs';
export { createMarkUp };

function AddAllMarkUptoPage() {
  const data = JSON.parse(localStorage.getItem('list-value')) || [];
  refs.list.innerHTML = '';
  data.forEach(element => {
    refs.list.insertAdjacentHTML(
      'beforeend',
      `<li class="task-list-item" id="${element.id}"><button class="task-list-item-btn">Delete</button><h3>${element.title}</h3><p>${element.descr}</p></li>`
    );
  });
}
AddAllMarkUptoPage();

const createMarkUp = str => {
  refs.list.insertAdjacentHTML('beforeend', str);
};
