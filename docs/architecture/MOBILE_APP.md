# App del inversor

## Recomendación

Flutter para la app móvil, con Dart y una capa de servicios que consuma las capacidades del backend de InvCircles. Es una recomendación de stack pendiente de una prueba de compilación en el entorno objetivo.

## Referencias locales

| Proyecto | Evidencia | Aprovechamiento propuesto |
|---|---|---|
| AW | `lib/screens/`, `lib/ui/theme.dart`, `lib/ui/language_flag_button.dart`, `lib/l10n/`, `l10n.yaml` | Navegación de pantallas, componentes visuales y localización ARB. Tiene recursos para español, inglés, portugués, francés, italiano, alemán y chino. |
| TreasuryBox Mobile | `lib/app/router.dart`, `lib/app/screens.dart`, `lib/ui/theme.dart`, `lib/l10n/`, `lib/flavors/` | Organización de pantallas, rutas y variantes de presentación. Recursos para español, inglés y portugués. |
| Fluuix | `web/`, README | Referencia de marca y experiencia de tesorería. El repositorio local es web con Next.js. AW contiene la referencia visual móvil de FluuiX. |
| ZonaFranca | `src/i18n/`, `src/pages/investor/KYCFlow.tsx` | Referencia de contenido y recorrido de incorporación. La interfaz React requiere adaptación a Flutter. |

Revisión estática de estructura y configuración. No se compilaron las aplicaciones. Los módulos financieros existentes requieren contratos específicos para su uso en InvCircles.

## Navegación propuesta

1. Inicio, resumen de círculos y posiciones.
2. Club, círculos y oportunidades publicadas.
3. Inversiones, participaciones por proyecto y carteras.
4. Wallets, cuentas vinculadas y activos asociados.
5. Perfil, estado KYC/KYB y preferencias de idioma.

## Carteras

Distinguir posiciones individuales, propuestas de cartera y participaciones en un vehículo de cartera. Una cartera puede agrupar posiciones de varios proyectos. Su representación jurídica y los instrumentos asociados se definirán por operación. Mostrar origen, moneda, fecha de valoración y disponibilidad de cada dato.

## Secuencia

- F1, definir contratos de círculos y preferencias de idioma.
- F2, publicar oportunidades consumibles por web y móvil.
- F5, crear la app Flutter con navegación, idiomas y posiciones de lectura.
- F6, integrar los resultados de verificación y las posiciones de TTN mediante contratos acordados. Incorporar operaciones reales después de definir el modelo operativo.
- Validar primero un recorrido de navegación con datos de ejemplo identificados como tales.
