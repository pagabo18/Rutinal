// Rutinal · recetas y plan de alimentación a la medida de los macros.
//
// Cada receta es una lista de alimentos de la base local (food_db.js) con una cantidad base y un papel:
//   P = aporta la proteína, C = aporta los carbohidratos, F = aporta la grasa (estos tres se ajustan),
//   V = verdura (fija), X = fijo (salsas, condimentos, líquidos).
// Para cada comida se toma su parte de la meta del día (el reparto que el usuario ya tiene en «Reparto del día»)
// y se resuelven las cantidades de P, C y F para acercarse a esa meta; lo que va por pieza (huevos, tortillas…)
// se redondea a piezas y el resto se vuelve a ajustar.
// Fotos: ilustrativas, de Wikipedia/Wikimedia Commons (una consulta, sin llave; se pueden apagar).

const RC_UNIT = {
  'Huevo entero': [50, 'Huevo', 'Huevos'], 'Huevo cocido': [50, 'Huevo', 'Huevos'], 'Clara de huevo': [33, 'Clara', 'Claras'],
  'Tortilla de maíz': [30, 'Tortilla', 'Tortillas'], 'Tortilla de harina': [40, 'Tortilla', 'Tortillas'], 'Tortilla integral': [40, 'Tortilla', 'Tortillas'],
  'Tostada horneada': [12, 'Tostada', 'Tostadas'], 'Pan integral': [28, 'Rebanada', 'Rebanadas'],
  'Bolillo': [60, 'Pieza', 'Piezas', 1], 'Pan de hamburguesa': [60, 'Pieza', 'Piezas'], 'Pan pita': [60, 'Pieza', 'Piezas', 1],
  'Plátano': [120, 'Pieza', 'Piezas', 1], 'Manzana': [180, 'Pieza', 'Piezas', 1], 'Mandarina': [75, 'Pieza', 'Piezas'],
  'Aceite de oliva': [5, 'Cucharadita', 'Cucharaditas', 1], 'Aceite vegetal': [5, 'Cucharadita', 'Cucharaditas', 1],
  'Proteína whey en polvo': [30, 'Medida', 'Medidas', 1], 'Proteína vegana (chícharo)': [30, 'Medida', 'Medidas', 1],
  'Crema de cacahuate': [16, 'Cucharada', 'Cucharadas', 1], 'Miel de abeja': [7, 'Cucharadita', 'Cucharaditas', 1], 'Semillas de chía': [12, 'Cucharada', 'Cucharadas', 1],
};

