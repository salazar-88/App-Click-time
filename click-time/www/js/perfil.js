document.addEventListener("DOMContentLoaded", () => {
  // --- Cargar nombre y foto del usuario ---
  fetch('/api/usuario')
    .then(response => {
      if (!response.ok) throw new Error("Error al obtener el usuario");
      return response.json();
    })
    .then(data => {
      const nombre = data.nombre || 'Usuario';
      const foto = data.foto || '/click-time/www/img/default-avatar.png';

      document.querySelector('.name-user').textContent = `Bienvenido ${nombre}!`;
      document.getElementById('profileImage').src = foto;

      // Prellenar los campos del formulario si vienen en la respuesta
      document.getElementById('name').value = data.nombre || '';
      document.getElementById('correo').value = data.correo || '';
      document.getElementById('cellphone').value = data.celular || '';
      document.getElementById('ocupation').value = data.cargo || '';
      if (data.departamento) {
        const deptSelect = document.getElementById('departamento');
        if (deptSelect) deptSelect.value = data.departamento;
      }
    })
    .catch(error => {
      console.error('Error al cargar datos del usuario:', error);
    });

  // --- Subir nueva foto ---
  const fileInput = document.getElementById('fileInput');
  if (fileInput) {
    fileInput.addEventListener('change', function () {
      const file = this.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append('foto', file);

      fetch('/api/usuario/foto', {
        method: 'POST',
        body: formData
      })
      .then(response => {
        if (!response.ok) throw new Error("No se pudo subir la imagen");
        return response.json();
      })
      .then(data => {
        if (data.foto) {
          document.getElementById('profileImage').src = data.foto + '?t=' + new Date().getTime();
        }
      })
      .catch(error => {
        console.error('Error al subir imagen:', error);
      });
    });
  }

  // --- Enviar formulario ---
  const formulario = document.getElementById('form-receta');
  if (formulario) {
    formulario.addEventListener('submit', function(e) {
      e.preventDefault();

      const nombre = document.getElementById('name').value;
      const correo = document.getElementById('correo').value;
      const celular = document.getElementById('cellphone').value;
      const cargo = document.getElementById('ocupation').value;
      const departamento = document.getElementById('departamento')?.value || '';
      const password = document.getElementById('password').value;

      const datos = { nombre, correo, celular, cargo, departamento, password };

      fetch('/api/usuario/actualizar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
      })
      .then(res => {
        if (!res.ok) throw new Error("Error al guardar los datos");
        return res.json();
      })
      .then(data => {
        alert('Datos actualizados correctamente.');
      })
      .catch(error => {
        console.error('Error al enviar el formulario:', error);
        alert('Error al guardar los datos.');
      });
    });
  }
});
