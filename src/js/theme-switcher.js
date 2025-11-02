import refs from './refs';

refs.theme.addEventListener('click', changeTheme);

const THEME_CLASS = 'userTheme';
const currentTheme = refs.body.classList;
const savedTheme = localStorage.getItem(THEME_CLASS);
refs.body.classList.replace(currentTheme, savedTheme);

function changeTheme() {
  const isDark = refs.body.classList.toggle('theme-dark');
  refs.body.classList.toggle('theme-light', !isDark);
  localStorage.setItem(THEME_CLASS, isDark ? 'theme-dark' : 'theme-light');
}
