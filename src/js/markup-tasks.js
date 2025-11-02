import refs from './refs';
export { handleMarkUp };

const handleMarkUp = () => {
  if (localStorage.getItem('list-value')) {
    const data = JSON.parse(localStorage.getItem('list-value'));
    const lastData = data[data.length - 1];

    return `<li class="task-list-item" id="${lastData.id}"><button class="task-list-item-btn">Delete</button><h3>${lastData.title}</h3><p>${lastData.descr}</p></li>`;
  }
  return;
};
