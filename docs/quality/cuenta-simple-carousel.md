# Cuenta simple — presentación por pasos (ADU-236)

PR de UX independiente, basado en el piloto pedagógico v1.2.0; v1.3.0 para distinguir la presentación exportada. No modifica las consignas, los cuatro bloques Java ni practice.js. Componente opt-in para actividades híbridas; todavía no se aplica a otros recursos. La primera vista es el paso 1, con objetivos y preparación en un desplegable; un paso visible por vez, navegación directa y anterior/siguiente, hash preservado, sin autoavance ni obligación de completar para navegar. Los formularios permanecen en el DOM, por tanto la navegación no reemplaza sus datos. Exportación y limpieza disponibles en cada paso. Sin JavaScript las cuatro secciones siguen visibles y los enlaces funcionan; el contrato de evidencia sigue requiriendo JavaScript. Resaltado léxico Java local, paleta semántica del carrusel JDBC existente; no es un parser de Java ni una dependencia CDN. Conserva textContent exacto. La prueba con dobles de DOM cubre navegación, foco, límites y resaltado; el gate de evidencia y el ejecutable del piloto se conservan. La revisión real en navegador/móvil y el gate remoto requieren evidencia independiente.

## v1.5.0 — capítulos y microdiapositivas

4 capítulos, 35 microdiapositivas (12/7/9/7), 4 checkpoints finales. Se conservan anclas #paso-N como entrada al capítulo y nuevas #cap-N-slide-M. Los cuatro artículos data-item siguen siendo la unidad de evidencia, sin duplicación ni reemplazo de formularios. Navegación continua y selección directa; un único capítulo y microdiapositiva visibles. Sin JS quedan las instrucciones visibles; no se añade persistencia de datos tras recarga. Resaltado Java existente intacto. Validación con dobles DOM, no prueba visual real.

## v1.6.0 — bloques de terminal

Comandos en figure/pre/kbd con etiqueta de shell y prompt decorativo CSS; salida esperada en figure/pre/samp. Sin JS nuevo, ejecución ficticia ni cambios en código Java/evidencia. Mantiene 35 slides. Prueba estática distingue las entradas de los cuatro bloques Java.