const RC = (id, n, meals, min, ph, ing, steps) => ({ id, n, meals, min, ph, ing, steps });
const RC_RECIPES = [
  // ——— Desayunos ———
  RC('b_avena', 'Avena con plátano y proteína', 'b', 8, 'Porridge|Oatmeal',
    [['Avena en hojuelas (cruda)', 60, 'C'], ['Leche descremada', 200, 'X'], ['Proteína whey en polvo', 25, 'P'], ['Plátano', 100, 'C'], ['Crema de cacahuate', 10, 'F']],
    ['Cuece la avena con la leche a fuego bajo 5 minutos, sin dejar de mover.', 'Retira del fuego y mezcla la proteína.', 'Sirve con el plátano en rodajas y la crema de cacahuate.']),
  RC('b_avena_veg', 'Avena con proteína vegetal y frutos rojos', 'b', 8, 'Porridge|Oatmeal',
    [['Avena en hojuelas (cruda)', 60, 'C'], ['Leche de soya sin azúcar', 250, 'X'], ['Proteína vegana (chícharo)', 25, 'P'], ['Frutos rojos mix', 100, 'V'], ['Almendras', 15, 'F']],
    ['Cuece la avena con la leche de soya a fuego bajo 5 minutos.', 'Retira del fuego y mezcla la proteína.', 'Sirve con los frutos rojos y las almendras picadas.']),
  RC('b_overnight', 'Avena fría con yogur griego y fresas', 'b', 5, 'Muesli',
    [['Avena en hojuelas (cruda)', 50, 'C'], ['Yogur griego natural', 200, 'P'], ['Leche descremada', 100, 'X'], ['Semillas de chía', 10, 'F'], ['Fresa', 100, 'V'], ['Miel de abeja', 7, 'C']],
    ['Mezcla la avena, el yogur, la leche y la chía en un frasco.', 'Refrigera toda la noche, o al menos 4 horas.', 'Sirve con las fresas y la miel.']),
  RC('b_omelette', 'Omelette de claras con espinaca y panela', 'b', 10, 'Omelette',
    [['Huevo entero', 100, 'F'], ['Clara de huevo', 130, 'P'], ['Espinaca', 60, 'V'], ['Queso panela', 40, 'P'], ['Pan integral', 56, 'C'], ['Aceite de oliva', 5, 'F']],
    ['Bate los huevos con las claras y una pizca de sal.', 'Saltea la espinaca con el aceite, vierte el huevo y cocina a fuego medio.', 'Agrega el queso, dobla el omelette y sirve con el pan tostado.']),
  RC('b_mexicana', 'Huevos a la mexicana con frijoles', 'b', 12, 'Huevos a la mexicana|Scrambled eggs',
    [['Huevo entero', 100, 'F'], ['Clara de huevo', 100, 'P'], ['Jitomate', 80, 'V'], ['Cebolla', 30, 'V'], ['Chile serrano', 5, 'X'], ['Frijoles de la olla', 120, 'C'], ['Tortilla de maíz', 60, 'C'], ['Aceite vegetal', 5, 'F']],
    ['Sofríe la cebolla, el chile y el jitomate picados con el aceite.', 'Agrega los huevos y las claras; revuelve hasta que cuajen.', 'Sirve con los frijoles y las tortillas calientes.']),
  RC('b_rancheros', 'Huevos rancheros ligeros', 'b', 12, 'Huevos rancheros',
    [['Huevo entero', 100, 'F'], ['Clara de huevo', 66, 'P'], ['Tortilla de maíz', 60, 'C'], ['Salsa roja', 80, 'X'], ['Frijoles refritos', 100, 'C'], ['Queso panela', 40, 'P'], ['Aguacate', 30, 'F']],
    ['Calienta las tortillas en un comal y la salsa en una olla pequeña.', 'Cocina los huevos y las claras en un sartén antiadherente.', 'Monta los huevos sobre las tortillas, baña con la salsa y acompaña con frijoles, queso y aguacate.']),
  RC('b_chilaquiles', 'Chilaquiles verdes horneados con pollo', 'bl', 15, 'Chilaquiles',
    [['Tostada horneada', 48, 'C'], ['Salsa verde', 150, 'X'], ['Pechuga de pollo (cocida)', 100, 'P'], ['Queso panela', 30, 'P'], ['Crema ácida', 15, 'F'], ['Cebolla', 20, 'V'], ['Frijoles de la olla', 80, 'C']],
    ['Calienta la salsa verde y rompe las tostadas en trozos.', 'Mezcla las tostadas con la salsa justo antes de servir, para que no se ablanden.', 'Sirve con el pollo deshebrado, el queso, la crema, la cebolla y los frijoles.']),
  RC('b_molletes', 'Molletes con pavo y pico de gallo', 'b', 10, 'Mollete|Bolillo',
    [['Bolillo', 60, 'C'], ['Frijoles refritos', 120, 'C'], ['Queso panela', 60, 'P'], ['Jamón de pavo', 60, 'P'], ['Jitomate', 80, 'V'], ['Cebolla', 20, 'V'], ['Cilantro', 5, 'X'], ['Aguacate', 30, 'F']],
    ['Abre el bolillo, unta los frijoles y cubre con el jamón y el queso.', 'Hornea o gratina 5 minutos, hasta que el queso se dore.', 'Sirve con el jitomate, la cebolla y el cilantro picados, y el aguacate.']),
  RC('b_hotcakes', 'Hot cakes de avena y plátano', 'b', 15, 'Pancake',
    [['Avena en hojuelas (cruda)', 50, 'C'], ['Plátano', 100, 'C'], ['Huevo entero', 50, 'F'], ['Clara de huevo', 100, 'P'], ['Yogur griego natural', 100, 'P'], ['Miel de abeja', 10, 'C']],
    ['Licúa la avena, el plátano, el huevo y las claras hasta tener una mezcla tersa.', 'Cocina porciones pequeñas en un sartén antiadherente, 2 minutos por lado.', 'Sirve con el yogur griego y la miel.']),
  RC('b_licuado', 'Licuado de plátano, avena y proteína', 'bs', 5, 'Milkshake|Smoothie',
    [['Leche descremada', 300, 'X'], ['Plátano', 120, 'C'], ['Avena en hojuelas (cruda)', 30, 'C'], ['Proteína whey en polvo', 30, 'P'], ['Crema de cacahuate', 12, 'F']],
    ['Pon todos los ingredientes en la licuadora con hielo.', 'Licúa 30 segundos y sirve de inmediato.']),
  RC('b_yogur', 'Yogur griego con fruta y granola', 'bs', 5, 'Parfait',
    [['Yogur griego natural', 250, 'P'], ['Granola', 35, 'C'], ['Fresa', 100, 'V'], ['Plátano', 60, 'C'], ['Nueces', 10, 'F'], ['Miel de abeja', 7, 'C']],
    ['Sirve el yogur en un tazón.', 'Agrega la fruta picada, la granola, las nueces y la miel.']),
  RC('b_sandwich', 'Sándwich de huevo y pavo', 'b', 10, 'Egg sandwich|Breakfast sandwich',
    [['Pan integral', 56, 'C'], ['Huevo entero', 50, 'F'], ['Clara de huevo', 66, 'P'], ['Jamón de pavo', 60, 'P'], ['Jitomate', 40, 'V'], ['Espinaca', 20, 'V'], ['Aguacate', 30, 'F']],
    ['Cocina el huevo y las claras en un sartén antiadherente.', 'Tuesta el pan y unta el aguacate.', 'Arma el sándwich con el huevo, el jamón, el jitomate y la espinaca.']),
  RC('b_burrito', 'Burrito de huevo con frijoles', 'b', 12, 'Breakfast burrito',
    [['Tortilla integral', 80, 'C'], ['Huevo entero', 100, 'F'], ['Clara de huevo', 66, 'P'], ['Frijoles negros cocidos', 80, 'C'], ['Queso panela', 30, 'P'], ['Salsa verde', 40, 'X']],
    ['Revuelve los huevos y las claras en un sartén hasta que cuajen.', 'Calienta las tortillas y los frijoles.', 'Rellena las tortillas con el huevo, los frijoles, el queso y la salsa; enrolla.']),
  RC('b_tofu', 'Tofu revuelto a la mexicana', 'bd', 12, 'Tofu',
    [['Tofu firme', 200, 'P'], ['Jitomate', 80, 'V'], ['Cebolla', 30, 'V'], ['Chile serrano', 5, 'X'], ['Frijoles negros cocidos', 120, 'C'], ['Tortilla de maíz', 60, 'C'], ['Aguacate', 40, 'F'], ['Aceite de oliva', 5, 'F']],
    ['Desmorona el tofu con un tenedor.', 'Sofríe la cebolla, el chile y el jitomate con el aceite; agrega el tofu y cocina 5 minutos.', 'Sirve con los frijoles, las tortillas y el aguacate.']),
  RC('b_frances', 'Pan francés con yogur y fresas', 'b', 12, 'French toast',
    [['Pan integral', 84, 'C'], ['Huevo entero', 50, 'F'], ['Clara de huevo', 100, 'P'], ['Leche descremada', 60, 'X'], ['Yogur griego natural', 100, 'P'], ['Fresa', 80, 'V'], ['Miel de abeja', 10, 'C']],
    ['Bate el huevo, las claras y la leche; remoja el pan en la mezcla.', 'Dora el pan en un sartén antiadherente, 2 minutos por lado.', 'Sirve con el yogur griego, las fresas y la miel.']),
  RC('b_machaca', 'Machaca con huevo', 'b', 12, 'Machacado con huevo|Machaca',
    [['Machaca (carne seca)', 40, 'P'], ['Huevo entero', 100, 'F'], ['Clara de huevo', 66, 'P'], ['Jitomate', 60, 'V'], ['Cebolla', 30, 'V'], ['Tortilla de harina', 40, 'C'], ['Frijoles de la olla', 100, 'C']],
    ['Sofríe la cebolla y el jitomate picados; agrega la machaca y cocina 2 minutos.', 'Agrega los huevos y las claras; revuelve hasta que cuajen.', 'Sirve con los frijoles y las tortillas calientes.']),
  RC('b_aguacate', 'Pan tostado con aguacate, huevo y cottage', 'b', 10, 'Avocado toast',
    [['Pan integral', 56, 'C'], ['Aguacate', 60, 'F'], ['Huevo entero', 100, 'F'], ['Jitomate', 50, 'V'], ['Queso cottage', 150, 'P']],
    ['Tuesta el pan y unta el aguacate machacado con sal y limón.', 'Cocina los huevos a tu gusto y ponlos encima.', 'Acompaña con el queso cottage y el jitomate en rebanadas.']),
  RC('b_chia', 'Pudín de chía con yogur y mango', 'bs', 5, 'Tapioca pudding|Chia seed',
    [['Semillas de chía', 24, 'F'], ['Leche de soya sin azúcar', 200, 'X'], ['Yogur griego natural', 150, 'P'], ['Mango', 120, 'C'], ['Avena en hojuelas (cruda)', 20, 'C']],
    ['Mezcla la chía con la leche de soya y la avena; refrigera toda la noche.', 'Sirve con el yogur griego y el mango en cubos.']),
  RC('b_enfrijoladas', 'Enfrijoladas con panela', 'bd', 15, 'Enfrijoladas|Enchilada',
    [['Tortilla de maíz', 90, 'C'], ['Frijoles negros cocidos', 150, 'C'], ['Queso panela', 80, 'P'], ['Crema ácida', 15, 'F'], ['Cebolla', 15, 'V'], ['Lechuga', 40, 'V']],
    ['Licúa los frijoles con un poco de su caldo hasta tener una salsa espesa y caliéntala.', 'Pasa las tortillas calientes por la salsa, rellénalas con queso y dóblalas.', 'Sirve con la crema, la cebolla y la lechuga.']),
  RC('b_quesadillas', 'Quesadillas de panela con champiñones', 'bd', 10, 'Quesadilla',
    [['Tortilla de maíz', 90, 'C'], ['Queso panela', 90, 'P'], ['Champiñones', 100, 'V'], ['Aguacate', 40, 'F'], ['Salsa verde', 40, 'X'], ['Frijoles de la olla', 100, 'C']],
    ['Saltea los champiñones rebanados en un sartén caliente.', 'Rellena las tortillas con el queso y los champiñones; dóralas en el comal.', 'Sirve con la salsa, el aguacate y los frijoles.']),
  RC('b_cottage', 'Cottage con papaya, amaranto y nuez', 'bs', 5, 'Cottage cheese',
    [['Queso cottage', 220, 'P'], ['Papaya', 200, 'C'], ['Miel de abeja', 7, 'C'], ['Nueces', 15, 'F'], ['Amaranto reventado', 15, 'C']],
    ['Sirve el queso cottage con la papaya en cubos.', 'Agrega el amaranto, las nueces y la miel.']),
  RC('b_nopales', 'Claras con nopales', 'bd', 12, 'Nopalitos|Nopal',
    [['Clara de huevo', 200, 'P'], ['Huevo entero', 50, 'F'], ['Nopal', 120, 'V'], ['Cebolla', 30, 'V'], ['Jitomate', 60, 'V'], ['Tortilla de maíz', 60, 'C'], ['Frijoles de la olla', 120, 'C'], ['Aguacate', 30, 'F']],
    ['Cuece los nopales en tiras 8 minutos y escúrrelos.', 'Sofríe la cebolla y el jitomate, agrega los nopales, el huevo y las claras; revuelve hasta que cuajen.', 'Sirve con los frijoles, las tortillas y el aguacate.']),

  RC('b_licuado_veg', 'Licuado vegano de avena, plátano y proteína', 'bs', 5, 'Smoothie',
    [['Leche de soya sin azúcar', 300, 'X'], ['Plátano', 120, 'C'], ['Avena en hojuelas (cruda)', 30, 'C'], ['Proteína vegana (chícharo)', 30, 'P'], ['Crema de cacahuate', 12, 'F']],
    ['Pon todos los ingredientes en la licuadora con hielo.', 'Licúa 30 segundos y sirve de inmediato.']),
  RC('b_molletes_veg', 'Molletes de frijol con tofu', 'b', 12, 'Mollete|Bolillo',
    [['Bolillo', 60, 'C'], ['Frijoles refritos', 120, 'C'], ['Tofu firme', 150, 'P'], ['Jitomate', 80, 'V'], ['Cebolla', 20, 'V'], ['Cilantro', 5, 'X'], ['Aguacate', 40, 'F']],
    ['Dora el tofu en láminas en un sartén con sal y pimienta.', 'Abre el bolillo, unta los frijoles, pon el tofu encima y hornea 5 minutos.', 'Sirve con el jitomate, la cebolla y el cilantro picados, y el aguacate.']),
  RC('b_tacos_soya', 'Tacos de soya con nopales', 'bd', 15, 'Taco',
    [['Soya texturizada (hidratada)', 180, 'P'], ['Nopal', 100, 'V'], ['Cebolla', 30, 'V'], ['Jitomate', 60, 'V'], ['Tortilla de maíz', 90, 'C'], ['Aguacate', 40, 'F'], ['Aceite vegetal', 5, 'F'], ['Salsa verde', 30, 'X']],
    ['Sofríe la cebolla y el jitomate picados con el aceite; agrega la soya y dórala.', 'Agrega los nopales cocidos en tiras y cocina 3 minutos.', 'Arma los tacos con el aguacate y la salsa.']),
  RC('b_chia_veg', 'Pudín de chía con leche de soya y mango', 'bs', 5, 'Tapioca pudding|Chia seed',
    [['Semillas de chía', 24, 'F'], ['Leche de soya sin azúcar', 250, 'X'], ['Proteína vegana (chícharo)', 20, 'P'], ['Mango', 120, 'C'], ['Avena en hojuelas (cruda)', 20, 'C']],
    ['Mezcla la chía, la leche de soya, la proteína y la avena; refrigera toda la noche.', 'Sirve con el mango en cubos.']),

  // ——— Comidas y cenas ———
  RC('l_pollo_arroz', 'Pechuga a la plancha con arroz y brócoli', 'ld', 20, 'Chicken and broccoli|Arroz con pollo',
    [['Pechuga de pollo (cruda)', 160, 'P'], ['Arroz blanco cocido', 180, 'C'], ['Brócoli', 120, 'V'], ['Aceite de oliva', 8, 'F']],
    ['Sazona la pechuga con sal, pimienta y ajo; cocínala a la plancha 6 minutos por lado.', 'Cuece el brócoli al vapor 5 minutos.', 'Sirve con el arroz y rocía el aceite de oliva.']),
  RC('l_tinga', 'Tostadas de tinga de pollo', 'ld', 20, 'Tinga (dish)|Tostada (tortilla)',
    [['Pechuga de pollo (cocida)', 130, 'P'], ['Tostada horneada', 48, 'C'], ['Jitomate', 120, 'V'], ['Cebolla', 50, 'V'], ['Chile chipotle adobado', 10, 'X'], ['Frijoles refritos', 80, 'C'], ['Lechuga', 40, 'V'], ['Crema ácida', 15, 'F'], ['Aguacate', 30, 'F']],
    ['Licúa el jitomate con el chipotle; sofríe la cebolla en rodajas y agrega la salsa.', 'Añade el pollo deshebrado y cocina 8 minutos.', 'Unta las tostadas con frijoles y sirve la tinga con lechuga, crema y aguacate.']),
  RC('l_fajitas', 'Fajitas de pollo con pimientos', 'ld', 20, 'Fajita',
    [['Pechuga de pollo (cruda)', 160, 'P'], ['Pimiento morrón', 100, 'V'], ['Cebolla', 60, 'V'], ['Tortilla de maíz', 90, 'C'], ['Aceite de oliva', 5, 'F'], ['Guacamole', 40, 'F'], ['Frijoles de la olla', 100, 'C']],
    ['Corta el pollo, el pimiento y la cebolla en tiras.', 'Saltea el pollo con el aceite a fuego alto; agrega las verduras y cocina 5 minutos más.', 'Sirve con las tortillas calientes, el guacamole y los frijoles.']),
  RC('l_bistec', 'Bistec a la mexicana con arroz y frijoles', 'ld', 20, 'Bistec|Steak',
    [['Bistec de res', 150, 'P'], ['Jitomate', 100, 'V'], ['Cebolla', 40, 'V'], ['Chile serrano', 5, 'X'], ['Arroz blanco cocido', 120, 'C'], ['Frijoles de la olla', 100, 'C'], ['Tortilla de maíz', 30, 'C'], ['Aceite vegetal', 5, 'F']],
    ['Corta el bistec en tiras y séllalo con el aceite.', 'Agrega la cebolla, el chile y el jitomate picados; cocina 8 minutos.', 'Sirve con el arroz, los frijoles y las tortillas.']),
  RC('l_picadillo', 'Picadillo de res con papa y arroz', 'ld', 25, 'Picadillo',
    [['Res molida 90/10', 140, 'P'], ['Papa cocida', 100, 'C'], ['Zanahoria', 50, 'V'], ['Jitomate', 80, 'V'], ['Cebolla', 30, 'V'], ['Arroz blanco cocido', 120, 'C'], ['Aceite vegetal', 5, 'F']],
    ['Sofríe la cebolla con el aceite y dora la carne molida.', 'Agrega el jitomate molido, la zanahoria y la papa en cubos; cocina tapado 12 minutos.', 'Sirve con el arroz.']),
  RC('l_salmon', 'Salmón al horno con papa y espárragos', 'ld', 25, 'Salmon as food|Salmon (food)',
    [['Salmón', 140, 'P'], ['Papa horneada con cáscara', 200, 'C'], ['Espárragos', 120, 'V'], ['Aceite de oliva', 5, 'F']],
    ['Sazona el salmón con sal, pimienta y limón.', 'Hornea el salmón y los espárragos con el aceite a 200 °C durante 12 minutos.', 'Sirve con la papa horneada.']),
  RC('l_tacos_pescado', 'Tacos de pescado a la plancha', 'ld', 15, 'Taco',
    [['Tilapia', 170, 'P'], ['Tortilla de maíz', 90, 'C'], ['Col', 60, 'V'], ['Jitomate', 50, 'V'], ['Aguacate', 50, 'F'], ['Salsa verde', 30, 'X']],
    ['Sazona el pescado con sal, pimienta y limón; cocínalo a la plancha 3 minutos por lado.', 'Calienta las tortillas y desmenuza el pescado.', 'Arma los tacos con la col, el jitomate, el aguacate y la salsa.']),
  RC('l_ceviche', 'Ceviche de pescado con tostadas', 'ld', 20, 'Ceviche',
    [['Tilapia', 180, 'P'], ['Limón', 60, 'X'], ['Jitomate', 100, 'V'], ['Cebolla morada', 40, 'V'], ['Pepino', 80, 'V'], ['Cilantro', 5, 'X'], ['Aguacate', 60, 'F'], ['Tostada horneada', 48, 'C']],
    ['Corta el pescado en cubos pequeños y cúbrelo con el jugo de limón 15 minutos.', 'Mezcla con el jitomate, la cebolla, el pepino y el cilantro picados.', 'Sirve con el aguacate y las tostadas.']),
  RC('l_camarones', 'Camarones al ajillo con arroz', 'ld', 15, 'Gambas al ajillo',
    [['Camarón', 200, 'P'], ['Ajo', 6, 'X'], ['Aceite de oliva', 10, 'F'], ['Arroz blanco cocido', 180, 'C'], ['Calabacita', 120, 'V']],
    ['Dora el ajo picado con el aceite a fuego bajo.', 'Agrega los camarones y la calabacita en medias lunas; cocina 5 minutos.', 'Sirve con el arroz.']),
  RC('l_atun_garbanzo', 'Ensalada de atún con garbanzos', 'ld', 10, 'Chickpea salad|Tuna salad',
    [['Atún en agua (drenado)', 140, 'P'], ['Garbanzos cocidos', 120, 'C'], ['Lechuga', 80, 'V'], ['Jitomate', 100, 'V'], ['Pepino', 80, 'V'], ['Aceite de oliva', 10, 'F']],
    ['Pica la lechuga, el jitomate y el pepino.', 'Mezcla con el atún y los garbanzos.', 'Adereza con el aceite de oliva, limón y sal.']),
  RC('l_tostadas_atun', 'Tostadas de atún con aguacate', 'ld', 10, 'Tostada (tortilla)',
    [['Atún en agua (drenado)', 140, 'P'], ['Tostada horneada', 48, 'C'], ['Aguacate', 60, 'F'], ['Jitomate', 80, 'V'], ['Cebolla', 20, 'V'], ['Elote (granos)', 60, 'C']],
    ['Mezcla el atún con el jitomate, la cebolla y el elote; sazona con limón y sal.', 'Unta el aguacate en las tostadas.', 'Sirve la mezcla de atún encima.']),
  RC('l_bolonesa', 'Espagueti a la boloñesa', 'ld', 25, 'Bolognese sauce',
    [['Pasta cruda', 80, 'C'], ['Res molida 90/10', 130, 'P'], ['Jitomate', 200, 'V'], ['Cebolla', 40, 'V'], ['Ajo', 4, 'X'], ['Aceite de oliva', 5, 'F'], ['Parmesano rallado', 10, 'X']],
    ['Cuece la pasta en agua con sal según el paquete.', 'Sofríe la cebolla y el ajo con el aceite, dora la carne y agrega el jitomate molido; cocina 12 minutos.', 'Mezcla la pasta con la salsa y sirve con el parmesano.']),
  RC('l_pasta_pollo', 'Pasta con pollo, espinaca y champiñones', 'ld', 20, 'Pasta primavera|Pasta',
    [['Pasta integral cocida', 200, 'C'], ['Pechuga de pollo (cruda)', 150, 'P'], ['Espinaca', 80, 'V'], ['Champiñones', 80, 'V'], ['Aceite de oliva', 8, 'F'], ['Parmesano rallado', 10, 'X']],
    ['Corta el pollo en cubos y dóralo con el aceite.', 'Agrega los champiñones y la espinaca; cocina 4 minutos.', 'Mezcla con la pasta y sirve con el parmesano.']),
  RC('l_bowl', 'Bowl de pollo con arroz y frijoles', 'ld', 20, 'Burrito bowl|Burrito',
    [['Pechuga de pollo (cruda)', 150, 'P'], ['Arroz blanco cocido', 150, 'C'], ['Frijoles negros cocidos', 100, 'C'], ['Elote (granos)', 50, 'C'], ['Lechuga', 50, 'V'], ['Jitomate', 80, 'V'], ['Aguacate', 50, 'F'], ['Salsa roja', 40, 'X']],
    ['Sazona el pollo y cocínalo a la plancha; córtalo en tiras.', 'Calienta el arroz, los frijoles y el elote.', 'Arma el bowl con todo y termina con el aguacate y la salsa.']),
  RC('l_arroz_frito', 'Arroz frito con pollo y verduras', 'ld', 15, 'Fried rice',
    [['Pechuga de pollo (cruda)', 140, 'P'], ['Arroz blanco cocido', 200, 'C'], ['Huevo entero', 50, 'F'], ['Zanahoria', 50, 'V'], ['Chícharos cocidos', 50, 'V'], ['Cebollín', 10, 'X'], ['Aceite vegetal', 5, 'F']],
    ['Corta el pollo en cubos pequeños y dóralo con el aceite.', 'Agrega la zanahoria, los chícharos y el huevo; revuelve hasta que cuaje.', 'Añade el arroz frío, saltea 3 minutos y termina con el cebollín.']),
  RC('l_caldo', 'Caldo de pollo con verduras y arroz', 'ld', 30, 'Caldo de pollo',
    [['Pechuga de pollo (cruda)', 160, 'P'], ['Zanahoria', 80, 'V'], ['Calabacita', 100, 'V'], ['Chayote', 80, 'V'], ['Arroz blanco cocido', 150, 'C'], ['Tortilla de maíz', 30, 'C'], ['Aguacate', 40, 'F']],
    ['Cuece el pollo en agua con sal, cebolla y ajo durante 20 minutos; deshébralo.', 'Agrega las verduras en trozos al caldo y cocina 10 minutos.', 'Sirve con el pollo, el arroz, el aguacate y las tortillas.']),
  RC('l_enchiladas', 'Enchiladas verdes con pollo', 'ld', 20, 'Enchilada',
    [['Tortilla de maíz', 90, 'C'], ['Pechuga de pollo (cocida)', 130, 'P'], ['Salsa verde', 180, 'X'], ['Crema ácida', 20, 'F'], ['Queso panela', 30, 'P'], ['Cebolla', 15, 'V'], ['Lechuga', 40, 'V'], ['Frijoles de la olla', 80, 'C']],
    ['Calienta la salsa verde y las tortillas.', 'Rellena las tortillas con el pollo deshebrado, enróllalas y báñalas con la salsa.', 'Sirve con la crema, el queso, la cebolla, la lechuga y los frijoles.']),
  RC('l_albondigas', 'Albóndigas en caldillo con arroz', 'ld', 30, 'Meatball',
    [['Res molida 90/10', 150, 'P'], ['Jitomate', 200, 'V'], ['Calabacita', 100, 'V'], ['Zanahoria', 50, 'V'], ['Arroz blanco cocido', 150, 'C'], ['Tortilla de maíz', 30, 'C']],
    ['Sazona la carne y forma albóndigas pequeñas.', 'Hierve el jitomate molido con un poco de agua; agrega las albóndigas y las verduras, y cocina tapado 20 minutos.', 'Sirve con el arroz y las tortillas.']),
  RC('l_hamburguesa', 'Hamburguesa casera con papa al horno', 'ld', 25, 'Hamburger',
    [['Res molida 90/10', 150, 'P'], ['Pan de hamburguesa', 60, 'C'], ['Lechuga', 20, 'V'], ['Jitomate', 40, 'V'], ['Cebolla', 15, 'V'], ['Papa horneada con cáscara', 150, 'C'], ['Aguacate', 40, 'F']],
    ['Sazona la carne, forma la hamburguesa y cocínala a la plancha 4 minutos por lado.', 'Tuesta el pan y arma la hamburguesa con lechuga, jitomate, cebolla y aguacate.', 'Sirve con la papa al horno.']),
  RC('l_tacos_pavo', 'Tacos de pavo molido', 'ld', 15, 'Taco',
    [['Pavo molido', 160, 'P'], ['Tortilla de maíz', 90, 'C'], ['Jitomate', 60, 'V'], ['Cebolla', 30, 'V'], ['Lechuga', 40, 'V'], ['Aguacate', 30, 'F'], ['Salsa roja', 40, 'X'], ['Frijoles de la olla', 100, 'C']],
    ['Dora el pavo molido con la cebolla; sazona con comino, ajo y sal.', 'Calienta las tortillas.', 'Arma los tacos con el jitomate, la lechuga, el aguacate y la salsa; acompaña con frijoles.']),
  RC('l_cerdo_verde', 'Lomo de cerdo en salsa verde con nopales', 'ld', 30, 'Salsa verde|Pork loin',
    [['Lomo de cerdo', 160, 'P'], ['Salsa verde', 150, 'X'], ['Nopal', 100, 'V'], ['Arroz blanco cocido', 150, 'C'], ['Tortilla de maíz', 60, 'C'], ['Aceite vegetal', 5, 'F']],
    ['Corta el lomo en cubos y séllalo con el aceite.', 'Agrega la salsa verde y los nopales en tiras; cocina tapado 20 minutos.', 'Sirve con el arroz y las tortillas.']),
  RC('l_arrachera', 'Arrachera con nopales y guacamole', 'ld', 20, 'Carne asada',
    [['Arrachera', 160, 'P'], ['Nopal', 150, 'V'], ['Cebolla', 40, 'V'], ['Guacamole', 50, 'F'], ['Tortilla de maíz', 90, 'C'], ['Frijoles de la olla', 120, 'C']],
    ['Asa la arrachera a fuego alto 4 minutos por lado y déjala reposar.', 'Asa los nopales y la cebolla en la misma plancha.', 'Rebana la carne y sirve con el guacamole, las tortillas y los frijoles.']),
  RC('l_pollo_camote', 'Pollo al horno con camote y ejotes', 'ld', 35, 'Roast chicken',
    [['Muslo de pollo (sin piel)', 180, 'P'], ['Camote cocido', 200, 'C'], ['Ejotes', 120, 'V'], ['Aceite de oliva', 8, 'F']],
    ['Sazona el pollo con sal, pimienta, ajo y paprika.', 'Hornea el pollo a 200 °C durante 25 minutos; a media cocción agrega los ejotes con el aceite.', 'Sirve con el camote.']),
  RC('l_teriyaki', 'Pollo teriyaki con arroz y verduras', 'ld', 20, 'Teriyaki',
    [['Muslo de pollo (sin piel)', 170, 'P'], ['Arroz jazmín cocido', 180, 'C'], ['Brócoli', 100, 'V'], ['Zanahoria', 50, 'V'], ['Miel de abeja', 10, 'C'], ['Ajonjolí', 4, 'F'], ['Aceite vegetal', 5, 'F']],
    ['Corta el pollo en trozos y dóralo con el aceite.', 'Agrega salsa de soya, la miel y jengibre; cocina hasta que espese. Saltea aparte las verduras.', 'Sirve sobre el arroz y espolvorea el ajonjolí.']),
  RC('l_poke', 'Bowl de atún fresco con arroz', 'ld', 15, 'Poke (dish)|Poke (Hawaiian dish)',
    [['Atún fresco', 150, 'P'], ['Arroz para sushi', 180, 'C'], ['Pepino', 80, 'V'], ['Aguacate', 50, 'F'], ['Edamame cocido', 50, 'P'], ['Zanahoria', 40, 'V'], ['Ajonjolí', 4, 'F']],
    ['Corta el atún en cubos y marínalo 5 minutos con salsa de soya y limón.', 'Corta el pepino, el aguacate y la zanahoria.', 'Sirve todo sobre el arroz y termina con el edamame y el ajonjolí.']),
  RC('l_pavo_pure', 'Pechuga de pavo con puré de papa y ejotes', 'ld', 20, 'Mashed potato',
    [['Pechuga de pavo', 170, 'P'], ['Puré de papa', 200, 'C'], ['Ejotes', 120, 'V'], ['Aceite de oliva', 5, 'F']],
    ['Sazona la pechuga de pavo y cocínala a la plancha 5 minutos por lado.', 'Cuece los ejotes al vapor y rocíalos con el aceite.', 'Sirve con el puré de papa caliente.']),
  RC('l_chili', 'Chili con carne', 'ld', 30, 'Chili con carne',
    [['Res molida 90/10', 140, 'P'], ['Frijoles pintos cocidos', 150, 'C'], ['Jitomate', 200, 'V'], ['Cebolla', 40, 'V'], ['Pimiento morrón', 50, 'V'], ['Arroz blanco cocido', 100, 'C'], ['Aguacate', 40, 'F']],
    ['Dora la carne con la cebolla y el pimiento picados.', 'Agrega el jitomate molido, los frijoles, comino y chile en polvo; cocina 20 minutos.', 'Sirve con el arroz y el aguacate.']),
  RC('l_wrap', 'Wrap de pollo con verduras', 'ld', 10, 'Wrap (food)',
    [['Tortilla integral', 80, 'C'], ['Pechuga de pollo (cocida)', 120, 'P'], ['Lechuga', 40, 'V'], ['Jitomate', 60, 'V'], ['Aguacate', 40, 'F'], ['Queso panela', 30, 'P']],
    ['Calienta las tortillas.', 'Rellena con el pollo en tiras, la lechuga, el jitomate, el queso y el aguacate.', 'Enrolla apretando y corta por la mitad.']),
  RC('d_ens_pollo', 'Ensalada de pollo con aguacate y elote', 'ld', 10, 'Chicken salad',
    [['Pechuga de pollo (cocida)', 150, 'P'], ['Lechuga', 100, 'V'], ['Jitomate', 100, 'V'], ['Pepino', 80, 'V'], ['Elote (granos)', 80, 'C'], ['Aguacate', 60, 'F'], ['Aceite de oliva', 5, 'F'], ['Pan integral', 28, 'C']],
    ['Pica la lechuga, el jitomate y el pepino.', 'Agrega el pollo en cubos, el elote y el aguacate.', 'Adereza con el aceite de oliva, limón y sal; acompaña con el pan.']),
  RC('d_cesar', 'Ensalada César con pollo', 'ld', 10, 'Caesar salad',
    [['Pechuga de pollo (cocida)', 150, 'P'], ['Lechuga', 150, 'V'], ['Parmesano rallado', 15, 'X'], ['Pan integral', 56, 'C'], ['Yogur griego natural', 40, 'X'], ['Aceite de oliva', 8, 'F']],
    ['Mezcla el yogur, el aceite, limón, ajo y la mitad del parmesano para el aderezo.', 'Tuesta el pan y córtalo en cubos.', 'Mezcla la lechuga con el aderezo y sirve con el pollo, el pan y el resto del parmesano.']),
  RC('d_sincronizadas', 'Sincronizadas de pavo y panela', 'd', 10, 'Sincronizada|Quesadilla',
    [['Tortilla integral', 80, 'C'], ['Jamón de pavo', 80, 'P'], ['Queso panela', 60, 'P'], ['Aguacate', 40, 'F'], ['Jitomate', 60, 'V'], ['Salsa verde', 30, 'X']],
    ['Pon el jamón y el queso entre dos tortillas.', 'Dora en el comal 2 minutos por lado, hasta que el queso se ablande.', 'Corta en triángulos y sirve con el aguacate, el jitomate y la salsa.']),
  RC('d_sandwich_atun', 'Sándwich de atún con manzana', 'ld', 8, 'Tuna fish sandwich|Tuna salad',
    [['Pan integral', 56, 'C'], ['Atún en agua (drenado)', 120, 'P'], ['Mayonesa', 10, 'F'], ['Apio', 20, 'V'], ['Lechuga', 20, 'V'], ['Jitomate', 40, 'V'], ['Manzana', 180, 'C']],
    ['Mezcla el atún con la mayonesa y el apio picado.', 'Arma el sándwich con la lechuga y el jitomate.', 'Acompaña con la manzana.']),
  RC('d_sopa_tortilla', 'Sopa de tortilla con pollo', 'ld', 20, 'Tortilla soup',
    [['Pechuga de pollo (cocida)', 120, 'P'], ['Tostada horneada', 36, 'C'], ['Jitomate', 200, 'V'], ['Cebolla', 30, 'V'], ['Chile guajillo seco', 5, 'X'], ['Aguacate', 50, 'F'], ['Queso panela', 40, 'P']],
    ['Licúa el jitomate, la cebolla y el chile remojado; hierve la salsa con caldo 10 minutos.', 'Rompe las tostadas en tiras.', 'Sirve la sopa con el pollo deshebrado, las tostadas, el aguacate y el queso.']),
  RC('d_tacos_bistec', 'Tacos de bistec con nopales', 'ld', 15, 'Taco',
    [['Bistec de res', 150, 'P'], ['Tortilla de maíz', 90, 'C'], ['Cebolla', 50, 'V'], ['Nopal', 100, 'V'], ['Cilantro', 5, 'X'], ['Salsa roja', 40, 'X'], ['Aguacate', 40, 'F']],
    ['Asa el bistec con sal a fuego alto y pícalo.', 'Asa los nopales y la cebolla.', 'Arma los tacos con la carne, los nopales, la cebolla, el cilantro, la salsa y el aguacate.']),
  RC('d_omelette', 'Omelette de champiñones con ensalada', 'd', 10, 'Omelette',
    [['Huevo entero', 100, 'F'], ['Clara de huevo', 130, 'P'], ['Champiñones', 100, 'V'], ['Queso panela', 40, 'P'], ['Ensalada mixta', 100, 'V'], ['Pan integral', 56, 'C'], ['Aceite de oliva', 5, 'F']],
    ['Saltea los champiñones rebanados con el aceite.', 'Vierte los huevos batidos con las claras, agrega el queso y dobla el omelette.', 'Sirve con la ensalada y el pan tostado.']),
  RC('d_veracruzana', 'Pescado a la veracruzana con arroz', 'ld', 25, 'Huachinango a la Veracruzana',
    [['Huachinango', 170, 'P'], ['Jitomate', 150, 'V'], ['Cebolla', 40, 'V'], ['Pimiento morrón', 50, 'V'], ['Aceite de oliva', 8, 'F'], ['Arroz blanco cocido', 150, 'C']],
    ['Sofríe la cebolla y el pimiento con el aceite; agrega el jitomate picado y cocina 8 minutos.', 'Acomoda el pescado sobre la salsa, tapa y cocina 8 minutos más.', 'Sirve con el arroz.']),
  RC('d_calabacitas', 'Calabacitas con elote, pollo y queso', 'ld', 20, 'Zucchini',
    [['Calabacita', 200, 'V'], ['Elote (granos)', 100, 'C'], ['Pechuga de pollo (cocida)', 130, 'P'], ['Queso panela', 40, 'P'], ['Jitomate', 80, 'V'], ['Cebolla', 30, 'V'], ['Tortilla de maíz', 60, 'C'], ['Aceite vegetal', 5, 'F']],
    ['Sofríe la cebolla y el jitomate picados con el aceite.', 'Agrega las calabacitas en cubos y el elote; cocina tapado 8 minutos.', 'Añade el pollo deshebrado y el queso; sirve con las tortillas.']),
  RC('d_salpicon', 'Salpicón de res con tostadas', 'ld', 15, 'Salpicón|Salpicon',
    [['Falda de res (cocida)', 130, 'P'], ['Lechuga', 100, 'V'], ['Jitomate', 100, 'V'], ['Cebolla morada', 30, 'V'], ['Aguacate', 50, 'F'], ['Tostada horneada', 48, 'C'], ['Aceite de oliva', 5, 'F']],
    ['Deshebra la carne cocida.', 'Mezcla con la lechuga, el jitomate y la cebolla picados; adereza con el aceite, limón, orégano y sal.', 'Sirve sobre las tostadas con el aguacate.']),
  // Vegetarianas y veganas
  RC('l_lentejas', 'Lentejas guisadas con verduras y arroz', 'ld', 20, 'Lentil soup',
    [['Lentejas cocidas', 250, 'P'], ['Arroz integral cocido', 100, 'C'], ['Zanahoria', 60, 'V'], ['Jitomate', 100, 'V'], ['Cebolla', 40, 'V'], ['Espinaca', 50, 'V'], ['Aceite de oliva', 8, 'F']],
    ['Sofríe la cebolla, la zanahoria y el jitomate picados con el aceite.', 'Agrega las lentejas con un poco de su caldo y la espinaca; cocina 10 minutos.', 'Sirve con el arroz.']),
  RC('l_soya_pastor', 'Tacos de soya al pastor', 'ld', 20, 'Al pastor|Taco',
    [['Soya texturizada (hidratada)', 200, 'P'], ['Piña', 60, 'V'], ['Cebolla', 30, 'V'], ['Chile guajillo seco', 5, 'X'], ['Tortilla de maíz', 90, 'C'], ['Cilantro', 5, 'X'], ['Aguacate', 40, 'F'], ['Aceite vegetal', 5, 'F'], ['Frijoles negros cocidos', 80, 'C']],
    ['Licúa el chile remojado con ajo, vinagre y especias; marina la soya 10 minutos.', 'Dora la soya con el aceite y agrega la piña en cubos.', 'Arma los tacos con cebolla, cilantro y aguacate; acompaña con frijoles.']),
  RC('l_tofu_salteado', 'Tofu salteado con verduras y arroz', 'ld', 20, 'Stir frying|Tofu',
    [['Tofu firme', 250, 'P'], ['Brócoli', 100, 'V'], ['Pimiento morrón', 80, 'V'], ['Zanahoria', 50, 'V'], ['Arroz blanco cocido', 180, 'C'], ['Aceite vegetal', 5, 'F'], ['Ajonjolí', 5, 'F']],
    ['Corta el tofu en cubos y dóralo con el aceite.', 'Agrega las verduras en trozos, salsa de soya y jengibre; saltea 5 minutos.', 'Sirve sobre el arroz y espolvorea el ajonjolí.']),
  RC('l_curry', 'Curry de garbanzos con arroz', 'ld', 25, 'Chana masala',
    [['Garbanzos cocidos', 200, 'P'], ['Jitomate', 150, 'V'], ['Cebolla', 50, 'V'], ['Espinaca', 60, 'V'], ['Arroz basmati cocido', 150, 'C'], ['Aceite de oliva', 8, 'F']],
    ['Sofríe la cebolla con el aceite, ajo, jengibre y curry en polvo.', 'Agrega el jitomate molido, los garbanzos y la espinaca; cocina 12 minutos.', 'Sirve con el arroz.']),
  RC('l_quinoa', 'Bowl de quinoa, frijoles y edamame', 'ld', 15, 'Buddha bowl',
    [['Quinoa cocida', 180, 'C'], ['Frijoles negros cocidos', 150, 'P'], ['Edamame cocido', 80, 'P'], ['Elote (granos)', 50, 'C'], ['Jitomate', 80, 'V'], ['Aguacate', 60, 'F']],
    ['Calienta la quinoa, los frijoles y el elote.', 'Arma el bowl con el jitomate picado y el edamame.', 'Termina con el aguacate, limón y sal.']),
  RC('l_tempeh', 'Tempeh a la plancha con camote y brócoli', 'ld', 20, 'Tempeh',
    [['Tempeh', 150, 'P'], ['Camote cocido', 200, 'C'], ['Brócoli', 120, 'V'], ['Aceite de oliva', 5, 'F']],
    ['Rebana el tempeh y marínalo 5 minutos con salsa de soya y ajo.', 'Dóralo a la plancha con el aceite, 3 minutos por lado.', 'Sirve con el camote y el brócoli al vapor.']),
  RC('l_seitan', 'Fajitas de seitán', 'ld', 15, 'Seitan|Fajita',
    [['Seitán', 180, 'P'], ['Pimiento morrón', 100, 'V'], ['Cebolla', 60, 'V'], ['Tortilla de maíz', 90, 'C'], ['Guacamole', 50, 'F'], ['Frijoles de la olla', 100, 'C'], ['Aceite vegetal', 5, 'F']],
    ['Corta el seitán, el pimiento y la cebolla en tiras.', 'Saltea todo con el aceite a fuego alto 6 minutos.', 'Sirve con las tortillas calientes, el guacamole y los frijoles.']),
  RC('l_enchiladas_veg', 'Enchiladas verdes de panela', 'ld', 20, 'Enchilada',
    [['Tortilla de maíz', 90, 'C'], ['Queso panela', 110, 'P'], ['Salsa verde', 180, 'X'], ['Crema ácida', 15, 'F'], ['Cebolla', 15, 'V'], ['Lechuga', 40, 'V'], ['Frijoles negros cocidos', 120, 'C']],
    ['Calienta la salsa verde y las tortillas.', 'Rellena las tortillas con el queso en tiras, enróllalas y báñalas con la salsa.', 'Sirve con la crema, la cebolla, la lechuga y los frijoles.']),
  RC('l_chili_veg', 'Chili de frijol y soya', 'ld', 25, 'Chili con carne',
    [['Soya texturizada (hidratada)', 150, 'P'], ['Frijoles pintos cocidos', 150, 'C'], ['Jitomate', 200, 'V'], ['Cebolla', 40, 'V'], ['Pimiento morrón', 50, 'V'], ['Arroz blanco cocido', 100, 'C'], ['Aguacate', 40, 'F']],
    ['Sofríe la cebolla y el pimiento picados; agrega la soya y dórala.', 'Agrega el jitomate molido, los frijoles, comino y chile en polvo; cocina 15 minutos.', 'Sirve con el arroz y el aguacate.']),
  RC('l_pasta_lenteja', 'Pasta con lentejas y jitomate', 'ld', 20, 'Pasta e fagioli|Pasta',
    [['Pasta integral cocida', 200, 'C'], ['Lenteja roja cocida', 200, 'P'], ['Jitomate', 200, 'V'], ['Espinaca', 60, 'V'], ['Aceite de oliva', 8, 'F']],
    ['Sofríe ajo con el aceite y agrega el jitomate molido; cocina 8 minutos.', 'Agrega las lentejas y la espinaca; cocina 5 minutos más.', 'Mezcla con la pasta caliente.']),
  RC('l_rajas', 'Rajas con elote y panela', 'ld', 20, 'Rajas con crema|Poblano',
    [['Chile poblano', 150, 'V'], ['Elote (granos)', 80, 'C'], ['Media crema', 30, 'F'], ['Queso panela', 110, 'P'], ['Cebolla', 40, 'V'], ['Tortilla de maíz', 90, 'C'], ['Frijoles negros cocidos', 100, 'C']],
    ['Asa los chiles, pélalos y córtalos en rajas.', 'Sofríe la cebolla, agrega las rajas, el elote y la crema; cocina 5 minutos.', 'Agrega el queso en cubos y sirve con las tortillas y los frijoles.']),
  RC('d_griega', 'Ensalada griega con garbanzos y huevo', 'ld', 12, 'Greek salad',
    [['Huevo cocido', 100, 'F'], ['Garbanzos cocidos', 150, 'C'], ['Queso feta', 40, 'F'], ['Pepino', 100, 'V'], ['Jitomate', 120, 'V'], ['Cebolla morada', 20, 'V'], ['Yogur griego natural', 150, 'P']],
    ['Corta el pepino, el jitomate y la cebolla; mezcla con los garbanzos.', 'Agrega el queso feta y los huevos cocidos en cuartos.', 'Adereza con el yogur griego, limón, orégano y sal.']),

  // ——— Colaciones ———
  RC('s_yogur', 'Yogur griego con fresas y nuez', 's', 3, 'Yogurt',
    [['Yogur griego natural', 200, 'P'], ['Fresa', 120, 'C'], ['Nueces', 12, 'F'], ['Miel de abeja', 7, 'C']],
    ['Sirve el yogur en un tazón.', 'Agrega las fresas, las nueces y la miel.']),
  RC('s_licuado', 'Licuado de proteína con plátano', 's', 3, 'Milkshake|Smoothie',
    [['Leche descremada', 250, 'X'], ['Proteína whey en polvo', 30, 'P'], ['Plátano', 100, 'C'], ['Crema de cacahuate', 8, 'F']],
    ['Pon todos los ingredientes en la licuadora con hielo.', 'Licúa 30 segundos y sirve de inmediato.']),
  RC('s_licuado_veg', 'Licuado vegano de proteína y frutos rojos', 's', 3, 'Smoothie',
    [['Leche de soya sin azúcar', 300, 'X'], ['Proteína vegana (chícharo)', 30, 'P'], ['Frutos rojos mix', 120, 'C'], ['Plátano', 60, 'C'], ['Almendras', 10, 'F']],
    ['Pon todos los ingredientes en la licuadora con hielo.', 'Licúa 30 segundos y sirve de inmediato.']),
  RC('s_edamame', 'Edamame con mandarina', 's', 5, 'Edamame',
    [['Edamame cocido', 150, 'P'], ['Mandarina', 150, 'C']],
    ['Calienta el edamame y agrégale sal de grano.', 'Acompaña con la mandarina.']),
  RC('s_hummus', 'Hummus con verduras y pan pita', 's', 5, 'Hummus',
    [['Hummus', 80, 'F'], ['Zanahoria', 120, 'V'], ['Pepino', 80, 'V'], ['Pan pita', 60, 'C'], ['Edamame cocido', 80, 'P']],
    ['Corta la zanahoria y el pepino en bastones.', 'Sirve con el hummus, el pan pita y el edamame.']),
  RC('s_cottage', 'Cottage con piña y almendras', 's', 3, 'Cottage cheese',
    [['Queso cottage', 200, 'P'], ['Piña', 150, 'C'], ['Almendras', 10, 'F']],
    ['Sirve el queso cottage con la piña en cubos.', 'Agrega las almendras.']),
  RC('s_sandwich', 'Medio sándwich de pavo y panela', 's', 5, 'Sandwich',
    [['Pan integral', 28, 'C'], ['Pechuga de pavo ahumada', 60, 'P'], ['Queso panela', 30, 'P'], ['Jitomate', 30, 'V'], ['Lechuga', 15, 'V'], ['Aguacate', 20, 'F']],
    ['Tuesta el pan y unta el aguacate.', 'Arma con el pavo, el queso, el jitomate y la lechuga.']),
  RC('s_atun', 'Atún con galletas saladas', 's', 5, 'Tuna salad',
    [['Atún en agua (drenado)', 100, 'P'], ['Galletas saladas', 25, 'C'], ['Aguacate', 30, 'F'], ['Jitomate', 50, 'V']],
    ['Mezcla el atún con el jitomate picado, limón y sal.', 'Sirve con las galletas y el aguacate.']),
  RC('s_huevos', 'Huevos cocidos con manzana', 's', 12, 'Boiled egg',
    [['Huevo cocido', 100, 'F'], ['Clara de huevo', 66, 'P'], ['Manzana', 180, 'C']],
    ['Cuece los huevos 10 minutos en agua hirviendo; pélalos.', 'Acompaña con la manzana.']),
  RC('s_jicama', 'Jícama y pepino con cacahuates', 's', 5, 'Crudités|Jícama',
    [['Jícama', 200, 'C'], ['Pepino', 150, 'V'], ['Cacahuates', 20, 'F'], ['Edamame cocido', 80, 'P']],
    ['Corta la jícama y el pepino en bastones; agrega limón, sal y chile en polvo.', 'Acompaña con los cacahuates y el edamame.']),
  RC('s_quesadilla', 'Quesadilla de panela', 's', 5, 'Quesadilla',
    [['Tortilla de maíz', 60, 'C'], ['Queso panela', 60, 'P'], ['Salsa verde', 30, 'X']],
    ['Rellena las tortillas con el queso y dóralas en el comal.', 'Sirve con la salsa.']),
  RC('s_soya', 'Yogur de soya con proteína, amaranto y fresas', 's', 3, 'Yogurt',
    [['Yogur de soya', 200, 'X'], ['Proteína vegana (chícharo)', 20, 'P'], ['Amaranto reventado', 20, 'C'], ['Fresa', 100, 'C'], ['Nueces', 10, 'F']],
    ['Mezcla el yogur de soya con la proteína.', 'Agrega las fresas, el amaranto y las nueces.']),
  RC('s_pavo_fruta', 'Rollitos de pavo con queso y uvas', 's', 3, 'Lunch meat|Charcuterie',
    [['Pechuga de pavo ahumada', 80, 'P'], ['Queso panela', 30, 'P'], ['Uvas', 120, 'C'], ['Almendras', 10, 'F']],
    ['Enrolla el pavo con tiras de queso.', 'Acompaña con las uvas y las almendras.']),
];

