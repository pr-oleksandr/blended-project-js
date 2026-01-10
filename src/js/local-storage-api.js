import refs from './refs';
import { nanoid } from 'nanoid';
import { handleMarkUp } from './markup-tasks';
import { createMarkUp } from './render-tasks';

refs.form.addEventListener('submit', handleLocalStorage);

const { taskName, taskDescription } = refs.form.elements;

function handleLocalStorage(event) {
  event.preventDefault();

  if (!taskName.value && taskDescription.value) {
    alert('Заповніть усі поля!');
    return;
  } else {
    const STORAGE_KEY = 'list-value';

    let createArr;

    createArr = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];

    const createObj = {
      id: nanoid(),
      title: taskName.value,
      descr: taskDescription.value,
    };

    createArr.push(createObj);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(createArr));

    createMarkUp(handleMarkUp());

    refs.form.reset();
  }
}
