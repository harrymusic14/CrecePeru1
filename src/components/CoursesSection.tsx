import './CoursesSection.css';
import { courses } from '../data/courses';

export default function CoursesSection() {
  // 🔗 Mapeo actualizado: los IDs coinciden con los del archivo courses.ts
  const courseLinks: Record<string, string> = {
    '1': 'https://hotmart.com/es/marketplace/productos/hagsxd-liderazgo-y-gestion-de-equipos-jjpn8/D99257468B?sck=HOTMART_SITE',
    '2': 'https://hotmart.com/es/marketplace/productos/marketing-digital-avanzado-2/H59539554V?sck=HOTMART_SITE',
    '3': 'https://hotmart.com/es/marketplace/productos/hagsxd-desarrollo-web-full-stack-6zw97/C87347302T?sck=HOTMART_SITE',
    '4': 'https://hotmart.com/pt-br/marketplace/produtos/o-scrum-master-definitivo/I39663096H?sck=HOTMART_SITE',
    '5': 'https://hotmart.com/es/marketplace/productos/lideratuvidave/Q54839160E?sck=HOTMART_SITE',
    '6': 'https://hotmart.com/es/marketplace/productos/analisis-de-datos-para-la-toma-de-decisiones-estrategias-y-herramientas/I80607780N?sck=HOTMART_SITE',
  };

  const handleCourseClick = (courseId: string) => {
    const link = courseLinks[courseId];
    if (link) {
      // ✅ Abrir en nueva pestaña sin restricciones de seguridad
      window.open(link, '_blank', 'noopener,noreferrer');
    } else {
      alert(`El curso "${courseId}" aún no tiene enlace asignado.`);
    }
  };

  return (
    <section id="cursos" className="courses-section">
      <h2 className="courses-title">Nuestros Cursos para Certificación</h2>
      <p className="courses-subtitle">
        Impulsa tu carrera con programas diseñados para el éxito.
      </p>

      <div className="courses-grid">
        {courses.map((course) => (
          <div
            key={course.id}
            className={`course-card ${
              course.status === 'coming_soon' ? 'coming-soon' : ''
            }`}
          >
            <div className="course-image-wrapper">
              <img
                src={course.imageUrl}
                alt={course.title}
                className="course-image"
              />
              {course.status === 'coming_soon' && (
                <span className="coming-soon-badge">Próximamente</span>
              )}
            </div>

            <div className="course-content">
              <h3 className="course-card-title">{course.title}</h3>
              <p className="course-card-description">{course.description}</p>

              {course.status === 'available' && (
                <button
                  className="course-button"
                  onClick={() => handleCourseClick(course.id)}
                >
                  Ver Curso
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