// ---------- Alimentos, banderas y filtros ----------
let _rcFoods = null;
function rcFood(name) {
  if (!_rcFoods) { _rcFoods = {}; (typeof LOCAL_FOODS !== 'undefined' ? LOCAL_FOODS : []).forEach(f => { _rcFoods[f.n] = f; }); }
  return _rcFoods[name] || null;
}
function rcById(id) { return RC_RECIPES.find(r => r.id === id) || null; }
const RC_RE = {
  pork: /cerdo|tocino(?! de pavo)|jam[oó]n de cerdo|jam[oó]n serrano|chorizo(?! de (soya|pavo))|longaniza|carnitas|chuleta|pastor|chicharr|panceta|salami|mortadela|pepperoni(?! de pavo)|chistorra|moronga|puerco/i,
  gluten: /^pan\b|bolillo|pasta|tortilla de harina|tortilla integral|avena|granola|galletas|seit[aá]n|bagel|cusc[uú]s|bulgur/i,
  nuts: /almendra|nuez|nueces|cacahuate|pistache|avellana|macadamia|pi[nñ][oó]n|granola|frutos secos/i,
};
function rcFlags(rc) {
  if (rc._fl) return rc._fl;
  const fl = { meat: false, fish: false, dairy: false, egg: false, gluten: false, nuts: false, pork: false, honey: false, powder: false, vpowder: false };
  rc.ing.forEach(([n]) => {
    const f = rcFood(n), g = f ? f.g : '';
    if (g === 'carne') fl.meat = true;
    if (g === 'pescado') fl.fish = true;
    if (g === 'lacteo' || /whey|case[ií]na/i.test(n)) fl.dairy = true;
    if (g === 'huevo' || n === 'Mayonesa') fl.egg = true;
    if (RC_RE.gluten.test(n)) fl.gluten = true;
    if (RC_RE.nuts.test(n)) fl.nuts = true;
    if (g === 'carne' && RC_RE.pork.test(n)) fl.pork = true;
    if (n === 'Miel de abeja') fl.honey = true;
    if (/^Proteína (whey|vegana|de caseína)/.test(n)) fl.powder = true;
    if (/^Proteína vegana/.test(n)) fl.vpowder = true;
  });
  return (rc._fl = fl);
}
const RC_DIETS = [['omni', 'Como de todo'], ['pesc', 'Sin carne, sí pescado'], ['veg', 'Vegetariana'], ['vegan', 'Vegana']];
const RC_AVOID = [['dairy', 'Lácteos'], ['gluten', 'Gluten'], ['egg', 'Huevo'], ['fish', 'Pescado y mariscos'], ['nuts', 'Frutos secos'], ['pork', 'Cerdo']];
const RC_DEF = { diet: 'omni', avoid: [], style: 'mine', meals: 4, time: 'any', powder: true, no: [] };
function rcPrefs() { const p = Object.assign({}, RC_DEF, S.get('meal_prefs', null) || {}); p.avoid = Array.isArray(p.avoid) ? p.avoid : []; p.no = Array.isArray(p.no) ? p.no : []; if (![3, 4, 5].includes(+p.meals)) p.meals = 4; p.meals = +p.meals; p.powder = p.powder !== false; return p; }
function rcAllowed(rc, p) {
  const fl = rcFlags(rc);
  if (p.diet === 'pesc' && fl.meat) return false;
  if ((p.diet === 'veg' || p.diet === 'vegan') && (fl.meat || fl.fish)) return false;
  if (p.diet === 'vegan' && (fl.dairy || fl.egg || fl.honey)) return false;
  if ((p.avoid || []).some(a => fl[a])) return false;
  if (fl.powder && p.powder === false) return false;
  // la proteína vegetal en polvo solo se propone a quien no toma la de leche
  if (fl.vpowder && p.diet !== 'vegan' && !(p.avoid || []).includes('dairy')) return false;
  if (p.time === 'quick' && rc.min > 15) return false;
  if ((p.no || []).includes(rc.id)) return false;
  return true;
}

