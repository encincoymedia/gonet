---
title: "¿Cómo hacer un ajuste manual de stock?"
section: almacen
order: 1
slug: ajuste-manual-stock
status: adaptado
fetched_at: 2026-12-19
seo_title: "Cómo ajustar el stock manualmente en GoBuilder"
description: "Corrige cantidades, da de alta existencias, ajusta el stock total desde la ficha del producto o importa el inventario completo del almacén en GoBuilder."
---

### ¿Cómo hacer un ajuste manual de stock?

En GoBuilder, los movimientos de stock se crean automáticamente a partir de las operaciones que haces.

Cuando vendes un producto que tiene activado el control de stock, sus unidades se restan del almacén que corresponda. Y cuando registras una compra, las unidades se suman al stock disponible.

Aun así, también puedes corregir el stock a mano para ajustar cantidades, dar de alta existencias nuevas o cuadrar unidades tras un inventario.

Para usar esta opción, ve a:

- **Inventario → Stock**, en el menú superior.

#### Modificar un stock ya existente

![Línea de stock con el menú Acciones y la opción Ajustar cantidad](01.webp)

Para cambiar una línea de stock que ya está en el sistema:

1. Haz clic en el botón **Acciones del stock**.
2. Elige la opción **Ajustar cantidad**.
3. Escribe la nueva cantidad disponible. Pon **0** si quieres dejar el stock sin unidades.
4. Confirma el cambio con un clic en **Guardar**.

#### Dar de alta nuevo stock

![Menú Acciones de Stock con las opciones Alta de stock e Importar datos](02.webp)

En la pantalla de stock también puedes crear una entrada nueva a mano.

Para ello, ve a:

- **Acciones → Alta de stock**, en el menú superior.

Indica el producto, la cantidad y el precio. También puedes completar otros datos opcionales del stock.

**Características del stock**

- **Lote:** el número de lote del stock, si el producto trabaja con lotes de fabricación.
- **Vencimiento:** la fecha de caducidad o de vencimiento, muy útil en productos perecederos.
- **SSCC:** el número único que identifica el stock, cuando trabajas con unidades identificadas una a una.

**Ubicación**

- **Almacén:** el almacén del sistema en el que se guardará el stock.
- **Ubicación:** la zona o el punto concreto dentro del almacén.

#### Modificación desde la ficha de producto

Desde la ficha del producto puedes hacer un **ajuste general y rápido del stock total de un producto**.

Con esta opción ajustas la cantidad total disponible, pero **no puedes indicar propiedades ni detalles concretos del stock**, como sí permite el alta de stock.

Para ello, ve a:

**Inventario → Productos**

Y después:

1. Haz clic en el **código del producto** para abrir su ficha de detalle.
2. Haz clic en **Editar stock**.
3. Escribe la **cantidad total** que tienes ahora mismo de ese producto.
4. Guarda los cambios.

Al guardar, el sistema crea automáticamente un **movimiento de stock** que deja el stock total en la cantidad que has indicado.

![Ficha de un producto con el botón Editar stock resaltado](03.webp)

#### Importar todo el stock o hacer un inventario completo de almacén

Si el stock está muy descuadrado, puedes hacer una **importación completa del stock** con un archivo Excel que recoja todo el inventario del almacén.

Para ello, ve a:

**Acciones → Importar datos**

Se abrirá la pantalla de importación, con un aviso de que, al importar todo el stock, **se borrará el stock que hubiera hasta entonces** y se sustituirá por los datos del archivo.

Y después:

1. Descarga la **plantilla de importación en Excel**.
2. Completa la plantilla con los **productos, las cantidades, los lotes y las ubicaciones de almacén**.
3. Arrastra el archivo a la pantalla de importación o haz clic en **Subir archivo**.
4. Haz clic en **Importar**.

Cuando termine la importación, el sistema actualizará el inventario del almacén con los datos del archivo Excel.

![Ventana Importar stock con el aviso de que se eliminará el stock existente](04.webp)
