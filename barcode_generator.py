
import barcode
from barcode.writer import ImageWriter
import os

# Función para generar un código de barras
# data: los datos a codificar en el código de barras
# barcode_type: el tipo de código de barras (ej. 'ean13', 'code39', 'code128')
# filename: el nombre del archivo de imagen de salida (sin extensión)
def generate_barcode(data, barcode_type='ean13', filename='barcode'):
    try:
        # Validar la longitud de los datos para EAN-13
        # EAN-13 requiere 12 dígitos de entrada; el 13º es un dígito de control que se calcula automáticamente.
        if barcode_type == 'ean13' and len(data) != 12:
            print(f"Error: Los códigos de barras EAN-13 requieren 12 dígitos. Usted proporcionó {len(data)}.")
            return

        # Obtener la clase de código de barras dinámicamente
        # Esto permite usar diferentes tipos de códigos de barras sin cambiar mucho código.
        BarcodeClass = barcode.get_barcode_class(barcode_type)

        # Crear el objeto código de barras
        # ImageWriter se usa para guardar el código de barras como una imagen.
        ean = BarcodeClass(data, writer=ImageWriter())

        # Construir la ruta completa del archivo de salida
        filepath = f"{filename}.png"
        # Guardar el código de barras como un archivo de imagen (PNG por defecto)
        ean.save(filepath)
        print(f"Código de barras {barcode_type} generado y guardado como {filepath}")
    except Exception as e:
        # Manejo de errores para cualquier problema durante la generación del código de barras
        print(f"Error al generar el código de barras: {e}")

# Bloque principal de ejecución del script
if __name__ == "__main__":
    print("\n--- Generador de Códigos de Barras ---")
    print("Tipos de códigos de barras disponibles: ean13, code39, code128")
    print("\nPara EAN-13, ingrese 12 dígitos. El último dígito (checksum) se calculará automáticamente.")
    print("Para otros tipos, ingrese la cadena de datos deseada.")

    # Bucle principal para permitir al usuario generar múltiples códigos de barras
    while True:
        data_input = input("Ingrese los datos para el código de barras (o 'salir' para terminar): ")
        if data_input.lower() == 'salir':
            break

        type_input = input("Ingrese el tipo de código de barras (ej. ean13, code39, code128): ")
        name_input = input("Ingrese el nombre del archivo de salida (sin extensión): ")

        # Llamar a la función para generar el código de barras con la entrada del usuario
        generate_barcode(data_input, type_input, name_input)
        print("\n")

    print("¡Gracias por usar el generador de códigos de barras!")


