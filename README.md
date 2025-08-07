# Generador de Códigos de Barras

Este es un programa sencillo en Python para generar diferentes tipos de códigos de barras, como EAN-13, Code 39 y Code 128. Está diseñado como una herramienta educativa para estudiantes que deseen aprender sobre la generación de códigos de barras y la manipulación de imágenes en Python.

## Características

- Genera códigos de barras EAN-13, Code 39 y Code 128.
- Guarda los códigos de barras generados como imágenes PNG.
- Interfaz de línea de comandos (CLI) simple para facilitar su uso.

## Requisitos

- Python 3.x
- Las librerías `python-barcode` y `Pillow`.

## Instalación

1. Clona este repositorio:
   ```bash
   git clone https://github.com/tu_usuario/generador_codigos_barras.git
   cd generador_codigos_barras
   ```

2. Instala las dependencias:
   ```bash
   pip install -r requirements.txt
   ```

## Uso

Ejecuta el script `barcode_generator.py` desde la línea de comandos:

```bash
python barcode_generator.py
```

El programa te pedirá que ingreses los datos para el código de barras, el tipo de código de barras (ej. `ean13`, `code39`, `code128`) y el nombre del archivo de salida.

### Ejemplos:

- **Generar un EAN-13:**
  - Ingrese los datos: `123456789012` (12 dígitos)
  - Tipo de código de barras: `ean13`
  - Nombre del archivo: `mi_ean13`

- **Generar un Code 39:**
  - Ingrese los datos: `HELLO-WORLD-123`
  - Tipo de código de barras: `code39`
  - Nombre del archivo: `mi_code39`

- **Generar un Code 128:**
  - Ingrese los datos: `Example123ABC`
  - Tipo de código de barras: `code128`
  - Nombre del archivo: `mi_code128`

## Contribuciones

¡Las contribuciones son bienvenidas! Siéntete libre de abrir un *issue* o enviar un *pull request*.

## Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.


