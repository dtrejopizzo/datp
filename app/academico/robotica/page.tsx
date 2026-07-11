export default function RoboticaPage() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-7 text-base leading-7">
        <h1 className="text-xl font-semibold">Robotica Movil Autonoma</h1>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Descripcion general</h2>
          <p>
            Curso integral de robotica móvil autónoma que cubre percepción,
            planificación y control de robots que operan en entornos no estructurados.
            Incluye estudio de sensores, algoritmos de navegación, mapeo simultáneo
            y localización (SLAM), y toma de decisiones en tiempo real.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Temas generales</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Sensores para robotica móvil (cámaras, láser, IMU)</li>
            <li>Modelado de movimiento y cinemática</li>
            <li>Algoritmos de navegación y SLAM</li>
            <li>Percepción de entorno y detección de obstáculos</li>
            <li>Toma de decisiones y planificación de movimientos</li>
            <li>Control de robots móviles y estabilidad</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Bibliografia</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Steven M. LaValle, A Concise Introduction to Algorithms</li>
            <li>Frank H. C. Park, Introduction to Robotics: Sensing, Control</li>
            <li>John J. Craig, Introduction to Robotics: Mechanics and Control</li>
            <li>D. D. Morris, Robotics: Control, Sensing, Vision, and Intelligence</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Cursos similares</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Automatizacion y Programacion Avanzada</li>
            <li>Robotica industrial y de precisión</li>
            <li>Percepción computacional para robots</li>
          </ul>
        </section>
      </div>

      <aside className="md:col-span-1 space-y-4 sticky top-10 h-fit">
        <h2 className="text-base font-semibold">Material para el curso</h2>
        <div className="space-y-4">
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Apuntes del curso</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Apuntes del curso (PDF)
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Laboratorios de robotica móvil</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Protocolos de laboratorio de robotica móvil
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Simulaciones de robots</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Simulaciones de robots (Gazebo, ROS)
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Presentaciones de las clases</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Presentaciones de las clases
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Ejercicios de programación</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Ejercicios de programación (código)
              </a>
            </p>
          </div>
        </div>
      </aside>
    </main>
  );
}
