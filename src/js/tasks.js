import refs from './refs';

refs.list.addEventListener('click', handleClick);

function handleClick(event) {
  if (event.target.classList.contains('task-list-item-btn')) {
    const getLi = event.target.closest('li');
    const liId = getLi.id;
    getLi.remove();

    const data = JSON.parse(localStorage.getItem('list-value')) || [];
    const newData = data.filter(item => item.id !== liId);
    localStorage.setItem('list-value', JSON.stringify(newData));
  }
}
