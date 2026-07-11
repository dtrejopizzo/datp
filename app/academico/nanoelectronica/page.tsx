export default function NanoelectronicaPage() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-7 text-base leading-7">
        <h1 className="text-xl font-semibold">Nanoelectronica</h1>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Descripcion general</h2>
          <p>
            Curso avanzado en electronica a escala nanométrica, explorando el
            comportamiento de dispositivos electrónicos cuando las dimensiones se
            reducen a la escala atómica. Incluye estudio de efectos cuánticos,
            transporte de electrones en nanoestructuras y fabricación de dispositivos
            a nanoescala.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Temas generales</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Transporte de electrones en nanoestructuras</li>
            <li>Diseño de transistores de efecto de campo nanoescalares</li>
            <li>Dispositivos basados en nanotubos de carbono</li>
            <li>Dispositivos de efecto túnel nanoescalares</li>
            <li>Simulación de dispositivos a nivel ab initio</li>
            <li>Escalado de tecnología más allá de 5nm</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Bibliografia</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>C. D. Daub, Electronic Structure and Properties of Semiconductor Nanostructures</li>
            <li>J. Appenzeller, Nanoelectronics: Devices and Materials</li>
            <li>R. J. van de Grift, Nanofabrication: Principles and Practice</li>
            <li>M. L. Roukes, Physics at the Nanoscale</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold">Cursos similares</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Electronica (fisica de semiconductores)</li>
            <li>Fisica de nanoestructuras</li>
            <li>Dispositivos cuánticos para computación</li>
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
            <h3 className="text-lg font-semibold">Simulaciones de dispositivos</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Simulaciones de dispositivos nanoescalares
              </a>
            </p>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold">Laboratorios de nanoelectronica</h3>
            <p>
              <a href="#" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                Protocolos de laboratorio de nanoelectronica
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
        </div>
      </aside>
    </main>
  );
}
