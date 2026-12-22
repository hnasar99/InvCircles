# Intercambio de negocio con ZonaFranca / TTN

La landing presenta el círculo y conduce al atlas, las estructuras o la mesa de cartera. El selector superior muestra las vistas de muestra del inversor, titular u operador, administrador fiduciario y gestor.

## Adaptador local

En la mesa del gestor, Intercambio de estructuras permite importar el JSON de ejemplo disponible en la misma pantalla. El adaptador transforma vehículos, fondos y asignaciones en borradores de Circa. La vista previa precede al guardado local.

El formato `circa-ttn-business-v1` es un contrato de intercambio propuesto para el prototipo. No es una respuesta nativa verificada de TTN.

| Origen de negocio | Destino |
|---|---|
| legal_vehicles | Nombre y jurisdicción del vehículo |
| investment_funds.legal_vehicle_id | Relación fondo y vehículo |
| fund_portfolio.fund_id y token_id | Composición de la cartera |
| tokens | Identificación del activo |
| project_links | Correspondencia explícita entre token y proyecto Circa |
| instrument_terms | Condiciones propuestas del instrumento |

El adaptador admite carteras de tokens vinculados a proyectos existentes, asignación total de 100% y moneda USD. Los otros tipos de activos de TTN requieren ampliar el modelo. El identificador de fondo de origen permite actualizar el mismo borrador.

## Referencias

En el repositorio local de ZonaFranca, `docs/FONDO_TOKENIZADO_COMUNIDAD_INVERSORA.md` describe el modelo de vehículos, fondos, cartera y suscripciones. `src/components/funds/FundPortfolioManager.tsx` muestra la relación de cartera y tokens.

## Alcance actual

La importación se realiza con archivos locales. Quedan pendientes la conexión en vivo con el servicio TTN, la correspondencia de proyectos y organizaciones reales, la persistencia compartida y la integración de identidad del portal. El selector de perfiles es una demostración y no proporciona acceso real. No hay emisiones ni operaciones financieras.
