// Встроенный автономный модуль всплывающих окон (работает мгновенно без внешних серверов)
const Swal = {
  fire: function ({ icon, title, text }) {
    const oldModal = document.getElementById('customSwalOverlay');
    if (oldModal) oldModal.remove();

    const isSuccess = icon === 'success';
    const color = isSuccess ? '#28a745' : '#dc3545';
    const symbol = isSuccess ? '✓' : '✕';

    const overlay = document.createElement('div');
    overlay.id = 'customSwalOverlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;';

    overlay.innerHTML = `
      <div style="background:#fff;border-radius:8px;padding:30px 25px;max-width:400px;width:90%;text-align:center;box-shadow:0 10px 25px rgba(0,0,0,0.2);font-family:sans-serif;">
        <div style="width:60px;height:60px;border-radius:50%;border:3px solid ${color};color:${color};font-size:32px;line-height:54px;margin:0 auto 15px;font-weight:bold;">${symbol}</div>
        <h4 style="margin:0 0 10px;color:#333;font-weight:600;">${title}</h4>
        <p style="margin:0 0 20px;color:#666;font-size:15px;">${text}</p>
        <button id="customSwalBtn" style="background:#0084ff;color:#fff;border:none;border-radius:5px;padding:10px 28px;font-size:15px;cursor:pointer;">OK</button>
      </div>
    `;

    document.body.appendChild(overlay);
    document.getElementById('customSwalBtn').onclick = () => overlay.remove();
  }
};

document.addEventListener('DOMContentLoaded', function () {
  // Поиск формы через document.forms по требованию Л/р №5
  const form = document.forms['deviceForm'];

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Вывод данных в консоль (F12 -> Console)
      console.log('Данные из формы:', data);

      if (!data.invNumber.trim() || !data.deviceName.trim() || !data.category || !data.responsible.trim()) {
        Swal.fire({
          icon: 'error',
          title: 'Ошибка заполнения',
          text: 'Пожалуйста, заполните все поля и выберите категорию устройства!'
        });
        return;
      }

      const price = Number(data.price);
      if (isNaN(price) || price <= 0) {
        Swal.fire({
          icon: 'error',
          title: 'Некорректная стоимость',
          text: 'Стоимость устройства должна быть положительным числом больше нуля.'
        });
        return;
      }

      Swal.fire({
        icon: 'success',
        title: 'Устройство добавлено!',
        text: `Оборудование «${data.deviceName}» (${data.invNumber}) успешно занесено в базу.`
      });

      form.reset();
    });
  }
});
