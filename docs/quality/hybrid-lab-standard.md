# Estándar piloto de revisión pedagógica de laboratorios híbridos (ADU-236)

Propuesta para aceptación por lote. Aplica a las actividades autónomas de Academic Labs sin cambiar el contrato de evidencia ni la UI compartida. No convierte el portal en entorno de ejecución o evaluación. El Handbook es referencia opcional, no paso requerido de un curso.

## Criterios por recurso

| Aspecto | Criterio observable |
|---|---|
| Propósito | Objetivos expresados como acciones observables; resultado y límites explícitos. |
| Preparación | Versiones, archivos, entorno, conocimientos previos y ruta de arranque; sin dependencias de repositorios personales. |
| Progresión | Cada checkpoint modifica un aspecto, conecta con el anterior y explica por qué. |
| Consigna y ayuda | Distinguir práctica guiada (ejemplo público) de reto autónomo; no divulgar evaluación o solución reservada. |
| Código | Identificar archivo y contexto; instrucciones copiables; ejecutar bloques publicados, no una reconstrucción equivalente. |
| Casos | Normal, límite y rechazo cuando sean parte del contrato; contrastar esperado y observado; no inventar reglas. |
| Diagnóstico | Síntoma, hipótesis, comprobación y corrección; no declarar éxito por un error arbitrario. |
| Evidencia | Versión, entrada, esperado, observado, explicación; TXT declarativo, hash de integridad, sin datos personales. |
| Autonomía y navegación | URL, IDs, catálogo, enlaces, procedencia y recursos propios conservados. |
| QA | Revisión razonada, gate técnico según alcance, preview y revisión manual móvil/accesibilidad diferenciados. |

## Piloto Cuenta simple v1.2.0

Fuente revisada: activities/cuenta-simple-lab/index.html en master e8affdb330b64122eaaab2207d6bed9801083e1e; procedencia en manifests existentes. Cuatro pasos, sin Maven/JavaFX. El ejercicio no modela dinero real ni valida depósitos; no agregar reglas de dominio de los siguientes labs.

| Unidad | Observación | Mejora | Criterio de aceptación |
|---|---|---|---|
| Preparación | Objetivos del catálogo eran títulos de pasos | Objetivos observables, JDK 21, entradas ficticias, alcance | Preparación y resultado identificables |
| Paso 1 | Salida numérica sin etiquetas completas; asignación poco explicada | Predicción, etiquetas, variación y valor no modificado | 12500.0 y 11000.0 con saldo inicial 10000.0 |
| Paso 2 | Parámetros y retorno sin ejemplo trazado | Identificación de argumentos, parámetros y retorno | 12500.0 y 4500.0 |
| Paso 3 | Contrato simplificado y estado de instancia poco contrastados | Constructor, this, encapsulamiento, dos objetos | Ana 12500.0, Pedro 4500.0 |
| Paso 4 | Solo casos normales y variación | Depósito cero, mutación static opcional, comparación y restauración | 13500.0/4500.0; cero conserva estado; mutación detectada por oráculo |
| Evidencia | Confirmación genérica | Criterio por paso, datos esperados/observados | TXT parcial con versión, fuente y SHA-256; editar invalida confirmación; limpiar requiere consentimiento |

## Gates del piloto

- `python3 scripts/test-cuenta-simple-java.py`: extrae cuatro bloques exactos del HTML mediante HTMLParser y ejecuta seis casos positivos en directorios temporales con JDK 21; mutante static debe compilar y ejecutar, pero incumplir la expectativa. No certifica IDE/Windows ni validación financiera.
- `node scripts/test-dsy1102-practice.mjs`: catálogo, autonomía y contrato DOM estático de las 25 actividades adaptadas.
- `node scripts/test-practice-evidence.mjs`: ejecuta practice.js real con dobles de DOM, Web Crypto y exportación Blob. Comprueba estado, SHA-256, reset y consentimiento. No equivale a navegador real ni accesibilidad.
- Revisión visual, navegación móvil y descarga real en preview/producción requieren smoke de navegador. No declarar PASS de esos puntos sin evidencia.

No extender la implementación del piloto al resto del catálogo hasta aceptación. Cada modalidad puede necesitar un gate diferente.

## Regla transversal — instrucciones técnicas que enseñan (retroalimentación del propietario)

No presuponer el conocimiento de una herramienta que la práctica presenta por primera vez. Cada procedimiento técnico nuevo debe indicar: propósito, entorno y prerequisitos, ubicación exacta (directorio/archivo/ventana), pasos numerados con comandos separados y copiables, significado del comando y sus argumentos, artefacto o cambio producido, resultado esperado observable y diagnóstico de errores habituales. Diferenciar compilación y ejecución, salida de consola y archivos producidos, terminal e IDE. Explicar términos al introducirlos, enlazar el Handbook como ampliación y reutilizar lo ya explicado en pasos siguientes sin repetir teoría completa. La instrucción operativa tiene que poder seguirse aunque el estudiante no conozca previamente el comando. No mezclar comandos de shells distintos sin identificarlos.

Aplicación en Cuenta simple v1.4.0: preparar src con IntelliJ o editor; verificar directorio, archivos, JDK y PATH; explicar javac, bytecode, JVM, classpath y main; comprobar .class y salidas; recompilar antes de cada prueba para no ejecutar artefactos obsoletos; distinguir los errores de compilación y de carga de clases. No se amplía el contrato del dominio ni se modifica el código fuente publicado. Los comandos reales javac y java -cp . Main se ejercitan en el gate sin sustituirlos por otros equivalentes. La revisión móvil y ejecución manual del IDE/Windows siguen pendientes.

## Presentación por capítulos y microdiapositivas (v1.5.0)

Cada capítulo agrupa microdiapositivas con una intención principal; separar preparación, concepto, código, acción, verificación y evidencia cuando la extensión lo requiera. El checkpoint es la última diapositiva del capítulo y conserva su identidad y contrato de exportación. Navegación anterior/siguiente continua entre capítulos, selección directa de capítulo y diapositiva, anclas estables, sin autoavance ni bloqueo por confirmación. No recortar explicaciones técnicas para reducir scroll; dividirlas. El código extenso puede desplazarse dentro de su bloque. Sin JavaScript, mantener las instrucciones disponibles. Validar navegación y estado en pruebas y revisar móvil real antes de aceptación.

## Presentación de comandos (v1.6.0)

Toda instrucción de ejecución debe presentar los comandos en un bloque visual de terminal, con shell identificado cuando corresponda, prompt decorativo no incluido en el comando, entrada seleccionable y salida esperada diferenciada. No simular ejecución real ni confundir comandos con código fuente. Las explicaciones técnicas se conservan. Los comandos compatibles pueden compartir bloque; especificar uno por vez y detenerse si falla la compilación. Los fragmentos de código fuente y los árboles de archivos permanecen diferenciados.
