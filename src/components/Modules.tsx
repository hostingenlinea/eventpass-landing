const modules = [
  { emoji: "📲", title: "App \"Mi Evento\"", body: "Cada asistente accede desde su celular a su entrada, agenda, talleres y extras — funciona incluso sin conexión a internet." },
  { emoji: "🎓", title: "Talleres y clases", body: "Inscripción con cupos limitados, check-in propio por taller y reportes de asistencia en tiempo real." },
  { emoji: "🛍️", title: "Marketplace de extras", body: "Vendé merchandising, upgrades o combos adicionales que se compran directo desde la entrada o la app del asistente." },
  { emoji: "🪪", title: "Acreditaciones", body: "Gestioná staff, prensa e invitados especiales con su propio flujo de acceso, separado de la venta general." },
  { emoji: "🗓️", title: "Agenda y programación", body: "Cronograma por horario y track, visible para los asistentes y disponible también por API pública." },
  { emoji: "🎁", title: "Sorteos y rifas", body: "Inscripción automática de asistentes, múltiples ganadores y sorteo aleatorio verificable con un click." },
  { emoji: "📝", title: "Encuestas", body: "Recolectá feedback de tus asistentes directo desde la app, durante o después del evento." },
  { emoji: "🧥", title: "Guardarropa", body: "Registrá cada pertenencia, asignale un número y agilizá la devolución con QR." },
  { emoji: "📍", title: "Reserva de espacios", body: "Mesas, boxes o zonas reservables por franja horaria, con control de disponibilidad en vivo." },
  { emoji: "✅", title: "Check-in grupal", body: "Al escanear un QR con más entradas de la misma compra, registrá a todo el grupo de un solo golpe." },
];

export default function Modules() {
  return (
    <section id="modulos" className="max-w-6xl mx-auto px-5 py-16 lg:py-24">
      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--cyan)", marginBottom: 12 }}>Módulos</p>
      <h2 style={{ fontFamily: "var(--font-space-grotesk)", fontSize: "clamp(32px,4vw,54px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-.025em", marginBottom: 16 }}>
        Tu evento,<br />sin límites.
      </h2>
      <p style={{ fontSize: 17, color: "var(--muted)", lineHeight: 1.7, maxWidth: 560, marginBottom: 52 }}>
        Activá solo los módulos que tu evento necesita. Desde talleres con cupo hasta sorteos en vivo, todo integrado a la misma entrada.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 16 }} className="mod-grid">
        {modules.map(m => (
          <div key={m.title} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, padding: 22 }} className="mod-card">
            <div style={{ width: 36, height: 36, borderRadius: 9, background: "rgba(34,211,238,.07)", border: "1px solid rgba(34,211,238,.16)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, marginBottom: 12 }}>{m.emoji}</div>
            <h3 style={{ fontFamily: "var(--font-space-grotesk)", fontSize: 15.5, fontWeight: 700, marginBottom: 6, color: "var(--snow)" }}>{m.title}</h3>
            <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.6 }}>{m.body}</p>
          </div>
        ))}
      </div>

      <style>{`
        @media(max-width:980px){ .mod-grid{ grid-template-columns:repeat(2,1fr) !important; } }
        @media(max-width:520px){ .mod-grid{ grid-template-columns:1fr !important; } }
        .mod-card:hover{ border-color: rgba(34,211,238,.22) !important; }
      `}</style>
    </section>
  );
}
