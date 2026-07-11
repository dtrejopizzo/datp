export default function AutomatizacionPage() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-7 text-base leading-7">
        <h1 className="text-xl font-semibold">Automatizacion y Programacion Avanzada</h1>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Descripcion general</h2>
          <p>
            Curso avanzado en automatización industrial y programación de controladores
            embebidos. Cubre diseño de sistemas de control, programación de PLCs,
            integración de sistemas y desarrollo de aplicaciones de tiempo real.
            Incluye práctica con equipos de automatización industrial reales.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Temas generales</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Fundamentos de control automático y sistemas dinámicos</li>
            <li>Programación de controladores lógicos programables (PLC)</li>
            <li>Diseño de sistemas de control embebido</li>
            <li>Comunicación industrial (Ethernet/IP, Modbus, Profibus)</li>
            <li>Supervisión y adquisición de datos (SCADA)</li>
            <li>Protocolos de comunicación para automatización</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Bibliografia</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Charles K. Rhodes, Automation, Identification and Control</li>
            <li>John A. Staudt, Programmable Logic Controllers</li>
            <li>Richard L. Dunn, Industrial Automation: A Guide to PLCs</li>
            <li>John J. Carroll, Embedded Systems Handbook</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Cursos similares</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Robotica Movil Autonoma</li>
            <li>Control de procesos industriales</li>
            <li>Sistemas embebidos y IoT</li>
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
            <h3 className="text-lg font-semibold">Laboratorios de automatizacion</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Protocolos de laboratorio de automatizacion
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
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Presentaciones de las clases</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Presentaciones de las clases
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Guías de instalación</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Guías de instalación de equipos
              </a>
            </p>
          </div>
        </div>
      </aside>
    </main>
  );
}
