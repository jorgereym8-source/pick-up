// Traducción al inglés: la clave es el texto en español que usa la app
const EN = {
  // Barra y títulos
  'Colección': 'Collection', 'Ajustes': 'Settings', 'Configuración': 'Settings', 'Historial': 'History',
  'Añadir carta': 'Add card', 'Ordenar y filtrar': 'Sort and filter', 'Buscar carta, expansión, Nº…': 'Search card, expansion, No.…',
  'Idioma': 'Language',
  // Programación
  'Elección programada': 'Scheduled pick', 'Elección automática': 'Automatic pick', 'Frecuencia': 'Frequency',
  'Todos los días': 'Every day', 'Días de la semana': 'Days of the week', 'Cada X días': 'Every X days', 'Una vez al mes': 'Once a month',
  'L': 'M', 'M': 'T', 'X': 'W', 'J': 'T', 'V': 'F', 'S': 'S', 'D': 'S',
  'Cada (días)': 'Every (days)', 'Empezando el': 'Starting on', 'Día del mes': 'Day of the month', 'Horas': 'Times',
  'Añadir hora': 'Add time', 'Sin horas': 'No times', 'Quitar {x}': 'Remove {x}',
  'Próximo pick: {x}': 'Next pick: {x}', 'Sin próximos picks programados': 'No upcoming scheduled picks',
  'Pick programado · {x}': 'Scheduled pick · {x}',
  // Avisos
  'Avisos': 'Alerts', 'Notificaciones': 'Notifications', 'Añadir próximas elecciones al Calendario': 'Add upcoming picks to Calendar',
  'Semanas a añadir': 'Weeks to add',
  'El Calendario recibe las próximas elecciones con la carta ya escogida, así el aviso salta aunque la app esté cerrada, y la app muestra la misma carta a esa hora.':
    'Calendar gets the upcoming picks with the card already chosen, so the alert goes off even if the app is closed, and the app shows the same card at that time.',
  'En iPhone, añade la app a la pantalla de inicio (Compartir → Añadir a pantalla de inicio) para poder activar las notificaciones.':
    'On iPhone, add the app to the Home Screen (Share → Add to Home Screen) to be able to turn on notifications.',
  'Las notificaciones están bloqueadas. Actívalas en Ajustes del iPhone → Notificaciones → Pick up.':
    'Notifications are blocked. Turn them on in iPhone Settings → Notifications → Pick up.',
  'Las notificaciones de la app saltan mientras está abierta o en segundo plano reciente.':
    'App notifications go off while it is open or was recently in the background.',
  'Abre la app desde la pantalla de inicio para recibir notificaciones.': 'Open the app from the Home Screen to receive notifications.',
  'Añade la app a la pantalla de inicio': 'Add the app to the Home Screen',
  'Permiso de notificaciones no concedido': 'Notification permission not granted', 'Notificaciones activadas': 'Notifications on',
  'Activa primero la elección automática': 'Turn on automatic pick first', 'Añade al menos una hora': 'Add at least one time',
  'La colección está vacía': 'The collection is empty', 'No hay picks en ese periodo': 'No picks in that period',
  '{n} picks listos para el Calendario': '{n} picks ready for Calendar',
  // Sorteo
  'Sorteo': 'Draw', 'Sorteo filtrado': 'Filtered draw', 'Todas las cartas': 'All cards', '{n} cartas': '{n} cards', '1 carta': '1 card',
  'Grupos': 'Groups', 'Quitar filtros del sorteo': 'Clear draw filters',
  'Elige entre qué cartas se sortea. Vale para el botón Pick Your Card y para las elecciones programadas. Todas las que entran tienen la misma probabilidad.':
    'Choose which cards are in the draw. It applies to the Pick Your Card button and to scheduled picks. Every card in the draw has the same chance.',
  'Entran {n} de {total} cartas.': '{n} of {total} cards are in the draw.',
  'Ninguna carta cumple estos filtros.': 'No card matches these filters.',
  'Sorteo filtrado: {x}': 'Filtered draw: {x}',
  'Ninguna carta disponible cumple el filtro del sorteo': 'No available card matches the draw filter',
  'No hay cartas disponibles': 'No cards available', 'Añade cartas a tu colección': 'Add cards to your collection',
  // Mostrar
  'Al escoger una carta, mostrar': 'When a card is picked, show', 'Nº': 'No.', 'Expansión': 'Expansion', 'Nº Pokédex': 'Pokédex No.', 'Tipo': 'Type',
  'Dups. (duplicados)': 'Dups. (duplicates)',
  'Mantén pulsada una línea y arrástrala para cambiar el orden. El nombre con su código y el grupo salen siempre.':
    'Press and hold a line and drag it to change the order. The name with its code and the group are always shown.',
  'En la colección, mostrar': 'In the collection, show', 'en la esquina': 'in the corner',
  'Es la línea que sale debajo del nombre de cada carta. Lo primero de la lista se ve siempre; lo último puede quedar cortado. Aquí «Dups.» solo sale en las cartas que tienen duplicados.':
    'This is the line below each card’s name. The first items are always visible; the last ones may be cut off. Here “Dups.” only appears on cards that have duplicates.',
  // Personalización
  'Personalización': 'Customization', 'Diseño de las cartas': 'Card design',
  'El diseño «Clásico» usa el color «Reverso de las cartas» de Tema y colores.': 'The “Classic” design uses the “Card back” color in Theme and colors.',
  'Animación': 'Animation', 'Duración al elegir': 'Pick duration',
  'Tiempo que tardan las cartas en rodar hasta pararse (de 1 a 10 segundos).': 'How long the cards roll before stopping (1 to 10 seconds).',
  'Color de las cartas': 'Card color', 'Colorear todas según': 'Color all by', 'Grupo': 'Group', 'Por tipo': 'By type', 'Por grupo': 'By group',
  'Cada carta puede seguir esto o tener su propio modo (grupo, tipo o personalizado) desde Colección. Las cartas de dos tipos mezclan ambos colores en degradado.':
    'Each card can follow this or have its own mode (group, type or custom) from Collection. Two-type cards blend both colors in a gradient.',
  'El color de cada grupo se usa también en su etiqueta. Los grupos nuevos se crean al añadir o editar una carta; aquí puedes cambiarles el nombre o quitarlos.':
    'Each group’s color is also used in its label. New groups are created when adding or editing a card; here you can rename or remove them.',
  'Tipos': 'Types', 'Tema y colores': 'Theme and colors', 'Colores': 'Colors', 'Fondo': 'Background', 'Liso': 'Solid', 'Degradado': 'Gradient',
  'Translucidez': 'Translucency', '0 % = opaco. Se aprecia más con el fondo degradado.': '0% = opaque. More noticeable with the gradient background.',
  'Tipos de letra': 'Fonts', 'Títulos y botón': 'Titles and button', 'Texto': 'Text', 'Restablecer apariencia': 'Reset appearance',
  '¿Volver a la apariencia original?': 'Go back to the original appearance?',
  'Botones': 'Buttons', 'Texto de botones': 'Button text', 'Menús y listas': 'Menus and lists', 'Barra inferior': 'Bottom bar', 'Reverso de las cartas': 'Card back',
  'Automático': 'Automatic', 'Personal': 'Custom', 'degradado': 'gradient', 'liso': 'solid', 'Opaco': 'Opaque', ' (sistema)': ' (system)',
  'Claro': 'Light', 'Oscuro': 'Dark', 'Crema': 'Cream', 'Noche': 'Night', 'Bosque': 'Forest', 'Rosa': 'Pink',
  'Clásico': 'Classic', 'Art déco': 'Art deco', 'Geométrico': 'Geometric', 'Elementos': 'Elements', 'Neón': 'Neon',
  // Tipos de carta
  'Planta': 'Grass', 'Fuego': 'Fire', 'Eléctrico': 'Electric', 'Agua': 'Water', 'Normal': 'Normal', 'Lucha': 'Fighting', 'Dragón': 'Dragon',
  'Psíquico': 'Psychic', 'Acero': 'Steel', 'Siniestro': 'Dark', 'Entrenador': 'Trainer',
  // Copia de seguridad
  'Copia de seguridad': 'Backup', 'Hacer copia de seguridad': 'Make a backup', 'Restaurar una copia': 'Restore a backup',
  'Tus cartas y ajustes se guardan solo en esta app del iPhone. Para guardarlos en iCloud: pulsa «Hacer copia de seguridad» → «Guardar en Archivos» → iCloud Drive. Para recuperarlos: «Restaurar una copia» → Explorar → iCloud Drive y elige el archivo.':
    'Your cards and settings are stored only in this iPhone app. To save them to iCloud: tap “Make a backup” → “Save to Files” → iCloud Drive. To get them back: “Restore a backup” → Browse → iCloud Drive and choose the file.',
  'Importante:': 'Important:',
  'haz una copia antes de borrar la app de la pantalla de inicio, porque al borrarla el iPhone elimina también sus datos.':
    'make a backup before deleting the app from the Home Screen, because deleting it also removes its data from the iPhone.',
  'Copia de seguridad de Pick up': 'Pick up backup', 'Copia lista': 'Backup ready', 'No se pudo compartir la copia': 'Could not share the backup',
  'Copia descargada': 'Backup downloaded', 'Última copia: {x}': 'Last backup: {x}', 'Aún no has hecho ninguna copia.': 'You haven’t made a backup yet.',
  'Ese archivo no es una copia de Pick up': 'That file is not a Pick up backup', 'Copia restaurada': 'Backup restored',
  '¿Restaurar la copia? Tiene {n} cartas y {h} elecciones en el historial. Sustituirá lo que tienes ahora en la app.':
    'Restore the backup? It has {n} cards and {h} picks in the history. It will replace what you have in the app now.',
  '¿Restaurar la copia del {x}? Tiene {n} cartas y {h} elecciones en el historial. Sustituirá lo que tienes ahora en la app.':
    'Restore the backup from {x}? It has {n} cards and {h} picks in the history. It will replace what you have in the app now.',
  'No se pudo guardar en este dispositivo': 'Could not save on this device', 'Versión {x}': 'Version {x}',
  'orden de la información': 'info order',
  // Ficha de carta
  'Cancelar': 'Cancel', 'Guardar': 'Save', 'Nueva carta': 'New card', 'Editar carta': 'Edit card',
  'Disponible para el sorteo': 'Available for the draw', 'Puede salir al elegir una carta.': 'It can come up when picking a card.',
  'Sigue en tu colección, pero no saldrá al elegir ni en los picks programados.': 'It stays in your collection, but won’t come up in picks or scheduled picks.',
  'Nombre y código': 'Name and code', 'Segundo tipo': 'Second type', 'Fecha de salida': 'Release date', 'Color de la carta': 'Card color',
  'Propio': 'Custom', 'Ninguno': 'None', 'Quitar de la colección': 'Remove from collection',
  'Duplicado': 'Duplicate', 'No': 'No', 'Sí': 'Yes', 'Número de duplicados': 'Number of duplicates',
  '+ Nuevo grupo': '+ New group', 'Nombre del grupo': 'Group name', 'Añadir': 'Add', 'Quitar grupo {x}': 'Remove group {x}',
  'Escribe el nombre del grupo': 'Enter the group name', 'Ya tienes un grupo con ese nombre': 'You already have a group with that name',
  'Grupo «{x}» añadido': 'Group “{x}” added', '¿Quitar el grupo «{x}»?': 'Remove the group “{x}”?', 'Grupo quitado': 'Group removed',
  'Ese grupo tiene {n} cartas. Muévelas antes a otro grupo': 'That group has {n} cards. Move them to another group first',
  'Ese grupo tiene 1 carta. Muévela antes a otro grupo': 'That group has 1 card. Move it to another group first',
  'Sigue lo elegido en Ajustes (tipo)': 'Follows Settings (type)', 'Sigue lo elegido en Ajustes (grupo)': 'Follows Settings (group)',
  'Color del grupo': 'Group color', 'Color de su tipo': 'Type color', 'Color propio de esta carta': 'This card’s own color',
  'Escribe el nombre y código': 'Enter the name and code', 'Carta actualizada': 'Card updated', 'Añadida a la colección': 'Added to the collection',
  'Ya tienes una carta con ese nombre. ¿Añadirla igualmente?': 'You already have a card with that name. Add it anyway?',
  '¿Quitar {x} de la colección?': 'Remove {x} from the collection?', 'Quitada de la colección': 'Removed from the collection',
  // Ordenar y filtrar
  'Restablecer': 'Reset', 'Listo': 'Done', 'Ordenar por': 'Sort by', 'Ascendente ↑': 'Ascending ↑', 'Descendente ↓': 'Descending ↓',
  'En «Mi orden» mantén pulsada una carta y arrástrala para colocarla donde quieras.': 'In “My order”, press and hold a card and drag it wherever you want.',
  'Mi orden': 'My order', 'Nombre': 'Name', 'Nº de carta': 'Card No.', 'Disponibilidad': 'Availability',
  'Todas': 'All', 'Todos': 'All', 'Disponibles': 'Available', 'No disponibles': 'Unavailable', 'No disponible': 'Unavailable',
  'Desde': 'From', 'Hasta': 'To', 'Sin cartas': 'No cards',
  'Mi orden · mantén pulsada una carta para moverla': 'My order · press and hold a card to move it', 'Por {x}': 'By {x}',
  '{n} expansiones': '{n} expansions', '{n} no disponibles': '{n} unavailable',
  'Para mover cartas, elige «Mi orden» en Ordenar': 'To move cards, choose “My order” in Sort',
  // Historial
  'Seleccionar': 'Select', 'Seleccionar todo': 'Select all', 'Quitar selección': 'Clear selection', 'Eliminar': 'Delete', 'Eliminar ({n})': 'Delete ({n})',
  'Eliminar (0)': 'Delete (0)', 'Eliminar las': 'Delete the', 'más antiguas': 'oldest', 'más recientes': 'most recent', 'Borrar todo el historial': 'Clear all history',
  'Aún no hay elecciones': 'No picks yet', 'programada': 'scheduled', 'hoy {x}': 'today {x}', 'ayer {x}': 'yesterday {x}',
  '¿Eliminar {n} del historial?': 'Delete {n} from the history?', 'Eliminadas': 'Deleted', '{n} eliminadas': '{n} deleted',
  '¿Eliminar las {n} más antiguas?': 'Delete the {n} oldest?', '¿Eliminar las {n} más recientes?': 'Delete the {n} most recent?',
  '¿Borrar todo el historial?': 'Clear all history?',
};
