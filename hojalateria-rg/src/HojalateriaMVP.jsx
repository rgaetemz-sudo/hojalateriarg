
import React from 'react'

export default function HojalateriaMVP() {
  const empresa = {
    nombre: 'Hojalatería RG',
    slogan: 'Fabricación y montaje en hojalatería desde 2008',
    telefono: '+56 9 5857 0046',
    email: 'hojalateriarg@gmail.com',
    comuna: 'Coronel, Chile',
    direccion: 'Los Cerezos 2951',
  };

  const [form, setForm] = React.useState({ nombre: '', correo: '', telefono: '', comuna: '', descripcion: '' });

  function enviarSolicitud(e) {
    e.preventDefault();
    const emailOk = /.+@.+\..+/.test(form.correo || '');
    const telOk = (form.telefono || '').replace(/\D/g, '').length >= 8;
    if (!form.nombre || !form.descripcion || !(emailOk || telOk)) {
      alert('Complete Nombre, Comentario y al menos un medio de contacto (correo o teléfono válido).');
      return;
    }
    const asunto = encodeURIComponent('Solicitud desde sitio web');
    const cuerpo = encodeURIComponent([
      `${empresa.nombre} — Solicitud`,
      `Nombre: ${form.nombre}`,
      `Correo: ${form.correo}`,
      `Teléfono: ${form.telefono}`,
      `Comuna: ${form.comuna}`,
      '',
      'Comentario:',
      form.descripcion
    ].join('\n'));
    window.location.href = `mailto:${empresa.email}?subject=${asunto}&body=${cuerpo}`;
    alert('Se abrió su correo con el resumen listo para enviar.');
    setForm({ nombre: '', correo: '', telefono: '', comuna: '', descripcion: '' });
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      <h1>{empresa.nombre}</h1>
      <p><em>{empresa.slogan}</em></p>
      <form onSubmit={enviarSolicitud}>
        <label>Nombre*<br />
          <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
        </label><br /><br />
        <label>Correo<br />
          <input value={form.correo} onChange={e => setForm({ ...form, correo: e.target.value })} />
        </label><br /><br />
        <label>Teléfono<br />
          <input value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} />
        </label><br /><br />
        <label>Comuna<br />
          <input value={form.comuna} onChange={e => setForm({ ...form, comuna: e.target.value })} />
        </label><br /><br />
        <label>Comentario*<br />
          <textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} required rows='5'></textarea>
        </label><br /><br />
        <button type='submit'>Enviar solicitud</button>
      </form>
    </div>
  )
}