// ---------- Metas del día y de cada comida ----------
// El estilo «menos carbohidratos» conserva calorías y proteína: baja los carbohidratos a 25 % de las calorías
// y pasa el resto a grasa. Con cualquier estilo, lo que más pesa en el resultado son las calorías y la proteína.
function rcDayTargets(p) {
  const t = Object.assign({}, fitGoalInfo().t);
  if (p && p.style === 'lowcarb') {
    const c = Math.min(t.carbs, Math.round(t.kcal * 0.25 / 4));
    t.fat = Math.max(t.fat, Math.round((t.kcal - t.protein * 4 - c * 4) / 9)); t.carbs = c;
  }
  return t;
}
const RC_LETTER = { breakfast: 'b', lunch: 'l', dinner: 'd', snack: 's' };
// Qué comidas lleva el día y qué parte de la meta le toca a cada una (parte del reparto que ya eligió el usuario)
function rcSlots(p) {
  const sp = fitMealSplit(), n = (p && p.meals) || 4, main = (sp.breakfast + sp.lunch + sp.dinner) || 1;
  let sh;
  if (n === 3) sh = [['breakfast', sp.breakfast / main], ['lunch', sp.lunch / main], ['dinner', sp.dinner / main]];
  else if (n === 5) { const sn = Math.max(sp.snack, 20), m = (100 - sn) / main / 100; sh = [['breakfast', sp.breakfast * m], ['snack', sn / 200], ['lunch', sp.lunch * m], ['snack2', sn / 200], ['dinner', sp.dinner * m]]; }
  else sh = [['breakfast', sp.breakfast / 100], ['lunch', sp.lunch / 100], ['dinner', sp.dinner / 100], ['snack', sp.snack / 100]];
  return sh.filter(x => x[1] > 0.02).map(([key, share]) => ({ key, meal: key === 'snack2' ? 'snack' : key, share }));
}
function rcPart(T, share) { return { kcal: Math.round(T.kcal * share), protein: Math.round(T.protein * share), carbs: Math.round(T.carbs * share), fat: Math.round(T.fat * share) }; }
function rcSlotName(key) { const m = MEALS.find(x => x.id === (key === 'snack2' ? 'snack' : key)); return m ? m.name : key; }

