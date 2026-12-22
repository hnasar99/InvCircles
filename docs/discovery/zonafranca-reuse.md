# Reutilización desde ZonaFranca / TTN

Fuente local consultada: `/home/hnasar/dev1/zonafranca-digital-hub`. Repositorio indicado por el propietario: [ZonaFranca Digital Hub](https://github.com/hnasara99/zonafranca-digital-hub).

La revisión es estática y parcial. Las propuestas de adaptación requieren comprobar dependencias y comportamiento en ejecución antes de incorporarlas.

## Mapa al roadmap

| Fase | Capacidad existente | Evidencia local | Propuesta |
|---|---|---|---|
| F1 | Internacionalización de interfaz | `src/i18n/index.ts`, `src/components/LanguageSelector.tsx`, `src/lib/domainLanguage.ts` | Reutilizar el patrón i18next y el selector. Adaptar idiomas predeterminados por círculo y preferencia del usuario. Prioridad inmediata. |
| F2 | Traducción de contenido con IA | `supabase/functions/translate-course-content/index.ts`, `translate-program/index.ts`, `translate-investor-narration/index.ts` | Adaptar el flujo de traducción como referencia. Las funciones están orientadas a cursos, programas y narraciones. Añadir versiones, revisión y proveedor intercambiable para fichas. |
| F2 | Listados de marketplace | `src/components/marketplace/ServiceMarketplace.tsx` | Reutilizar patrones de búsqueda, filtros y tarjetas. El componente consulta servicios y negocios en Supabase. Definir un modelo propio de oportunidades. |
| F3 | Presentación de activos y valoración | `src/components/ai/AIValuationDashboard.tsx` | Referencia visual para gráficos. El componente contiene datos simulados. Definir entradas y metodología minera antes de usar resultados. |
| F4 | Gestión de inversores | `src/components/investors/InvestorTable.tsx` | Adaptar patrones de tabla, selección y estados para el espacio del operador. El componente depende de tipos de la aplicación de origen. |
| F5 | Carteras | `src/components/funds/FundPortfolioManager.tsx`, `src/components/ai/PortfolioBuilderAgent.tsx` | Reutilizar ideas de asignación y visualización. El primero trabaja con tokens y fund_portfolio. El segundo usa una heurística sobre pools. Diseñar reglas propias para proyectos mineros. |
| F5 | Simulación | `src/components/investor-dashboard/InvestmentSimulator.tsx` | Referencia de interacción. Sus multiplicadores son ejemplos fijos. Sustituir por supuestos explícitos de cada escenario. |
| F6 | Flujos TTN y fideicomiso | `src/pages/ttn/`, `src/pages/fideicomiso/`, `src/pages/fondos/` | Revisar contratos de integración y operaciones disponibles antes de conectar. Mantener la ejecución financiera en el sistema responsable. |
| F8 | Idiomas y variantes de marca | `src/lib/domainLanguage.ts`, `src/i18n/index.ts` | Adaptar la configuración por dominio a la configuración de cada círculo. |

## Multidioma

El código registra español, inglés, portugués, italiano, francés, alemán y chino. Hay diccionarios JSON generales y por módulo. La inicialización combina recursos, detecta idioma mediante parámetros, almacenamiento local y navegador, y establece un idioma de respaldo según el dominio. El selector permite cambiar de idioma.

Para InvCircles se recomienda comenzar con español e inglés y conservar la posibilidad de habilitar los otros idiomas. Crear diccionarios propios para el producto. Evitar trasladar todo el catálogo de ZonaFranca.

Las funciones de traducción consultadas llaman a un proveedor de IA concreto. La función de narración puede devolver el original cuando falla una traducción. En InvCircles ese resultado debe identificarse como pendiente o fallido. Conservar original, versión de origen, idioma destino, proveedor, estado y revisión humana. La documentación técnica o jurídica requiere un proceso de revisión definido.

## Orden propuesto

1. F1, adaptar inicialización de idiomas y selector. Comprobar cambio de idioma y configuración por círculo.
2. F2, definir contenido original y traducciones versionadas para fichas de proyectos.
3. F3, usar el glosario minero y la revisión de terminología.
4. F4 y F5, adaptar patrones de tablas y gráficos cuando existan modelos de negocio propios.
5. F6, acordar contratos de integración con TTN antes de conectar operaciones.

## Pendientes

No se ejecutaron los componentes ni se comprobó que sus servicios desplegados estén disponibles. La existencia de una pantalla o función no demuestra que el flujo completo esté operativo. Las referencias a carteras y valoración no constituyen validación de modelos financieros.
