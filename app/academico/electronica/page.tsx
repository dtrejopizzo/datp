export default function ElectronicaPage() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-7 text-base leading-7">
        <h1 className="text-xl font-semibold">Electronica (fisica de semiconductores)</h1>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Descripcion general</h2>
          <p>
            Curso de electronica avanzada enfocado en la fisica de semiconductores,
            cubriendo el comportamiento de dispositivos electrónicos a nivel cuántico.
            Incluye estudio de transistores, fotodetectores y su diseño basado en
            principios físicos fundamentales.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Temas generales</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Fisica de semiconductores y niveles de energia</li>
            <li>Diseño de transistores MOSFET y bipolar</li>
            <li>Caracterización de dispositivos electrónicos</li>
            <li>Tecnologías de fabricación de chips</li>
            <li>Modelado de dispositivos a nivel dispositivo</li>
            <li>Interfaces semiconductor-oxido</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Bibliografia</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>S.M. Sze & Ng, Physics of Semiconductor Devices</li>
            <li>A. Sedra & K.C. Smith, Microelectronic Circuits</li>
            <li>R.F. Pierret, Semiconductor Device Fundamentals</li>
            <li>P. Yew, Semiconductor Manufacturing: Technology and Operations</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Cursos similares</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Nanoelectronica (enfoque en escala nanométrica)</li>
            <li>Fisica de materiales para electronica</li>
            <li>Diseño de circuitos integrados</li>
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
            <h3 className="text-lg font-semibold">Laboratorios de electronica</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Protocolos
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Problemas seleccionados</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Respuestas
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Presentaciones de las clases</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Presentaciones
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Glosario de terminos electronicos</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Glosario
              </a>
            </p>
          </div>
        </div>
      </aside>
    </main>
  );
}