// ---------- Ajuste de cantidades ----------
function rcVec(f, g) { const k = g / 100; return [(f.p || 0) * k, (f.c || 0) * k, (f.f || 0) * k, (f.k || 0) * k]; }
const RC_W = [16 * 1.6, 16, 81];   // el error se mide en calorías; la proteína pesa más
function rcScale(rc, T, o) {
  const lowc = !!(o && o.lowc);
  const lo = { P: 0.45, C: lowc ? 0 : 0.25, F: 0.25 }, hi = { P: 2.6, C: 2.8, F: 2.6 }, tg = [T.protein, T.carbs, T.fat];
  const it = rc.ing.map(([n, g, role]) => ({ n, f: rcFood(n) || {}, g0: g, g, role, u: RC_UNIT[n] || null, un: 0 }));
  const pass = free => {
    const fixed = [0, 0, 0], grp = {};
    it.forEach(x => {
      const sc = free(x) && lo[x.role] != null, v = rcVec(x.f, sc ? x.g0 : x.g);
      if (sc) { const G = grp[x.role] || (grp[x.role] = { role: x.role, v: [0, 0, 0], items: [] }); G.v[0] += v[0]; G.v[1] += v[1]; G.v[2] += v[2]; G.items.push(x); }
      else { fixed[0] += v[0]; fixed[1] += v[1]; fixed[2] += v[2]; }
    });
    const gs = Object.values(grp), s = gs.map(() => 1);
    for (let k = 0; k < 60; k++) gs.forEach((G, r) => {
      let num = 0, den = 0;
      for (let m = 0; m < 3; m++) { let rest = tg[m] - fixed[m]; gs.forEach((H, q) => { if (q !== r) rest -= s[q] * H.v[m]; }); num += RC_W[m] * G.v[m] * rest; den += RC_W[m] * G.v[m] * G.v[m]; }
      if (den > 0) s[r] = Math.min(hi[G.role], Math.max(lo[G.role], num / den));
    });
    gs.forEach((G, r) => G.items.forEach(x => { x.g = x.g0 * s[r]; }));
  };
  pass(() => true);                                   // 1) todo lo ajustable
  it.forEach(x => {                                   // 2) lo que va por pieza, a piezas
    if (!x.u) return;
    const st = x.u[3] ? 0.5 : 1; let n = Math.round(x.g / x.u[0] / st) * st;
    if (n < st && !(lowc && x.role === 'C')) n = st;
    x.un = n; x.g = n * x.u[0];
  });
  pass(x => !x.u);                                    // 3) el resto se reajusta alrededor de las piezas
  it.forEach(x => { if (x.u) return; const st = x.g0 < 20 ? 1 : 5; let g = Math.round(x.g / st) * st; if (g < st && !(lowc && x.role === 'C')) g = st; x.g = g; });
  const tot = [0, 0, 0, 0];
  it.forEach(x => { const v = rcVec(x.f, x.g); for (let m = 0; m < 4; m++) tot[m] += v[m]; });
  const r = { rid: rc.id, g: it.map(x => Math.round(x.g * 10) / 10), kcal: Math.round(tot[3]), protein: Math.round(tot[0]), carbs: Math.round(tot[1]), fat: Math.round(tot[2]) };
  const rel = (a, b) => Math.abs(a - b) / Math.max(b, 8);
  r.score = rel(r.kcal, T.kcal) * 100 + rel(r.protein, T.protein) * 70 + rel(r.carbs, T.carbs) * 20 + rel(r.fat, T.fat) * 20;
  return r;
}
function rcOpts(p) { return { lowc: !!(p && p.style === 'lowcarb') }; }
// Ingredientes con su cantidad final, para mostrar, registrar o sumar a la lista de compras
function rcItems(rc, grams) {
  return rc.ing.map(([n, g0, role], i) => {
    const g = grams && grams[i] != null ? grams[i] : g0, u = RC_UNIT[n] || null;
    return { n, role, g, f: rcFood(n), u, un: u ? Math.round(g / u[0] * 2) / 2 : 0 };
  }).filter(x => x.g > 0);
}
function rcQty(n) { const w = Math.floor(n), h = n - w >= 0.5; return (w ? String(w) : '') + (h ? '½' : '') || '0'; }
function rcWord(w) { const o = t(w); return String(o || w).toLowerCase(); }
function rcAmount(x) {
  const g = `${Math.round(x.g)} g`;
  return x.u ? `${rcQty(x.un)} ${rcWord(x.un === 1 || x.un === 0.5 ? x.u[1] : x.u[2])} · ${g}` : g;
}

