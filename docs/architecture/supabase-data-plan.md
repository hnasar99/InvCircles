# Persistencia y relación con ZonaFranca

Supabase es una opción adecuada para el catálogo y los medios. ZonaFranca ya utiliza Supabase según la revisión del repositorio de origen. La decisión inicial propuesta es reutilizar sus vehículos, fondos y cartera cuando se confirme el contrato de datos compartido.

## Distribución propuesta

- Postgres de ZonaFranca / TTN — vehículos legales, fondos, instrumentos y activos de cartera existentes.
- Datos propios de Circa — círculos, proyectos, pertenencia a círculos, fichas sectoriales, países, referencias a vehículos TTN, propuestas de cartera y tarifas comerciales.
- Storage — fotografías, videos y archivos territoriales. Postgres conserva sus metadatos y vínculos a proyectos.
- ZonaFranca / TTN — identidad compartida y procesos KYC/KYB, tokenización y operación de instrumentos.
- Circa — presentación del círculo, fichas territoriales y experiencia de exploración.

## Estado actual

La web usa datos de muestra y almacenamiento del navegador. El material cargado permanece en la sesión. El adaptador TTN importa un archivo de intercambio local. No hay conexión activa con Supabase ni persistencia compartida.

Antes de crear tablas nuevas, confirmar el proyecto Supabase de destino y las relaciones disponibles con el equipo de ZonaFranca. La integración de identidad y las operaciones financieras requieren trabajo independiente en la plataforma correspondiente.

Referencias oficiales

- [Postgres en Supabase](https://supabase.com/docs/guides/database/overview)
- [Supabase Storage](https://supabase.com/docs/guides/storage)
