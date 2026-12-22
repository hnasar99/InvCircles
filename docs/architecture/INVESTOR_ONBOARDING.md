# Incorporación de inversores

## Propuesta

Una membresía del círculo y la verificación de un inversor son registros distintos. Permitir registrar una invitación o interés antes de completar la verificación. Definir por política del círculo y de la oportunidad cuándo se requiere verificación antes de participar.

- Persona física que invierte por cuenta propia, evaluar KYC.
- Empresa o entidad que invierte, evaluar KYB y las verificaciones de representantes y beneficiarios finales que correspondan.
- Promotores y socios estratégicos, aplicar requisitos según su actividad.

La jurisdicción, el instrumento y el proveedor determinan los requisitos concretos. Validarlos con el responsable de cumplimiento antes de habilitar inversiones reales.

## Reutilización

En ZonaFranca se observó `src/pages/investor/KYCFlow.tsx` con datos personales, tipo de inversor, documentos y pasos adicionales. Evaluar el flujo empresarial de KYB en `src/components/compliance/KYBFlow.tsx` antes de integrar. La presencia de pantallas no confirma la disponibilidad del servicio desplegado.

## Estados propuestos

Pendiente, en revisión, aprobado, rechazado y vencido. Mantener el resultado de verificación separado de la membresía. Registrar referencia al expediente externo, fecha y alcance del resultado. Evitar duplicar documentos personales en InvCircles.

## Secuencia

F1 registra membresías y contempla el estado pendiente. Antes de habilitar participación real, definir el contrato de consulta de resultados con ZonaFranca/TTN, las condiciones de vigencia y las reglas de cada oportunidad. No asumir que una aprobación de un sistema es válida para cualquier operación.