// ---------- Plan de la semana ----------
function rcRng(seed) { let a = (seed >>> 0) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
function rcFam(rc) {
  const p = rc.ing.find(x => x[2] === 'P'), n = p ? p[0] : '', f = rcFood(n), g = f ? f.g : '';
  if (/pollo|pavo/i.test(n)) return 'ave'; if (g === 'carne') return /cerdo/i.test(n) ? 'cerdo' : 'res'; if (g === 'pescado') return 'mar';
  if (g === 'huevo') return 'huevo'; if (g === 'lacteo') return 'lacteo'; return 'veg';
}
function rcCands(slot, p, T) {
  const L = RC_LETTER[slot.meal], tg = rcPart(T, slot.share), o = rcOpts(p);
  return RC_RECIPES.filter(r => r.meals.includes(L) && rcAllowed(r, p)).map(r => ({ r, score: rcScale(r, tg, o).score }));
}
function rcDateAdd(dk, n) { const d = new Date(dk + 'T00:00:00'); d.setDate(d.getDate() + n); return keyDate(d); }
function rcBuildPlan(p, start, nDays, seed) {
  p = p || rcPrefs(); start = start || keyDate(); nDays = nDays || 7;
  const rnd = rcRng(seed == null ? Date.now() : seed), T = rcDayTargets(p), slots = rcSlots(p), o = rcOpts(p);
  const base = {}; slots.forEach(s => { base[s.key] = rcCands(s, p, T); });
  const days = {}, used = {}; let prev = {};
  for (let d = 0; d < nDays; d++) {
    const dk = rcDateAdd(start, d), day = {}, today = {}, fam = {}; let owe = [0, 0, 0, 0];
    slots.forEach(s => {
      const list = base[s.key]; if (!list.length) return;
      let best = null, bv = 1e9;
      list.forEach(c => {
        const v = c.score + (used[c.r.id] || 0) * 14 + (prev[s.key] === c.r.id ? 60 : 0) + (Object.values(prev).includes(c.r.id) ? 20 : 0) + (today[c.r.id] ? 300 : 0) + (fam[rcFam(c.r)] ? 6 : 0) + rnd() * 9;
        if (v < bv) { bv = v; best = c; }
      });
      // Lo que faltó o sobró en las comidas anteriores del día se compensa en esta (hasta 20 %)
      const b = rcPart(T, s.share), adj = (x, w) => Math.round(Math.min(x * 1.2, Math.max(x * 0.8, x + w)));
      const tg = { kcal: adj(b.kcal, owe[3]), protein: adj(b.protein, owe[0]), carbs: adj(b.carbs, owe[1]), fat: adj(b.fat, owe[2]) };
      const sc = rcScale(best.r, tg, o);
      owe = [owe[0] + b.protein - sc.protein, owe[1] + b.carbs - sc.carbs, owe[2] + b.fat - sc.fat, owe[3] + b.kcal - sc.kcal];
      day[s.key] = { r: sc.rid, g: sc.g, k: sc.kcal, p: sc.protein, c: sc.carbs, f: sc.fat };
      used[best.r.id] = (used[best.r.id] || 0) + 1; today[best.r.id] = 1; fam[rcFam(best.r)] = 1;
    });
    days[dk] = day; prev = {}; Object.keys(day).forEach(k => { prev[k] = day[k].r; });
  }
  return { v: 1, start, made: Date.now(), t: T, n: slots.length, days };
}
function rcPlan() { const pl = S.get('meal_plan', null); return pl && pl.v === 1 && pl.days ? pl : null; }
function rcSavePlan(pl) { S.set('meal_plan', pl); }
// Quitar el plan: se borra el plan (y su lista de compras); tus opciones y lo ya registrado en el diario se quedan.
function rcClearPlan() { S.del('meal_plan'); Object.keys(_rcSeen).forEach(k => { delete _rcSeen[k]; }); }
function rcAskRemove() {
  if (!rcPlan()) return false;
  if (!confirm(t('¿Quitar tu plan de alimentación? Lo que ya registraste en Comida se queda.'))) return false;
  rcClearPlan(); try { closeSheet(); } catch (e) {} rcRefresh(); showToast(t('Plan de alimentación quitado')); return true;
}
function rcPlanEnd(pl) { const ks = Object.keys(pl.days).sort(); return ks[ks.length - 1]; }
function rcPlanLive(pl) { return !!pl && rcPlanEnd(pl) >= keyDate(); }
function rcDayTotal(day) { const t = { kcal: 0, protein: 0, carbs: 0, fat: 0 }; Object.values(day || {}).forEach(e => { t.kcal += e.k; t.protein += e.p; t.carbs += e.c; t.fat += e.f; }); return t; }
function rcSlotOrder(day) { const ord = ['breakfast', 'snack', 'lunch', 'snack2', 'dinner'], ks = Object.keys(day || {}); if (!ks.includes('snack2')) return ['breakfast', 'lunch', 'dinner', 'snack'].filter(k => ks.includes(k)); return ord.filter(k => ks.includes(k)); }
// Poner una receta concreta en una comida del plan, ajustada a lo que le toca a esa comida
function rcSet(dk, key, rid) {
  const pl = rcPlan(), p = rcPrefs(), rc = rcById(rid); if (!pl || !pl.days[dk] || !rc) return false;
  const s = rcSlots(p).find(x => x.key === key); if (!s) return false;
  const sc = rcScale(rc, rcPart(pl.t || rcDayTargets(p), s.share), rcOpts(p));
  pl.days[dk][key] = { r: rid, g: sc.g, k: sc.kcal, p: sc.protein, c: sc.carbs, f: sc.fat };
  rcSavePlan(pl); return true;
}
// Otra receta para esa comida: la que mejor ajusta de las que no están ya ese día ni se acaban de mostrar
const _rcSeen = {};
function rcSwap(dk, key) {
  const pl = rcPlan(), p = rcPrefs(); if (!pl || !pl.days[dk]) return null;
  const s = rcSlots(p).find(x => x.key === key); if (!s) return null;
  const cur = pl.days[dk][key] ? pl.days[dk][key].r : null, inDay = Object.keys(pl.days[dk]).filter(k => k !== key).map(k => pl.days[dk][k].r);
  const id = dk + key, seen = _rcSeen[id] || (_rcSeen[id] = []); if (cur && !seen.includes(cur)) seen.push(cur);
  let list = rcCands(s, p, pl.t || rcDayTargets(p)).filter(c => !inDay.includes(c.r.id));
  let left = list.filter(c => !seen.includes(c.r.id));
  if (!left.length) { seen.length = 0; if (cur) seen.push(cur); left = list.filter(c => c.r.id !== cur); }
  if (!left.length) return null;
  left.sort((a, b) => a.score - b.score);
  rcSet(dk, key, left[0].r.id); return left[0].r.id;
}
// Registrar la comida del plan en el diario de comida de ese día
function rcLog(dk, meal, rc, grams, key) {
  const log = mealLog(), day = log[dk] || (log[dk] = {}), dst = day[meal] || (day[meal] = []), now = Date.now();
  rcItems(rc, grams).forEach(x => {
    if (!x.f) return;
    const it = fitLocalItem(x.f);
    dst.push({ food_id: it.id, name: it.name, brand: '', image: '', per100g: it.per100g, grams: Math.round(x.g), source: 'recipe', recipe_id: rc.id, barcode: null, ts: now });
  });
  saveMealLog(log);
  const pl = rcPlan(); if (pl && key && pl.days[dk] && pl.days[dk][key]) { pl.days[dk][key].done = 1; rcSavePlan(pl); }
}
// Lista de compras: lo que falta por preparar desde hoy. Lo que la receta pide ya cocido se anota como se compra (crudo).
const RC_BUY = { 'Pechuga de pollo (cocida)': ['Pechuga de pollo (cruda)', 1.35], 'Arroz blanco cocido': ['Arroz blanco crudo', 0.36], 'Pasta integral cocida': ['Pasta cruda', 0.36], 'Pasta cocida': ['Pasta cruda', 0.43] };
function rcShopping(pl, from) {
  const sum = {}; from = from || keyDate();
  Object.keys(pl.days).sort().forEach(dk => { if (dk < from) return; Object.values(pl.days[dk]).forEach(e => { if (e.done) return; const rc = rcById(e.r); if (!rc) return; rcItems(rc, e.g).forEach(x => { const b = RC_BUY[x.n]; if (b) sum[b[0]] = (sum[b[0]] || 0) + x.g * b[1]; else sum[x.n] = (sum[x.n] || 0) + x.g; }); }); });
  const ORD = ['carne', 'pescado', 'huevo', 'lacteo', 'protveg', 'legumbre', 'cereal', 'verdura', 'fruta', 'frutoseco', 'grasa', 'platillo', 'dulce', 'bebida'];
  return Object.keys(sum).map(n => { const f = rcFood(n) || {}, u = RC_UNIT[n] || null; return { n, g: Math.max(5, Math.round(sum[n] / 5) * 5), grp: f.g || 'otros', un: u ? Math.ceil(sum[n] / u[0]) : 0, u }; })
    .sort((a, b) => (ORD.indexOf(a.grp) - ORD.indexOf(b.grp)) || a.n.localeCompare(b.n));
}

// ---------- Fotos (ilustrativas, de Wikipedia) ----------
const RC_PH_API = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=500&pilimit=50';
// La caché anterior (rc_ph) guardó como «sin foto» casi todo cuando Wikimedia movió sus miniaturas de servidor; por eso la clave es nueva.
const RC_PH_KEY = 'rc_ph2';
// Solo se aceptan fotos servidas por Wikimedia (upload., thumb. o el servidor que usen), siempre por https.
function rcPhOk(u) { try { const x = new URL(u); return x.protocol === 'https:' && /(^|\.)wikimedia\.org$/.test(x.hostname); } catch (e) { return false; } }
function rcPhotosOn() { return !S.get('rc_photos_off', false); }
function rcPhotoOf(rc) {
  if (!rcPhotosOn()) return null;
  const c = S.get(RC_PH_KEY, {}) || {};
  for (const ti of rc.ph.split('|')) { const e = c[ti]; if (e && e.u) return e; }
  return null;
}
let _rcPhBusy = null;
function rcPhotoLoad() {
  if (!rcPhotosOn()) return Promise.resolve(false);
  if (_rcPhBusy) return _rcPhBusy;
  try { if (localStorage.getItem('rc_ph') !== null) S.del('rc_ph'); } catch (e) {}
  const c = S.get(RC_PH_KEY, {}) || {}, now = Date.now(), need = [];
  RC_RECIPES.forEach(r => r.ph.split('|').forEach(ti => { const e = c[ti]; if ((!e || now - e.t > (e.u ? 30 : 7) * 864e5) && !need.includes(ti)) need.push(ti); }));
  if (!need.length) return Promise.resolve(false);
  _rcPhBusy = (async () => {
    let any = false;
    for (let i = 0; i < need.length; i += 50) {
      const part = need.slice(i, i + 50);
      try {
        const res = await fetch(RC_PH_API + '&titles=' + encodeURIComponent(part.join('|')));
        if (!res.ok) continue;
        const q = (await res.json()).query || {}, mv = {}, by = {};
        (q.normalized || []).concat(q.redirects || []).forEach(x => { mv[x.from] = x.to; });
        Object.values(q.pages || {}).forEach(pg => { by[pg.title] = pg; });
        part.forEach(ti => {
          let cur = ti; for (let k = 0; k < 4 && mv[cur]; k++) cur = mv[cur];
          const pg = by[cur], th = pg && pg.thumbnail && rcPhOk(pg.thumbnail.source || '') ? pg.thumbnail.source : '';
          c[ti] = { u: th, f: th ? (pg.pageimage || '') : '', t: now };
        });
        any = true;
      } catch (e) {}
    }
    if (any) S.set(RC_PH_KEY, c);
    return any;
  })();
  _rcPhBusy.then(() => { _rcPhBusy = null; }, () => { _rcPhBusy = null; });
  return _rcPhBusy;
}
const RC_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/></svg>';
function rcImg(e) { return `<img src="${escapeHtml(e.u)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('empty');this.remove()">`; }
function rcPh(rc, cls) { const e = rcPhotoOf(rc); return `<div class="rc-ph${cls ? ' ' + cls : ''}${e ? '' : ' empty'}" data-rc-ph="${rc.id}">${RC_ICON}${e ? rcImg(e) : ''}</div>`; }
function rcPhFill() {
  rcPhotoLoad().then(ch => {
    if (!ch) return;
    document.querySelectorAll('[data-rc-ph]').forEach(el => { if (el.querySelector('img')) return; const rc = rcById(el.dataset.rcPh), e = rc && rcPhotoOf(rc); if (e) { el.classList.remove('empty'); el.insertAdjacentHTML('beforeend', rcImg(e)); } });
    const cr = document.getElementById('rc-credit'); if (cr && cr.dataset.rid) { const rc = rcById(cr.dataset.rid); if (rc) cr.innerHTML = rcCredit(rc); }
  });
}
function rcCredit(rc) { const e = rcPhotoOf(rc); return e && e.f ? `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(e.f)}" target="_blank" rel="noopener"><span>Foto ilustrativa</span> · <span translate="no">Wikimedia Commons</span></a>` : ''; }

// ---------- Pantallas ----------
function rcNum(n) { return Math.round(n).toLocaleString(_loc()); }
function rcMac(e, cls) { return `<span class="rc-mac${cls ? ' ' + cls : ''}" translate="no"><b>${rcNum(e.kcal != null ? e.kcal : e.k)}</b> kcal · P ${rcNum(e.protein != null ? e.protein : e.p)} · C ${rcNum(e.carbs != null ? e.carbs : e.c)} · G ${rcNum(e.fat != null ? e.fat : e.f)}</span>`; }
function rcDayLabel(dk) {
  const d = new Date(dk + 'T00:00:00'), td = keyDate();
  if (dk === td) return t('Hoy'); if (dk === rcDateAdd(td, 1)) return t('Mañana');
  return `${_dn(['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'])[d.getDay()]} ${d.getDate()}`;
}
function rcSaveLabel(txt) { const b = document.getElementById('sheet-save'); if (b) { b.textContent = t(txt); b.disabled = false; } }

// Tarjeta en la pestaña Comida
function rcRenderCard() {
  const el = document.getElementById('rc-card'); if (!el) return;
  const pl = rcPlan(), dk = typeof foodViewDate !== 'undefined' ? foodViewDate : keyDate(), day = pl && pl.days[dk];
  if (!day) {
    const live = rcPlanLive(pl), txt = live ? 'Tu plan no cubre este día.' : pl ? 'Tu plan de la semana ya terminó.' : 'Recetas a la medida de tus macros, repartidas entre tus comidas.';
    el.innerHTML = `<div class="rc-card"><div class="rc-card-h"><b>Plan de alimentación</b>${pl ? '<span class="food-inline-link" id="rc-del2">Quitar plan</span>' : ''}</div>
      <div class="rc-card-s">${txt}</div>
      <div class="rc-card-b"><button class="btn-primary" id="rc-new">${live ? 'Ver mi plan' : pl ? 'Hacer plan nuevo' : 'Crear mi plan'}</button><button class="btn-secondary" id="rc-browse">Ver recetas</button></div></div>`;
    document.getElementById('rc-new').addEventListener('click', () => live ? rcOpenPlan() : rcOpenPrefs());
    document.getElementById('rc-browse').addEventListener('click', () => rcOpenBrowse());
    const d2 = document.getElementById('rc-del2'); if (d2) d2.addEventListener('click', () => rcAskRemove());
    return;
  }
  const tot = rcDayTotal(day);
  el.innerHTML = `<div class="rc-card"><div class="rc-card-h"><b>Plan de alimentación</b><span class="food-inline-link" id="rc-week">Ver semana ›</span></div>
    <div class="rc-card-s">${rcMac(tot)}</div>
    ${rcSlotOrder(day).map(k => { const e = day[k], rc = rcById(e.r); if (!rc) return ''; return `<button class="rc-row${e.done ? ' done' : ''}" data-rc-open="${k}">${rcPh(rc)}<span class="rc-row-t"><small>${escapeHtml(t(rcSlotName(k)))}${e.done ? ` · <i>${escapeHtml(t('Registrada'))}</i>` : ''}</small><b>${escapeHtml(t(rc.n))}</b>${rcMac(e)}</span></button>`; }).join('')}</div>`;
  document.getElementById('rc-week').addEventListener('click', () => rcOpenPlan(dk));
  el.querySelectorAll('[data-rc-open]').forEach(b => b.addEventListener('click', () => rcOpenRecipe({ dk, key: b.dataset.rcOpen, back: 'card' })));
  rcPhFill();
}
function rcRefresh() { try { renderComida(); } catch (e) { try { rcRenderCard(); } catch (x) {} } }

// Preguntas para armar el plan
function rcOpenPrefs() {
  const p = rcPrefs(), chips = (id, list, cur, multi) => `<div class="pl-chips wrap" data-rc-g="${id}"${multi ? ' data-multi="1"' : ''}>${list.map(([v, l]) => `<button type="button" data-v="${v}" class="${(multi ? cur.includes(v) : cur === v) ? 'on' : ''}">${escapeHtml(t(l))}</button>`).join('')}</div>`;
  openSheet(t('Tu plan de alimentación'), `<div class="rc-q">
    <div class="rc-sec">¿Cómo comes?</div>${chips('diet', RC_DIETS, p.diet)}
    <div class="rc-sec">¿Algo que evites?</div>${chips('avoid', RC_AVOID, p.avoid, true)}
    <div class="rc-sec">Comidas al día</div>${chips('meals', [['3', '3'], ['4', '4'], ['5', '5']], String(p.meals))}
    <div class="rc-sec">Reparto de macros</div>${chips('style', [['mine', 'Mis macros'], ['lowcarb', 'Menos carbohidratos']], p.style)}
    <div class="rc-sec">Tiempo para cocinar</div>${chips('time', [['any', 'El que haga falta'], ['quick', '15 minutos o menos']], p.time)}
    <div class="rc-sec">Proteína en polvo</div>${chips('powder', [['1', 'Sí la uso'], ['0', 'No la uso']], p.powder ? '1' : '0')}
    <div class="rc-prev" id="rc-prev"></div>
    <button class="btn-secondary" id="rc-split" style="margin-top:10px;">Cambiar el reparto entre comidas</button>
    <label class="rc-tog"><input type="checkbox" id="rc-photos" ${rcPhotosOn() ? 'checked' : ''}><span>Mostrar fotos (se cargan de Wikipedia)</span></label>
    <div class="auth-msg" id="rc-msg"></div></div>`, () => {
    const np = read(), T = rcDayTargets(np), slots = rcSlots(np), empty = slots.filter(s => !rcCands(s, np, T).length);
    if (empty.length) { const m = document.getElementById('rc-msg'); m.textContent = `${t('Con esas opciones no hay recetas para')}: ${empty.map(s => t(rcSlotName(s.key))).join(', ')}.`; return; }
    S.set('meal_prefs', np); S.set('rc_photos_off', !document.getElementById('rc-photos').checked);
    rcSavePlan(rcBuildPlan(np)); rcRefresh(); rcOpenPlan();
  });
  rcSaveLabel(rcPlan() ? 'Hacer plan nuevo' : 'Crear mi plan');
  const sb = document.getElementById('sheet-body');
  const read = () => { const g = id => sb.querySelector(`[data-rc-g="${id}"]`), one = id => { const b = g(id).querySelector('.on'); return b ? b.dataset.v : RC_DEF[id]; };
    return { diet: one('diet'), avoid: [...g('avoid').querySelectorAll('.on')].map(b => b.dataset.v), meals: +one('meals'), style: one('style'), time: one('time'), powder: one('powder') !== '0', no: p.no }; };
  const prev = () => {
    const np = read(), T = rcDayTargets(np), slots = rcSlots(np);
    document.getElementById('rc-prev').innerHTML = `<div class="rc-prev-h"><span>Tu meta del día</span>${rcMac(T)}</div>${slots.map(s => `<div class="rc-prev-r"><span>${escapeHtml(t(rcSlotName(s.key)))}</span>${rcMac(rcPart(T, s.share))}</div>`).join('')}
      <div class="rc-note">La proteína se reparte entre todas tus comidas, no en una sola.</div>`;
  };
  sb.querySelectorAll('[data-rc-g] button').forEach(b => b.addEventListener('click', () => {
    const g = b.parentElement; if (g.dataset.multi) b.classList.toggle('on'); else { g.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); }
    document.getElementById('rc-msg').textContent = ''; prev();
  }));
  document.getElementById('rc-split').addEventListener('click', () => { S.set('meal_prefs', read()); openMealSplit(() => rcOpenPrefs()); });
  prev();
}

