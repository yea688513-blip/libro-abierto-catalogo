# Bitácora del Proyecto

## Representación del ISBN como texto

El ISBN se almacena como cadena de texto (`string`) y no como número (`number`) por las siguientes razones:

1. **Preservación de ceros iniciales:** Aunque los ISBN-13 suelen comenzar por `978` o `979`, en códigos o identificadores similares un cero a la izquierda se perdería si se tratara como número.
2. **No es una magnitud aritmética:** El ISBN es un identificador, no una cantidad con la que se vayan a realizar operaciones matemáticas (sumas, restas, promedios).
3. **Precisión en JavaScript:** Un ISBN de 13 dígitos (`9789584295125`) está cerca del límite de enteros seguros si creciera o se manipulara, y al guardarlo como texto se evitan conversiones implícitas o pérdidas de formato (como guiones en otras representaciones).
4. **Facilidad de búsqueda y comparación:** Permite realizar búsquedas por prefijo, coincidencia exacta o expresiones regulares de forma directa.
