/* Модальное окно открывается кнопкой «Сохранить на память» и закрывается кнопкой «ОК» или кликом по фону */

const saveButton = document.querySelector('.header__save-button');
const dialog = document.querySelector('.dialog');
const closeButton = dialog.querySelector('.dialog__close-button');

saveButton.addEventListener('click', () => dialog.showModal());

closeButton.addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