// La semana
function rcOpenPlan(dk) {
  const pl = rcPlan(); if (!pl) return rcOpenPrefs();
  const ks = Object.keys(pl.days).sort(), td = keyDate(); dk = dk && pl.days[dk] ? dk : (pl.days[td] ? td : ks[0]);
  const day = pl.days[dk], tot = rcDayTotal(day), T = pl.t || rcDayTargets(rcPrefs());
  openSheet(t('Plan de alimentación'), `<div class="pl-chips rc-days">${ks.map(k => `<button type="button" data-rc-day="${k}" class="${k === dk ? 'on' : ''}">${escapeHtml(rcDayLabel(k))}</button>`).join('')}</div>
    <div class="rc-tot"><div><span>Este día</span>${rcMac(tot)}</div><div><span>Tu meta</span>${rcMac(T)}</div></div>
    ${rcSlotOrder(day).map(k => { const e = day[k], rc = rcById(e.r); if (!rc) return ''; return `<div class="rc-slot${e.done ? ' done' : ''}"><button class="rc-row" data-rc-open="${k}">${rcPh(rc)}<span class="rc-row-t"><small>${escapeHtml(t(rcSlotName(k)))} · <span translate="no">${rc.min} min</span>${e.done ? ` · <i>${escapeHtml(t('Registrada'))}</i>` : ''}</small><b>${escapeHtml(t(rc.n))}</b>${rcMac(e)}</span></button>
      <button class="rc-swap" data-rc-swap="${k}" aria-label="${escapeHtml(t('Cambiar receta'))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg></button></div>`; }).join('')}
    <div class="rc-acts"><button class="btn-secondary" id="rc-shop">Lista de compras</button><button class="btn-secondary" id="rc-all">Ver recetas</button></div>
    <div class="rc-acts"><button class="btn-secondary" id="rc-redo">Hacer plan nuevo</button><button class="btn-secondary rc-del" id="rc-del">Quitar plan</button></div>`);
  const sb = document.getElementById('sheet-body');
  sb.querySelectorAll('[data-rc-day]').forEach(b => b.addEventListener('click', () => rcOpenPlan(b.dataset.rcDay)));
  sb.querySelectorAll('[data-rc-open]').forEach(b => b.addEventListener('click', () => rcOpenRecipe({ dk, key: b.dataset.rcOpen, back: 'plan' })));
  sb.querySelectorAll('[data-rc-swap]').forEach(b => b.addEventListener('click', () => { if (rcSwap(dk, b.dataset.rcSwap)) { const y = sb.scrollTop; rcRefresh(); rcOpenPlan(dk); document.getElementById('sheet-body').scrollTop = y; } else showToast(t('No hay otra receta para esta comida con tus opciones.')); }));
  document.getElementById('rc-shop').addEventListener('click', () => rcOpenShop(dk));
  document.getElementById('rc-all').addEventListener('click', () => rcOpenBrowse(null, null, dk));
  document.getElementById('rc-redo').addEventListener('click', () => rcOpenPrefs());
  document.getElementById('rc-del').addEventListener('click', () => rcAskRemove());
  const on = sb.querySelector('.rc-days .on'); if (on && on.scrollIntoView) try { on.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {}
  rcPhFill();
}

// Una receta: del plan (dk + key) o suelta (rid + meal)
function rcOpenRecipe(ctx) {
  const pl = rcPlan(), p = rcPrefs(), fromPlan = !!(ctx.dk && ctx.key && pl && pl.days[ctx.dk] && pl.days[ctx.dk][ctx.key]);
  let rc, sc, tg, meal;
  if (fromPlan) {
    const e = pl.days[ctx.dk][ctx.key]; rc = rcById(e.r); meal = ctx.key === 'snack2' ? 'snack' : ctx.key;
    const s = rcSlots(p).find(x => x.key === ctx.key); tg = s ? rcPart(pl.t || rcDayTargets(p), s.share) : null;
    sc = { g: e.g, kcal: e.k, protein: e.p, carbs: e.c, fat: e.f };
  } else {
    rc = rcById(ctx.rid); meal = ctx.meal || 'lunch';
    const s = rcSlots(p).find(x => x.meal === meal) || { share: (fitMealSplit()[meal] || 25) / 100 }; tg = rcPart(rcDayTargets(p), s.share);
    sc = rc ? rcScale(rc, tg, rcOpts(p)) : null;
  }
  if (!rc) return;
  const items = rcItems(rc, sc.g), done = fromPlan && pl.days[ctx.dk][ctx.key].done, mealName = t(rcSlotName(meal));
  const back = () => { if (ctx.back === 'plan') rcOpenPlan(ctx.dk); else if (ctx.back === 'browse') rcOpenBrowse(ctx.meal, ctx.pick, ctx.dk); else closeSheet(); };
  openSheet(t(rc.n), `${rcPh(rc, 'hero')}<div class="rc-credit" id="rc-credit" data-rid="${rc.id}">${rcCredit(rc)}</div>
    <div class="rc-name">${escapeHtml(t(rc.n))}</div><div class="rc-meta"><span>${escapeHtml(mealName)}</span> · <span translate="no">${rc.min} min</span></div>
    <div class="rc-fit"><div><span>Esta receta</span>${rcMac(sc)}</div>${tg ? `<div><span>Meta de esta comida</span>${rcMac(tg)}</div>` : ''}</div>
    <div class="rc-sec">Ingredientes</div>
    <ul class="rc-ing">${items.map(x => `<li><span>${escapeHtml(t(x.n))}</span><b translate="no">${escapeHtml(rcAmount(x))}</b></li>`).join('')}</ul>
    <div class="rc-note">Las cantidades ya están ajustadas a lo que te toca en esta comida.</div>
    <div class="rc-sec">Preparación</div>
    <ol class="rc-steps">${rc.steps.map(s => `<li>${escapeHtml(t(s))}</li>`).join('')}</ol>
    <div class="rc-acts col">
      <button class="btn-primary" id="rc-log"${done ? ' disabled' : ''}>${done ? escapeHtml(t('Registrada')) : `${escapeHtml(t('Registrar en'))} ${escapeHtml(mealName)}`}</button>
      ${fromPlan ? '<button class="btn-secondary" id="rc-chg">Cambiar receta</button><button class="btn-secondary" id="rc-pick">Elegir otra de la lista</button>' : ''}
      ${ctx.pick ? '<button class="btn-secondary" id="rc-use">Usar en mi plan</button>' : ''}
      <button class="btn-secondary" id="rc-back">Volver</button>
      ${fromPlan ? '<button class="rc-link" id="rc-no">No me gusta: no volver a ponerla</button>' : ''}</div>`);
  const dkLog = fromPlan ? ctx.dk : (ctx.dk || (typeof foodViewDate !== 'undefined' ? foodViewDate : keyDate()));
  document.getElementById('rc-log').addEventListener('click', () => {
    rcLog(dkLog, meal, rc, sc.g, fromPlan ? ctx.key : null); rcRefresh();
    showToast(`${t('Registrada en')} ${mealName}`); back();
  });
  document.getElementById('rc-back').addEventListener('click', back);
  const chg = document.getElementById('rc-chg'); if (chg) chg.addEventListener('click', () => { if (rcSwap(ctx.dk, ctx.key)) { rcRefresh(); rcOpenRecipe(ctx); } else showToast(t('No hay otra receta para esta comida con tus opciones.')); });
  const pick = document.getElementById('rc-pick'); if (pick) pick.addEventListener('click', () => rcOpenBrowse(meal, { dk: ctx.dk, key: ctx.key }, ctx.dk));
  const use = document.getElementById('rc-use'); if (use) use.addEventListener('click', () => { rcSet(ctx.pick.dk, ctx.pick.key, rc.id); rcRefresh(); rcOpenPlan(ctx.pick.dk); });
  const no = document.getElementById('rc-no'); if (no) no.addEventListener('click', () => {
    const np = rcPrefs(); if (!np.no.includes(rc.id)) np.no.push(rc.id); S.set('meal_prefs', np);
    const pl2 = rcPlan(); Object.keys(pl2.days).forEach(d => { if (d < keyDate()) return; Object.keys(pl2.days[d]).forEach(k => { if (pl2.days[d][k].r === rc.id && !pl2.days[d][k].done) rcSwap(d, k); }); });
    rcRefresh(); showToast(t('Listo: ya no aparecerá en tus planes.')); rcOpenPlan(ctx.dk);
  });
  rcPhFill();
}

// Todas las recetas, ajustadas a la comida elegida
function rcOpenBrowse(meal, pick, dk) {
  const p = rcPrefs(), T = rcDayTargets(p); meal = meal || 'breakfast';
  const s = rcSlots(p).find(x => x.meal === meal) || { meal, share: (fitMealSplit()[meal] || 25) / 100 }, tg = rcPart(T, s.share), o = rcOpts(p);
  const list = RC_RECIPES.filter(r => r.meals.includes(RC_LETTER[meal]) && rcAllowed(r, p)).map(r => ({ r, sc: rcScale(r, tg, o) })).sort((a, b) => a.sc.score - b.sc.score);
  openSheet(t('Recetas'), `<div class="pl-chips rc-days">${MEALS.map(m => `<button type="button" data-rc-meal="${m.id}" class="${m.id === meal ? 'on' : ''}">${escapeHtml(t(m.name))}</button>`).join('')}</div>
    <div class="rc-tot"><div><span>Meta de esta comida</span>${rcMac(tg)}</div></div>
    <input class="auth-in" id="rc-q" type="search" placeholder="${escapeHtml(t('Buscar receta…'))}" autocomplete="off" style="margin-bottom:10px;">
    <div id="rc-list">${list.map(({ r, sc }) => `<button class="rc-row" data-rc-rid="${r.id}" data-q="${escapeHtml(normalizeFoodQuery(r.n + ' ' + r.ing.map(i => i[0]).join(' ')))}">${rcPh(r)}<span class="rc-row-t"><small translate="no">${r.min} min</small><b>${escapeHtml(t(r.n))}</b>${rcMac(sc)}</span></button>`).join('') || `<div class="sp-empty">${escapeHtml(t('No hay recetas para esta comida con tus opciones.'))}</div>`}</div>
    ${pick ? '' : '<div class="rc-acts"><button class="btn-secondary" id="rc-prefs">Mis opciones</button></div>'}`);
  const sb = document.getElementById('sheet-body');
  sb.querySelectorAll('[data-rc-meal]').forEach(b => b.addEventListener('click', () => rcOpenBrowse(b.dataset.rcMeal, pick && (pick.key === b.dataset.rcMeal || (pick.key === 'snack2' && b.dataset.rcMeal === 'snack')) ? pick : null, dk)));
  sb.querySelectorAll('[data-rc-rid]').forEach(b => b.addEventListener('click', () => rcOpenRecipe({ rid: b.dataset.rcRid, meal, pick, dk, back: 'browse' })));
  const q = document.getElementById('rc-q'); q.addEventListener('input', () => { const v = normalizeFoodQuery(q.value || ''); sb.querySelectorAll('[data-rc-rid]').forEach(b => { b.style.display = !v || b.dataset.q.includes(v) ? '' : 'none'; }); });
  const pf = document.getElementById('rc-prefs'); if (pf) pf.addEventListener('click', () => rcOpenPrefs());
  rcPhFill();
}

// Lista de compras
function rcOpenShop(dk) {
  const pl = rcPlan(); if (!pl) return;
  const list = rcShopping(pl), ck = pl.shop || {}, GN = { carne: 'Carnes', pescado: 'Pescados y mariscos', huevo: 'Huevo', lacteo: 'Lácteos', protveg: 'Proteína vegetal', legumbre: 'Legumbres', cereal: 'Cereales, pan y tortillas', verdura: 'Verduras', fruta: 'Frutas', frutoseco: 'Semillas y frutos secos', grasa: 'Aceites y aderezos', platillo: 'Salsas y preparados', dulce: 'Endulzantes', bebida: 'Bebidas', otros: 'Otros' };
  const amt = x => x.g >= 1000 ? `${(Math.round(x.g / 100) / 10).toLocaleString(_loc())} kg` : `${x.g} g`;
  let last = '';
  openSheet(t('Lista de compras'), `<div class="sp-sub" style="margin:0 0 10px;">Lo que te falta por preparar de tu plan, desde hoy.</div>
    ${list.map(x => { const h = x.grp !== last ? `<div class="rc-sec">${escapeHtml(t(GN[x.grp] || GN.otros))}</div>` : ''; last = x.grp; return `${h}<label class="rc-shop"><input type="checkbox" data-rc-ck="${escapeHtml(x.n)}" ${ck[x.n] ? 'checked' : ''}><span>${escapeHtml(t(x.n))}</span><b translate="no">${x.u ? `${x.un} ${escapeHtml(rcWord(x.un === 1 ? x.u[1] : x.u[2]))} · ` : ''}${amt(x)}</b></label>`; }).join('') || `<div class="sp-empty">${escapeHtml(t('Ya registraste todo lo de tu plan.'))}</div>`}
    <div class="rc-acts"><button class="btn-secondary" id="rc-copy">Copiar lista</button><button class="btn-secondary" id="rc-back">Volver</button></div>`);
  const sb = document.getElementById('sheet-body');
  sb.querySelectorAll('[data-rc-ck]').forEach(c => c.addEventListener('change', () => { const pl2 = rcPlan(); pl2.shop = pl2.shop || {}; if (c.checked) pl2.shop[c.dataset.rcCk] = 1; else delete pl2.shop[c.dataset.rcCk]; rcSavePlan(pl2); }));
  document.getElementById('rc-back').addEventListener('click', () => rcOpenPlan(dk));
  document.getElementById('rc-copy').addEventListener('click', async () => {
    const txt = list.map(x => `- ${t(x.n)}: ${x.u ? `${x.un} ${rcWord(x.un === 1 ? x.u[1] : x.u[2])}, ` : ''}${amt(x)}`).join('\n');
    try { await navigator.clipboard.writeText(txt); showToast(t('Lista copiada')); } catch (e) { showToast(t('No se pudo copiar')); }
  });
}
