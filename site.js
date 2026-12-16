document.addEventListener('DOMContentLoaded', function () {
  // Поиск формы через document.forms по требованию Л/р №5
  const form = document.forms['deviceForm'];

  if (form) {
    form.addEventListener('submit', function (event) {
      // Отменяем перезагрузку страницы
      event.preventDefault();

      // Получаем данные через FormData
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Выводим данные в консоль разработчика (F12 -> Console)
      console.log('Данные из формы:', data);

      // Проверяем заполненность текстовых полей и выбор категории
      if (!data.invNumber.trim() || !data.deviceName.trim() || !data.category || !data.responsible.trim()) {
        Swal.fire({
          icon: 'error',
          title: 'Ошибка заполнения',
          text: 'Пожалуйста, заполните все поля и выберите категорию устройства!'
        });
        return;
      }

      // Проверяем корректность стоимости
      const price = Number(data.price);
      if (isNaN(price) || price <= 0) {
        Swal.fire({
          icon: 'error',
          title: 'Некорректная стоимость',
          text: 'Стоимость устройства должна быть положительным числом больше нуля.'
        });
        return;
      }

      // Успешное сообщение через SweetAlert2
      Swal.fire({
        icon: 'success',
        title: 'Устройство добавлено!',
        text: `Оборудование «${data.deviceName}» (${data.invNumber}) успешно занесено в базу.`
      });

      // Очищаем форму
      form.reset();
    });
  }
});
