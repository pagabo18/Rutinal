// ===== Rutinal i18n: traducciones adicionales =====
// Se carga ANTES de i18n.js, que las fusiona con su mapa base (estas ganan).
// map: texto exacto en español → traducciones
// tpl: plantillas con {{var}}; {{n}}, {{n2}}… son números, el resto es texto
//      (y el texto capturado también se traduce si está en el mapa)
// ctx: claves con contexto, para elementos con data-i18n-ctx="<ctx>"
window.__I18N_EXTRA = {
 "map": {
  "Calendario": {
   "en": "Calendar",
   "pt-BR": "Calendário",
   "fr": "Calendrier"
  },
  "Ayer": {
   "en": "Yesterday",
   "pt-BR": "Ontem",
   "fr": "Hier"
  },
  "Mañana": {
   "en": "Tomorrow",
   "pt-BR": "Amanhã",
   "fr": "Demain"
  },
  "Volver a hoy": {
   "en": "Back to today",
   "pt-BR": "Voltar para hoje",
   "fr": "Revenir à aujourd'hui"
  },
  "Día anterior": {
   "en": "Previous day",
   "pt-BR": "Dia anterior",
   "fr": "Jour précédent"
  },
  "Día siguiente": {
   "en": "Next day",
   "pt-BR": "Próximo dia",
   "fr": "Jour suivant"
  },
  "Ver todos ›": {
   "en": "See all ›",
   "pt-BR": "Ver todos ›",
   "fr": "Tout voir ›"
  },
  "Crear": {
   "en": "Create",
   "pt-BR": "Criar",
   "fr": "Créer"
  },
  "+ Crear": {
   "en": "+ Create",
   "pt-BR": "+ Criar",
   "fr": "+ Créer"
  },
  "Atrás": {
   "en": "Back",
   "pt-BR": "Voltar",
   "fr": "Retour"
  },
  "Siguiente →": {
   "en": "Next →",
   "pt-BR": "Próximo →",
   "fr": "Suivant →"
  },
  "Importar": {
   "en": "Import",
   "pt-BR": "Importar",
   "fr": "Importer"
  },
  "Restaurar": {
   "en": "Restore",
   "pt-BR": "Restaurar",
   "fr": "Restaurer"
  },
  "Reiniciar": {
   "en": "Reset",
   "pt-BR": "Reiniciar",
   "fr": "Réinitialiser"
  },
  "Registrar": {
   "en": "Log",
   "pt-BR": "Registrar",
   "fr": "Enregistrer"
  },
  "Fijar": {
   "en": "Set",
   "pt-BR": "Definir",
   "fr": "Définir"
  },
  "Corregir": {
   "en": "Fix",
   "pt-BR": "Corrigir",
   "fr": "Corriger"
  },
  "Guardado.": {
   "en": "Saved.",
   "pt-BR": "Salvo.",
   "fr": "Enregistré."
  },
  "Guardar cambios": {
   "en": "Save changes",
   "pt-BR": "Salvar alterações",
   "fr": "Enregistrer les modifications"
  },
  "Resumen": {
   "en": "Summary",
   "pt-BR": "Resumo",
   "fr": "Résumé"
  },
  "Idioma": {
   "en": "Language",
   "pt-BR": "Idioma",
   "fr": "Langue"
  },
  "Minutos": {
   "en": "Minutes",
   "pt-BR": "Minutos",
   "fr": "Minutes"
  },
  "Pausas": {
   "en": "Breaks",
   "pt-BR": "Pausas",
   "fr": "Pauses"
  },
  "Plantillas": {
   "en": "Templates",
   "pt-BR": "Modelos",
   "fr": "Modèles"
  },
  "Temporizador": {
   "en": "Timer",
   "pt-BR": "Temporizador",
   "fr": "Minuteur"
  },
  "Tendencias": {
   "en": "Trends",
   "pt-BR": "Tendências",
   "fr": "Tendances"
  },
  "Corriendo": {
   "en": "Running",
   "pt-BR": "Em andamento",
   "fr": "En cours"
  },
  "En pausa": {
   "en": "Paused",
   "pt-BR": "Pausado",
   "fr": "En pause"
  },
  "¡Tiempo! ⏱": {
   "en": "Time's up! ⏱",
   "pt-BR": "Tempo! ⏱",
   "fr": "Temps écoulé ! ⏱"
  },
  "Hobbies": {
   "en": "Hobbies",
   "pt-BR": "Hobbies",
   "fr": "Loisirs"
  },
  "Auto": {
   "en": "Auto",
   "pt-BR": "Auto",
   "fr": "Auto"
  },
  "Automático": {
   "en": "Automatic",
   "pt-BR": "Automático",
   "fr": "Automatique"
  },
  "Toca para marcar/desmarcar": {
   "en": "Tap to check/uncheck",
   "pt-BR": "Toque para marcar/desmarcar",
   "fr": "Touchez pour cocher/décocher"
  },
  "Toca para renombrar": {
   "en": "Tap to rename",
   "pt-BR": "Toque para renomear",
   "fr": "Touchez pour renommer"
  },
  "Vista previa v1.9.7 · los datos no se guardan al recargar": {
   "en": "Preview v1.9.7 · data isn't saved on reload",
   "pt-BR": "Pré-visualização v1.9.7 · os dados não são salvos ao recarregar",
   "fr": "Aperçu v1.9.7 · les données ne sont pas enregistrées au rechargement"
  },
  "Lun–Vie": {
   "en": "Mon–Fri",
   "pt-BR": "Seg–Sex",
   "fr": "Lun–Ven"
  },
  "Lun – Vie": {
   "en": "Mon – Fri",
   "pt-BR": "Seg – Sex",
   "fr": "Lun – Ven"
  },
  "L-V": {
   "en": "M-F",
   "pt-BR": "S-S",
   "fr": "L-V"
  },
  "Sáb": {
   "en": "Sat",
   "pt-BR": "Sáb",
   "fr": "Sam"
  },
  "Dom": {
   "en": "Sun",
   "pt-BR": "Dom",
   "fr": "Dim"
  },
  "Sábado": {
   "en": "Saturday",
   "pt-BR": "Sábado",
   "fr": "Samedi"
  },
  "Domingo": {
   "en": "Sunday",
   "pt-BR": "Domingo",
   "fr": "Dimanche"
  },
  "sábado": {
   "en": "Saturday",
   "pt-BR": "sábado",
   "fr": "samedi"
  },
  "domingo": {
   "en": "Sunday",
   "pt-BR": "domingo",
   "fr": "dimanche"
  },
  "entre semana": {
   "en": "weekday",
   "pt-BR": "dias úteis",
   "fr": "semaine"
  },
  "sábado o domingo": {
   "en": "Saturday or Sunday",
   "pt-BR": "sábado ou domingo",
   "fr": "samedi ou dimanche"
  },
  "Español": {
   "en": "Español",
   "pt-BR": "Español",
   "fr": "Español"
  },
  "Hábitos × Nutrición": {
   "en": "Habits × Nutrition",
   "pt-BR": "Hábitos × Nutrição",
   "fr": "Habitudes × Nutrition"
  },
  "Metas de tiempo": {
   "en": "Time goals",
   "pt-BR": "Metas de tempo",
   "fr": "Objectifs de temps"
  },
  "Elige la duración": {
   "en": "Choose the duration",
   "pt-BR": "Escolha a duração",
   "fr": "Choisissez la durée"
  },
  "Añade rápido": {
   "en": "Quick add",
   "pt-BR": "Adicionar rápido",
   "fr": "Ajout rapide"
  },
  "· afectado": {
   "en": "· affected",
   "pt-BR": "· afetado",
   "fr": "· affecté"
  },
  "Gestionar pausa ›": {
   "en": "Manage pause ›",
   "pt-BR": "Gerenciar pausa ›",
   "fr": "Gérer la pause ›"
  },
  "⏸ Pausar racha (vacaciones) ›": {
   "en": "⏸ Pause streak (vacation) ›",
   "pt-BR": "⏸ Pausar sequência (férias) ›",
   "fr": "⏸ Mettre la série en pause (vacances) ›"
  },
  "⏸ Racha en pausa (modo descanso): hoy no suma ni rompe tu racha.": {
   "en": "⏸ Streak paused (rest mode): today neither adds to nor breaks your streak.",
   "pt-BR": "⏸ Sequência pausada (modo descanso): hoje não soma nem quebra sua sequência.",
   "fr": "⏸ Série en pause (mode repos) : aujourd'hui ne compte pas et ne casse pas votre série."
  },
  "Pausar racha": {
   "en": "Pause streak",
   "pt-BR": "Pausar sequência",
   "fr": "Mettre la série en pause"
  },
  "Programar pausa": {
   "en": "Schedule pause",
   "pt-BR": "Agendar pausa",
   "fr": "Programmer une pause"
  },
  "Sin pausas programadas.": {
   "en": "No pauses scheduled.",
   "pt-BR": "Nenhuma pausa agendada.",
   "fr": "Aucune pause programmée."
  },
  "Los días en pausa no rompen tu racha ni suman puntos: perfectos para vacaciones o semanas de descanso.": {
   "en": "Paused days don't break your streak or add points: perfect for vacations or rest weeks.",
   "pt-BR": "Os dias pausados não quebram sua sequência nem somam pontos: perfeitos para férias ou semanas de descanso.",
   "fr": "Les jours en pause ne cassent pas votre série et ne rapportent pas de points : parfaits pour les vacances ou les semaines de repos."
  },
  "Activa o futura": {
   "en": "Active or upcoming",
   "pt-BR": "Ativa ou futura",
   "fr": "Active ou à venir"
  },
  "Pasada": {
   "en": "Past",
   "pt-BR": "Passada",
   "fr": "Passée"
  },
  "Revisa las fechas.": {
   "en": "Check the dates.",
   "pt-BR": "Verifique as datas.",
   "fr": "Vérifiez les dates."
  },
  "🏋️ Días con gym comes en promedio": {
   "en": "🏋️ On gym days you eat on average",
   "pt-BR": "🏋️ Nos dias de academia você come em média",
   "fr": "🏋️ Les jours de salle, vous mangez en moyenne"
  },
  "🥩 Tu proteína promedio sube": {
   "en": "🥩 Your average protein goes up",
   "pt-BR": "🥩 Sua proteína média sobe",
   "fr": "🥩 Vos protéines moyennes augmentent de"
  },
  "🥩 Tu proteína promedio baja": {
   "en": "🥩 Your average protein goes down",
   "pt-BR": "🥩 Sua proteína média cai",
   "fr": "🥩 Vos protéines moyennes baissent de"
  },
  "📉 El día que más se te escapan los hábitos es el": {
   "en": "📉 The day you miss habits the most is",
   "pt-BR": "📉 O dia em que você mais perde hábitos é",
   "fr": "📉 Le jour où vous manquez le plus vos habitudes est le"
  },
  "🎯 Cumpliste tu meta nutricional": {
   "en": "🎯 You hit your nutrition goal on",
   "pt-BR": "🎯 Você cumpriu sua meta nutricional em",
   "fr": "🎯 Vous avez atteint votre objectif nutritionnel"
  },
  "días registrados en las últimas 2 semanas.": {
   "en": "logged days in the last 2 weeks.",
   "pt-BR": "dias registrados nas últimas 2 semanas.",
   "fr": "jours enregistrés au cours des 2 dernières semaines."
  },
  "Hábitos cumplidos": {
   "en": "Habits completed",
   "pt-BR": "Hábitos cumpridos",
   "fr": "Habitudes accomplies"
  },
  "Notas en bloques": {
   "en": "Notes on blocks",
   "pt-BR": "Notas nos blocos",
   "fr": "Notes sur les blocs"
  },
  "Notas en hábitos": {
   "en": "Notes on habits",
   "pt-BR": "Notas nos hábitos",
   "fr": "Notes sur les habitudes"
  },
  "Sin detalle": {
   "en": "No details",
   "pt-BR": "Sem detalhes",
   "fr": "Sans détails"
  },
  "Sin detalle ·": {
   "en": "No details ·",
   "pt-BR": "Sem detalhes ·",
   "fr": "Sans détails ·"
  },
  "Sin bloques ni metas esta semana. Toca “Metas de tiempo” para definirlas.": {
   "en": "No blocks or goals this week. Tap “Time goals” to set them.",
   "pt-BR": "Sem blocos nem metas nesta semana. Toque em “Metas de tempo” para defini-las.",
   "fr": "Aucun bloc ni objectif cette semaine. Touchez « Objectifs de temps » pour les définir."
  },
  "Define tus metas por semana y aparecerán aquí con casillas para palomearlas.": {
   "en": "Set your goals for each week and they'll show up here with checkboxes to tick off.",
   "pt-BR": "Defina suas metas por semana e elas aparecerão aqui com caixas para marcar.",
   "fr": "Définissez vos objectifs par semaine : ils apparaîtront ici avec des cases à cocher."
  },
  "Crear mis metas semanales": {
   "en": "Create my weekly goals",
   "pt-BR": "Criar minhas metas semanais",
   "fr": "Créer mes objectifs hebdomadaires"
  },
  "▶ Empezar el plan esta semana": {
   "en": "▶ Start the plan this week",
   "pt-BR": "▶ Começar o plano nesta semana",
   "fr": "▶ Commencer le plan cette semaine"
  },
  "↻ Cambiar semana de inicio del plan": {
   "en": "↻ Change the plan's start week",
   "pt-BR": "↻ Mudar a semana de início do plano",
   "fr": "↻ Changer la semaine de début du plan"
  },
  "Metas semanales · plan terminado": {
   "en": "Weekly goals · plan finished",
   "pt-BR": "Metas semanais · plano concluído",
   "fr": "Objectifs hebdomadaires · plan terminé"
  },
  "¿Cambiar la semana de inicio del plan? Las tareas palomeadas se conservan.": {
   "en": "Change the plan's start week? Checked tasks are kept.",
   "pt-BR": "Mudar a semana de início do plano? As tarefas marcadas são mantidas.",
   "fr": "Changer la semaine de début du plan ? Les tâches cochées sont conservées."
  },
  "Sin registro de comida": {
   "en": "No food logged",
   "pt-BR": "Sem registro de alimentação",
   "fr": "Aucun repas enregistré"
  },
  "Registrar comida de este día": {
   "en": "Log food for this day",
   "pt-BR": "Registrar alimentação deste dia",
   "fr": "Enregistrer les repas de ce jour"
  },
  "Ver / editar comida de este día": {
   "en": "View / edit food for this day",
   "pt-BR": "Ver / editar alimentação deste dia",
   "fr": "Voir / modifier les repas de ce jour"
  },
  "Peso": {
   "en": "Weight",
   "pt-BR": "Peso",
   "fr": "Poids"
  },
  "Peso del día en kg (escribe 0 para borrarlo):": {
   "en": "Weight for the day in kg (type 0 to clear it):",
   "pt-BR": "Peso do dia em kg (digite 0 para apagar):",
   "fr": "Poids du jour en kg (tapez 0 pour l'effacer) :"
  },
  "Valor no válido.": {
   "en": "Invalid value.",
   "pt-BR": "Valor inválido.",
   "fr": "Valeur non valide."
  },
  "Diario": {
   "en": "Journal",
   "pt-BR": "Diário",
   "fr": "Journal"
  },
  "Escribir diario": {
   "en": "Write journal",
   "pt-BR": "Escrever diário",
   "fr": "Écrire le journal"
  },
  "Eliminar semana": {
   "en": "Delete week",
   "pt-BR": "Excluir semana",
   "fr": "Supprimer la semaine"
  },
  "Título de la semana:": {
   "en": "Week title:",
   "pt-BR": "Título da semana:",
   "fr": "Titre de la semaine :"
  },
  "Editar tarea:": {
   "en": "Edit task:",
   "pt-BR": "Editar tarefa:",
   "fr": "Modifier la tâche :"
  },
  "Nueva tarea:": {
   "en": "New task:",
   "pt-BR": "Nova tarefa:",
   "fr": "Nouvelle tâche :"
  },
  "Título de la nueva semana:": {
   "en": "Title of the new week:",
   "pt-BR": "Título da nova semana:",
   "fr": "Titre de la nouvelle semaine :"
  },
  "Entrevista de hábitos": {
   "en": "Habit interview",
   "pt-BR": "Entrevista de hábitos",
   "fr": "Questionnaire d'habitudes"
  },
  "Rutinal detecta el idioma de tu teléfono automáticamente. Puedes cambiarlo aquí cuando quieras.": {
   "en": "Rutinal detects your phone's language automatically. You can change it here anytime.",
   "pt-BR": "O Rutinal detecta o idioma do seu celular automaticamente. Você pode mudá-lo aqui quando quiser.",
   "fr": "Rutinal détecte automatiquement la langue de votre téléphone. Vous pouvez la changer ici à tout moment."
  },
  "La búsqueda usa el USDA FoodData Central (600 mil+ alimentos). Con la key gratuita compartida tienes 30 búsquedas/hora. Regístrate en": {
   "en": "Search uses USDA FoodData Central (600k+ foods). With the shared free key you get 30 searches/hour. Sign up at",
   "pt-BR": "A busca usa o USDA FoodData Central (mais de 600 mil alimentos). Com a chave gratuita compartilhada você tem 30 buscas/hora. Cadastre-se em",
   "fr": "La recherche utilise USDA FoodData Central (plus de 600 000 aliments). Avec la clé gratuite partagée, vous avez 30 recherches/heure. Inscrivez-vous sur"
  },
  "y pega tu key aquí para tener 1000/hora.": {
   "en": "and paste your key here to get 1000/hour.",
   "pt-BR": "e cole sua chave aqui para ter 1000/hora.",
   "fr": "et collez votre clé ici pour en avoir 1000/heure."
  },
  "Deja vacío para usar DEMO_KEY": {
   "en": "Leave empty to use DEMO_KEY",
   "pt-BR": "Deixe vazio para usar a DEMO_KEY",
   "fr": "Laissez vide pour utiliser DEMO_KEY"
  },
  "Recordatorio de comida": {
   "en": "Meal reminder",
   "pt-BR": "Lembrete de refeição",
   "fr": "Rappel de repas"
  },
  "Si a la hora que elijas todavía no has registrado nada de comida, te lo recordamos con un aviso suave.": {
   "en": "If you haven't logged any food by the time you choose, we'll remind you with a gentle notification.",
   "pt-BR": "Se no horário escolhido você ainda não registrou nenhuma refeição, lembramos você com um aviso suave.",
   "fr": "Si à l'heure choisie vous n'avez encore rien enregistré, nous vous le rappelons par une notification discrète."
  },
  "Respaldo automático semanal en Descargas": {
   "en": "Weekly automatic backup to Downloads",
   "pt-BR": "Backup automático semanal em Downloads",
   "fr": "Sauvegarde automatique hebdomadaire dans Téléchargements"
  },
  "Último respaldo automático:": {
   "en": "Last automatic backup:",
   "pt-BR": "Último backup automático:",
   "fr": "Dernière sauvegarde automatique :"
  },
  "Aún sin respaldos automáticos.": {
   "en": "No automatic backups yet.",
   "pt-BR": "Ainda sem backups automáticos.",
   "fr": "Pas encore de sauvegarde automatique."
  },
  "Acerca de Rutinal": {
   "en": "About Rutinal",
   "pt-BR": "Sobre o Rutinal",
   "fr": "À propos de Rutinal"
  },
  "App local-first: tus datos viven solo en tu dispositivo.": {
   "en": "Local-first app: your data lives only on your device.",
   "pt-BR": "App local-first: seus dados ficam só no seu dispositivo.",
   "fr": "Application local-first : vos données restent uniquement sur votre appareil."
  },
  "Fuentes de datos de alimentos:": {
   "en": "Food data sources:",
   "pt-BR": "Fontes de dados de alimentos:",
   "fr": "Sources des données alimentaires :"
  },
  "(dominio público)": {
   "en": "(public domain)",
   "pt-BR": "(domínio público)",
   "fr": "(domaine public)"
  },
  "— datos disponibles bajo la licencia": {
   "en": "— data available under the",
   "pt-BR": "— dados disponíveis sob a licença",
   "fr": "— données disponibles sous licence"
  },
  "Aviso de salud:": {
   "en": "Health notice:",
   "pt-BR": "Aviso de saúde:",
   "fr": "Avertissement santé :"
  },
  "los cálculos de calorías y macros son informativos y no sustituyen el consejo de un profesional de la salud.": {
   "en": "calorie and macro calculations are for information only and don't replace advice from a health professional.",
   "pt-BR": "os cálculos de calorias e macros são informativos e não substituem a orientação de um profissional de saúde.",
   "fr": "les calculs de calories et de macros sont indicatifs et ne remplacent pas l'avis d'un professionnel de santé."
  },
  "Política de privacidad": {
   "en": "Privacy policy",
   "pt-BR": "Política de privacidade",
   "fr": "Politique de confidentialité"
  },
  "Rutinal · versión 1.0": {
   "en": "Rutinal · version 1.0",
   "pt-BR": "Rutinal · versão 1.0",
   "fr": "Rutinal · version 1.0"
  },
  "Hecho para el día a día con bloques, hábitos e imprevistos.": {
   "en": "Made for everyday life with blocks, habits and incidents.",
   "pt-BR": "Feito para o dia a dia com blocos, hábitos e imprevistos.",
   "fr": "Conçu pour le quotidien avec des blocs, des habitudes et des imprévus."
  },
  "Hoy aplica el horario de": {
   "en": "Today follows the schedule for",
   "pt-BR": "Hoje vale o horário de",
   "fr": "Aujourd'hui, l'horaire appliqué est celui du"
  },
  "El archivo no es un JSON válido.": {
   "en": "The file isn't valid JSON.",
   "pt-BR": "O arquivo não é um JSON válido.",
   "fr": "Le fichier n'est pas un JSON valide."
  },
  "Este archivo parece un respaldo completo de Rutinal. ¿Importarlo? Tus datos actuales se respaldan y podrás deshacer desde Ajustes.": {
   "en": "This file looks like a full Rutinal backup. Import it? Your current data will be backed up and you can undo from Settings.",
   "pt-BR": "Este arquivo parece um backup completo do Rutinal. Importar? Seus dados atuais serão salvos e você poderá desfazer em Ajustes.",
   "fr": "Ce fichier semble être une sauvegarde complète de Rutinal. L'importer ? Vos données actuelles seront sauvegardées et vous pourrez annuler depuis Réglages."
  },
  "Respaldo importado. La app se recargará.": {
   "en": "Backup imported. The app will reload.",
   "pt-BR": "Backup importado. O app será recarregado.",
   "fr": "Sauvegarde importée. L'application va se recharger."
  },
  "Formato no reconocido.": {
   "en": "Unrecognized format.",
   "pt-BR": "Formato não reconhecido.",
   "fr": "Format non reconnu."
  },
  "Este archivo no parece un backup válido de Rutinal.": {
   "en": "This file doesn't look like a valid Rutinal backup.",
   "pt-BR": "Este arquivo não parece um backup válido do Rutinal.",
   "fr": "Ce fichier ne semble pas être une sauvegarde Rutinal valide."
  },
  "Datos importados. La app se recargará.": {
   "en": "Data imported. The app will reload.",
   "pt-BR": "Dados importados. O app será recarregado.",
   "fr": "Données importées. L'application va se recharger."
  },
  "No hay backup previo disponible.": {
   "en": "No previous backup available.",
   "pt-BR": "Nenhum backup anterior disponível.",
   "fr": "Aucune sauvegarde précédente disponible."
  },
  "Restaurar tus datos al estado anterior a la última importación?": {
   "en": "Restore your data to how it was before the last import?",
   "pt-BR": "Restaurar seus dados ao estado anterior à última importação?",
   "fr": "Restaurer vos données à leur état avant la dernière importation ?"
  },
  "Estado restaurado. La app se recargará.": {
   "en": "Data restored. The app will reload.",
   "pt-BR": "Estado restaurado. O app será recarregado.",
   "fr": "État restauré. L'application va se recharger."
  },
  "¿Borrar TODOS los datos y volver a los valores por defecto? Esto no se puede deshacer.": {
   "en": "Delete ALL data and go back to the defaults? This can't be undone.",
   "pt-BR": "Apagar TODOS os dados e voltar aos valores padrão? Isso não pode ser desfeito.",
   "fr": "Effacer TOUTES les données et revenir aux valeurs par défaut ? Cette action est irréversible."
  },
  "Confirmar de nuevo: se perderán bloques, hábitos, historial, imprevistos y ajustes.": {
   "en": "Confirm again: blocks, habits, history, incidents and settings will be lost.",
   "pt-BR": "Confirme de novo: blocos, hábitos, histórico, imprevistos e ajustes serão perdidos.",
   "fr": "Confirmez à nouveau : blocs, habitudes, historique, imprévus et réglages seront perdus."
  },
  "Elige una hora.": {
   "en": "Choose a time.",
   "pt-BR": "Escolha um horário.",
   "fr": "Choisissez une heure."
  },
  "fecha desconocida": {
   "en": "unknown date",
   "pt-BR": "data desconhecida",
   "fr": "date inconnue"
  },
  "JSON malformado": {
   "en": "malformed JSON",
   "pt-BR": "JSON malformado",
   "fr": "JSON mal formé"
  },
  "Bloques ·": {
   "en": "Blocks ·",
   "pt-BR": "Blocos ·",
   "fr": "Blocs ·"
  },
  "Hábitos ·": {
   "en": "Habits ·",
   "pt-BR": "Hábitos ·",
   "fr": "Habitudes ·"
  },
  "Imprevistos ·": {
   "en": "Incidents ·",
   "pt-BR": "Imprevistos ·",
   "fr": "Imprévus ·"
  },
  "Categorías ·": {
   "en": "Categories ·",
   "pt-BR": "Categorias ·",
   "fr": "Catégories ·"
  },
  "Diario ·": {
   "en": "Journal ·",
   "pt-BR": "Diário ·",
   "fr": "Journal ·"
  },
  "Debe existir al menos una categoría.": {
   "en": "There must be at least one category.",
   "pt-BR": "Deve existir pelo menos uma categoria.",
   "fr": "Il doit y avoir au moins une catégorie."
  },
  "Póngale nombre a la categoría.": {
   "en": "Give the category a name.",
   "pt-BR": "Dê um nome à categoria.",
   "fr": "Donnez un nom à la catégorie."
  },
  "Completa nombre, inicio y fin.": {
   "en": "Fill in name, start and end.",
   "pt-BR": "Preencha nome, início e fim.",
   "fr": "Renseignez le nom, le début et la fin."
  },
  "El fin debe ser posterior al inicio.": {
   "en": "The end must be after the start.",
   "pt-BR": "O fim deve ser depois do início.",
   "fr": "La fin doit être après le début."
  },
  "Elige la fecha del bloque de una sola vez.": {
   "en": "Choose the date for the one-time block.",
   "pt-BR": "Escolha a data do bloco único.",
   "fr": "Choisissez la date du bloc ponctuel."
  },
  "Selecciona al menos un día.": {
   "en": "Select at least one day.",
   "pt-BR": "Selecione pelo menos um dia.",
   "fr": "Sélectionnez au moins un jour."
  },
  "Copiado al portapapeles.": {
   "en": "Copied to clipboard.",
   "pt-BR": "Copiado para a área de transferência.",
   "fr": "Copié dans le presse-papiers."
  },
  "Ponle nombre.": {
   "en": "Give it a name.",
   "pt-BR": "Dê um nome.",
   "fr": "Donnez-lui un nom."
  },
  "Completa todos los campos.": {
   "en": "Fill in all the fields.",
   "pt-BR": "Preencha todos os campos.",
   "fr": "Renseignez tous les champs."
  },
  "¿Eliminar este imprevisto?": {
   "en": "Delete this incident?",
   "pt-BR": "Excluir este imprevisto?",
   "fr": "Supprimer cet imprévu ?"
  },
  "¿Eliminar este bloque?": {
   "en": "Delete this block?",
   "pt-BR": "Excluir este bloco?",
   "fr": "Supprimer ce bloc ?"
  },
  "¿Eliminar imprevisto?": {
   "en": "Delete incident?",
   "pt-BR": "Excluir imprevisto?",
   "fr": "Supprimer l'imprévu ?"
  },
  "¿Eliminar este hábito? El historial se conserva.": {
   "en": "Delete this habit? Its history is kept.",
   "pt-BR": "Excluir este hábito? O histórico é mantido.",
   "fr": "Supprimer cette habitude ? L'historique est conservé."
  },
  "¿Reiniciar los ciclos? Volverás al ciclo 1, fase de enfoque.": {
   "en": "Reset the cycles? You'll go back to cycle 1, focus phase.",
   "pt-BR": "Reiniciar os ciclos? Você voltará ao ciclo 1, fase de foco.",
   "fr": "Réinitialiser les cycles ? Vous reviendrez au cycle 1, phase de concentration."
  },
  "Plantillas de hábitos": {
   "en": "Habit templates",
   "pt-BR": "Modelos de hábitos",
   "fr": "Modèles d'habitudes"
  },
  "Elige una plantilla. Puedes editar los hábitos después.": {
   "en": "Choose a template. You can edit the habits afterwards.",
   "pt-BR": "Escolha um modelo. Você pode editar os hábitos depois.",
   "fr": "Choisissez un modèle. Vous pourrez modifier les habitudes ensuite."
  },
  "Reemplazar mis hábitos": {
   "en": "Replace my habits",
   "pt-BR": "Substituir meus hábitos",
   "fr": "Remplacer mes habitudes"
  },
  "Añadir a los actuales": {
   "en": "Add to current ones",
   "pt-BR": "Adicionar aos atuais",
   "fr": "Ajouter aux actuelles"
  },
  "Selecciona una plantilla primero.": {
   "en": "Select a template first.",
   "pt-BR": "Selecione um modelo primeiro.",
   "fr": "Sélectionnez d'abord un modèle."
  },
  "Esto reemplazará tus hábitos actuales. ¿Continuar?": {
   "en": "This will replace your current habits. Continue?",
   "pt-BR": "Isso substituirá seus hábitos atuais. Continuar?",
   "fr": "Cela remplacera vos habitudes actuelles. Continuer ?"
  },
  "Productivo matutino": {
   "en": "Morning productivity",
   "pt-BR": "Produtivo pela manhã",
   "fr": "Productif le matin"
  },
  "Mañanas activas para trabajar mejor": {
   "en": "Active mornings to work better",
   "pt-BR": "Manhãs ativas para trabalhar melhor",
   "fr": "Des matins actifs pour mieux travailler"
  },
  "Despertar 6:30 am": {
   "en": "Wake up 6:30 am",
   "pt-BR": "Acordar 6:30",
   "fr": "Réveil à 6 h 30"
  },
  "Cardio 30 min": {
   "en": "Cardio 30 min",
   "pt-BR": "Cardio 30 min",
   "fr": "Cardio 30 min"
  },
  "Desayuno completo": {
   "en": "Full breakfast",
   "pt-BR": "Café da manhã completo",
   "fr": "Petit-déjeuner complet"
  },
  "Trabajo profundo 90 min": {
   "en": "Deep work 90 min",
   "pt-BR": "Trabalho focado 90 min",
   "fr": "Travail profond 90 min"
  },
  "Celular fuera del cuarto": {
   "en": "Phone out of the bedroom",
   "pt-BR": "Celular fora do quarto",
   "fr": "Téléphone hors de la chambre"
  },
  "Fuerza en el gym": {
   "en": "Strength at the gym",
   "pt-BR": "Força na academia",
   "fr": "Force à la salle"
  },
  "Entrenamiento serio 5 días por semana": {
   "en": "Serious training 5 days a week",
   "pt-BR": "Treino sério 5 dias por semana",
   "fr": "Entraînement sérieux 5 jours par semaine"
  },
  "Gym 6:30 am": {
   "en": "Gym 6:30 am",
   "pt-BR": "Academia 6:30",
   "fr": "Salle à 6 h 30"
  },
  "Proteína en cada comida": {
   "en": "Protein at every meal",
   "pt-BR": "Proteína em cada refeição",
   "fr": "Protéines à chaque repas"
  },
  "Hidratarme 3 L": {
   "en": "Drink 3 L of water",
   "pt-BR": "Beber 3 L de água",
   "fr": "Boire 3 L d'eau"
  },
  "Dormir 8 horas": {
   "en": "Sleep 8 hours",
   "pt-BR": "Dormir 8 horas",
   "fr": "Dormir 8 heures"
  },
  "Descansar activamente sábado": {
   "en": "Active rest on Saturday",
   "pt-BR": "Descanso ativo no sábado",
   "fr": "Repos actif le samedi"
  },
  "Movilidad + estiramientos": {
   "en": "Mobility + stretching",
   "pt-BR": "Mobilidade + alongamentos",
   "fr": "Mobilité + étirements"
  },
  "Estudiante enfocado": {
   "en": "Focused student",
   "pt-BR": "Estudante focado",
   "fr": "Étudiant concentré"
  },
  "Estudio consistente sin quemarte": {
   "en": "Consistent study without burning out",
   "pt-BR": "Estudo constante sem se esgotar",
   "fr": "Étudier régulièrement sans s'épuiser"
  },
  "Repasar apuntes 30 min": {
   "en": "Review notes 30 min",
   "pt-BR": "Revisar anotações 30 min",
   "fr": "Réviser ses notes 30 min"
  },
  "Pomodoros de estudio": {
   "en": "Study pomodoros",
   "pt-BR": "Pomodoros de estudo",
   "fr": "Pomodoros d'étude"
  },
  "Leer 15 min": {
   "en": "Read 15 min",
   "pt-BR": "Ler 15 min",
   "fr": "Lire 15 min"
  },
  "Sin redes en horario clase": {
   "en": "No social media during class",
   "pt-BR": "Sem redes sociais no horário de aula",
   "fr": "Pas de réseaux sociaux pendant les cours"
  },
  "Dev / Freelance": {
   "en": "Dev / Freelance",
   "pt-BR": "Dev / Freelancer",
   "fr": "Dev / Freelance"
  },
  "Ritmo profundo con salud mental": {
   "en": "Deep work with mental health",
   "pt-BR": "Ritmo profundo com saúde mental",
   "fr": "Rythme profond et santé mentale"
  },
  "Standup diario": {
   "en": "Daily standup",
   "pt-BR": "Standup diário",
   "fr": "Standup quotidien"
  },
  "Trabajo profundo 2 h": {
   "en": "Deep work 2 h",
   "pt-BR": "Trabalho focado 2 h",
   "fr": "Travail profond 2 h"
  },
  "Revisar PRs": {
   "en": "Review PRs",
   "pt-BR": "Revisar PRs",
   "fr": "Relire les PR"
  },
  "Caminar 20 min": {
   "en": "Walk 20 min",
   "pt-BR": "Caminhar 20 min",
   "fr": "Marcher 20 min"
  },
  "Cerrar laptop 20:00": {
   "en": "Close laptop at 8:00 pm",
   "pt-BR": "Fechar o notebook às 20:00",
   "fr": "Fermer l'ordinateur à 20 h"
  },
  "Salud mental": {
   "en": "Mental health",
   "pt-BR": "Saúde mental",
   "fr": "Santé mentale"
  },
  "Cuidar la mente y el descanso": {
   "en": "Take care of your mind and rest",
   "pt-BR": "Cuidar da mente e do descanso",
   "fr": "Prendre soin de l'esprit et du repos"
  },
  "Meditar 10 min": {
   "en": "Meditate 10 min",
   "pt-BR": "Meditar 10 min",
   "fr": "Méditer 10 min"
  },
  "Journaling nocturno": {
   "en": "Night journaling",
   "pt-BR": "Diário noturno",
   "fr": "Journal du soir"
  },
  "Caminar sin celular": {
   "en": "Walk without your phone",
   "pt-BR": "Caminhar sem celular",
   "fr": "Marcher sans téléphone"
  },
  "Terapia semanal": {
   "en": "Weekly therapy",
   "pt-BR": "Terapia semanal",
   "fr": "Thérapie hebdomadaire"
  },
  "Motociclista / Hobby": {
   "en": "Motorcyclist / Hobby",
   "pt-BR": "Motociclista / Hobby",
   "fr": "Motard / Loisir"
  },
  "Balance entre trabajo, moto y descanso": {
   "en": "Balance between work, riding and rest",
   "pt-BR": "Equilíbrio entre trabalho, moto e descanso",
   "fr": "Équilibre entre travail, moto et repos"
  },
  "Revisar la moto": {
   "en": "Check the motorcycle",
   "pt-BR": "Revisar a moto",
   "fr": "Vérifier la moto"
  },
  "Sesión de trabajo profundo": {
   "en": "Deep work session",
   "pt-BR": "Sessão de trabalho focado",
   "fr": "Session de travail profond"
  },
  "Rodada de enduro": {
   "en": "Enduro ride",
   "pt-BR": "Trilha de enduro",
   "fr": "Sortie enduro"
  },
  "Todas las noches": {
   "en": "Every night",
   "pt-BR": "Todas as noites",
   "fr": "Tous les soirs"
  },
  "Todos los domingos": {
   "en": "Every Sunday",
   "pt-BR": "Todos os domingos",
   "fr": "Tous les dimanches"
  },
  "1 vez por semana": {
   "en": "Once a week",
   "pt-BR": "1 vez por semana",
   "fr": "1 fois par semaine"
  },
  "3 veces por semana": {
   "en": "3 times a week",
   "pt-BR": "3 vezes por semana",
   "fr": "3 fois par semaine"
  },
  "Lun – Vie · sin interrupciones": {
   "en": "Mon – Fri · no interruptions",
   "pt-BR": "Seg – Sex · sem interrupções",
   "fr": "Lun – Ven · sans interruptions"
  },
  "Lun – Vie · después de clase": {
   "en": "Mon – Fri · after class",
   "pt-BR": "Seg – Sex · depois da aula",
   "fr": "Lun – Ven · après les cours"
  },
  "Lun – Vie · sin Slack": {
   "en": "Mon – Fri · no Slack",
   "pt-BR": "Seg – Sex · sem Slack",
   "fr": "Lun – Ven · sans Slack"
  },
  "Lun – Vie · antes de comer": {
   "en": "Mon – Fri · before lunch",
   "pt-BR": "Seg – Sex · antes do almoço",
   "fr": "Lun – Ven · avant le déjeuner"
  },
  "Lun – Vie · 25/5 x 4": {
   "en": "Mon – Fri · 25/5 x 4",
   "pt-BR": "Seg – Sex · 25/5 x 4",
   "fr": "Lun – Ven · 25/5 x 4"
  },
  "Revisar plan del día": {
   "en": "Review the day's plan",
   "pt-BR": "Revisar o plano do dia",
   "fr": "Revoir le plan de la journée"
  },
  "Cumplir meta calorías": {
   "en": "Hit calorie goal",
   "pt-BR": "Cumprir a meta de calorias",
   "fr": "Atteindre l'objectif calorique"
  },
  "Al cierre del día": {
   "en": "At the end of the day",
   "pt-BR": "No fim do dia",
   "fr": "En fin de journée"
  },
  "Tiempo para mi hobby": {
   "en": "Time for my hobby",
   "pt-BR": "Tempo para meu hobby",
   "fr": "Du temps pour mon loisir"
  },
  "¿En qué áreas quieres enfocarte?": {
   "en": "Which areas do you want to focus on?",
   "pt-BR": "Em quais áreas você quer focar?",
   "fr": "Sur quels domaines voulez-vous vous concentrer ?"
  },
  "Elige una o varias. Ajustaré los hábitos a estas prioridades.": {
   "en": "Pick one or more. I'll tailor the habits to these priorities.",
   "pt-BR": "Escolha uma ou várias. Vou ajustar os hábitos a essas prioridades.",
   "fr": "Choisissez-en un ou plusieurs. J'adapterai les habitudes à ces priorités."
  },
  "Puedes elegir más de una.": {
   "en": "You can choose more than one.",
   "pt-BR": "Você pode escolher mais de uma.",
   "fr": "Vous pouvez en choisir plusieurs."
  },
  "Ejercicio / gym": {
   "en": "Exercise / gym",
   "pt-BR": "Exercício / academia",
   "fr": "Sport / salle"
  },
  "Cardio, fuerza, movimiento": {
   "en": "Cardio, strength, movement",
   "pt-BR": "Cardio, força, movimento",
   "fr": "Cardio, force, mouvement"
  },
  "Trabajo enfocado": {
   "en": "Focused work",
   "pt-BR": "Trabalho focado",
   "fr": "Travail concentré"
  },
  "Deep work, pomodoros, PRs": {
   "en": "Deep work, pomodoros, PRs",
   "pt-BR": "Trabalho focado, pomodoros, PRs",
   "fr": "Travail profond, pomodoros, PR"
  },
  "Sueño y descanso": {
   "en": "Sleep and rest",
   "pt-BR": "Sono e descanso",
   "fr": "Sommeil et repos"
  },
  "Dormir bien, apagar pantallas": {
   "en": "Sleep well, screens off",
   "pt-BR": "Dormir bem, desligar telas",
   "fr": "Bien dormir, éteindre les écrans"
  },
  "Comidas planeadas, hidratación": {
   "en": "Planned meals, hydration",
   "pt-BR": "Refeições planejadas, hidratação",
   "fr": "Repas planifiés, hydratation"
  },
  "Mente / bienestar": {
   "en": "Mind / wellbeing",
   "pt-BR": "Mente / bem-estar",
   "fr": "Esprit / bien-être"
  },
  "Meditar, journaling, terapia": {
   "en": "Meditation, journaling, therapy",
   "pt-BR": "Meditar, diário, terapia",
   "fr": "Méditation, journal, thérapie"
  },
  "Moto, música, arte, gaming": {
   "en": "Riding, music, art, gaming",
   "pt-BR": "Moto, música, arte, games",
   "fr": "Moto, musique, art, jeux vidéo"
  },
  "Horarios base": {
   "en": "Base schedule",
   "pt-BR": "Horários base",
   "fr": "Horaires de base"
  },
  "Los usaré como referencia para el meta de los hábitos.": {
   "en": "I'll use them as a reference for the habits' details.",
   "pt-BR": "Vou usá-los como referência para os detalhes dos hábitos.",
   "fr": "Je les utiliserai comme référence pour les détails des habitudes."
  },
  "Hora de despertar": {
   "en": "Wake-up time",
   "pt-BR": "Hora de acordar",
   "fr": "Heure de réveil"
  },
  "Hora de dormir": {
   "en": "Bedtime",
   "pt-BR": "Hora de dormir",
   "fr": "Heure du coucher"
  },
  "Días de la semana \"activos\"": {
   "en": "\"Active\" days of the week",
   "pt-BR": "Dias \"ativos\" da semana",
   "fr": "Jours \"actifs\" de la semaine"
  },
  "Qué días mantienes rutinas de trabajo/estudio.": {
   "en": "Which days you keep work/study routines.",
   "pt-BR": "Em quais dias você mantém rotinas de trabalho/estudo.",
   "fr": "Les jours où vous gardez vos routines de travail/études."
  },
  "Fin de semana más ligero": {
   "en": "Lighter weekends",
   "pt-BR": "Fim de semana mais leve",
   "fr": "Week-end plus léger"
  },
  "Ritmo constante 7 días": {
   "en": "Steady pace 7 days",
   "pt-BR": "Ritmo constante 7 dias",
   "fr": "Rythme constant 7 jours"
  },
  "¿Cuántos días por semana entrenas?": {
   "en": "How many days a week do you train?",
   "pt-BR": "Quantos dias por semana você treina?",
   "fr": "Combien de jours par semaine vous entraînez-vous ?"
  },
  "Solo si elegiste \"Ejercicio\" — si no, ponlo en 0 o salta al siguiente.": {
   "en": "Only if you chose \"Exercise\" — otherwise set it to 0 or skip to the next one.",
   "pt-BR": "Só se você escolheu \"Exercício\" — se não, deixe em 0 ou pule para o próximo.",
   "fr": "Seulement si vous avez choisi « Sport » — sinon mettez 0 ou passez à la suite."
  },
  "No entreno": {
   "en": "I don't train",
   "pt-BR": "Não treino",
   "fr": "Je ne m'entraîne pas"
  },
  "Base sana": {
   "en": "Healthy base",
   "pt-BR": "Base saudável",
   "fr": "Base saine"
  },
  "Serio": {
   "en": "Serious",
   "pt-BR": "Sério",
   "fr": "Sérieux"
  },
  "Muy intenso": {
   "en": "Very intense",
   "pt-BR": "Muito intenso",
   "fr": "Très intense"
  },
  "Entreno en la mañana": {
   "en": "I train in the morning",
   "pt-BR": "Treino de manhã",
   "fr": "Je m'entraîne le matin"
  },
  "Justo después de despertar": {
   "en": "Right after waking up",
   "pt-BR": "Logo depois de acordar",
   "fr": "Juste après le réveil"
  },
  "Entreno en la tarde / noche": {
   "en": "I train in the afternoon / evening",
   "pt-BR": "Treino à tarde / noite",
   "fr": "Je m'entraîne l'après-midi / le soir"
  },
  "Antes de la cena": {
   "en": "Before dinner",
   "pt-BR": "Antes do jantar",
   "fr": "Avant le dîner"
  },
  "¿Cómo aplicamos los hábitos?": {
   "en": "How should we apply the habits?",
   "pt-BR": "Como aplicamos os hábitos?",
   "fr": "Comment appliquer les habitudes ?"
  },
  "Elige si reemplazar los que ya tienes o sólo añadirlos.": {
   "en": "Choose whether to replace the ones you have or just add them.",
   "pt-BR": "Escolha se quer substituir os que você já tem ou só adicioná-los.",
   "fr": "Choisissez de remplacer celles que vous avez ou simplement de les ajouter."
  },
  "Empiezo de cero con esta configuración": {
   "en": "Start from scratch with this setup",
   "pt-BR": "Começo do zero com esta configuração",
   "fr": "Je repars de zéro avec cette configuration"
  },
  "Conservo lo que tengo, sumo estos": {
   "en": "Keep what I have, add these",
   "pt-BR": "Mantenho o que tenho, somo estes",
   "fr": "Je garde ce que j'ai et j'ajoute celles-ci"
  },
  "Estos son los hábitos que crearé. Puedes editarlos individualmente después.": {
   "en": "These are the habits I'll create. You can edit each one later.",
   "pt-BR": "Estes são os hábitos que vou criar. Você pode editá-los individualmente depois.",
   "fr": "Voici les habitudes que je vais créer. Vous pourrez les modifier une par une ensuite."
  },
  "hábitos a crear": {
   "en": "habits to create",
   "pt-BR": "hábitos a criar",
   "fr": "habitudes à créer"
  },
  "Crear hábitos": {
   "en": "Create habits",
   "pt-BR": "Criar hábitos",
   "fr": "Créer les habitudes"
  },
  "Completa este paso antes de continuar.": {
   "en": "Complete this step before continuing.",
   "pt-BR": "Conclua esta etapa antes de continuar.",
   "fr": "Terminez cette étape avant de continuer."
  },
  "¿Iniciar la entrevista de hábitos?": {
   "en": "Start the habit interview?",
   "pt-BR": "Iniciar a entrevista de hábitos?",
   "fr": "Commencer le questionnaire d'habitudes ?"
  },
  "Nutrición": {
   "en": "Nutrition",
   "pt-BR": "Nutrição",
   "fr": "Nutrition"
  },
  "Alimentación": {
   "en": "Nutrition",
   "pt-BR": "Alimentação",
   "fr": "Alimentation"
  },
  "Empezar entrevista": {
   "en": "Start interview",
   "pt-BR": "Começar entrevista",
   "fr": "Commencer le questionnaire"
  },
  "Rehacer entrevista": {
   "en": "Redo interview",
   "pt-BR": "Refazer entrevista",
   "fr": "Refaire le questionnaire"
  },
  "O edita los campos abajo directamente": {
   "en": "Or edit the fields below directly",
   "pt-BR": "Ou edite os campos abaixo diretamente",
   "fr": "Ou modifiez directement les champs ci-dessous"
  },
  "kcal / día objetivo": {
   "en": "target kcal / day",
   "pt-BR": "kcal / dia (meta)",
   "fr": "kcal / jour visées"
  },
  "kcal / día objetivo ·": {
   "en": "target kcal / day ·",
   "pt-BR": "kcal / dia (meta) ·",
   "fr": "kcal / jour visées ·"
  },
  "meta manual": {
   "en": "manual goal",
   "pt-BR": "meta manual",
   "fr": "objectif manuel"
  },
  "Altura (cm)": {
   "en": "Height (cm)",
   "pt-BR": "Altura (cm)",
   "fr": "Taille (cm)"
  },
  "Peso (kg)": {
   "en": "Weight (kg)",
   "pt-BR": "Peso (kg)",
   "fr": "Poids (kg)"
  },
  "% grasa corporal": {
   "en": "% body fat",
   "pt-BR": "% de gordura corporal",
   "fr": "% de masse grasse"
  },
  "% de grasa corporal": {
   "en": "% body fat",
   "pt-BR": "% de gordura corporal",
   "fr": "% de masse grasse"
  },
  "% grasa": {
   "en": "% fat",
   "pt-BR": "% gordura",
   "fr": "% graisse"
  },
  "(opcional — mejora precisión)": {
   "en": "(optional — improves accuracy)",
   "pt-BR": "(opcional — melhora a precisão)",
   "fr": "(facultatif — améliore la précision)"
  },
  "Nivel de actividad": {
   "en": "Activity level",
   "pt-BR": "Nível de atividade",
   "fr": "Niveau d'activité"
  },
  "Objetivo": {
   "en": "Goal",
   "pt-BR": "Objetivo",
   "fr": "Objectif"
  },
  "Reparto de macros": {
   "en": "Macro split",
   "pt-BR": "Distribuição de macros",
   "fr": "Répartition des macros"
  },
  "Tolerancia para \"meta cumplida\"": {
   "en": "Tolerance for \"goal met\"",
   "pt-BR": "Tolerância para \"meta cumprida\"",
   "fr": "Tolérance pour « objectif atteint »"
  },
  "Ajustar a tu gusto": {
   "en": "Adjust to your liking",
   "pt-BR": "Ajustar do seu jeito",
   "fr": "Ajuster à votre goût"
  },
  "(sobreescribe el cálculo automático)": {
   "en": "(overrides the automatic calculation)",
   "pt-BR": "(substitui o cálculo automático)",
   "fr": "(remplace le calcul automatique)"
  },
  "Prot g": {
   "en": "Prot g",
   "pt-BR": "Prot g",
   "fr": "Prot g"
  },
  "Carb g": {
   "en": "Carb g",
   "pt-BR": "Carb g",
   "fr": "Gluc g"
  },
  "Grasa g": {
   "en": "Fat g",
   "pt-BR": "Gord g",
   "fr": "Lip g"
  },
  "Prot": {
   "en": "Prot",
   "pt-BR": "Prot",
   "fr": "Prot"
  },
  "Carb": {
   "en": "Carb",
   "pt-BR": "Carb",
   "fr": "Gluc"
  },
  "Usando tu meta manual. Los gramos que escribas mandan sobre todo lo demás.": {
   "en": "Using your manual goal. The grams you type override everything else.",
   "pt-BR": "Usando sua meta manual. Os gramas que você digitar têm prioridade sobre todo o resto.",
   "fr": "Votre objectif manuel est utilisé. Les grammes saisis priment sur tout le reste."
  },
  "Deja vacío lo que quieras en automático. Los gramos que escribas mandan sobre todo lo demás.": {
   "en": "Leave empty whatever you want automatic. The grams you type override everything else.",
   "pt-BR": "Deixe vazio o que quiser no automático. Os gramas que você digitar têm prioridade sobre todo o resto.",
   "fr": "Laissez vide ce que vous voulez en automatique. Les grammes saisis priment sur tout le reste."
  },
  "Restablecer cálculo automático": {
   "en": "Reset automatic calculation",
   "pt-BR": "Restaurar cálculo automático",
   "fr": "Rétablir le calcul automatique"
  },
  "¿De dónde salen estos números?": {
   "en": "Where do these numbers come from?",
   "pt-BR": "De onde vêm esses números?",
   "fr": "D'où viennent ces chiffres ?"
  },
  "Tu meta usa las ecuaciones con mayor respaldo científico en nutrición clínica y deportiva:": {
   "en": "Your goal uses the equations with the strongest scientific backing in clinical and sports nutrition:",
   "pt-BR": "Sua meta usa as equações com maior respaldo científico em nutrição clínica e esportiva:",
   "fr": "Votre objectif utilise les équations les mieux étayées scientifiquement en nutrition clinique et sportive :"
  },
  "Metabolismo basal:": {
   "en": "Basal metabolism:",
   "pt-BR": "Metabolismo basal:",
   "fr": "Métabolisme de base :"
  },
  "Katch-McArdle (usa tu masa magra a partir de tu % de grasa — la más precisa cuando conoces tu composición corporal)": {
   "en": "Katch-McArdle (uses your lean mass from your body-fat % — the most accurate when you know your body composition)",
   "pt-BR": "Katch-McArdle (usa sua massa magra a partir do seu % de gordura — a mais precisa quando você conhece sua composição corporal)",
   "fr": "Katch-McArdle (utilise votre masse maigre à partir de votre % de graisse — la plus précise quand vous connaissez votre composition corporelle)"
  },
  "Mifflin-St Jeor (1990), señalada por la Academy of Nutrition and Dietetics como la más precisa en adultos tras revisar decenas de estudios": {
   "en": "Mifflin-St Jeor (1990), named by the Academy of Nutrition and Dietetics as the most accurate in adults after reviewing dozens of studies",
   "pt-BR": "Mifflin-St Jeor (1990), apontada pela Academy of Nutrition and Dietetics como a mais precisa em adultos após revisar dezenas de estudos",
   "fr": "Mifflin-St Jeor (1990), désignée par l'Academy of Nutrition and Dietetics comme la plus précise chez l'adulte après l'examen de dizaines d'études"
  },
  "Gasto total (TDEE):": {
   "en": "Total expenditure (TDEE):",
   "pt-BR": "Gasto total (TDEE):",
   "fr": "Dépense totale (TDEE) :"
  },
  "multiplicadores de actividad estilo FAO/OMS (1.2–1.9). Tu TDEE:": {
   "en": "FAO/WHO-style activity multipliers (1.2–1.9). Your TDEE:",
   "pt-BR": "multiplicadores de atividade estilo FAO/OMS (1,2–1,9). Seu TDEE:",
   "fr": "multiplicateurs d'activité de type FAO/OMS (1,2–1,9). Votre TDEE :"
  },
  "Proteína:": {
   "en": "Protein:",
   "pt-BR": "Proteína:",
   "fr": "Protéines :"
  },
  "1.6–2.2 g/kg según objetivo, el rango del consenso de la International Society of Sports Nutrition (2017) y del meta-análisis de Morton et al. (2018, 49 estudios / 1863 personas).": {
   "en": "1.6–2.2 g/kg depending on goal, the range from the International Society of Sports Nutrition consensus (2017) and the Morton et al. meta-analysis (2018, 49 studies / 1,863 people).",
   "pt-BR": "1,6–2,2 g/kg conforme o objetivo, a faixa do consenso da International Society of Sports Nutrition (2017) e da meta-análise de Morton et al. (2018, 49 estudos / 1.863 pessoas).",
   "fr": "1,6–2,2 g/kg selon l'objectif, la fourchette du consensus de l'International Society of Sports Nutrition (2017) et de la méta-analyse de Morton et al. (2018, 49 études / 1 863 personnes)."
  },
  "Déficit/superávit:": {
   "en": "Deficit/surplus:",
   "pt-BR": "Déficit/superávit:",
   "fr": "Déficit/surplus :"
  },
  "±10–20% moderado, el rango con mejor adherencia y retención de masa magra en la literatura.": {
   "en": "a moderate ±10–20%, the range with the best adherence and lean-mass retention in the literature.",
   "pt-BR": "±10–20% moderado, a faixa com melhor adesão e retenção de massa magra na literatura.",
   "fr": "±10–20 % modéré, la fourchette offrant la meilleure adhésion et préservation de la masse maigre dans la littérature."
  },
  "Reparto restante:": {
   "en": "Remaining split:",
   "pt-BR": "Distribuição restante:",
   "fr": "Répartition restante :"
  },
  "grasa y carbohidratos dentro de los rangos aceptables (AMDR) del Institute of Medicine: grasa 20–35%, carbos 45–65% de las kcal.": {
   "en": "fat and carbs within the Institute of Medicine's acceptable ranges (AMDR): fat 20–35%, carbs 45–65% of kcal.",
   "pt-BR": "gordura e carboidratos dentro das faixas aceitáveis (AMDR) do Institute of Medicine: gordura 20–35%, carboidratos 45–65% das kcal.",
   "fr": "lipides et glucides dans les fourchettes acceptables (AMDR) de l'Institute of Medicine : lipides 20–35 %, glucides 45–65 % des kcal."
  },
  "Aún así, ninguna fórmula te conoce mejor que tú: si sabes lo que te funciona, escribe tu meta arriba y la app la respetará tal cual.": {
   "en": "Still, no formula knows you better than you do: if you know what works for you, type your goal above and the app will use it as is.",
   "pt-BR": "Mesmo assim, nenhuma fórmula conhece você melhor do que você: se sabe o que funciona, escreva sua meta acima e o app vai respeitá-la como está.",
   "fr": "Cela dit, aucune formule ne vous connaît mieux que vous : si vous savez ce qui vous convient, saisissez votre objectif ci-dessus et l'application le respectera tel quel."
  },
  "Sedentario": {
   "en": "Sedentary",
   "pt-BR": "Sedentário",
   "fr": "Sédentaire"
  },
  "Oficina, sin ejercicio": {
   "en": "Office job, no exercise",
   "pt-BR": "Escritório, sem exercício",
   "fr": "Bureau, sans sport"
  },
  "Ligero": {
   "en": "Light",
   "pt-BR": "Leve",
   "fr": "Léger"
  },
  "Ejercicio ligero 1–3 d/sem": {
   "en": "Light exercise 1–3 d/wk",
   "pt-BR": "Exercício leve 1–3 d/sem",
   "fr": "Sport léger 1–3 j/sem"
  },
  "Moderado": {
   "en": "Moderate",
   "pt-BR": "Moderado",
   "fr": "Modéré"
  },
  "Ejercicio 3–5 d/sem": {
   "en": "Exercise 3–5 d/wk",
   "pt-BR": "Exercício 3–5 d/sem",
   "fr": "Sport 3–5 j/sem"
  },
  "Alto": {
   "en": "High",
   "pt-BR": "Alto",
   "fr": "Élevé"
  },
  "Ejercicio duro 6–7 d/sem": {
   "en": "Hard exercise 6–7 d/wk",
   "pt-BR": "Exercício intenso 6–7 d/sem",
   "fr": "Sport intense 6–7 j/sem"
  },
  "Atleta": {
   "en": "Athlete",
   "pt-BR": "Atleta",
   "fr": "Athlète"
  },
  "Ejercicio + trabajo físico": {
   "en": "Exercise + physical job",
   "pt-BR": "Exercício + trabalho físico",
   "fr": "Sport + travail physique"
  },
  "Bajar grasa": {
   "en": "Lose fat",
   "pt-BR": "Perder gordura",
   "fr": "Perdre du gras"
  },
  "Déficit 15%, alta proteína": {
   "en": "15% deficit, high protein",
   "pt-BR": "Déficit de 15%, alta proteína",
   "fr": "Déficit de 15 %, riche en protéines"
  },
  "Mantener": {
   "en": "Maintain",
   "pt-BR": "Manter",
   "fr": "Maintenir"
  },
  "TDEE, balanceado": {
   "en": "TDEE, balanced",
   "pt-BR": "TDEE, equilibrado",
   "fr": "TDEE, équilibré"
  },
  "Ganar músculo": {
   "en": "Build muscle",
   "pt-BR": "Ganhar músculo",
   "fr": "Prendre du muscle"
  },
  "Superávit 10%, alta proteína": {
   "en": "10% surplus, high protein",
   "pt-BR": "Superávit de 10%, alta proteína",
   "fr": "Surplus de 10 %, riche en protéines"
  },
  "Ganar rápido": {
   "en": "Gain fast",
   "pt-BR": "Ganhar rápido",
   "fr": "Prise rapide"
  },
  "Superávit 20%": {
   "en": "20% surplus",
   "pt-BR": "Superávit de 20%",
   "fr": "Surplus de 20 %"
  },
  "Balanceado (30/30/40)": {
   "en": "Balanced (30/30/40)",
   "pt-BR": "Equilibrado (30/30/40)",
   "fr": "Équilibré (30/30/40)"
  },
  "Alto proteína (40/25/35)": {
   "en": "High protein (40/25/35)",
   "pt-BR": "Alta proteína (40/25/35)",
   "fr": "Riche en protéines (40/25/35)"
  },
  "Bajo carbohidrato (30/40/30)": {
   "en": "Low carb (30/40/30)",
   "pt-BR": "Low carb (30/40/30)",
   "fr": "Pauvre en glucides (30/40/30)"
  },
  "Estricta": {
   "en": "Strict",
   "pt-BR": "Rigorosa",
   "fr": "Stricte"
  },
  "Balanceada": {
   "en": "Balanced",
   "pt-BR": "Equilibrada",
   "fr": "Équilibrée"
  },
  "Flexible": {
   "en": "Flexible",
   "pt-BR": "Flexível",
   "fr": "Souple"
  },
  "Sexo biológico": {
   "en": "Biological sex",
   "pt-BR": "Sexo biológico",
   "fr": "Sexe biologique"
  },
  "Sexo": {
   "en": "Sex",
   "pt-BR": "Sexo",
   "fr": "Sexe"
  },
  "Se usa para calcular tu metabolismo basal (fórmula Mifflin-St Jeor).": {
   "en": "Used to calculate your basal metabolism (Mifflin-St Jeor formula).",
   "pt-BR": "Usado para calcular seu metabolismo basal (fórmula Mifflin-St Jeor).",
   "fr": "Sert à calculer votre métabolisme de base (formule Mifflin-St Jeor)."
  },
  "Hombre": {
   "en": "Male",
   "pt-BR": "Homem",
   "fr": "Homme"
  },
  "Mujer": {
   "en": "Female",
   "pt-BR": "Mulher",
   "fr": "Femme"
  },
  "Aplica fórmula masculina de BMR": {
   "en": "Uses the male BMR formula",
   "pt-BR": "Aplica a fórmula masculina de BMR",
   "fr": "Applique la formule BMR masculine"
  },
  "Aplica fórmula femenina de BMR": {
   "en": "Uses the female BMR formula",
   "pt-BR": "Aplica a fórmula feminina de BMR",
   "fr": "Applique la formule BMR féminine"
  },
  "Datos básicos": {
   "en": "Basic info",
   "pt-BR": "Dados básicos",
   "fr": "Informations de base"
  },
  "Edad, altura y peso actual. El peso se guarda con fecha para ver tu progreso.": {
   "en": "Age, height and current weight. Your weight is saved with the date so you can see your progress.",
   "pt-BR": "Idade, altura e peso atual. O peso é salvo com a data para você ver seu progresso.",
   "fr": "Âge, taille et poids actuel. Le poids est enregistré avec la date pour suivre vos progrès."
  },
  "Edad": {
   "en": "Age",
   "pt-BR": "Idade",
   "fr": "Âge"
  },
  "Altura": {
   "en": "Height",
   "pt-BR": "Altura",
   "fr": "Taille"
  },
  "años": {
   "en": "years",
   "pt-BR": "anos",
   "fr": "ans"
  },
  "Peso actual": {
   "en": "Current weight",
   "pt-BR": "Peso atual",
   "fr": "Poids actuel"
  },
  "¿Conoces tu % de grasa corporal?": {
   "en": "Do you know your body-fat %?",
   "pt-BR": "Você sabe seu % de gordura corporal?",
   "fr": "Connaissez-vous votre % de masse grasse ?"
  },
  "Opcional. Si lo sabes (báscula inteligente, DEXA, etc.) usamos Katch-McArdle, más preciso. Si no, sigúe adelante.": {
   "en": "Optional. If you know it (smart scale, DEXA, etc.) we use Katch-McArdle, which is more accurate. If not, just continue.",
   "pt-BR": "Opcional. Se você souber (balança inteligente, DEXA etc.), usamos Katch-McArdle, mais preciso. Se não, siga em frente.",
   "fr": "Facultatif. Si vous le connaissez (balance connectée, DEXA, etc.), nous utilisons Katch-McArdle, plus précis. Sinon, continuez."
  },
  "Este campo es opcional. Déjalo vacío si no lo conoces.": {
   "en": "This field is optional. Leave it empty if you don't know it.",
   "pt-BR": "Este campo é opcional. Deixe vazio se não souber.",
   "fr": "Ce champ est facultatif. Laissez-le vide si vous ne le connaissez pas."
  },
  "— saltar": {
   "en": "— skip",
   "pt-BR": "— pular",
   "fr": "— passer"
  },
  "Nivel de actividad física": {
   "en": "Physical activity level",
   "pt-BR": "Nível de atividade física",
   "fr": "Niveau d'activité physique"
  },
  "Incluye tu ejercicio y tu vida diaria. Sé honesto para no sobreestimar tus kcal.": {
   "en": "Include your exercise and daily life. Be honest so you don't overestimate your kcal.",
   "pt-BR": "Inclua seu exercício e sua rotina diária. Seja honesto para não superestimar suas kcal.",
   "fr": "Incluez votre sport et votre quotidien. Soyez honnête pour ne pas surestimer vos kcal."
  },
  "¿Cuál es tu objetivo?": {
   "en": "What's your goal?",
   "pt-BR": "Qual é o seu objetivo?",
   "fr": "Quel est votre objectif ?"
  },
  "Define cuánto ajustamos las kcal sobre tu TDEE.": {
   "en": "Sets how much we adjust kcal relative to your TDEE.",
   "pt-BR": "Define quanto ajustamos as kcal em relação ao seu TDEE.",
   "fr": "Définit de combien nous ajustons les kcal par rapport à votre TDEE."
  },
  "Cómo se dividen tus kcal entre proteína, grasa y carbohidrato.": {
   "en": "How your kcal are split between protein, fat and carbs.",
   "pt-BR": "Como suas kcal se dividem entre proteína, gordura e carboidrato.",
   "fr": "Comment vos kcal se répartissent entre protéines, lipides et glucides."
  },
  "Elige según tu objetivo (recomendado)": {
   "en": "Chosen based on your goal (recommended)",
   "pt-BR": "Escolhido conforme seu objetivo (recomendado)",
   "fr": "Choisi selon votre objectif (recommandé)"
  },
  "Qué tan estricto es el sistema para marcar el hábito de nutrición como logrado.": {
   "en": "How strict the system is when marking the nutrition habit as done.",
   "pt-BR": "Quão rigoroso o sistema é para marcar o hábito de nutrição como cumprido.",
   "fr": "Le degré d'exigence pour marquer l'habitude nutrition comme atteinte."
  },
  "Estos son tus números. Puedes editar cualquier campo después desde la sección Nutrición.": {
   "en": "These are your numbers. You can edit any field later from the Nutrition section.",
   "pt-BR": "Estes são seus números. Você pode editar qualquer campo depois na seção Nutrição.",
   "fr": "Voici vos chiffres. Vous pourrez modifier n'importe quel champ plus tard dans la section Nutrition."
  },
  "kcal / día": {
   "en": "kcal / day",
   "pt-BR": "kcal / dia",
   "fr": "kcal / jour"
  },
  "Entrevista de nutrición": {
   "en": "Nutrition interview",
   "pt-BR": "Entrevista de nutrição",
   "fr": "Questionnaire nutrition"
  },
  "de 2000 (sugerido)": {
   "en": "of 2000 (suggested)",
   "pt-BR": "de 2000 (sugerido)",
   "fr": "sur 2000 (suggéré)"
  },
  "kcal del día": {
   "en": "kcal today",
   "pt-BR": "kcal do dia",
   "fr": "kcal du jour"
  },
  "Repetir día anterior": {
   "en": "Repeat previous day",
   "pt-BR": "Repetir dia anterior",
   "fr": "Répéter la veille"
  },
  "Repetir lo de ayer": {
   "en": "Repeat yesterday's",
   "pt-BR": "Repetir o de ontem",
   "fr": "Répéter hier"
  },
  "Alimento": {
   "en": "Food",
   "pt-BR": "Alimento",
   "fr": "Aliment"
  },
  "Huevo": {
   "en": "Egg",
   "pt-BR": "Ovo",
   "fr": "Œuf"
  },
  "Carne": {
   "en": "Meat",
   "pt-BR": "Carne",
   "fr": "Viande"
  },
  "Pescado": {
   "en": "Fish",
   "pt-BR": "Peixe",
   "fr": "Poisson"
  },
  "Lácteo": {
   "en": "Dairy",
   "pt-BR": "Laticínio",
   "fr": "Produit laitier"
  },
  "Prot. vegetal": {
   "en": "Plant protein",
   "pt-BR": "Prot. vegetal",
   "fr": "Prot. végétale"
  },
  "Cereal": {
   "en": "Grain",
   "pt-BR": "Cereal",
   "fr": "Céréale"
  },
  "Legumbre": {
   "en": "Legume",
   "pt-BR": "Leguminosa",
   "fr": "Légumineuse"
  },
  "Verdura": {
   "en": "Vegetable",
   "pt-BR": "Verdura",
   "fr": "Légume"
  },
  "Fruta": {
   "en": "Fruit",
   "pt-BR": "Fruta",
   "fr": "Fruit"
  },
  "Fruto seco": {
   "en": "Nut",
   "pt-BR": "Oleaginosa",
   "fr": "Fruit à coque"
  },
  "Grasa": {
   "en": "Fat",
   "pt-BR": "Gordura",
   "fr": "Lipides"
  },
  "Dulce": {
   "en": "Sweet",
   "pt-BR": "Doce",
   "fr": "Sucré"
  },
  "Bebida": {
   "en": "Drink",
   "pt-BR": "Bebida",
   "fr": "Boisson"
  },
  "Platillo": {
   "en": "Dish",
   "pt-BR": "Prato",
   "fr": "Plat"
  },
  "cucharada": {
   "en": "tbsp",
   "pt-BR": "colher de sopa",
   "fr": "c. à soupe"
  },
  "cucharadita": {
   "en": "tsp",
   "pt-BR": "colher de chá",
   "fr": "c. à café"
  },
  "pieza": {
   "en": "piece",
   "pt-BR": "unidade",
   "fr": "pièce"
  },
  "rebanada": {
   "en": "slice",
   "pt-BR": "fatia",
   "fr": "tranche"
  },
  "lata": {
   "en": "can",
   "pt-BR": "lata",
   "fr": "canette"
  },
  "botella 600ml": {
   "en": "600 ml bottle",
   "pt-BR": "garrafa 600 ml",
   "fr": "bouteille 600 ml"
  },
  "vaso": {
   "en": "glass",
   "pt-BR": "copo",
   "fr": "verre"
  },
  "taza": {
   "en": "cup",
   "pt-BR": "xícara",
   "fr": "tasse"
  },
  "media taza": {
   "en": "half cup",
   "pt-BR": "meia xícara",
   "fr": "demi-tasse"
  },
  "caballito": {
   "en": "shot",
   "pt-BR": "dose",
   "fr": "shot"
  },
  "copa": {
   "en": "glass",
   "pt-BR": "taça",
   "fr": "verre"
  },
  "scoop": {
   "en": "scoop",
   "pt-BR": "scoop",
   "fr": "dose"
  },
  "plato": {
   "en": "plate",
   "pt-BR": "prato",
   "fr": "assiette"
  },
  "puñado": {
   "en": "handful",
   "pt-BR": "punhado",
   "fr": "poignée"
  },
  "filete": {
   "en": "fillet",
   "pt-BR": "filé",
   "fr": "filet"
  },
  "porción": {
   "en": "serving",
   "pt-BR": "porção",
   "fr": "portion"
  },
  "porción chica": {
   "en": "small serving",
   "pt-BR": "porção pequena",
   "fr": "petite portion"
  },
  "porción grande": {
   "en": "large serving",
   "pt-BR": "porção grande",
   "fr": "grande portion"
  },
  "Sin platillos guardados": {
   "en": "No saved dishes",
   "pt-BR": "Nenhum prato salvo",
   "fr": "Aucun plat enregistré"
  },
  "Crea uno o guárdalo desde una comida del día": {
   "en": "Create one or save it from a meal of the day",
   "pt-BR": "Crie um ou salve a partir de uma refeição do dia",
   "fr": "Créez-en un ou enregistrez-le depuis un repas du jour"
  },
  "Nuevo platillo": {
   "en": "New dish",
   "pt-BR": "Novo prato",
   "fr": "Nouveau plat"
  },
  "+ Nuevo platillo": {
   "en": "+ New dish",
   "pt-BR": "+ Novo prato",
   "fr": "+ Nouveau plat"
  },
  "Editar platillo": {
   "en": "Edit dish",
   "pt-BR": "Editar prato",
   "fr": "Modifier le plat"
  },
  "Nombre del platillo": {
   "en": "Dish name",
   "pt-BR": "Nome do prato",
   "fr": "Nom du plat"
  },
  "Añadir ingrediente": {
   "en": "Add ingredient",
   "pt-BR": "Adicionar ingrediente",
   "fr": "Ajouter un ingrédient"
  },
  "+ Añadir ingrediente": {
   "en": "+ Add ingredient",
   "pt-BR": "+ Adicionar ingrediente",
   "fr": "+ Ajouter un ingrédient"
  },
  "Editar ingrediente": {
   "en": "Edit ingredient",
   "pt-BR": "Editar ingrediente",
   "fr": "Modifier l'ingrédient"
  },
  "Los valores mostrados son por 1 porción": {
   "en": "Values shown are per 1 serving",
   "pt-BR": "Os valores mostrados são por 1 porção",
   "fr": "Les valeurs affichées sont pour 1 portion"
  },
  "Rinde": {
   "en": "Makes",
   "pt-BR": "Rende",
   "fr": "Donne"
  },
  "porciones": {
   "en": "servings",
   "pt-BR": "porções",
   "fr": "portions"
  },
  "Porciones": {
   "en": "Servings",
   "pt-BR": "Porções",
   "fr": "Portions"
  },
  "ingredientes": {
   "en": "ingredients",
   "pt-BR": "ingredientes",
   "fr": "ingrédients"
  },
  "Cantidad": {
   "en": "Amount",
   "pt-BR": "Quantidade",
   "fr": "Quantité"
  },
  "Añadir platillo": {
   "en": "Add dish",
   "pt-BR": "Adicionar prato",
   "fr": "Ajouter un plat"
  },
  "Guardar como platillo": {
   "en": "Save as dish",
   "pt-BR": "Salvar como prato",
   "fr": "Enregistrer comme plat"
  },
  "Guardar esta comida como un platillo reutilizable": {
   "en": "Save this meal as a reusable dish",
   "pt-BR": "Salvar esta refeição como um prato reutilizável",
   "fr": "Enregistrer ce repas comme plat réutilisable"
  },
  "Guardar platillo": {
   "en": "Save dish",
   "pt-BR": "Salvar prato",
   "fr": "Enregistrer le plat"
  },
  "Mis alimentos": {
   "en": "My foods",
   "pt-BR": "Meus alimentos",
   "fr": "Mes aliments"
  },
  "Crear alimento": {
   "en": "Create food",
   "pt-BR": "Criar alimento",
   "fr": "Créer un aliment"
  },
  "+ Crear alimento": {
   "en": "+ Create food",
   "pt-BR": "+ Criar alimento",
   "fr": "+ Créer un aliment"
  },
  "Editar alimento": {
   "en": "Edit food",
   "pt-BR": "Editar alimento",
   "fr": "Modifier l'aliment"
  },
  "Añadir alimento": {
   "en": "Add food",
   "pt-BR": "Adicionar alimento",
   "fr": "Ajouter un aliment"
  },
  "Marca (opcional)": {
   "en": "Brand (optional)",
   "pt-BR": "Marca (opcional)",
   "fr": "Marque (facultatif)"
  },
  "Foto (opcional)": {
   "en": "Photo (optional)",
   "pt-BR": "Foto (opcional)",
   "fr": "Photo (facultatif)"
  },
  "Añadir foto": {
   "en": "Add photo",
   "pt-BR": "Adicionar foto",
   "fr": "Ajouter une photo"
  },
  "Cambiar foto": {
   "en": "Change photo",
   "pt-BR": "Trocar foto",
   "fr": "Changer la photo"
  },
  "Por 100 g / 100 ml": {
   "en": "Per 100 g / 100 ml",
   "pt-BR": "Por 100 g / 100 ml",
   "fr": "Pour 100 g / 100 ml"
  },
  "Ej: Licuado de avena de mamá": {
   "en": "e.g. Mom's oat smoothie",
   "pt-BR": "Ex.: Vitamina de aveia da mamãe",
   "fr": "Ex. : Smoothie à l'avoine de maman"
  },
  "Ponle un nombre.": {
   "en": "Give it a name.",
   "pt-BR": "Dê um nome.",
   "fr": "Donnez-lui un nom."
  },
  "Indica las kcal por 100 g.": {
   "en": "Enter the kcal per 100 g.",
   "pt-BR": "Informe as kcal por 100 g.",
   "fr": "Indiquez les kcal pour 100 g."
  },
  "Aún no has creado alimentos. Crea el primero o importa los de un amigo.": {
   "en": "You haven't created any foods yet. Create your first one or import a friend's.",
   "pt-BR": "Você ainda não criou alimentos. Crie o primeiro ou importe os de um amigo.",
   "fr": "Vous n'avez pas encore créé d'aliments. Créez le premier ou importez ceux d'un ami."
  },
  "No tienes alimentos que compartir todavía.": {
   "en": "You don't have any foods to share yet.",
   "pt-BR": "Você ainda não tem alimentos para compartilhar.",
   "fr": "Vous n'avez pas encore d'aliments à partager."
  },
  "Importar alimentos": {
   "en": "Import foods",
   "pt-BR": "Importar alimentos",
   "fr": "Importer des aliments"
  },
  "Pega aquí el JSON de alimentos que te compartieron (de Rutinal u otra app compatible):": {
   "en": "Paste here the foods JSON someone shared with you (from Rutinal or another compatible app):",
   "pt-BR": "Cole aqui o JSON de alimentos que compartilharam com você (do Rutinal ou outro app compatível):",
   "fr": "Collez ici le JSON d'aliments qu'on vous a partagé (depuis Rutinal ou une autre application compatible) :"
  },
  "Pega el JSON primero.": {
   "en": "Paste the JSON first.",
   "pt-BR": "Cole o JSON primeiro.",
   "fr": "Collez d'abord le JSON."
  },
  "JSON inválido": {
   "en": "Invalid JSON",
   "pt-BR": "JSON inválido",
   "fr": "JSON non valide"
  },
  "Formato no reconocido. Se espera un export de alimentos de Rutinal.": {
   "en": "Unrecognized format. A Rutinal foods export is expected.",
   "pt-BR": "Formato não reconhecido. Era esperado um export de alimentos do Rutinal.",
   "fr": "Format non reconnu. Un export d'aliments Rutinal est attendu."
  },
  "Copiado al portapapeles. Pégalo en la otra app o guárdalo donde quieras.": {
   "en": "Copied to clipboard. Paste it in the other app or save it wherever you like.",
   "pt-BR": "Copiado para a área de transferência. Cole no outro app ou salve onde quiser.",
   "fr": "Copié dans le presse-papiers. Collez-le dans l'autre application ou enregistrez-le où vous voulez."
  },
  "Copia el texto:": {
   "en": "Copy the text:",
   "pt-BR": "Copie o texto:",
   "fr": "Copiez le texte :"
  },
  "Creado por ti": {
   "en": "Created by you",
   "pt-BR": "Criado por você",
   "fr": "Créé par vous"
  },
  "Base local Rutinal": {
   "en": "Rutinal local database",
   "pt-BR": "Base local do Rutinal",
   "fr": "Base locale Rutinal"
  },
  "Guardar en mis alimentos": {
   "en": "Save to my foods",
   "pt-BR": "Salvar em meus alimentos",
   "fr": "Enregistrer dans mes aliments"
  },
  "Guardado en mis alimentos": {
   "en": "Saved to my foods",
   "pt-BR": "Salvo em meus alimentos",
   "fr": "Enregistré dans mes aliments"
  },
  "Buscando en USDA y Open Food Facts...": {
   "en": "Searching USDA and Open Food Facts...",
   "pt-BR": "Buscando no USDA e no Open Food Facts...",
   "fr": "Recherche dans USDA et Open Food Facts..."
  },
  "USDA sin cupo (DEMO_KEY). Mostrando solo la base local.": {
   "en": "USDA quota used up (DEMO_KEY). Showing only the local database.",
   "pt-BR": "USDA sem cota (DEMO_KEY). Mostrando só a base local.",
   "fr": "Quota USDA épuisé (DEMO_KEY). Affichage de la base locale uniquement."
  },
  "Sin conexión con USDA/OFF. Mostrando solo la base local.": {
   "en": "No connection to USDA/OFF. Showing only the local database.",
   "pt-BR": "Sem conexão com USDA/OFF. Mostrando só a base local.",
   "fr": "Pas de connexion à USDA/OFF. Affichage de la base locale uniquement."
  },
  "Límite de la USDA DEMO_KEY alcanzado y sin resultados en las demás fuentes. Configura tu propia API key gratis en api.data.gov (Editar → Nutrición) o intenta con nombres simples (huevo, arroz, pollo).": {
   "en": "USDA DEMO_KEY limit reached and no results from the other sources. Set up your own free API key at api.data.gov (Edit → Nutrition) or try simple names (egg, rice, chicken).",
   "pt-BR": "Limite da USDA DEMO_KEY atingido e sem resultados nas outras fontes. Configure sua própria chave de API grátis em api.data.gov (Editar → Nutrição) ou tente nomes simples (ovo, arroz, frango).",
   "fr": "Limite de la DEMO_KEY USDA atteinte et aucun résultat dans les autres sources. Configurez votre propre clé API gratuite sur api.data.gov (Modifier → Nutrition) ou essayez des noms simples (œuf, riz, poulet)."
  },
  "Sin conexión con las bases online. Prueba con nombres simples de la base local (huevo, arroz, pollo).": {
   "en": "No connection to the online databases. Try simple names from the local database (egg, rice, chicken).",
   "pt-BR": "Sem conexão com as bases online. Tente nomes simples da base local (ovo, arroz, frango).",
   "fr": "Pas de connexion aux bases en ligne. Essayez des noms simples de la base locale (œuf, riz, poulet)."
  },
  "O escribe el código": {
   "en": "Or type the code",
   "pt-BR": "Ou digite o código",
   "fr": "Ou saisissez le code"
  },
  "Escanear código": {
   "en": "Scan barcode",
   "pt-BR": "Escanear código",
   "fr": "Scanner le code"
  },
  "No se pudo abrir la cámara. Revisa el permiso de cámara de la app, o escribe el código abajo.": {
   "en": "Couldn't open the camera. Check the app's camera permission, or type the code below.",
   "pt-BR": "Não foi possível abrir a câmera. Verifique a permissão de câmera do app ou digite o código abaixo.",
   "fr": "Impossible d'ouvrir l'appareil photo. Vérifiez l'autorisation caméra de l'application ou saisissez le code ci-dessous."
  },
  "Tu dispositivo no soporta el escáner con cámara. Introduce el código manualmente:": {
   "en": "Your device doesn't support the camera scanner. Enter the code manually:",
   "pt-BR": "Seu dispositivo não suporta o leitor com câmera. Digite o código manualmente:",
   "fr": "Votre appareil ne prend pas en charge le scanner. Saisissez le code manuellement :"
  },
  "Consultando bases de datos...": {
   "en": "Checking databases...",
   "pt-BR": "Consultando bases de dados...",
   "fr": "Consultation des bases de données..."
  },
  "El código": {
   "en": "The code",
   "pt-BR": "O código",
   "fr": "Le code"
  },
  "no está en Open Food Facts ni en USDA.": {
   "en": "isn't in Open Food Facts or USDA.",
   "pt-BR": "não está no Open Food Facts nem no USDA.",
   "fr": "n'est ni dans Open Food Facts ni dans USDA."
  },
  "Kcal por día (últimos 14)": {
   "en": "Kcal per day (last 14)",
   "pt-BR": "Kcal por dia (últimos 14)",
   "fr": "Kcal par jour (14 derniers)"
  },
  "Aún no hay días registrados.": {
   "en": "No days logged yet.",
   "pt-BR": "Ainda não há dias registrados.",
   "fr": "Aucun jour enregistré pour l'instant."
  },
  "Peso corporal": {
   "en": "Body weight",
   "pt-BR": "Peso corporal",
   "fr": "Poids corporel"
  },
  "Registra tu peso abajo para ver la tendencia.": {
   "en": "Log your weight below to see the trend.",
   "pt-BR": "Registre seu peso abaixo para ver a tendência.",
   "fr": "Enregistrez votre poids ci-dessous pour voir la tendance."
  },
  "Peso de hoy (kg)": {
   "en": "Today's weight (kg)",
   "pt-BR": "Peso de hoje (kg)",
   "fr": "Poids du jour (kg)"
  },
  "Escribe un peso válido entre 30 y 250 kg (ej. 78.5).": {
   "en": "Enter a valid weight between 30 and 250 kg (e.g. 78.5).",
   "pt-BR": "Digite um peso válido entre 30 e 250 kg (ex.: 78,5).",
   "fr": "Saisissez un poids valide entre 30 et 250 kg (ex. : 78,5)."
  },
  "Todos los días ·": {
   "en": "Every day ·",
   "pt-BR": "Todos os dias ·",
   "fr": "Tous les jours ·"
  },
  "Mifflin-St Jeor (1990), señalada por la Academy of Nutrition and Dietetics como la más precisa en adultos tras revisar decenas de estudios. Tu BMR:": {
   "en": "Mifflin-St Jeor (1990), named by the Academy of Nutrition and Dietetics as the most accurate in adults after reviewing dozens of studies. Your BMR:",
   "pt-BR": "Mifflin-St Jeor (1990), apontada pela Academy of Nutrition and Dietetics como a mais precisa em adultos após revisar dezenas de estudos. Seu BMR:",
   "fr": "Mifflin-St Jeor (1990), désignée par l'Academy of Nutrition and Dietetics comme la plus précise chez l'adulte après l'examen de dizaines d'études. Votre BMR :"
  },
  "Katch-McArdle (usa tu masa magra a partir de tu % de grasa — la más precisa cuando conoces tu composición corporal). Tu BMR:": {
   "en": "Katch-McArdle (uses your lean mass from your body-fat % — the most accurate when you know your body composition). Your BMR:",
   "pt-BR": "Katch-McArdle (usa sua massa magra a partir do seu % de gordura — a mais precisa quando você conhece sua composição corporal). Seu BMR:",
   "fr": "Katch-McArdle (utilise votre masse maigre à partir de votre % de graisse — la plus précise quand vous connaissez votre composition corporelle). Votre BMR :"
  },
  "MÍO": {
   "en": "MINE",
   "pt-BR": "MEU",
   "fr": "PERSO"
  },
  "Todas las noches ·": {
   "en": "Every night ·",
   "pt-BR": "Todas as noites ·",
   "fr": "Tous les soirs ·"
  },
  "Todas las mañanas ·": {
   "en": "Every morning ·",
   "pt-BR": "Todas as manhãs ·",
   "fr": "Tous les matins ·"
  },
  "Review": {
   "en": "Review",
   "pt-BR": "Revisão",
   "fr": "Bilan"
  },
  "Review de comidas": {
   "en": "Meal review",
   "pt-BR": "Revisão de refeições",
   "fr": "Bilan des repas"
  },
  "Genera un PDF con tus comidas, promedios y alimentos más frecuentes.": {
   "en": "Create a PDF with your meals, averages and most frequent foods.",
   "pt-BR": "Gere um PDF com suas refeições, médias e alimentos mais frequentes.",
   "fr": "Générez un PDF avec vos repas, vos moyennes et vos aliments les plus fréquents."
  },
  "Semana": {
   "en": "Week",
   "pt-BR": "Semana",
   "fr": "Semaine"
  },
  "Mes": {
   "en": "Month",
   "pt-BR": "Mês",
   "fr": "Mois"
  },
  "Año": {
   "en": "Year",
   "pt-BR": "Ano",
   "fr": "Année"
  },
  "Generar PDF": {
   "en": "Create PDF",
   "pt-BR": "Gerar PDF",
   "fr": "Générer le PDF"
  },
  "Guardar PDF": {
   "en": "Save PDF",
   "pt-BR": "Salvar PDF",
   "fr": "Enregistrer le PDF"
  },
  "No hay comidas registradas en este periodo.": {
   "en": "No meals logged in this period.",
   "pt-BR": "Nenhuma refeição registrada neste período.",
   "fr": "Aucun repas enregistré sur cette période."
  },
  "Días registrados": {
   "en": "Days logged",
   "pt-BR": "Dias registrados",
   "fr": "Jours enregistrés"
  },
  "kcal promedio": {
   "en": "avg kcal",
   "pt-BR": "kcal média",
   "fr": "kcal moyennes"
  },
  "Proteína prom.": {
   "en": "Avg protein",
   "pt-BR": "Proteína média",
   "fr": "Protéines moy."
  },
  "Carbohidratos prom.": {
   "en": "Avg carbs",
   "pt-BR": "Carboidratos médios",
   "fr": "Glucides moy."
  },
  "Grasa prom.": {
   "en": "Avg fat",
   "pt-BR": "Gordura média",
   "fr": "Lipides moy."
  },
  "Días con meta cumplida": {
   "en": "Days goal met",
   "pt-BR": "Dias com meta cumprida",
   "fr": "Jours objectif atteint"
  },
  "kcal totales": {
   "en": "total kcal",
   "pt-BR": "kcal totais",
   "fr": "kcal totales"
  },
  "Kcal por día": {
   "en": "Kcal per day",
   "pt-BR": "Kcal por dia",
   "fr": "Kcal par jour"
  },
  "Kcal promedio por mes": {
   "en": "Average kcal per month",
   "pt-BR": "Kcal média por mês",
   "fr": "Kcal moyennes par mois"
  },
  "Dentro de la meta": {
   "en": "Within goal",
   "pt-BR": "Dentro da meta",
   "fr": "Dans l'objectif"
  },
  "Arriba de la meta": {
   "en": "Above goal",
   "pt-BR": "Acima da meta",
   "fr": "Au-dessus de l'objectif"
  },
  "Meta": {
   "en": "Goal",
   "pt-BR": "Meta",
   "fr": "Objectif"
  },
  "Carbohidratos": {
   "en": "Carbs",
   "pt-BR": "Carboidratos",
   "fr": "Glucides"
  },
  "kcal promedio por tiempo de comida": {
   "en": "Average kcal per meal",
   "pt-BR": "Kcal média por refeição",
   "fr": "Kcal moyennes par repas"
  },
  "Alimentos más frecuentes": {
   "en": "Most frequent foods",
   "pt-BR": "Alimentos mais frequentes",
   "fr": "Aliments les plus fréquents"
  },
  "Veces": {
   "en": "Times",
   "pt-BR": "Vezes",
   "fr": "Fois"
  },
  "Total": {
   "en": "Total",
   "pt-BR": "Total",
   "fr": "Total"
  },
  "Sin datos": {
   "en": "No data",
   "pt-BR": "Sem dados",
   "fr": "Aucune donnée"
  },
  "Peso inicial": {
   "en": "Starting weight",
   "pt-BR": "Peso inicial",
   "fr": "Poids initial"
  },
  "Peso final": {
   "en": "Final weight",
   "pt-BR": "Peso final",
   "fr": "Poids final"
  },
  "Cambio": {
   "en": "Change",
   "pt-BR": "Variação",
   "fr": "Variation"
  },
  "Día futuro": {
   "en": "Future day",
   "pt-BR": "Dia futuro",
   "fr": "Jour à venir"
  },
  "Sin registro": {
   "en": "Not logged",
   "pt-BR": "Sem registro",
   "fr": "Non enregistré"
  },
  "Tiempo": {
   "en": "Meal",
   "pt-BR": "Refeição",
   "fr": "Repas"
  },
  "Día": {
   "en": "Day",
   "pt-BR": "Dia",
   "fr": "Jour"
  },
  "Alimentos": {
   "en": "Foods",
   "pt-BR": "Alimentos",
   "fr": "Aliments"
  },
  "Días": {
   "en": "Days",
   "pt-BR": "Dias",
   "fr": "Jours"
  },
  "kcal prom.": {
   "en": "avg kcal",
   "pt-BR": "kcal média",
   "fr": "kcal moy."
  },
  "Detalle por día": {
   "en": "Daily detail",
   "pt-BR": "Detalhe por dia",
   "fr": "Détail par jour"
  },
  "Resumen por mes": {
   "en": "Monthly summary",
   "pt-BR": "Resumo por mês",
   "fr": "Résumé par mois"
  },
  "Generado con Rutinal": {
   "en": "Generated with Rutinal",
   "pt-BR": "Gerado com o Rutinal",
   "fr": "Généré avec Rutinal"
  },
  "Se guardó el reporte en Descargas. Ábrelo y usa Imprimir → Guardar como PDF. Actualiza la app para generar el PDF directamente.": {
   "en": "The report was saved to Downloads. Open it and use Print → Save as PDF. Update the app to create the PDF directly.",
   "pt-BR": "O relatório foi salvo em Downloads. Abra-o e use Imprimir → Salvar como PDF. Atualize o app para gerar o PDF diretamente.",
   "fr": "Le rapport a été enregistré dans Téléchargements. Ouvrez-le et utilisez Imprimer → Enregistrer en PDF. Mettez l'application à jour pour générer le PDF directement."
  },
  "No se pudo generar el PDF en este dispositivo.": {
   "en": "Couldn't create the PDF on this device.",
   "pt-BR": "Não foi possível gerar o PDF neste dispositivo.",
   "fr": "Impossible de générer le PDF sur cet appareil."
  },
  "Peso registrado": {
   "en": "Logged weight",
   "pt-BR": "Peso registrado",
   "fr": "Poids enregistré"
  },
  "Promedio diario vs meta": {
   "en": "Daily average vs goal",
   "pt-BR": "Média diária vs meta",
   "fr": "Moyenne quotidienne vs objectif"
  },
  "Meta sugerida: configura tu perfil en Editar → Nutrición.": {
   "en": "Suggested goal: set up your profile in Edit → Nutrition.",
   "pt-BR": "Meta sugerida: configure seu perfil em Editar → Nutrição.",
   "fr": "Objectif suggéré : configurez votre profil dans Modifier → Nutrition."
  },
  "Gym": {
   "en": "Gym",
   "pt-BR": "Academia",
   "fr": "Salle"
  },
  "Hoy toca": {
   "en": "Today's workout",
   "pt-BR": "Treino de hoje",
   "fr": "Séance du jour"
  },
  "Empezar": {
   "en": "Start",
   "pt-BR": "Começar",
   "fr": "Commencer"
  },
  "Continuar": {
   "en": "Continue",
   "pt-BR": "Continuar",
   "fr": "Continuer"
  },
  "Ver entrenamiento": {
   "en": "View workout",
   "pt-BR": "Ver treino",
   "fr": "Voir la séance"
  },
  "Descanso": {
   "en": "Rest",
   "pt-BR": "Descanso",
   "fr": "Repos"
  },
  "No tienes rutina asignada para hoy.": {
   "en": "You don't have a routine assigned for today.",
   "pt-BR": "Você não tem rotina para hoje.",
   "fr": "Aucune routine prévue aujourd'hui."
  },
  "Crea o importa una rutina para empezar.": {
   "en": "Create or import a routine to get started.",
   "pt-BR": "Crie ou importe uma rotina para começar.",
   "fr": "Créez ou importez une routine pour commencer."
  },
  "Entrenar otra rutina hoy": {
   "en": "Train another routine today",
   "pt-BR": "Treinar outra rotina hoje",
   "fr": "Faire une autre routine aujourd'hui"
  },
  "Mis rutinas": {
   "en": "My routines",
   "pt-BR": "Minhas rotinas",
   "fr": "Mes routines"
  },
  "Aún no tienes rutinas.": {
   "en": "You don't have any routines yet.",
   "pt-BR": "Você ainda não tem rotinas.",
   "fr": "Vous n'avez pas encore de routines."
  },
  "+ Nueva rutina": {
   "en": "+ New routine",
   "pt-BR": "+ Nova rotina",
   "fr": "+ Nouvelle routine"
  },
  "Nueva rutina": {
   "en": "New routine",
   "pt-BR": "Nova rotina",
   "fr": "Nouvelle routine"
  },
  "Editar rutina": {
   "en": "Edit routine",
   "pt-BR": "Editar rotina",
   "fr": "Modifier la routine"
  },
  "Importar PDF": {
   "en": "Import PDF",
   "pt-BR": "Importar PDF",
   "fr": "Importer un PDF"
  },
  "Historial": {
   "en": "History",
   "pt-BR": "Histórico",
   "fr": "Historique"
  },
  "Aquí aparecerán tus entrenamientos.": {
   "en": "Your workouts will show up here.",
   "pt-BR": "Seus treinos aparecerão aqui.",
   "fr": "Vos séances apparaîtront ici."
  },
  "Ejercicios e imágenes: free-exercise-db (dominio público)": {
   "en": "Exercises and images: free-exercise-db (public domain)",
   "pt-BR": "Exercícios e imagens: free-exercise-db (domínio público)",
   "fr": "Exercices et images : free-exercise-db (domaine public)"
  },
  "Elige la rutina de hoy": {
   "en": "Choose today's routine",
   "pt-BR": "Escolha a rotina de hoje",
   "fr": "Choisissez la routine du jour"
  },
  "Circuito": {
   "en": "Circuit",
   "pt-BR": "Circuito",
   "fr": "Circuit"
  },
  "alternar ejercicios": {
   "en": "alternate exercises",
   "pt-BR": "alternar exercícios",
   "fr": "alterner les exercices"
  },
  "Periodo": {
   "en": "Phase",
   "pt-BR": "Período",
   "fr": "Période"
  },
  "Calentamiento": {
   "en": "Warm-up",
   "pt-BR": "Aquecimento",
   "fr": "Échauffement"
  },
  "Notas": {
   "en": "Notes",
   "pt-BR": "Notas",
   "fr": "Notes"
  },
  "Indicaciones": {
   "en": "Instructions",
   "pt-BR": "Orientações",
   "fr": "Consignes"
  },
  "Músculos": {
   "en": "Muscles",
   "pt-BR": "Músculos",
   "fr": "Muscles"
  },
  "Tempo": {
   "en": "Tempo",
   "pt-BR": "Cadência",
   "fr": "Tempo"
  },
  "Compartir cargas": {
   "en": "Share loads",
   "pt-BR": "Compartilhar cargas",
   "fr": "Partager les charges"
  },
  "Terminar entrenamiento": {
   "en": "Finish workout",
   "pt-BR": "Terminar treino",
   "fr": "Terminer la séance"
  },
  "✓ Entrenamiento terminado": {
   "en": "✓ Workout finished",
   "pt-BR": "✓ Treino concluído",
   "fr": "✓ Séance terminée"
  },
  "Última vez": {
   "en": "Last time",
   "pt-BR": "Última vez",
   "fr": "Dernière fois"
  },
  "reps": {
   "en": "reps",
   "pt-BR": "reps",
   "fr": "rép."
  },
  "Todavía no registras cargas en este entrenamiento.": {
   "en": "You haven't logged any loads in this workout yet.",
   "pt-BR": "Você ainda não registrou cargas neste treino.",
   "fr": "Vous n'avez encore enregistré aucune charge pour cette séance."
  },
  "Músculo": {
   "en": "Muscle",
   "pt-BR": "Músculo",
   "fr": "Muscle"
  },
  "Secundarios": {
   "en": "Secondary",
   "pt-BR": "Secundários",
   "fr": "Secondaires"
  },
  "Equipo": {
   "en": "Equipment",
   "pt-BR": "Equipamento",
   "fr": "Équipement"
  },
  "Este ejercicio no está vinculado a la base. Vincúlalo para ver su animación y músculos.": {
   "en": "This exercise isn't linked to the database. Link it to see its animation and muscles.",
   "pt-BR": "Este exercício não está vinculado à base. Vincule-o para ver a animação e os músculos.",
   "fr": "Cet exercice n'est pas lié à la base. Liez-le pour voir son animation et ses muscles."
  },
  "Cambiar ejercicio vinculado": {
   "en": "Change linked exercise",
   "pt-BR": "Trocar exercício vinculado",
   "fr": "Changer l'exercice lié"
  },
  "Vincular con la base": {
   "en": "Link to database",
   "pt-BR": "Vincular à base",
   "fr": "Lier à la base"
  },
  "Agregar foto": {
   "en": "Add photo",
   "pt-BR": "Adicionar foto",
   "fr": "Ajouter une photo"
  },
  "Quitar foto": {
   "en": "Remove photo",
   "pt-BR": "Remover foto",
   "fr": "Retirer la photo"
  },
  "‹ Volver": {
   "en": "‹ Back",
   "pt-BR": "‹ Voltar",
   "fr": "‹ Retour"
  },
  "Sin imagen": {
   "en": "No image",
   "pt-BR": "Sem imagem",
   "fr": "Pas d'image"
  },
  "Buscar ejercicio": {
   "en": "Find exercise",
   "pt-BR": "Buscar exercício",
   "fr": "Chercher un exercice"
  },
  "Busca en español o inglés (ej. press inclinado, remo)": {
   "en": "Search in Spanish or English (e.g. incline press, row)",
   "pt-BR": "Busque em espanhol ou inglês (ex. incline press, row)",
   "fr": "Cherchez en espagnol ou en anglais (ex. incline press, row)"
  },
  "Cargando ejercicios…": {
   "en": "Loading exercises…",
   "pt-BR": "Carregando exercícios…",
   "fr": "Chargement des exercices…"
  },
  "Escribe el nombre del ejercicio.": {
   "en": "Type the exercise name.",
   "pt-BR": "Digite o nome do exercício.",
   "fr": "Saisissez le nom de l'exercice."
  },
  "No se pudo cargar la base de ejercicios.": {
   "en": "Couldn't load the exercise database.",
   "pt-BR": "Não foi possível carregar a base de exercícios.",
   "fr": "Impossible de charger la base d'exercices."
  },
  "Nombre del ejercicio": {
   "en": "Exercise name",
   "pt-BR": "Nome do exercício",
   "fr": "Nom de l'exercice"
  },
  "Series × reps": {
   "en": "Sets × reps",
   "pt-BR": "Séries × reps",
   "fr": "Séries × rép."
  },
  "Descanso entre series": {
   "en": "Rest between sets",
   "pt-BR": "Descanso entre séries",
   "fr": "Repos entre les séries"
  },
  "Cambiar imagen": {
   "en": "Change image",
   "pt-BR": "Trocar imagem",
   "fr": "Changer l'image"
  },
  "Vincular": {
   "en": "Link",
   "pt-BR": "Vincular",
   "fr": "Lier"
  },
  "Quitar": {
   "en": "Remove",
   "pt-BR": "Remover",
   "fr": "Retirer"
  },
  "Nombre de la rutina": {
   "en": "Routine name",
   "pt-BR": "Nome da rotina",
   "fr": "Nom de la routine"
  },
  "Ej. Día 1 · Pecho / espalda": {
   "en": "e.g. Day 1 · Chest / back",
   "pt-BR": "Ex. Dia 1 · Peito / costas",
   "fr": "Ex. Jour 1 · Pectoraux / dos"
  },
  "Días de la semana": {
   "en": "Days of the week",
   "pt-BR": "Dias da semana",
   "fr": "Jours de la semaine"
  },
  "Agrega tu primer ejercicio.": {
   "en": "Add your first exercise.",
   "pt-BR": "Adicione seu primeiro exercício.",
   "fr": "Ajoutez votre premier exercice."
  },
  "+ Agregar ejercicio": {
   "en": "+ Add exercise",
   "pt-BR": "+ Adicionar exercício",
   "fr": "+ Ajouter un exercice"
  },
  "Duplicar rutina": {
   "en": "Duplicate routine",
   "pt-BR": "Duplicar rotina",
   "fr": "Dupliquer la routine"
  },
  "Eliminar rutina": {
   "en": "Delete routine",
   "pt-BR": "Excluir rotina",
   "fr": "Supprimer la routine"
  },
  "Ponle nombre a la rutina.": {
   "en": "Give the routine a name.",
   "pt-BR": "Dê um nome à rotina.",
   "fr": "Donnez un nom à la routine."
  },
  "Agrega al menos un ejercicio.": {
   "en": "Add at least one exercise.",
   "pt-BR": "Adicione pelo menos um exercício.",
   "fr": "Ajoutez au moins un exercice."
  },
  "¿Eliminar esta rutina? Tu historial de cargas se conserva.": {
   "en": "Delete this routine? Your load history is kept.",
   "pt-BR": "Excluir esta rotina? Seu histórico de cargas é mantido.",
   "fr": "Supprimer cette routine ? Votre historique de charges est conservé."
  },
  "Leyendo el PDF…": {
   "en": "Reading the PDF…",
   "pt-BR": "Lendo o PDF…",
   "fr": "Lecture du PDF…"
  },
  "Extrayendo fotos de los ejercicios…": {
   "en": "Extracting exercise photos…",
   "pt-BR": "Extraindo fotos dos exercícios…",
   "fr": "Extraction des photos des exercices…"
  },
  "No encontré ejercicios en este PDF. Puedes crear la rutina a mano.": {
   "en": "I couldn't find any exercises in this PDF. You can create the routine manually.",
   "pt-BR": "Não encontrei exercícios neste PDF. Você pode criar a rotina manualmente.",
   "fr": "Aucun exercice trouvé dans ce PDF. Vous pouvez créer la routine à la main."
  },
  "No se pudo leer el PDF.": {
   "en": "Couldn't read the PDF.",
   "pt-BR": "Não foi possível ler o PDF.",
   "fr": "Impossible de lire le PDF."
  },
  "Revisa lo que encontré en el PDF y guarda.": {
   "en": "Check what I found in the PDF and save.",
   "pt-BR": "Revise o que encontrei no PDF e salve.",
   "fr": "Vérifiez ce que j'ai trouvé dans le PDF et enregistrez."
  },
  "ejercicios": {
   "en": "exercises",
   "pt-BR": "exercícios",
   "fr": "exercices"
  },
  "Abdomen": {
   "en": "Abs",
   "pt-BR": "Abdômen",
   "fr": "Abdominaux"
  },
  "Abductores": {
   "en": "Abductors",
   "pt-BR": "Abdutores",
   "fr": "Abducteurs"
  },
  "Aductores": {
   "en": "Adductors",
   "pt-BR": "Adutores",
   "fr": "Adducteurs"
  },
  "Bíceps": {
   "en": "Biceps",
   "pt-BR": "Bíceps",
   "fr": "Biceps"
  },
  "Pantorrillas": {
   "en": "Calves",
   "pt-BR": "Panturrilhas",
   "fr": "Mollets"
  },
  "Pecho": {
   "en": "Chest",
   "pt-BR": "Peito",
   "fr": "Pectoraux"
  },
  "Pierna": {
   "en": "Legs",
   "pt-BR": "Perna",
   "fr": "Jambes"
  },
  "Espalda": {
   "en": "Back",
   "pt-BR": "Costas",
   "fr": "Dos"
  },
  "Hombro": {
   "en": "Shoulder",
   "pt-BR": "Ombro",
   "fr": "Épaule"
  },
  "Brazo": {
   "en": "Arms",
   "pt-BR": "Braço",
   "fr": "Bras"
  },
  "Core": {
   "en": "Core",
   "pt-BR": "Core",
   "fr": "Gainage"
  },
  "Antebrazos": {
   "en": "Forearms",
   "pt-BR": "Antebraços",
   "fr": "Avant-bras"
  },
  "Glúteos": {
   "en": "Glutes",
   "pt-BR": "Glúteos",
   "fr": "Fessiers"
  },
  "Isquiotibiales": {
   "en": "Hamstrings",
   "pt-BR": "Posteriores da coxa",
   "fr": "Ischio-jambiers"
  },
  "Dorsales": {
   "en": "Lats",
   "pt-BR": "Dorsais",
   "fr": "Dorsaux"
  },
  "Espalda baja": {
   "en": "Lower back",
   "pt-BR": "Lombar",
   "fr": "Bas du dos"
  },
  "Espalda media": {
   "en": "Middle back",
   "pt-BR": "Meio das costas",
   "fr": "Milieu du dos"
  },
  "Cuello": {
   "en": "Neck",
   "pt-BR": "Pescoço",
   "fr": "Cou"
  },
  "Cuádriceps": {
   "en": "Quads",
   "pt-BR": "Quadríceps",
   "fr": "Quadriceps"
  },
  "Hombros": {
   "en": "Shoulders",
   "pt-BR": "Ombros",
   "fr": "Épaules"
  },
  "Trapecios": {
   "en": "Traps",
   "pt-BR": "Trapézios",
   "fr": "Trapèzes"
  },
  "Tríceps": {
   "en": "Triceps",
   "pt-BR": "Tríceps",
   "fr": "Triceps"
  },
  "Barra": {
   "en": "Barbell",
   "pt-BR": "Barra",
   "fr": "Barre"
  },
  "Mancuernas": {
   "en": "Dumbbells",
   "pt-BR": "Halteres",
   "fr": "Haltères"
  },
  "Polea": {
   "en": "Cable",
   "pt-BR": "Polia",
   "fr": "Poulie"
  },
  "Máquina": {
   "en": "Machine",
   "pt-BR": "Máquina",
   "fr": "Machine"
  },
  "Kettlebell": {
   "en": "Kettlebell",
   "pt-BR": "Kettlebell",
   "fr": "Kettlebell"
  },
  "Bandas": {
   "en": "Bands",
   "pt-BR": "Elásticos",
   "fr": "Élastiques"
  },
  "Balón medicinal": {
   "en": "Medicine ball",
   "pt-BR": "Medicine ball",
   "fr": "Médecine-ball"
  },
  "Fitball": {
   "en": "Exercise ball",
   "pt-BR": "Bola suíça",
   "fr": "Ballon de gym"
  },
  "Foam roller": {
   "en": "Foam roller",
   "pt-BR": "Rolo de liberação",
   "fr": "Rouleau de massage"
  },
  "Barra Z": {
   "en": "EZ bar",
   "pt-BR": "Barra W",
   "fr": "Barre EZ"
  },
  "Otro": {
   "en": "Other",
   "pt-BR": "Outro",
   "fr": "Autre"
  },
  "Empieza aquí": {
   "en": "Start here",
   "pt-BR": "Comece aqui",
   "fr": "Commencez ici"
  },
  "Importa el PDF de tu coach o arma tu rutina.": {
   "en": "Import your coach's PDF or build your own routine.",
   "pt-BR": "Importe o PDF do seu coach ou monte sua rotina.",
   "fr": "Importez le PDF de votre coach ou créez votre routine."
  },
  "toca un día para cambiarlo": {
   "en": "tap a day to change it",
   "pt-BR": "toque um dia para mudar",
   "fr": "touchez un jour pour le changer"
  },
  "+ Nueva": {
   "en": "+ New",
   "pt-BR": "+ Nova",
   "fr": "+ Nouvelle"
  },
  "series": {
   "en": "sets",
   "pt-BR": "séries",
   "fr": "séries"
  },
  "Indicaciones del coach": {
   "en": "Coach's instructions",
   "pt-BR": "Orientações do coach",
   "fr": "Consignes du coach"
  },
  "¡A la siguiente serie!": {
   "en": "Next set!",
   "pt-BR": "Próxima série!",
   "fr": "Série suivante !"
  },
  "OK": {
   "en": "OK",
   "pt-BR": "OK",
   "fr": "OK"
  },
  "+30 s": {
   "en": "+30 s",
   "pt-BR": "+30 s",
   "fr": "+30 s"
  },
  "Saltar": {
   "en": "Skip",
   "pt-BR": "Pular",
   "fr": "Passer"
  },
  "toca uno para editarlo": {
   "en": "tap one to edit it",
   "pt-BR": "toque um para editar",
   "fr": "touchez-en un pour le modifier"
  },
  "Listo": {
   "en": "Done",
   "pt-BR": "Pronto",
   "fr": "OK"
  },
  "en lugar de": {
   "en": "instead of",
   "pt-BR": "no lugar de",
   "fr": "au lieu de"
  },
  "⇄ Reemplazar ejercicio": {
   "en": "⇄ Replace exercise",
   "pt-BR": "⇄ Substituir exercício",
   "fr": "⇄ Remplacer l'exercice"
  },
  "↺ Volver al original": {
   "en": "↺ Back to original",
   "pt-BR": "↺ Voltar ao original",
   "fr": "↺ Revenir à l'original"
  },
  "Reemplazar ejercicio": {
   "en": "Replace exercise",
   "pt-BR": "Substituir exercício",
   "fr": "Remplacer l'exercice"
  },
  "Solo hoy": {
   "en": "Today only",
   "pt-BR": "Só hoje",
   "fr": "Aujourd'hui seulement"
  },
  "Cambiar en la rutina": {
   "en": "Change in routine",
   "pt-BR": "Mudar na rotina",
   "fr": "Changer dans la routine"
  },
  "Sugerencias para los mismos músculos": {
   "en": "Suggestions for the same muscles",
   "pt-BR": "Sugestões para os mesmos músculos",
   "fr": "Suggestions pour les mêmes muscles"
  },
  "Reemplazar": {
   "en": "Replace",
   "pt-BR": "Substituir",
   "fr": "Remplacer"
  },
  "por:": {
   "en": "with:",
   "pt-BR": "por:",
   "fr": "par :"
  },
  "Primera vez": {
   "en": "First time",
   "pt-BR": "Primeira vez",
   "fr": "Première fois"
  },
  "Elige una carga con la que llegues al RIR indicado y regístrala.": {
   "en": "Pick a load that gets you to the target RIR and log it.",
   "pt-BR": "Escolha uma carga com a qual você chegue ao RIR indicado e registre.",
   "fr": "Choisissez une charge qui vous amène au RIR indiqué et enregistrez-la."
  },
  "Regresar": {
   "en": "Regress",
   "pt-BR": "Regredir",
   "fr": "Régresser"
  },
  "Progresar": {
   "en": "Progress",
   "pt-BR": "Progredir",
   "fr": "Progresser"
  },
  "Mantén la carga.": {
   "en": "Keep the load.",
   "pt-BR": "Mantenha a carga.",
   "fr": "Gardez la charge."
  },
  "Dolor (NPRS)": {
   "en": "Pain (NPRS)",
   "pt-BR": "Dor (NPRS)",
   "fr": "Douleur (NPRS)"
  },
  "Esfuerzo (RPE)": {
   "en": "Effort (RPE)",
   "pt-BR": "Esforço (RPE)",
   "fr": "Effort (RPE)"
  },
  "Sin dolor": {
   "en": "No pain",
   "pt-BR": "Sem dor",
   "fr": "Pas de douleur"
  },
  "Leve": {
   "en": "Mild",
   "pt-BR": "Leve",
   "fr": "Légère"
  },
  "Severo": {
   "en": "Severe",
   "pt-BR": "Grave",
   "fr": "Sévère"
  },
  "Muy mal": {
   "en": "Very bad",
   "pt-BR": "Muito mal",
   "fr": "Très mal"
  },
  "Mal": {
   "en": "Bad",
   "pt-BR": "Mal",
   "fr": "Mal"
  },
  "Normal": {
   "en": "Okay",
   "pt-BR": "Normal",
   "fr": "Normal"
  },
  "Bien": {
   "en": "Good",
   "pt-BR": "Bem",
   "fr": "Bien"
  },
  "Excelente": {
   "en": "Great",
   "pt-BR": "Excelente",
   "fr": "Excellent"
  },
  "¿Cómo te sentiste?": {
   "en": "How did you feel?",
   "pt-BR": "Como você se sentiu?",
   "fr": "Comment vous êtes-vous senti ?"
  },
  "kg de volumen": {
   "en": "kg of volume",
   "pt-BR": "kg de volume",
   "fr": "kg de volume"
  },
  "kg/min (densidad)": {
   "en": "kg/min (density)",
   "pt-BR": "kg/min (densidade)",
   "fr": "kg/min (densité)"
  },
  "Al terminar, ¿cómo te sentiste?": {
   "en": "When you finished, how did you feel?",
   "pt-BR": "Ao terminar, como você se sentiu?",
   "fr": "À la fin, comment vous êtes-vous senti ?"
  },
  "0 sin dolor · 1–3 leve · 4–6 moderado · 7–10 severo": {
   "en": "0 no pain · 1–3 mild · 4–6 moderate · 7–10 severe",
   "pt-BR": "0 sem dor · 1–3 leve · 4–6 moderada · 7–10 grave",
   "fr": "0 pas de douleur · 1–3 légère · 4–6 modérée · 7–10 sévère"
  },
  "Fatiga de la sesión: 10 = esfuerzo máximo": {
   "en": "Session fatigue: 10 = maximum effort",
   "pt-BR": "Fadiga da sessão: 10 = esforço máximo",
   "fr": "Fatigue de la séance : 10 = effort maximal"
  },
  "Notas (opcional)": {
   "en": "Notes (optional)",
   "pt-BR": "Notas (opcional)",
   "fr": "Notes (facultatif)"
  },
  "Ej. molestia en hombro derecho en el press": {
   "en": "e.g. right shoulder discomfort on the press",
   "pt-BR": "Ex. incômodo no ombro direito no supino",
   "fr": "Ex. gêne à l'épaule droite au développé"
  },
  "Guardar y terminar": {
   "en": "Save and finish",
   "pt-BR": "Salvar e terminar",
   "fr": "Enregistrer et terminer"
  },
  "Progreso": {
   "en": "Progress",
   "pt-BR": "Progresso",
   "fr": "Progrès"
  },
  "Esta semana": {
   "en": "This week",
   "pt-BR": "Esta semana",
   "fr": "Cette semaine"
  },
  "Frecuencia (sesiones)": {
   "en": "Frequency (sessions)",
   "pt-BR": "Frequência (sessões)",
   "fr": "Fréquence (séances)"
  },
  "Series (volumen)": {
   "en": "Sets (volume)",
   "pt-BR": "Séries (volume)",
   "fr": "Séries (volume)"
  },
  "RPE promedio (intensidad)": {
   "en": "Avg RPE (intensity)",
   "pt-BR": "RPE médio (intensidade)",
   "fr": "RPE moyen (intensité)"
  },
  "Dolor NPRS promedio": {
   "en": "Avg NPRS pain",
   "pt-BR": "Dor NPRS média",
   "fr": "Douleur NPRS moyenne"
  },
  "Dolor, fatiga y cómo te sentiste": {
   "en": "Pain, fatigue and how you felt",
   "pt-BR": "Dor, fadiga e como você se sentiu",
   "fr": "Douleur, fatigue et ressenti"
  },
  "RPE sesión": {
   "en": "Session RPE",
   "pt-BR": "RPE da sessão",
   "fr": "RPE de la séance"
  },
  "Cómo te sentiste": {
   "en": "How you felt",
   "pt-BR": "Como você se sentiu",
   "fr": "Ressenti"
  },
  "Al terminar cada entrenamiento registra cómo te sentiste para ver la gráfica.": {
   "en": "Log how you felt after each workout to see the chart.",
   "pt-BR": "Registre como você se sentiu ao terminar cada treino para ver o gráfico.",
   "fr": "Notez votre ressenti après chaque séance pour voir le graphique."
  },
  "Volumen por semana (kg)": {
   "en": "Volume per week (kg)",
   "pt-BR": "Volume por semana (kg)",
   "fr": "Volume par semaine (kg)"
  },
  "Series por músculo esta semana": {
   "en": "Sets per muscle this week",
   "pt-BR": "Séries por músculo nesta semana",
   "fr": "Séries par muscle cette semaine"
  },
  "Sin series esta semana.": {
   "en": "No sets this week.",
   "pt-BR": "Nenhuma série nesta semana.",
   "fr": "Aucune série cette semaine."
  },
  "1RM estimado": {
   "en": "Estimated 1RM",
   "pt-BR": "1RM estimado",
   "fr": "1RM estimé"
  },
  "Registra cargas para ver tu 1RM estimado.": {
   "en": "Log loads to see your estimated 1RM.",
   "pt-BR": "Registre cargas para ver seu 1RM estimado.",
   "fr": "Enregistrez des charges pour voir votre 1RM estimé."
  },
  "Criterios": {
   "en": "Criteria",
   "pt-BR": "Critérios",
   "fr": "Critères"
  },
  "Progresión": {
   "en": "Progression",
   "pt-BR": "Progressão",
   "fr": "Progression"
  },
  "Cada 2–3 semanas, modificando solo 1 variable (carga, reps, series o tempo) para no aumentar el riesgo de lesión.": {
   "en": "Every 2–3 weeks, changing only 1 variable (load, reps, sets or tempo) so you don't raise the risk of injury.",
   "pt-BR": "A cada 2–3 semanas, mudando só 1 variável (carga, reps, séries ou cadência) para não aumentar o risco de lesão.",
   "fr": "Toutes les 2–3 semaines, en ne modifiant qu'une variable (charge, rép., séries ou tempo) pour ne pas augmenter le risque de blessure."
  },
  "Regresión": {
   "en": "Regression",
   "pt-BR": "Regressão",
   "fr": "Régression"
  },
  "Si el dolor (NPRS) llega a 4/10 o sube 2 puntos, baja ~10% la carga o 1 serie.": {
   "en": "If pain (NPRS) reaches 4/10 or rises 2 points, lower the load ~10% or drop 1 set.",
   "pt-BR": "Se a dor (NPRS) chegar a 4/10 ou subir 2 pontos, reduza ~10% a carga ou 1 série.",
   "fr": "Si la douleur (NPRS) atteint 4/10 ou augmente de 2 points, baissez la charge d'~10 % ou retirez 1 série."
  },
  "2–3 min entre series.": {
   "en": "2–3 min between sets.",
   "pt-BR": "2–3 min entre séries.",
   "fr": "2–3 min entre les séries."
  },
  "Intensidad": {
   "en": "Intensity",
   "pt-BR": "Intensidade",
   "fr": "Intensité"
  },
  "%1RM, RIR y RPE. El 1RM se estima con tus series (fórmula de Epley).": {
   "en": "%1RM, RIR and RPE. Your 1RM is estimated from your sets (Epley formula).",
   "pt-BR": "%1RM, RIR e RPE. O 1RM é estimado com suas séries (fórmula de Epley).",
   "fr": "%1RM, RIR et RPE. Le 1RM est estimé à partir de vos séries (formule d'Epley)."
  },
  "Frecuencia": {
   "en": "Frequency",
   "pt-BR": "Frequência",
   "fr": "Fréquence"
  },
  "1RM est.": {
   "en": "Est. 1RM",
   "pt-BR": "1RM est.",
   "fr": "1RM est."
  },
  "✓ Entrenamiento terminado · editar cómo me sentí": {
   "en": "✓ Workout finished · edit how I felt",
   "pt-BR": "✓ Treino concluído · editar como me senti",
   "fr": "✓ Séance terminée · modifier mon ressenti"
  },
  "Para reducir el riesgo de lesión, progresa cada 2–3 semanas y cambia solo 1 variable a la vez.": {
   "en": "To reduce injury risk, progress every 2–3 weeks and change only 1 variable at a time.",
   "pt-BR": "Para reduzir o risco de lesão, progrida a cada 2–3 semanas e mude só 1 variável por vez.",
   "fr": "Pour réduire le risque de blessure, progressez toutes les 2–3 semaines et ne changez qu'une variable à la fois."
  },
  "¿Guardar de todos modos?": {
   "en": "Save anyway?",
   "pt-BR": "Salvar mesmo assim?",
   "fr": "Enregistrer quand même ?"
  },
  "cambio hace": {
   "en": "changed",
   "pt-BR": "mudança há",
   "fr": "modifié il y a"
  },
  "días": {
   "en": "days ago",
   "pt-BR": "dias",
   "fr": "jours"
  },
  "Dolor": {
   "en": "Pain",
   "pt-BR": "Dor",
   "fr": "Douleur"
  },
  "Al terminar": {
   "en": "Afterwards",
   "pt-BR": "Ao terminar",
   "fr": "À la fin"
  },
  "kg totales": {
   "en": "total kg",
   "pt-BR": "kg totais",
   "fr": "kg au total"
  },
  "Alta en proteína": {
   "en": "High in protein",
   "pt-BR": "Rica em proteína",
   "fr": "Riche en protéines"
  },
  "Buena proteína": {
   "en": "Good protein",
   "pt-BR": "Boa proteína",
   "fr": "Bon apport en protéines"
  },
  "Buena fibra": {
   "en": "Good fiber",
   "pt-BR": "Boa fibra",
   "fr": "Bon apport en fibres"
  },
  "Mucha azúcar": {
   "en": "High in sugar",
   "pt-BR": "Muito açúcar",
   "fr": "Beaucoup de sucre"
  },
  "Grasa saturada alta": {
   "en": "High saturated fat",
   "pt-BR": "Gordura saturada alta",
   "fr": "Graisses saturées élevées"
  },
  "Mucho sodio": {
   "en": "High in sodium",
   "pt-BR": "Muito sódio",
   "fr": "Beaucoup de sodium"
  },
  "Densa en calorías": {
   "en": "Calorie-dense",
   "pt-BR": "Densa em calorias",
   "fr": "Dense en calories"
  },
  "Ligera": {
   "en": "Light",
   "pt-BR": "Leve",
   "fr": "Léger"
  },
  "Ultraprocesado (NOVA 4)": {
   "en": "Ultra-processed (NOVA 4)",
   "pt-BR": "Ultraprocessado (NOVA 4)",
   "fr": "Ultra-transformé (NOVA 4)"
  },
  "Buena": {
   "en": "Good",
   "pt-BR": "Boa",
   "fr": "Bon"
  },
  "Con moderación": {
   "en": "In moderation",
   "pt-BR": "Com moderação",
   "fr": "Avec modération"
  },
  "Gusto ocasional": {
   "en": "Occasional treat",
   "pt-BR": "Só de vez em quando",
   "fr": "Plaisir occasionnel"
  },
  "para": {
   "en": "for",
   "pt-BR": "para",
   "fr": "pour"
  },
  "Te quedan": {
   "en": "You have",
   "pt-BR": "Restam",
   "fr": "Il vous reste"
  },
  "kcal hoy": {
   "en": "kcal left today",
   "pt-BR": "kcal hoje",
   "fr": "kcal aujourd'hui"
  },
  "Ya te pasaste": {
   "en": "You're over by",
   "pt-BR": "Você já passou",
   "fr": "Vous avez dépassé de"
  },
  "Hoy te caben hasta": {
   "en": "Today you can have up to",
   "pt-BR": "Hoje cabem até",
   "fr": "Aujourd'hui, jusqu'à"
  },
  "Lo que te limita:": {
   "en": "What limits you:",
   "pt-BR": "O que limita:",
   "fr": "Ce qui vous limite :"
  },
  "las calorías que te quedan": {
   "en": "the calories you have left",
   "pt-BR": "as calorias que restam",
   "fr": "les calories qu'il vous reste"
  },
  "la grasa que te queda": {
   "en": "the fat you have left",
   "pt-BR": "a gordura que resta",
   "fr": "les lipides qu'il vous reste"
  },
  "los carbohidratos que te quedan": {
   "en": "the carbs you have left",
   "pt-BR": "os carboidratos que restam",
   "fr": "les glucides qu'il vous reste"
  },
  "el azúcar recomendado del día": {
   "en": "the recommended daily sugar",
   "pt-BR": "o açúcar recomendado do dia",
   "fr": "le sucre recommandé par jour"
  },
  "el sodio recomendado del día": {
   "en": "the recommended daily sodium",
   "pt-BR": "o sódio recomendado do dia",
   "fr": "le sodium recommandé par jour"
  },
  "que es un gusto ocasional (~10% de tus kcal)": {
   "en": "it's an occasional treat (~10% of your kcal)",
   "pt-BR": "é só de vez em quando (~10% das suas kcal)",
   "fr": "c'est un plaisir occasionnel (~10 % de vos kcal)"
  },
  "Hoy ya no te cabe": {
   "en": "No room for it today",
   "pt-BR": "Hoje já não cabe",
   "fr": "Plus de place aujourd'hui"
  },
  "te quedarían": {
   "en": "you'd have left",
   "pt-BR": "restariam",
   "fr": "il vous resterait"
  },
  "Te pasas de lo recomendado por": {
   "en": "Over the recommended amount by",
   "pt-BR": "Você passa do recomendado em",
   "fr": "Vous dépassez la quantité conseillée de"
  },
  "Dentro de tu meta": {
   "en": "Within your goal",
   "pt-BR": "Dentro da sua meta",
   "fr": "Dans votre objectif"
  },
  "Te cabe sin problema": {
   "en": "Fits your day easily",
   "pt-BR": "Cabe sem problema",
   "fr": "Ça rentre sans problème"
  },
  "Una porción de": {
   "en": "A serving of",
   "pt-BR": "Uma porção de",
   "fr": "Une portion de"
  },
  "son": {
   "en": "is",
   "pt-BR": "são",
   "fr": "fait"
  },
  "Calorías": {
   "en": "Calories",
   "pt-BR": "Calorias",
   "fr": "Calories"
  },
  "Proteína": {
   "en": "Protein",
   "pt-BR": "Proteína",
   "fr": "Protéines"
  },
  "Azúcares": {
   "en": "Sugars",
   "pt-BR": "Açúcares",
   "fr": "Sucres"
  },
  "Grasa saturada": {
   "en": "Saturated fat",
   "pt-BR": "Gordura saturada",
   "fr": "Graisses saturées"
  },
  "Fibra": {
   "en": "Fiber",
   "pt-BR": "Fibra",
   "fr": "Fibres"
  },
  "Sodio": {
   "en": "Sodium",
   "pt-BR": "Sódio",
   "fr": "Sodium"
  },
  "Bajo": {
   "en": "Low",
   "pt-BR": "Baixo",
   "fr": "Faible"
  },
  "Medio": {
   "en": "Medium",
   "pt-BR": "Médio",
   "fr": "Moyen"
  },
  "Sobresale": {
   "en": "Stands out",
   "pt-BR": "Destaque",
   "fr": "Excellent"
  },
  "Suficiente": {
   "en": "Enough",
   "pt-BR": "Suficiente",
   "fr": "Suffisant"
  },
  "Poca": {
   "en": "Low",
   "pt-BR": "Pouca",
   "fr": "Peu"
  },
  "Se pasa": {
   "en": "Over",
   "pt-BR": "Passa",
   "fr": "Dépasse"
  },
  "Denso": {
   "en": "Dense",
   "pt-BR": "Denso",
   "fr": "Dense"
  },
  "Tabla nutricional": {
   "en": "Nutrition facts",
   "pt-BR": "Tabela nutricional",
   "fr": "Valeurs nutritionnelles"
  },
  "Tu porción": {
   "en": "Your serving",
   "pt-BR": "Sua porção",
   "fr": "Votre portion"
  },
  "Sobresale / bien": {
   "en": "Stands out / good",
   "pt-BR": "Destaque / bom",
   "fr": "Excellent / bien"
  },
  "Alto o se pasa": {
   "en": "High or over",
   "pt-BR": "Alto ou passa",
   "fr": "Élevé ou dépasse"
  },
  "% = parte de tu meta del día que cubre tu porción": {
   "en": "% = share of your daily goal covered by your serving",
   "pt-BR": "% = parte da sua meta do dia que sua porção cobre",
   "fr": "% = part de votre objectif du jour couverte par votre portion"
  },
  "Sobresale en": {
   "en": "Stands out for",
   "pt-BR": "Destaca-se em",
   "fr": "Points forts"
  },
  "Cuidado con": {
   "en": "Watch out for",
   "pt-BR": "Cuidado com",
   "fr": "Attention à"
  },
  "Cantidad recomendada": {
   "en": "Recommended amount",
   "pt-BR": "Quantidade recomendada",
   "fr": "Quantité recommandée"
  },
  "Puedes comer hasta": {
   "en": "You can eat up to",
   "pt-BR": "Você pode comer até",
   "fr": "Vous pouvez manger jusqu'à"
  },
  "Puedes comerlo sin problema": {
   "en": "You can eat it freely",
   "pt-BR": "Pode comer sem problema",
   "fr": "Vous pouvez en manger sans souci"
  },
  "Mejor déjalo para otro día": {
   "en": "Better leave it for another day",
   "pt-BR": "Melhor deixar para outro dia",
   "fr": "Mieux vaut le garder pour un autre jour"
  },
  "Según las calorías que te quedan hoy.": {
   "en": "Based on the calories you have left today.",
   "pt-BR": "Conforme as calorias que restam hoje.",
   "fr": "Selon les calories qu'il vous reste aujourd'hui."
  },
  "Según la grasa que te queda hoy.": {
   "en": "Based on the fat you have left today.",
   "pt-BR": "Conforme a gordura que resta hoje.",
   "fr": "Selon les lipides qu'il vous reste aujourd'hui."
  },
  "Según los carbohidratos que te quedan hoy.": {
   "en": "Based on the carbs you have left today.",
   "pt-BR": "Conforme os carboidratos que restam hoje.",
   "fr": "Selon les glucides qu'il vous reste aujourd'hui."
  },
  "Para no pasarte del azúcar recomendado al día.": {
   "en": "So you stay within the recommended daily sugar.",
   "pt-BR": "Para não passar do açúcar recomendado por dia.",
   "fr": "Pour ne pas dépasser le sucre recommandé par jour."
  },
  "Para no pasarte del sodio recomendado al día.": {
   "en": "So you stay within the recommended daily sodium.",
   "pt-BR": "Para não passar do sódio recomendado por dia.",
   "fr": "Pour ne pas dépasser le sodium recommandé par jour."
  },
  "Es un gusto ocasional: lo ideal es que no pase de ~10% de tus calorías del día.": {
   "en": "It's an occasional treat: ideally no more than ~10% of your daily calories.",
   "pt-BR": "É para de vez em quando: o ideal é não passar de ~10% das suas calorias do dia.",
   "fr": "C'est un plaisir occasionnel : idéalement pas plus de ~10 % de vos calories du jour."
  },
  "Ya alcanzaste tus calorías de hoy.": {
   "en": "You've already reached today's calories.",
   "pt-BR": "Você já atingiu suas calorias de hoje.",
   "fr": "Vous avez déjà atteint vos calories du jour."
  },
  "Ya alcanzaste tu grasa de hoy.": {
   "en": "You've already reached today's fat.",
   "pt-BR": "Você já atingiu sua gordura de hoje.",
   "fr": "Vous avez déjà atteint vos lipides du jour."
  },
  "Ya alcanzaste tus carbohidratos de hoy.": {
   "en": "You've already reached today's carbs.",
   "pt-BR": "Você já atingiu seus carboidratos de hoje.",
   "fr": "Vous avez déjà atteint vos glucides du jour."
  },
  "Ya alcanzaste el azúcar recomendado de hoy.": {
   "en": "You've already reached today's recommended sugar.",
   "pt-BR": "Você já atingiu o açúcar recomendado de hoje.",
   "fr": "Vous avez déjà atteint le sucre recommandé du jour."
  },
  "Ya alcanzaste el sodio recomendado de hoy.": {
   "en": "You've already reached today's recommended sodium.",
   "pt-BR": "Você já atingiu o sódio recomendado de hoje.",
   "fr": "Vous avez déjà atteint le sodium recommandé du jour."
  },
  "Es más de lo recomendado por": {
   "en": "Over the recommended amount by",
   "pt-BR": "Passa do recomendado em",
   "fr": "Dépasse la quantité recommandée de"
  },
  "Alta en fibra": {
   "en": "High in fiber",
   "pt-BR": "Rica em fibra",
   "fr": "Riche en fibres"
  },
  "Fuente de fibra": {
   "en": "Source of fiber",
   "pt-BR": "Fonte de fibra",
   "fr": "Source de fibres"
  },
  "Baja en azúcar": {
   "en": "Low in sugar",
   "pt-BR": "Pouco açúcar",
   "fr": "Peu de sucre"
  },
  "Baja en grasa saturada": {
   "en": "Low in saturated fat",
   "pt-BR": "Pouca gordura saturada",
   "fr": "Peu de graisses saturées"
  },
  "Baja en sodio": {
   "en": "Low in sodium",
   "pt-BR": "Pouco sódio",
   "fr": "Peu de sodium"
  },
  "Ligera en calorías": {
   "en": "Light in calories",
   "pt-BR": "Leve em calorias",
   "fr": "Léger en calories"
  },
  "Densa en calorías (útil para subir)": {
   "en": "Calorie-dense (useful for gaining)",
   "pt-BR": "Densa em calorias (útil para ganhar)",
   "fr": "Dense en calories (utile pour prendre)"
  },
  "Poco procesado": {
   "en": "Minimally processed",
   "pt-BR": "Pouco processado",
   "fr": "Peu transformé"
  },
  "Mejores opciones del mismo tipo": {
   "en": "Better options of the same kind",
   "pt-BR": "Opções melhores do mesmo tipo",
   "fr": "Meilleures options du même type"
  },
  "Sellos estimados (NOM-051)": {
   "en": "Estimated warning labels (NOM-051)",
   "pt-BR": "Selos estimados (NOM-051)",
   "fr": "Sceaux estimés (NOM-051)"
  },
  "Sin sellos": {
   "en": "No warning labels",
   "pt-BR": "Sem selos",
   "fr": "Aucun sceau"
  },
  "Calculados con la tabla nutricional; pueden diferir del empaque.": {
   "en": "Calculated from the nutrition table; they may differ from the package.",
   "pt-BR": "Calculados com a tabela nutricional; podem diferir da embalagem.",
   "fr": "Calculés à partir du tableau nutritionnel ; ils peuvent différer de l'emballage."
  },
  "Ya cubriste tu proteína de hoy": {
   "en": "You've already covered today's protein",
   "pt-BR": "Você já cobriu sua proteína de hoje",
   "fr": "Vous avez déjà couvert vos protéines du jour"
  },
  "Objetivos y logros": {
   "en": "Goals and achievements",
   "pt-BR": "Objetivos e conquistas",
   "fr": "Objectifs et réussites"
  },
  "Peso, récords, kilómetros y más": {
   "en": "Weight, records, kilometers and more",
   "pt-BR": "Peso, recordes, quilômetros e mais",
   "fr": "Poids, records, kilomètres et plus"
  },
  "Objetivos": {
   "en": "Goals",
   "pt-BR": "Objetivos",
   "fr": "Objectifs"
  },
  "Nuevo objetivo": {
   "en": "New goal",
   "pt-BR": "Novo objetivo",
   "fr": "Nouvel objectif"
  },
  "Editar objetivo": {
   "en": "Edit goal",
   "pt-BR": "Editar objetivo",
   "fr": "Modifier l'objectif"
  },
  "Eliminar objetivo": {
   "en": "Delete goal",
   "pt-BR": "Excluir objetivo",
   "fr": "Supprimer l'objectif"
  },
  "¿Eliminar este objetivo?": {
   "en": "Delete this goal?",
   "pt-BR": "Excluir este objetivo?",
   "fr": "Supprimer cet objectif ?"
  },
  "Logros": {
   "en": "Achievements",
   "pt-BR": "Conquistas",
   "fr": "Réussites"
  },
  "Logrado": {
   "en": "Achieved",
   "pt-BR": "Conquistado",
   "fr": "Atteint"
  },
  "Semana cumplida": {
   "en": "Week completed",
   "pt-BR": "Semana cumprida",
   "fr": "Semaine réussie"
  },
  "Logrado el": {
   "en": "Achieved on",
   "pt-BR": "Conquistado em",
   "fr": "Atteint le"
  },
  "logrado": {
   "en": "achieved",
   "pt-BR": "conquistado",
   "fr": "atteint"
  },
  "logrados": {
   "en": "achieved",
   "pt-BR": "conquistados",
   "fr": "atteints"
  },
  "semana cumplida": {
   "en": "week completed",
   "pt-BR": "semana cumprida",
   "fr": "semaine réussie"
  },
  "semanas cumplidas": {
   "en": "weeks completed",
   "pt-BR": "semanas cumpridas",
   "fr": "semaines réussies"
  },
  "Ahora": {
   "en": "Now",
   "pt-BR": "Agora",
   "fr": "Actuel"
  },
  "Avance": {
   "en": "Progress",
   "pt-BR": "Progresso",
   "fr": "Progression"
  },
  "Faltan": {
   "en": "To go",
   "pt-BR": "Faltam",
   "fr": "Reste"
  },
  "Fecha límite": {
   "en": "Deadline",
   "pt-BR": "Prazo",
   "fr": "Échéance"
  },
  "Fecha límite (opcional)": {
   "en": "Deadline (optional)",
   "pt-BR": "Prazo (opcional)",
   "fr": "Échéance (facultatif)"
  },
  "Pon un objetivo y la app mide sola tu avance con lo que registras: peso, levantamientos, kilómetros o sesiones.": {
   "en": "Set a goal and the app tracks your progress on its own from what you log: weight, lifts, kilometers or sessions.",
   "pt-BR": "Defina um objetivo e o app mede sozinho seu progresso com o que você registra: peso, levantamentos, quilômetros ou sessões.",
   "fr": "Fixez un objectif et l'app mesure seule votre progression avec ce que vous enregistrez : poids, charges, kilomètres ou séances."
  },
  "Llegar a un peso; avanza con tu promedio de 7 días": {
   "en": "Reach a weight; moves with your 7-day average",
   "pt-BR": "Chegar a um peso; avança com sua média de 7 dias",
   "fr": "Atteindre un poids ; suit votre moyenne sur 7 jours"
  },
  "Avanza con cada evaluación de composición corporal": {
   "en": "Moves with each body composition assessment",
   "pt-BR": "Avança a cada avaliação de composição corporal",
   "fr": "Évolue à chaque évaluation de composition corporelle"
  },
  "Récord en un ejercicio": {
   "en": "Record on an exercise",
   "pt-BR": "Recorde em um exercício",
   "fr": "Record sur un exercice"
  },
  "Levantar cierto peso en un ejercicio de tus rutinas": {
   "en": "Lift a given weight on an exercise from your routines",
   "pt-BR": "Levantar certo peso em um exercício das suas rotinas",
   "fr": "Soulever une charge donnée sur un exercice de vos routines"
  },
  "Kilómetros acumulados": {
   "en": "Accumulated kilometers",
   "pt-BR": "Quilômetros acumulados",
   "fr": "Kilomètres cumulés"
  },
  "Sumar distancia en un deporte durante un periodo": {
   "en": "Add up distance in a sport over a period",
   "pt-BR": "Somar distância em um esporte durante um período",
   "fr": "Cumuler de la distance dans un sport sur une période"
  },
  "Marca de tiempo": {
   "en": "Time mark",
   "pt-BR": "Marca de tempo",
   "fr": "Chrono cible"
  },
  "Hacer una distancia en cierto tiempo": {
   "en": "Cover a distance in a given time",
   "pt-BR": "Fazer uma distância em certo tempo",
   "fr": "Parcourir une distance en un temps donné"
  },
  "Sesiones por semana": {
   "en": "Sessions per week",
   "pt-BR": "Sessões por semana",
   "fr": "Séances par semaine"
  },
  "Entrenamientos y actividades cada semana": {
   "en": "Workouts and activities each week",
   "pt-BR": "Treinos e atividades a cada semana",
   "fr": "Entraînements et activités chaque semaine"
  },
  "Objetivo libre": {
   "en": "Custom goal",
   "pt-BR": "Objetivo livre",
   "fr": "Objectif libre"
  },
  "Cualquier número que tú actualizas": {
   "en": "Any number you update yourself",
   "pt-BR": "Qualquer número que você atualiza",
   "fr": "Tout chiffre que vous mettez à jour"
  },
  "Este mes": {
   "en": "This month",
   "pt-BR": "Este mês",
   "fr": "Ce mois-ci"
  },
  "Este año": {
   "en": "This year",
   "pt-BR": "Este ano",
   "fr": "Cette année"
  },
  "Desde que lo creé": {
   "en": "Since I created it",
   "pt-BR": "Desde que criei",
   "fr": "Depuis sa création"
  },
  "Todos los deportes": {
   "en": "All sports",
   "pt-BR": "Todos os esportes",
   "fr": "Tous les sports"
  },
  "Peso al que quieres llegar": {
   "en": "Weight you want to reach",
   "pt-BR": "Peso que você quer atingir",
   "fr": "Poids que vous voulez atteindre"
  },
  "% de grasa al que quieres llegar": {
   "en": "Body fat % you want to reach",
   "pt-BR": "% de gordura que você quer atingir",
   "fr": "% de graisse que vous voulez atteindre"
  },
  "Ejercicio": {
   "en": "Exercise",
   "pt-BR": "Exercício",
   "fr": "Exercice"
  },
  "Peso que quieres levantar": {
   "en": "Weight you want to lift",
   "pt-BR": "Peso que você quer levantar",
   "fr": "Charge que vous voulez soulever"
  },
  "Kilómetros": {
   "en": "Kilometers",
   "pt-BR": "Quilômetros",
   "fr": "Kilomètres"
  },
  "Tiempo objetivo": {
   "en": "Target time",
   "pt-BR": "Tempo alvo",
   "fr": "Temps cible"
  },
  "Nombre del objetivo": {
   "en": "Goal name",
   "pt-BR": "Nome do objetivo",
   "fr": "Nom de l'objectif"
  },
  "Valor inicial": {
   "en": "Starting value",
   "pt-BR": "Valor inicial",
   "fr": "Valeur de départ"
  },
  "Valor actual": {
   "en": "Current value",
   "pt-BR": "Valor atual",
   "fr": "Valeur actuelle"
  },
  "Unidad": {
   "en": "Unit",
   "pt-BR": "Unidade",
   "fr": "Unité"
  },
  "Ej. Dominadas seguidas": {
   "en": "E.g. Pull-ups in a row",
   "pt-BR": "Ex.: Barras seguidas",
   "fr": "Ex. Tractions d'affilée"
  },
  "reps, min, cm…": {
   "en": "reps, min, cm…",
   "pt-BR": "reps, min, cm…",
   "fr": "reps, min, cm…"
  },
  "Escribe la meta.": {
   "en": "Enter the target.",
   "pt-BR": "Escreva a meta.",
   "fr": "Saisissez la cible."
  },
  "Elige el ejercicio.": {
   "en": "Choose the exercise.",
   "pt-BR": "Escolha o exercício.",
   "fr": "Choisissez l'exercice."
  },
  "Escribe la distancia.": {
   "en": "Enter the distance.",
   "pt-BR": "Escreva a distância.",
   "fr": "Saisissez la distance."
  },
  "Ponle nombre al objetivo.": {
   "en": "Name the goal.",
   "pt-BR": "Dê um nome ao objetivo.",
   "fr": "Nommez l'objectif."
  },
  "Se reinicia cada lunes": {
   "en": "Resets every Monday",
   "pt-BR": "Reinicia toda segunda",
   "fr": "Repart chaque lundi"
  },
  "Falta una evaluación de composición corporal": {
   "en": "A body composition assessment is needed",
   "pt-BR": "Falta uma avaliação de composição corporal",
   "fr": "Il manque une évaluation de composition corporelle"
  },
  "Registra una sesión de esa distancia para medir el avance": {
   "en": "Log a session of that distance to measure progress",
   "pt-BR": "Registre uma sessão dessa distância para medir o progresso",
   "fr": "Enregistrez une séance de cette distance pour mesurer la progression"
  },
  "Fases del plan": {
   "en": "Plan phases",
   "pt-BR": "Fases do plano",
   "fr": "Phases du plan"
  },
  "Fase del plan": {
   "en": "Plan phase",
   "pt-BR": "Fase do plano",
   "fr": "Phase du plan"
  },
  "Volumen, definición, semana pico…": {
   "en": "Bulk, cut, peak week…",
   "pt-BR": "Volume, definição, semana de pico…",
   "fr": "Prise de masse, sèche, semaine de pic…"
  },
  "Definición": {
   "en": "Cut",
   "pt-BR": "Definição",
   "fr": "Sèche"
  },
  "Mantenimiento": {
   "en": "Maintenance",
   "pt-BR": "Manutenção",
   "fr": "Maintien"
  },
  "Recomposición": {
   "en": "Recomposition",
   "pt-BR": "Recomposição",
   "fr": "Recomposition"
  },
  "Dieta inversa": {
   "en": "Reverse diet",
   "pt-BR": "Dieta reversa",
   "fr": "Diète inversée"
  },
  "Semana pico": {
   "en": "Peak week",
   "pt-BR": "Semana de pico",
   "fr": "Semaine de pic"
  },
  "Descarga": {
   "en": "Deload",
   "pt-BR": "Deload",
   "fr": "Décharge"
  },
  "Transición": {
   "en": "Transition",
   "pt-BR": "Transição",
   "fr": "Transition"
  },
  "Nueva fase": {
   "en": "New phase",
   "pt-BR": "Nova fase",
   "fr": "Nouvelle phase"
  },
  "Editar fase": {
   "en": "Edit phase",
   "pt-BR": "Editar fase",
   "fr": "Modifier la phase"
  },
  "Eliminar fase": {
   "en": "Delete phase",
   "pt-BR": "Excluir fase",
   "fr": "Supprimer la phase"
  },
  "¿Eliminar esta fase?": {
   "en": "Delete this phase?",
   "pt-BR": "Excluir esta fase?",
   "fr": "Supprimer cette phase ?"
  },
  "Próxima": {
   "en": "Next",
   "pt-BR": "Próxima",
   "fr": "À venir"
  },
  "Terminada": {
   "en": "Finished",
   "pt-BR": "Concluída",
   "fr": "Terminée"
  },
  "de": {
   "en": "of",
   "pt-BR": "de",
   "fr": "sur"
  },
  "semana": {
   "en": "week",
   "pt-BR": "semana",
   "fr": "semaine"
  },
  "semanas": {
   "en": "weeks",
   "pt-BR": "semanas",
   "fr": "semaines"
  },
  "día": {
   "en": "day",
   "pt-BR": "dia",
   "fr": "jour"
  },
  "Empieza el": {
   "en": "Starts on",
   "pt-BR": "Começa em",
   "fr": "Commence le"
  },
  "Sigue": {
   "en": "Next up",
   "pt-BR": "Em seguida",
   "fr": "Ensuite"
  },
  "Empieza": {
   "en": "Starts",
   "pt-BR": "Começa",
   "fr": "Début"
  },
  "Termina": {
   "en": "Ends",
   "pt-BR": "Termina",
   "fr": "Fin"
  },
  "Ej. Definición rumbo a la competencia": {
   "en": "E.g. Cut towards the competition",
   "pt-BR": "Ex.: Definição rumo à competição",
   "fr": "Ex. Sèche avant la compétition"
  },
  "Nutrición de la fase (opcional)": {
   "en": "Phase nutrition (optional)",
   "pt-BR": "Nutrição da fase (opcional)",
   "fr": "Nutrition de la phase (facultatif)"
  },
  "Si pones calorías, mientras dure la fase reemplazan la meta diaria de la pestaña Comida.": {
   "en": "If you set calories, they replace the daily target in the Food tab while the phase lasts.",
   "pt-BR": "Se você definir calorias, elas substituem a meta diária da aba Comida enquanto a fase durar.",
   "fr": "Si vous indiquez des calories, elles remplacent l'objectif quotidien de l'onglet Repas pendant la phase."
  },
  "Ritmo de peso (opcional)": {
   "en": "Weight pace (optional)",
   "pt-BR": "Ritmo de peso (opcional)",
   "fr": "Rythme de poids (facultatif)"
  },
  "Cambio de peso por semana": {
   "en": "Weight change per week",
   "pt-BR": "Mudança de peso por semana",
   "fr": "Variation de poids par semaine"
  },
  "En % de tu peso. Negativo para bajar, positivo para subir. Se compara con tu promedio de 7 días.": {
   "en": "As % of your weight. Negative to lose, positive to gain. Compared with your 7-day average.",
   "pt-BR": "Em % do seu peso. Negativo para baixar, positivo para subir. Comparado com sua média de 7 dias.",
   "fr": "En % de votre poids. Négatif pour perdre, positif pour prendre. Comparé à votre moyenne sur 7 jours."
  },
  "Ritmo de peso": {
   "en": "Weight pace",
   "pt-BR": "Ritmo de peso",
   "fr": "Rythme de poids"
  },
  "En ritmo": {
   "en": "On pace",
   "pt-BR": "No ritmo",
   "fr": "Dans le rythme"
  },
  "Fuera de ritmo": {
   "en": "Off pace",
   "pt-BR": "Fora do ritmo",
   "fr": "Hors rythme"
  },
  "Más lento que el plan": {
   "en": "Slower than plan",
   "pt-BR": "Mais lento que o plano",
   "fr": "Plus lent que prévu"
  },
  "Más rápido que el plan": {
   "en": "Faster than plan",
   "pt-BR": "Mais rápido que o plano",
   "fr": "Plus rapide que prévu"
  },
  "Revisa las fechas: la fase debe terminar después de empezar.": {
   "en": "Check the dates: the phase must end after it starts.",
   "pt-BR": "Revise as datas: a fase deve terminar depois de começar.",
   "fr": "Vérifiez les dates : la phase doit se terminer après son début."
  },
  "Esas fechas se enciman con otra fase.": {
   "en": "Those dates overlap another phase.",
   "pt-BR": "Essas datas se sobrepõem a outra fase.",
   "fr": "Ces dates chevauchent une autre phase."
  },
  "Divide tu plan en etapas con fechas: volumen, definición, mantenimiento, semana pico. Cada fase puede tener sus calorías y su ritmo de peso, y la app cambia sola tus metas cuando toca.": {
   "en": "Split your plan into dated stages: bulk, cut, maintenance, peak week. Each phase can have its own calories and weight pace, and the app switches your targets on its own when the time comes.",
   "pt-BR": "Divida seu plano em etapas com datas: volume, definição, manutenção, semana de pico. Cada fase pode ter suas calorias e seu ritmo de peso, e o app muda suas metas sozinho na hora certa.",
   "fr": "Divisez votre plan en étapes datées : prise de masse, sèche, maintien, semaine de pic. Chaque phase peut avoir ses calories et son rythme de poids, et l'app change vos objectifs toute seule le moment venu."
  },
  "Arma las etapas del plan de tu atleta. Las ve en su app y sus metas de nutrición cambian solas con cada fase.": {
   "en": "Build the stages of your athlete's plan. They see them in their app and their nutrition targets switch on their own with each phase.",
   "pt-BR": "Monte as etapas do plano do seu atleta. Ele as vê no app e as metas de nutrição mudam sozinhas a cada fase.",
   "fr": "Construisez les étapes du plan de votre athlète. Il les voit dans son app et ses objectifs nutritionnels changent tout seuls à chaque phase."
  },
  "Esta fase la definió tu especialista; solo él puede cambiarla.": {
   "en": "Your specialist defined this phase; only they can change it.",
   "pt-BR": "Seu especialista definiu esta fase; só ele pode alterá-la.",
   "fr": "Votre spécialiste a défini cette phase ; lui seul peut la modifier."
  },
  "Este objetivo te lo puso tu especialista; solo él puede quitarlo.": {
   "en": "Your specialist set this goal; only they can remove it.",
   "pt-BR": "Seu especialista definiu este objetivo; só ele pode removê-lo.",
   "fr": "Votre spécialiste a fixé cet objectif ; lui seul peut le retirer."
  },
  "Sin fase en curso hoy.": {
   "en": "No phase in progress today.",
   "pt-BR": "Nenhuma fase em andamento hoje.",
   "fr": "Aucune phase en cours aujourd'hui."
  },
  "meta de la fase": {
   "en": "phase target",
   "pt-BR": "meta da fase",
   "fr": "objectif de la phase"
  },
  "Poner objetivo": {
   "en": "Set a goal",
   "pt-BR": "Definir objetivo",
   "fr": "Fixer un objectif"
  },
  "Tuyo": {
   "en": "Yours",
   "pt-BR": "Seu",
   "fr": "Le vôtre"
  },
  "De": {
   "en": "From",
   "pt-BR": "De",
   "fr": "De"
  },
  "Te puse un objetivo nuevo.": {
   "en": "I set a new goal for you.",
   "pt-BR": "Defini um novo objetivo para você.",
   "fr": "Je vous ai fixé un nouvel objectif."
  },
  "Te armé las fases de tu plan.": {
   "en": "I set up the phases of your plan.",
   "pt-BR": "Montei as fases do seu plano.",
   "fr": "J'ai préparé les phases de votre plan."
  },
  "objetivos": {
   "en": "goals",
   "pt-BR": "objetivos",
   "fr": "objectifs"
  },
  "fases del plan": {
   "en": "plan phases",
   "pt-BR": "fases do plano",
   "fr": "phases du plan"
  },
  "Con la mano": {
   "en": "By hand",
   "pt-BR": "Com a mão",
   "fr": "À la main"
  },
  "Foto del plato": {
   "en": "Plate photo",
   "pt-BR": "Foto do prato",
   "fr": "Photo de l'assiette"
  },
  "Porciones con la mano": {
   "en": "Hand portions",
   "pt-BR": "Porções com a mão",
   "fr": "Portions à la main"
  },
  "Porción con la mano": {
   "en": "Hand portion",
   "pt-BR": "Porção com a mão",
   "fr": "Portion à la main"
  },
  "Para cuando no hay báscula: usa tu mano como medida. Es una estimación, no un pesaje.": {
   "en": "For when there's no scale: use your hand as the measure. It's an estimate, not a weigh-in.",
   "pt-BR": "Para quando não há balança: use sua mão como medida. É uma estimativa, não uma pesagem.",
   "fr": "Quand il n'y a pas de balance : utilisez votre main comme mesure. C'est une estimation, pas une pesée."
  },
  "Palma": {
   "en": "Palm",
   "pt-BR": "Palma",
   "fr": "Paume"
  },
  "Puñado": {
   "en": "Cupped hand",
   "pt-BR": "Punhado",
   "fr": "Poignée"
  },
  "Pulgar": {
   "en": "Thumb",
   "pt-BR": "Polegar",
   "fr": "Pouce"
  },
  "Puño": {
   "en": "Fist",
   "pt-BR": "Punho",
   "fr": "Poing"
  },
  "Proteína: carne, pollo, pescado, huevo": {
   "en": "Protein: meat, chicken, fish, egg",
   "pt-BR": "Proteína: carne, frango, peixe, ovo",
   "fr": "Protéines : viande, poulet, poisson, œuf"
  },
  "Carbohidrato: arroz, pasta, frijol, fruta": {
   "en": "Carbs: rice, pasta, beans, fruit",
   "pt-BR": "Carboidrato: arroz, massa, feijão, fruta",
   "fr": "Glucides : riz, pâtes, haricots, fruits"
  },
  "Grasa: aceite, aguacate, nueces, queso": {
   "en": "Fat: oil, avocado, nuts, cheese",
   "pt-BR": "Gordura: óleo, abacate, nozes, queijo",
   "fr": "Lipides : huile, avocat, noix, fromage"
  },
  "Carbos": {
   "en": "Carbs",
   "pt-BR": "Carbos",
   "fr": "Glucides"
  },
  "Agrega al menos una porción.": {
   "en": "Add at least one portion.",
   "pt-BR": "Adicione pelo menos uma porção.",
   "fr": "Ajoutez au moins une portion."
  },
  "La foto queda guardada en esa comida del día. Tu nutriólogo la ve junto con lo que registras.": {
   "en": "The photo is saved to that meal of the day. Your nutritionist sees it along with what you log.",
   "pt-BR": "A foto fica salva nessa refeição do dia. Seu nutricionista a vê junto com o que você registra.",
   "fr": "La photo est enregistrée dans ce repas du jour. Votre nutritionniste la voit avec ce que vous saisissez."
  },
  "Inicia sesión para guardar fotos.": {
   "en": "Sign in to save photos.",
   "pt-BR": "Entre para salvar fotos.",
   "fr": "Connectez-vous pour enregistrer des photos."
  },
  "Necesitas conexión para subir la foto.": {
   "en": "You need a connection to upload the photo.",
   "pt-BR": "Você precisa de conexão para enviar a foto.",
   "fr": "Il faut une connexion pour envoyer la photo."
  },
  "¿Eliminar esta foto?": {
   "en": "Delete this photo?",
   "pt-BR": "Excluir esta foto?",
   "fr": "Supprimer cette photo ?"
  },
  "Fotos de comidas": {
   "en": "Meal photos",
   "pt-BR": "Fotos das refeições",
   "fr": "Photos des repas"
  },
  "Todavía no sube fotos de sus comidas.": {
   "en": "No meal photos uploaded yet.",
   "pt-BR": "Ainda não enviou fotos das refeições.",
   "fr": "Aucune photo de repas pour l'instant."
  },
  "fotos de comidas": {
   "en": "meal photos",
   "pt-BR": "fotos das refeições",
   "fr": "photos des repas"
  },
  "¿Olvidaste tu contraseña?": {
   "en": "Forgot your password?",
   "pt-BR": "Esqueceu sua senha?",
   "fr": "Mot de passe oublié ?"
  },
  "Recuperar acceso": {
   "en": "Recover access",
   "pt-BR": "Recuperar acesso",
   "fr": "Récupérer l'accès"
  },
  "Usa el código de recuperación que guardaste desde Ajustes.": {
   "en": "Use the recovery code you saved from Settings.",
   "pt-BR": "Use o código de recuperação que você salvou em Ajustes.",
   "fr": "Utilisez le code de récupération enregistré depuis les Réglages."
  },
  "Código de recuperación": {
   "en": "Recovery code",
   "pt-BR": "Código de recuperação",
   "fr": "Code de récupération"
  },
  "Contraseña nueva": {
   "en": "New password",
   "pt-BR": "Nova senha",
   "fr": "Nouveau mot de passe"
  },
  "No tengo código: avisar a quien me dio la cuenta": {
   "en": "I have no code: notify whoever gave me the account",
   "pt-BR": "Não tenho código: avisar quem me deu a conta",
   "fr": "Je n'ai pas de code : prévenir la personne qui m'a donné le compte"
  },
  "Volver a iniciar sesión": {
   "en": "Back to sign in",
   "pt-BR": "Voltar para entrar",
   "fr": "Retour à la connexion"
  },
  "Usuario o código incorrectos. Tras varios intentos fallidos hay que esperar 30 minutos.": {
   "en": "Wrong username or code. After several failed attempts you must wait 30 minutes.",
   "pt-BR": "Usuário ou código incorretos. Após várias tentativas é preciso esperar 30 minutos.",
   "fr": "Identifiant ou code incorrect. Après plusieurs échecs, il faut attendre 30 minutes."
  },
  "Listo. Entra con tu contraseña nueva y genera otro código de recuperación en Ajustes.": {
   "en": "Done. Sign in with your new password and generate another recovery code in Settings.",
   "pt-BR": "Pronto. Entre com sua nova senha e gere outro código de recuperação em Ajustes.",
   "fr": "C'est fait. Connectez-vous avec le nouveau mot de passe et générez un autre code dans les Réglages."
  },
  "Escribe tu usuario para poder avisar.": {
   "en": "Enter your username so we can send the notice.",
   "pt-BR": "Escreva seu usuário para poder avisar.",
   "fr": "Saisissez votre identifiant pour envoyer l'avis."
  },
  "Aviso enviado. Quien te dio la cuenta te pasará una contraseña nueva.": {
   "en": "Notice sent. Whoever gave you the account will send you a new password.",
   "pt-BR": "Aviso enviado. Quem te deu a conta vai te passar uma nova senha.",
   "fr": "Avis envoyé. La personne qui vous a donné le compte vous enverra un nouveau mot de passe."
  },
  "Si olvidas tu contraseña, con este código puedes poner una nueva desde la pantalla de acceso, sin pedírsela a nadie. Sirve una sola vez.": {
   "en": "If you forget your password, this code lets you set a new one from the sign-in screen without asking anyone. It works only once.",
   "pt-BR": "Se esquecer sua senha, com este código você define uma nova na tela de acesso, sem pedir a ninguém. Serve uma única vez.",
   "fr": "Si vous oubliez votre mot de passe, ce code permet d'en définir un nouveau depuis l'écran de connexion, sans rien demander à personne. Il ne sert qu'une fois."
  },
  "Ya tienes un código, creado el": {
   "en": "You already have a code, created on",
   "pt-BR": "Você já tem um código, criado em",
   "fr": "Vous avez déjà un code, créé le"
  },
  "Por seguridad no se puede volver a mostrar; si lo perdiste, genera uno nuevo.": {
   "en": "For security it can't be shown again; if you lost it, generate a new one.",
   "pt-BR": "Por segurança não pode ser mostrado de novo; se o perdeu, gere um novo.",
   "fr": "Par sécurité il ne peut plus être affiché ; si vous l'avez perdu, générez-en un nouveau."
  },
  "Todavía no tienes código.": {
   "en": "You don't have a code yet.",
   "pt-BR": "Você ainda não tem código.",
   "fr": "Vous n'avez pas encore de code."
  },
  "Generar uno nuevo": {
   "en": "Generate a new one",
   "pt-BR": "Gerar um novo",
   "fr": "En générer un nouveau"
  },
  "Generar código": {
   "en": "Generate code",
   "pt-BR": "Gerar código",
   "fr": "Générer le code"
  },
  "Al generar uno nuevo, el anterior deja de servir.": {
   "en": "Generating a new one makes the previous one stop working.",
   "pt-BR": "Ao gerar um novo, o anterior deixa de funcionar.",
   "fr": "En générer un nouveau rend l'ancien inutilisable."
  },
  "Este es tu código. Guárdalo ahora fuera de este teléfono (una nota, una foto impresa, tu gestor de contraseñas): no se volverá a mostrar.": {
   "en": "This is your code. Save it now outside this phone (a note, a printout, your password manager): it won't be shown again.",
   "pt-BR": "Este é o seu código. Guarde-o agora fora deste telefone (uma nota, uma impressão, seu gerenciador de senhas): não será mostrado de novo.",
   "fr": "Voici votre code. Conservez-le maintenant hors de ce téléphone (une note, une impression, votre gestionnaire de mots de passe) : il ne sera plus affiché."
  },
  "Copiar código": {
   "en": "Copy code",
   "pt-BR": "Copiar código",
   "fr": "Copier le code"
  },
  "Copiado": {
   "en": "Copied",
   "pt-BR": "Copiado",
   "fr": "Copié"
  },
  "Quien tenga este código y tu usuario puede cambiar tu contraseña. No lo compartas.": {
   "en": "Anyone with this code and your username can change your password. Don't share it.",
   "pt-BR": "Quem tiver este código e seu usuário pode mudar sua senha. Não o compartilhe.",
   "fr": "Toute personne ayant ce code et votre identifiant peut changer votre mot de passe. Ne le partagez pas."
  },
  "Pidió contraseña nueva": {
   "en": "Asked for a new password",
   "pt-BR": "Pediu nova senha",
   "fr": "A demandé un nouveau mot de passe"
  },
  "Este usuario avisó que olvidó su contraseña. Genera una nueva aquí abajo, guárdala y pásasela por un medio seguro.": {
   "en": "This user reported a forgotten password. Generate a new one below, save, and send it to them through a secure channel.",
   "pt-BR": "Este usuário avisou que esqueceu a senha. Gere uma nova abaixo, salve e envie por um meio seguro.",
   "fr": "Cet utilisateur a signalé un mot de passe oublié. Générez-en un nouveau ci-dessous, enregistrez et transmettez-le par un moyen sûr."
  },
  "Frente": {
   "en": "Front",
   "pt-BR": "Frente",
   "fr": "Face"
  },
  "Perfil": {
   "en": "Side",
   "pt-BR": "Perfil",
   "fr": "Profil"
  },
  "Libre": {
   "en": "Free",
   "pt-BR": "Livre",
   "fr": "Libre"
  },
  "Pose de la foto nueva": {
   "en": "Pose of the new photo",
   "pt-BR": "Pose da nova foto",
   "fr": "Pose de la nouvelle photo"
  },
  "Comparar": {
   "en": "Compare",
   "pt-BR": "Comparar",
   "fr": "Comparer"
  },
  "Para comparar, sube al menos dos fotos de la misma pose en fechas distintas.": {
   "en": "To compare, upload at least two photos of the same pose on different dates.",
   "pt-BR": "Para comparar, envie pelo menos duas fotos da mesma pose em datas diferentes.",
   "fr": "Pour comparer, ajoutez au moins deux photos de la même pose à des dates différentes."
  },
  "Fotos de la semana": {
   "en": "Photos of the week",
   "pt-BR": "Fotos da semana",
   "fr": "Photos de la semaine"
  },
  "sin compartir": {
   "en": "not shared",
   "pt-BR": "não compartilhada",
   "fr": "non partagée"
  },
  "Las fotos que subas aquí se comparten con tus especialistas. Mismo lugar, misma luz y misma distancia cada semana.": {
   "en": "Photos you upload here are shared with your specialists. Same place, same light and same distance every week.",
   "pt-BR": "As fotos enviadas aqui são compartilhadas com seus especialistas. Mesmo lugar, mesma luz e mesma distância toda semana.",
   "fr": "Les photos ajoutées ici sont partagées avec vos spécialistes. Même endroit, même lumière et même distance chaque semaine."
  },
  "Tanita, InBody…": {
   "en": "Tanita, InBody…",
   "pt-BR": "Tanita, InBody…",
   "fr": "Tanita, InBody…"
  },
  "Copia los valores tal como los da el equipo. Para comparar entre fechas, mide en las mismas condiciones: en ayunas, sin entrenar antes y a la misma hora.": {
   "en": "Copy the values exactly as the device shows them. To compare across dates, measure under the same conditions: fasting, without training beforehand and at the same time of day.",
   "pt-BR": "Copie os valores exatamente como o equipamento mostra. Para comparar entre datas, meça nas mesmas condições: em jejum, sem treinar antes e no mesmo horário.",
   "fr": "Recopiez les valeurs telles que l'appareil les affiche. Pour comparer entre dates, mesurez dans les mêmes conditions : à jeun, sans entraînement avant et à la même heure."
  },
  "Agua corporal": {
   "en": "Body water",
   "pt-BR": "Água corporal",
   "fr": "Eau corporelle"
  },
  "Grasa visceral": {
   "en": "Visceral fat",
   "pt-BR": "Gordura visceral",
   "fr": "Graisse viscérale"
  },
  "Masa ósea": {
   "en": "Bone mass",
   "pt-BR": "Massa óssea",
   "fr": "Masse osseuse"
  },
  "Metabolismo basal": {
   "en": "Basal metabolism",
   "pt-BR": "Metabolismo basal",
   "fr": "Métabolisme de base"
  },
  "Edad metabólica": {
   "en": "Metabolic age",
   "pt-BR": "Idade metabólica",
   "fr": "Âge métabolique"
  },
  "Ángulo de fase": {
   "en": "Phase angle",
   "pt-BR": "Ângulo de fase",
   "fr": "Angle de phase"
  },
  "nivel": {
   "en": "level",
   "pt-BR": "nível",
   "fr": "niveau"
  },
  "vs. su edad": {
   "en": "vs. actual age",
   "pt-BR": "vs. idade real",
   "fr": "vs. âge réel"
  },
  "Igual a su edad": {
   "en": "Same as actual age",
   "pt-BR": "Igual à idade real",
   "fr": "Identique à l'âge réel"
  },
  "Pliegues:": {
   "en": "Skinfolds:",
   "pt-BR": "Dobras:",
   "fr": "Plis :"
  },
  "Valores del equipo. Cambian con la hidratación, la comida y el ejercicio reciente; compáralos solo entre mediciones en las mismas condiciones.": {
   "en": "Device values. They change with hydration, food and recent exercise; compare them only between measurements taken under the same conditions.",
   "pt-BR": "Valores do equipamento. Mudam com a hidratação, a comida e o exercício recente; compare-os só entre medições nas mesmas condições.",
   "fr": "Valeurs de l'appareil. Elles varient avec l'hydratation, le repas et l'exercice récent ; ne les comparez qu'entre mesures prises dans les mêmes conditions."
  },
  "La masa muscular del equipo incluye más tejido que la masa muscular esquelética calculada con perímetros y pliegues, por eso sale más alta. No se comparan entre sí.": {
   "en": "The device's muscle mass includes more tissue than the skeletal muscle mass calculated from girths and skinfolds, so it reads higher. They aren't comparable.",
   "pt-BR": "A massa muscular do equipamento inclui mais tecido do que a massa muscular esquelética calculada com perímetros e dobras, por isso dá mais alta. Não são comparáveis.",
   "fr": "La masse musculaire de l'appareil inclut plus de tissus que la masse musculaire squelettique calculée avec périmètres et plis, d'où une valeur plus élevée. Elles ne sont pas comparables."
  },
  "Masa muscular (equipo)": {
   "en": "Muscle mass (device)",
   "pt-BR": "Massa muscular (equipamento)",
   "fr": "Masse musculaire (appareil)"
  },
  "Agregar atleta": {
   "en": "Add athlete",
   "pt-BR": "Adicionar atleta",
   "fr": "Ajouter un athlète"
  },
  "Crear su cuenta": {
   "en": "Create their account",
   "pt-BR": "Criar a conta",
   "fr": "Créer son compte"
  },
  "Ya tiene cuenta": {
   "en": "Already has an account",
   "pt-BR": "Já tem conta",
   "fr": "A déjà un compte"
  },
  "Para quien todavía no usa Rutinal. Le das usuario y contraseña; al entrar acepta compartir contigo.": {
   "en": "For someone who doesn't use Rutinal yet. You give them a username and password; on signing in they accept sharing with you.",
   "pt-BR": "Para quem ainda não usa o Rutinal. Você dá usuário e senha; ao entrar, aceita compartilhar com você.",
   "fr": "Pour quelqu'un qui n'utilise pas encore Rutinal. Vous lui donnez identifiant et mot de passe ; à la connexion il accepte de partager avec vous."
  },
  "Le das un código que escribe en Más → Especialistas y atletas.": {
   "en": "You give them a code to enter in More → Specialists and athletes.",
   "pt-BR": "Você dá um código que ele digita em Mais → Especialistas e atletas.",
   "fr": "Vous lui donnez un code à saisir dans Plus → Spécialistes et athlètes."
  },
  "Crear cuenta de atleta": {
   "en": "Create athlete account",
   "pt-BR": "Criar conta de atleta",
   "fr": "Créer un compte athlète"
  },
  "Crear cuenta": {
   "en": "Create account",
   "pt-BR": "Criar conta",
   "fr": "Créer le compte"
  },
  "Como quieres verlo en tu lista": {
   "en": "How you want to see them in your list",
   "pt-BR": "Como quer vê-lo na sua lista",
   "fr": "Comment l'afficher dans votre liste"
  },
  "Servicios que le das": {
   "en": "Services you provide",
   "pt-BR": "Serviços que você oferece",
   "fr": "Services que vous offrez"
  },
  "Al entrar por primera vez, la app le pedirá aceptar compartir sus datos contigo. Si no entra en 14 días, la invitación vence y tendrás que darle un código.": {
   "en": "When they first sign in, the app will ask them to accept sharing their data with you. If they don't sign in within 14 days, the invitation expires and you'll need to give them a code.",
   "pt-BR": "Ao entrar pela primeira vez, o app pedirá que aceite compartilhar os dados com você. Se não entrar em 14 dias, o convite expira e você terá que dar um código.",
   "fr": "À sa première connexion, l'app lui demandera d'accepter de partager ses données avec vous. S'il ne se connecte pas sous 14 jours, l'invitation expire et il faudra lui donner un code."
  },
  "Cuenta creada": {
   "en": "Account created",
   "pt-BR": "Conta criada",
   "fr": "Compte créé"
  },
  "Pásale estos datos por un medio privado. La contraseña no se podrá volver a ver aquí.": {
   "en": "Send them these details privately. The password can't be shown here again.",
   "pt-BR": "Envie esses dados por um meio privado. A senha não poderá ser vista de novo aqui.",
   "fr": "Transmettez-lui ces informations en privé. Le mot de passe ne pourra plus être affiché ici."
  },
  "Copiar datos": {
   "en": "Copy details",
   "pt-BR": "Copiar dados",
   "fr": "Copier les informations"
  },
  "Aparecerá en tu lista cuando acepte compartir contigo.": {
   "en": "They'll appear in your list once they accept sharing with you.",
   "pt-BR": "Aparecerá na sua lista quando aceitar compartilhar com você.",
   "fr": "Il apparaîtra dans votre liste quand il acceptera de partager avec vous."
  },
  "Cuenta creada · esperando que acepte": {
   "en": "Account created · waiting for acceptance",
   "pt-BR": "Conta criada · aguardando aceite",
   "fr": "Compte créé · en attente d'acceptation"
  },
  "lugares ocupados": {
   "en": "slots used",
   "pt-BR": "vagas ocupadas",
   "fr": "places occupées"
  },
  "Sin límite de atletas": {
   "en": "No athlete limit",
   "pt-BR": "Sem limite de atletas",
   "fr": "Pas de limite d'athlètes"
  },
  "por aceptar": {
   "en": "pending acceptance",
   "pt-BR": "a aceitar",
   "fr": "en attente"
  },
  "Llegaste a tu límite de atletas. Para sumar más, pide un plan mayor a quien administra Rutinal, o termina el vínculo con un atleta que ya no acompañes.": {
   "en": "You've reached your athlete limit. To add more, ask the Rutinal administrator for a bigger plan, or end the link with an athlete you no longer coach.",
   "pt-BR": "Você atingiu seu limite de atletas. Para adicionar mais, peça um plano maior a quem administra o Rutinal, ou encerre o vínculo com um atleta que não acompanha mais.",
   "fr": "Vous avez atteint votre limite d'athlètes. Pour en ajouter, demandez un plan supérieur à l'administrateur de Rutinal, ou terminez le lien avec un athlète que vous ne suivez plus."
  },
  "Tu especialista ya llegó a su límite de atletas. Avísale para que libere un lugar o amplíe su plan.": {
   "en": "Your specialist has reached their athlete limit. Let them know so they can free a slot or upgrade their plan.",
   "pt-BR": "Seu especialista atingiu o limite de atletas. Avise para liberar uma vaga ou ampliar o plano.",
   "fr": "Votre spécialiste a atteint sa limite d'athlètes. Prévenez-le pour qu'il libère une place ou élargisse son plan."
  },
  "Ese usuario ya existe. Prueba con otro.": {
   "en": "That username already exists. Try another.",
   "pt-BR": "Esse usuário já existe. Tente outro.",
   "fr": "Cet identifiant existe déjà. Essayez-en un autre."
  },
  "creó tu cuenta para acompañarte como": {
   "en": "created your account to support you as",
   "pt-BR": "criou sua conta para te acompanhar como",
   "fr": "a créé votre compte pour vous accompagner en tant que"
  },
  "Para compartir se activa el respaldo en la nube. No podrá cambiar tus registros, y puedes dejar de compartir cuando quieras en Más → Especialistas y atletas.": {
   "en": "Sharing turns on cloud backup. They can't change your records, and you can stop sharing anytime in More → Specialists and athletes.",
   "pt-BR": "Para compartilhar, o backup na nuvem é ativado. Ele não poderá mudar seus registros, e você pode parar de compartilhar quando quiser em Mais → Especialistas e atletas.",
   "fr": "Le partage active la sauvegarde dans le cloud. Il ne pourra pas modifier vos données, et vous pouvez arrêter de partager à tout moment dans Plus → Spécialistes et athlètes."
  },
  "Límite de atletas": {
   "en": "Athlete limit",
   "pt-BR": "Limite de atletas",
   "fr": "Limite d'athlètes"
  },
  "Cuántos atletas activos puede tener como especialista. Los administradores no tienen límite.": {
   "en": "How many active athletes they can have as a specialist. Administrators have no limit.",
   "pt-BR": "Quantos atletas ativos pode ter como especialista. Administradores não têm limite.",
   "fr": "Nombre d'athlètes actifs autorisés en tant que spécialiste. Les administrateurs n'ont pas de limite."
  },
  "Ese usuario ya existe. Si es la misma persona, vuelve atrás, elige «Ya tiene cuenta» y dale un código. Si es otra persona, prueba con otro usuario.": {
   "en": "That username already exists. If it's the same person, go back, choose “Already has an account” and give them a code. If it's someone else, try another username.",
   "pt-BR": "Esse usuário já existe. Se for a mesma pessoa, volte, escolha “Já tem conta” e dê um código. Se for outra pessoa, tente outro usuário.",
   "fr": "Cet identifiant existe déjà. Si c'est la même personne, revenez en arrière, choisissez « A déjà un compte » et donnez-lui un code. Sinon, essayez un autre identifiant."
  },
  "Si tu especialista ya te creó una cuenta, entra con el usuario y la contraseña que te dio.": {
   "en": "If your specialist already created an account for you, sign in with the username and password they gave you.",
   "pt-BR": "Se seu especialista já criou uma conta para você, entre com o usuário e a senha que ele te deu.",
   "fr": "Si votre spécialiste vous a déjà créé un compte, connectez-vous avec l'identifiant et le mot de passe qu'il vous a donnés."
  },
  "Gratis, para llevar tu entrenamiento y tu alimentación.": {
   "en": "Free, to track your training and nutrition.",
   "pt-BR": "Grátis, para acompanhar seu treino e sua alimentação.",
   "fr": "Gratuit, pour suivre votre entraînement et votre alimentation."
  },
  "Nombre": {
   "en": "Name",
   "pt-BR": "Nome",
   "fr": "Nom"
  },
  "letras, números, . _ -": {
   "en": "letters, numbers, . _ -",
   "pt-BR": "letras, números, . _ -",
   "fr": "lettres, chiffres, . _ -"
  },
  "mínimo 8 caracteres": {
   "en": "at least 8 characters",
   "pt-BR": "mínimo 8 caracteres",
   "fr": "8 caractères minimum"
  },
  "Correo (opcional)": {
   "en": "Email (optional)",
   "pt-BR": "E-mail (opcional)",
   "fr": "E-mail (facultatif)"
  },
  "para recuperar tu cuenta más adelante": {
   "en": "to recover your account later",
   "pt-BR": "para recuperar sua conta mais tarde",
   "fr": "pour récupérer votre compte plus tard"
  },
  "Leí y acepto el": {
   "en": "I have read and accept the",
   "pt-BR": "Li e aceito o",
   "fr": "J'ai lu et j'accepte l'"
  },
  "aviso de privacidad": {
   "en": "privacy notice",
   "pt-BR": "aviso de privacidade",
   "fr": "avis de confidentialité"
  },
  "Ya tengo cuenta": {
   "en": "I already have an account",
   "pt-BR": "Já tenho conta",
   "fr": "J'ai déjà un compte"
  },
  "La contraseña debe tener al menos 8 caracteres.": {
   "en": "The password must be at least 8 characters.",
   "pt-BR": "A senha deve ter pelo menos 8 caracteres.",
   "fr": "Le mot de passe doit contenir au moins 8 caractères."
  },
  "Revisa el correo.": {
   "en": "Check the email address.",
   "pt-BR": "Verifique o e-mail.",
   "fr": "Vérifiez l'e-mail."
  },
  "Para crear la cuenta hay que aceptar el aviso de privacidad.": {
   "en": "To create the account you must accept the privacy notice.",
   "pt-BR": "Para criar a conta é preciso aceitar o aviso de privacidade.",
   "fr": "Pour créer le compte, il faut accepter l'avis de confidentialité."
  },
  "Demasiados registros desde esta conexión. Intenta en una hora.": {
   "en": "Too many sign-ups from this connection. Try again in an hour.",
   "pt-BR": "Muitos cadastros a partir desta conexão. Tente em uma hora.",
   "fr": "Trop d'inscriptions depuis cette connexion. Réessayez dans une heure."
  },
  "Soy especialista": {
   "en": "I'm a specialist",
   "pt-BR": "Sou especialista",
   "fr": "Je suis spécialiste"
  },
  "Solicitud en revisión.": {
   "en": "Application under review.",
   "pt-BR": "Solicitação em análise.",
   "fr": "Demande en cours d'examen."
  },
  "La enviaste el": {
   "en": "You sent it on",
   "pt-BR": "Você enviou em",
   "fr": "Envoyée le"
  },
  "Cuando se apruebe, el modo especialista aparecerá al volver a abrir la app. Mientras tanto puedes corregirla.": {
   "en": "Once approved, specialist mode will appear when you reopen the app. Meanwhile you can edit it.",
   "pt-BR": "Quando for aprovada, o modo especialista aparecerá ao reabrir o app. Enquanto isso, você pode corrigi-la.",
   "fr": "Une fois approuvée, le mode spécialiste apparaîtra à la réouverture de l'app. En attendant, vous pouvez la corriger."
  },
  "Solicitud no aprobada.": {
   "en": "Application not approved.",
   "pt-BR": "Solicitação não aprovada.",
   "fr": "Demande non approuvée."
  },
  "Puedes corregirla y enviarla de nuevo.": {
   "en": "You can correct it and send it again.",
   "pt-BR": "Você pode corrigi-la e enviá-la de novo.",
   "fr": "Vous pouvez la corriger et la renvoyer."
  },
  "Solicitud aprobada.": {
   "en": "Application approved.",
   "pt-BR": "Solicitação aprovada.",
   "fr": "Demande approuvée."
  },
  "Puedes pedir otro servicio aquí.": {
   "en": "You can request another service here.",
   "pt-BR": "Você pode pedir outro serviço aqui.",
   "fr": "Vous pouvez demander un autre service ici."
  },
  "Tu cuenta ya tiene todos los servicios de especialista.": {
   "en": "Your account already has all specialist services.",
   "pt-BR": "Sua conta já tem todos os serviços de especialista.",
   "fr": "Votre compte a déjà tous les services de spécialiste."
  },
  "Para dar rutinas o planes de alimentación en Rutinal, revisamos que seas profesional. Nutriólogos y fisioterapeutas: con tu cédula profesional, que se consulta en el Registro Nacional de Profesionistas de la SEP. Coaches: con tu carrera o certificación.": {
   "en": "To give routines or meal plans on Rutinal, we check that you're a professional. Nutritionists and physiotherapists: with your professional license (cédula), checked in the SEP National Registry of Professionals. Coaches: with your degree or certification.",
   "pt-BR": "Para dar rotinas ou planos alimentares no Rutinal, verificamos que você é profissional. Nutricionistas e fisioterapeutas: com a cédula profissional, consultada no Registro Nacional de Profissionais da SEP. Coaches: com sua graduação ou certificação.",
   "fr": "Pour proposer des routines ou des plans alimentaires sur Rutinal, nous vérifions que vous êtes professionnel. Nutritionnistes et kinés : avec votre cédula professionnelle, vérifiée au Registre national des professionnels de la SEP. Coachs : avec votre diplôme ou certification."
  },
  "Servicios que das": {
   "en": "Services you provide",
   "pt-BR": "Serviços que você oferece",
   "fr": "Services que vous proposez"
  },
  "Nombre completo (como aparece en tu cédula o certificado)": {
   "en": "Full name (as on your license or certificate)",
   "pt-BR": "Nome completo (como aparece na cédula ou certificado)",
   "fr": "Nom complet (tel qu'il figure sur votre cédula ou certificat)"
  },
  "Número de cédula profesional": {
   "en": "Professional license number",
   "pt-BR": "Número da cédula profissional",
   "fr": "Numéro de cédula professionnelle"
  },
  "obligatoria para nutriólogo y fisioterapeuta": {
   "en": "required for nutritionist and physiotherapist",
   "pt-BR": "obrigatória para nutricionista e fisioterapeuta",
   "fr": "obligatoire pour nutritionniste et kiné"
  },
  "Estudios y certificaciones": {
   "en": "Education and certifications",
   "pt-BR": "Estudos e certificações",
   "fr": "Études et certifications"
  },
  "Ej. Lic. en Ciencias del Deporte, UANL. Certificación NSCA-CSCS. ISAK nivel 1.": {
   "en": "E.g. B.Sc. Sports Science. NSCA-CSCS certification. ISAK level 1.",
   "pt-BR": "Ex.: Graduação em Ciências do Esporte. Certificação NSCA-CSCS. ISAK nível 1.",
   "fr": "Ex. Licence en sciences du sport. Certification NSCA-CSCS. ISAK niveau 1."
  },
  "Para nutriólogo o fisioterapeuta escribe tu número de cédula (6 a 10 dígitos).": {
   "en": "For nutritionist or physiotherapist, enter your license number (6 to 10 digits).",
   "pt-BR": "Para nutricionista ou fisioterapeuta, escreva o número da cédula (6 a 10 dígitos).",
   "fr": "Pour nutritionniste ou kiné, saisissez votre numéro de cédula (6 à 10 chiffres)."
  },
  "Cuéntanos tus estudios o certificaciones como coach.": {
   "en": "Tell us about your education or certifications as a coach.",
   "pt-BR": "Conte seus estudos ou certificações como coach.",
   "fr": "Indiquez vos études ou certifications de coach."
  },
  "Escribe tu nombre completo.": {
   "en": "Enter your full name.",
   "pt-BR": "Escreva seu nome completo.",
   "fr": "Saisissez votre nom complet."
  },
  "Espera un minuto antes de volver a enviar.": {
   "en": "Wait a minute before sending again.",
   "pt-BR": "Espere um minuto antes de enviar de novo.",
   "fr": "Attendez une minute avant de renvoyer."
  },
  "Solicitud enviada.": {
   "en": "Application sent.",
   "pt-BR": "Solicitação enviada.",
   "fr": "Demande envoyée."
  },
  "La revisamos y, al aprobarla, tu cuenta tendrá el modo especialista. Mientras tanto puedes usar Rutinal como atleta.": {
   "en": "We'll review it and, once approved, your account will have specialist mode. Meanwhile you can use Rutinal as an athlete.",
   "pt-BR": "Vamos analisá-la e, ao aprová-la, sua conta terá o modo especialista. Enquanto isso, use o Rutinal como atleta.",
   "fr": "Nous l'examinons et, une fois approuvée, votre compte aura le mode spécialiste. En attendant, utilisez Rutinal en tant qu'athlète."
  },
  "Actualizar": {
   "en": "Update",
   "pt-BR": "Atualizar",
   "fr": "Mettre à jour"
  },
  "Cédula verificada": {
   "en": "License verified",
   "pt-BR": "Cédula verificada",
   "fr": "Cédula vérifiée"
  },
  "Perfil verificado": {
   "en": "Profile verified",
   "pt-BR": "Perfil verificado",
   "fr": "Profil vérifié"
  },
  "Sin verificar": {
   "en": "Not verified",
   "pt-BR": "Não verificado",
   "fr": "Non vérifié"
  },
  "Verificado": {
   "en": "Verified",
   "pt-BR": "Verificado",
   "fr": "Vérifié"
  },
  "Solicitudes de especialista": {
   "en": "Specialist applications",
   "pt-BR": "Solicitações de especialista",
   "fr": "Demandes de spécialiste"
  },
  "Cédula": {
   "en": "License",
   "pt-BR": "Cédula",
   "fr": "Cédula"
  },
  "Por revisar": {
   "en": "To review",
   "pt-BR": "A analisar",
   "fr": "À examiner"
  },
  "Solicitud de especialista": {
   "en": "Specialist application",
   "pt-BR": "Solicitação de especialista",
   "fr": "Demande de spécialiste"
  },
  "Enviada el": {
   "en": "Sent on",
   "pt-BR": "Enviada em",
   "fr": "Envoyée le"
  },
  "Cédula:": {
   "en": "License:",
   "pt-BR": "Cédula:",
   "fr": "Cédula :"
  },
  "Verificar en el Registro de la SEP": {
   "en": "Check in the SEP Registry",
   "pt-BR": "Verificar no Registro da SEP",
   "fr": "Vérifier au Registre de la SEP"
  },
  "Busca la cédula y revisa que el nombre coincida y que la carrera corresponda (nutrición, fisioterapia).": {
   "en": "Look up the license and check that the name matches and the degree fits (nutrition, physiotherapy).",
   "pt-BR": "Busque a cédula e confira se o nome coincide e se o curso corresponde (nutrição, fisioterapia).",
   "fr": "Recherchez la cédula et vérifiez que le nom correspond et que le diplôme convient (nutrition, kiné)."
  },
  "Sin cédula: revisa sus estudios o certificación antes de aprobar.": {
   "en": "No license: review their education or certification before approving.",
   "pt-BR": "Sem cédula: revise os estudos ou a certificação antes de aprovar.",
   "fr": "Sans cédula : vérifiez ses études ou sa certification avant d'approuver."
  },
  "Aprobar como": {
   "en": "Approve as",
   "pt-BR": "Aprovar como",
   "fr": "Approuver en tant que"
  },
  "Nota para la persona (opcional)": {
   "en": "Note for the person (optional)",
   "pt-BR": "Nota para a pessoa (opcional)",
   "fr": "Note pour la personne (facultatif)"
  },
  "Si la rechazas, dile qué falta": {
   "en": "If you reject it, tell them what's missing",
   "pt-BR": "Se recusar, diga o que falta",
   "fr": "Si vous refusez, indiquez ce qui manque"
  },
  "Aprobar": {
   "en": "Approve",
   "pt-BR": "Aprovar",
   "fr": "Approuver"
  },
  "Rechazar": {
   "en": "Reject",
   "pt-BR": "Recusar",
   "fr": "Refuser"
  },
  "¿Aprobar? Tendrá el modo especialista y verá los datos de quienes acepten compartir con él.": {
   "en": "Approve? They'll get specialist mode and see the data of whoever agrees to share with them.",
   "pt-BR": "Aprovar? Terá o modo especialista e verá os dados de quem aceitar compartilhar.",
   "fr": "Approuver ? Il aura le mode spécialiste et verra les données de ceux qui acceptent de partager."
  },
  "Cédula profesional": {
   "en": "Professional license",
   "pt-BR": "Cédula profissional",
   "fr": "Cédula professionnelle"
  },
  "Verificado (revisé su cédula o certificación)": {
   "en": "Verified (I checked their license or certification)",
   "pt-BR": "Verificado (revisei a cédula ou certificação)",
   "fr": "Vérifié (j'ai contrôlé sa cédula ou certification)"
  },
  "La cédula debe tener de 6 a 10 dígitos.": {
   "en": "The license must have 6 to 10 digits.",
   "pt-BR": "A cédula deve ter de 6 a 10 dígitos.",
   "fr": "La cédula doit comporter 6 à 10 chiffres."
  },
  "Aproximación": {
   "en": "Warm-up set",
   "pt-BR": "Aproximação",
   "fr": "Approche"
  },
  "Negativas": {
   "en": "Negatives",
   "pt-BR": "Negativas",
   "fr": "Négatives"
  },
  "Parciales": {
   "en": "Partials",
   "pt-BR": "Parciais",
   "fr": "Partielles"
  },
  "Isométrico": {
   "en": "Isometric",
   "pt-BR": "Isométrico",
   "fr": "Isométrique"
  },
  "Drop set": {
   "en": "Drop set",
   "pt-BR": "Drop set",
   "fr": "Drop set"
  },
  "Rest-pause": {
   "en": "Rest-pause",
   "pt-BR": "Rest-pause",
   "fr": "Rest-pause"
  },
  "Myo-reps": {
   "en": "Myo-reps",
   "pt-BR": "Myo-reps",
   "fr": "Myo-reps"
  },
  "Cluster": {
   "en": "Cluster",
   "pt-BR": "Cluster",
   "fr": "Cluster"
  },
  "Forzadas": {
   "en": "Forced reps",
   "pt-BR": "Forçadas",
   "fr": "Forcées"
  },
  "Al fallo": {
   "en": "To failure",
   "pt-BR": "Até a falha",
   "fr": "Jusqu'à l'échec"
  },
  "Biserie": {
   "en": "Superset",
   "pt-BR": "Bi-set",
   "fr": "Superset"
  },
  "Triserie": {
   "en": "Tri-set",
   "pt-BR": "Tri-set",
   "fr": "Tri-set"
  },
  "sin descanso entre ejercicios": {
   "en": "no rest between exercises",
   "pt-BR": "sem descanso entre exercícios",
   "fr": "sans repos entre les exercices"
  },
  "+ técnica": {
   "en": "+ technique",
   "pt-BR": "+ técnica",
   "fr": "+ technique"
  },
  "Técnica de la serie": {
   "en": "Set technique",
   "pt-BR": "Técnica da série",
   "fr": "Technique de la série"
  },
  "Técnicas": {
   "en": "Techniques",
   "pt-BR": "Técnicas",
   "fr": "Techniques"
  },
  "Para una biserie o triserie, pon el mismo número de circuito en los ejercicios seguidos que van juntos.": {
   "en": "For a superset or tri-set, give the same circuit number to the consecutive exercises that go together.",
   "pt-BR": "Para um bi-set ou tri-set, use o mesmo número de circuito nos exercícios seguidos que vão juntos.",
   "fr": "Pour un superset ou un tri-set, donnez le même numéro de circuit aux exercices consécutifs qui vont ensemble."
  },
  "Vigencia": {
   "en": "Valid for",
   "pt-BR": "Validade",
   "fr": "Validité"
  },
  "Permanente": {
   "en": "Permanent",
   "pt-BR": "Permanente",
   "fr": "Permanent"
  },
  "6 horas": {
   "en": "6 hours",
   "pt-BR": "6 horas",
   "fr": "6 heures"
  },
  "12 horas": {
   "en": "12 hours",
   "pt-BR": "12 horas",
   "fr": "12 heures"
  },
  "1 día": {
   "en": "1 day",
   "pt-BR": "1 dia",
   "fr": "1 jour"
  },
  "3 días": {
   "en": "3 days",
   "pt-BR": "3 dias",
   "fr": "3 jours"
  },
  "1 semana": {
   "en": "1 week",
   "pt-BR": "1 semana",
   "fr": "1 semaine"
  },
  "2 semanas": {
   "en": "2 weeks",
   "pt-BR": "2 semanas",
   "fr": "2 semaines"
  },
  "4 semanas": {
   "en": "4 weeks",
   "pt-BR": "4 semanas",
   "fr": "4 semaines"
  },
  "Hasta una fecha…": {
   "en": "Until a date…",
   "pt-BR": "Até uma data…",
   "fr": "Jusqu'à une date…"
  },
  "Al vencer se retira de su app y ya no la puede usar. Sus registros de entrenamiento se conservan.": {
   "en": "When it expires it's removed from their app and can't be used. Their training records are kept.",
   "pt-BR": "Ao vencer, sai do app e não pode mais ser usada. Os registros de treino são mantidos.",
   "fr": "À l'expiration, elle disparaît de son app et ne peut plus être utilisée. Ses données d'entraînement sont conservées."
  },
  "Vencida": {
   "en": "Expired",
   "pt-BR": "Vencida",
   "fr": "Expirée"
  },
  "Vence en": {
   "en": "Expires in",
   "pt-BR": "Vence em",
   "fr": "Expire dans"
  },
  "Vence el": {
   "en": "Expires on",
   "pt-BR": "Vence em",
   "fr": "Expire le"
  },
  "Elige una fecha y hora futuras.": {
   "en": "Choose a future date and time.",
   "pt-BR": "Escolha uma data e hora futuras.",
   "fr": "Choisissez une date et une heure futures."
  },
  "Esta rutina ya venció. Pídele a tu especialista una nueva.": {
   "en": "This routine has expired. Ask your specialist for a new one.",
   "pt-BR": "Esta rotina venceu. Peça uma nova ao seu especialista.",
   "fr": "Cette routine a expiré. Demandez-en une nouvelle à votre spécialiste."
  },
  "Plantillas y asistente": {
   "en": "Templates and assistant",
   "pt-BR": "Modelos e assistente",
   "fr": "Modèles et assistant"
  },
  "Asistente": {
   "en": "Assistant",
   "pt-BR": "Assistente",
   "fr": "Assistant"
  },
  "Dime tu objetivo, días, equipo y tiempo, y te armo la semana con ejercicios, series, RIR y descansos.": {
   "en": "Tell me your goal, days, equipment and time, and I'll build your week with exercises, sets, RIR and rest.",
   "pt-BR": "Diga seu objetivo, dias, equipamento e tempo, e eu monto a semana com exercícios, séries, RIR e descansos.",
   "fr": "Indiquez votre objectif, vos jours, votre matériel et votre temps, et je construis la semaine avec exercices, séries, RIR et repos."
  },
  "Plantillas prehechas": {
   "en": "Ready-made templates",
   "pt-BR": "Modelos prontos",
   "fr": "Modèles prêts"
  },
  "AB torso/pierna, Push Pull Legs, cuerpo completo, Arnold, Weider, PHUL, 5×5 y glúteo.": {
   "en": "Upper/lower, Push Pull Legs, full body, Arnold, bro split, PHUL, 5×5 and glutes.",
   "pt-BR": "Superior/inferior, Push Pull Legs, corpo inteiro, Arnold, Weider, PHUL, 5×5 e glúteo.",
   "fr": "Haut/bas, Push Pull Legs, full body, Arnold, Weider, PHUL, 5×5 et fessiers."
  },
  "Box, Hyrox, running, natación, calistenia, escalada y más.": {
   "en": "Boxing, Hyrox, running, swimming, calisthenics, climbing and more.",
   "pt-BR": "Boxe, Hyrox, corrida, natação, calistenia, escalada e mais.",
   "fr": "Boxe, Hyrox, course, natation, callisthénie, escalade et plus."
  },
  "La rutina que te mandó tu coach en PDF.": {
   "en": "The routine your coach sent you as a PDF.",
   "pt-BR": "A rotina que seu coach mandou em PDF.",
   "fr": "La routine que votre coach vous a envoyée en PDF."
  },
  "Desde cero": {
   "en": "From scratch",
   "pt-BR": "Do zero",
   "fr": "De zéro"
  },
  "Tú eliges cada ejercicio.": {
   "en": "You choose every exercise.",
   "pt-BR": "Você escolhe cada exercício.",
   "fr": "Vous choisissez chaque exercice."
  },
  "Plantillas de rutina": {
   "en": "Routine templates",
   "pt-BR": "Modelos de rotina",
   "fr": "Modèles de routine"
  },
  "Gimnasio completo": {
   "en": "Full gym",
   "pt-BR": "Academia completa",
   "fr": "Salle complète"
  },
  "Mancuernas y banco": {
   "en": "Dumbbells and bench",
   "pt-BR": "Halteres e banco",
   "fr": "Haltères et banc"
  },
  "Casa con barra de dominadas": {
   "en": "Home with pull-up bar",
   "pt-BR": "Casa com barra fixa",
   "fr": "Maison avec barre de traction"
  },
  "Casa sin equipo": {
   "en": "Home, no equipment",
   "pt-BR": "Casa sem equipamento",
   "fr": "Maison sans matériel"
  },
  "Ideal para empezar o con poco tiempo. Cada sesión toca todo el cuerpo.": {
   "en": "Ideal to start or with little time. Each session trains the whole body.",
   "pt-BR": "Ideal para começar ou com pouco tempo. Cada sessão trabalha o corpo todo.",
   "fr": "Idéal pour débuter ou avec peu de temps. Chaque séance travaille tout le corps."
  },
  "Alterna torso y pierna. Cada músculo dos veces por semana.": {
   "en": "Alternates upper and lower body. Each muscle twice a week.",
   "pt-BR": "Alterna superior e inferior. Cada músculo duas vezes por semana.",
   "fr": "Alterne haut et bas du corps. Chaque muscle deux fois par semaine."
  },
  "Empuje, tracción y pierna. Una vez por semana cada día.": {
   "en": "Push, pull and legs. Each day once a week.",
   "pt-BR": "Empurrar, puxar e pernas. Cada dia uma vez por semana.",
   "fr": "Poussée, tirage et jambes. Chaque jour une fois par semaine."
  },
  "La versión de alto volumen: cada grupo dos veces por semana con variantes.": {
   "en": "The high-volume version: each group twice a week with variations.",
   "pt-BR": "A versão de alto volume: cada grupo duas vezes por semana com variações.",
   "fr": "La version à haut volume : chaque groupe deux fois par semaine avec variantes."
  },
  "Pecho y espalda, hombro y brazo, pierna. Dos vueltas por semana.": {
   "en": "Chest and back, shoulders and arms, legs. Twice through per week.",
   "pt-BR": "Peito e costas, ombro e braço, pernas. Duas voltas por semana.",
   "fr": "Pectoraux et dos, épaules et bras, jambes. Deux tours par semaine."
  },
  "Un grupo muscular por día. Clásico de culturismo.": {
   "en": "One muscle group per day. A bodybuilding classic.",
   "pt-BR": "Um grupo muscular por dia. Clássico do fisiculturismo.",
   "fr": "Un groupe musculaire par jour. Un classique du culturisme."
  },
  "Dos días de fuerza y dos de hipertrofia, torso y pierna.": {
   "en": "Two strength days and two hypertrophy days, upper and lower.",
   "pt-BR": "Dois dias de força e dois de hipertrofia, superior e inferior.",
   "fr": "Deux jours de force et deux d'hypertrophie, haut et bas."
  },
  "Básicos pesados alternando A y B, tres días por semana.": {
   "en": "Heavy basics alternating A and B, three days a week.",
   "pt-BR": "Básicos pesados alternando A e B, três dias por semana.",
   "fr": "Mouvements de base lourds en alternant A et B, trois jours par semaine."
  },
  "Dos días con énfasis en glúteo y uno de torso.": {
   "en": "Two glute-focused days and one upper-body day.",
   "pt-BR": "Dois dias com ênfase em glúteo e um de superior.",
   "fr": "Deux jours axés fessiers et un jour haut du corps."
  },
  "Con tu peso corporal y, si tienes, bandas.": {
   "en": "With your bodyweight and, if you have them, bands.",
   "pt-BR": "Com seu peso corporal e, se tiver, elásticos.",
   "fr": "Au poids du corps et, si vous en avez, avec des bandes."
  },
  "Principiante a intermedio": {
   "en": "Beginner to intermediate",
   "pt-BR": "Iniciante a intermediário",
   "fr": "Débutant à intermédiaire"
  },
  "Perder grasa": {
   "en": "Lose fat",
   "pt-BR": "Perder gordura",
   "fr": "Perdre du gras"
  },
  "Salud y condición": {
   "en": "Health and fitness",
   "pt-BR": "Saúde e condicionamento",
   "fr": "Santé et forme"
  },
  "Fuerza e hipertrofia": {
   "en": "Strength and hypertrophy",
   "pt-BR": "Força e hipertrofia",
   "fr": "Force et hypertrophie"
  },
  "Equilibrado": {
   "en": "Balanced",
   "pt-BR": "Equilibrado",
   "fr": "Équilibré"
  },
  "Glúteo y pierna": {
   "en": "Glutes and legs",
   "pt-BR": "Glúteo e pernas",
   "fr": "Fessiers et jambes"
  },
  "Brazos": {
   "en": "Arms",
   "pt-BR": "Braços",
   "fr": "Bras"
  },
  "Rodilla": {
   "en": "Knee",
   "pt-BR": "Joelho",
   "fr": "Genou"
  },
  "Asistente de rutinas": {
   "en": "Routine assistant",
   "pt-BR": "Assistente de rotinas",
   "fr": "Assistant de routines"
  },
  "Responde y te armo la semana. Usa reglas de entrenamiento comunes (volumen, repeticiones y descansos según tu objetivo); revísala y ajústala, o pídele a tu coach que la revise.": {
   "en": "Answer and I'll build your week. It uses common training rules (volume, reps and rest by goal); review and adjust it, or ask your coach to check it.",
   "pt-BR": "Responda e eu monto a semana. Usa regras comuns de treino (volume, repetições e descansos conforme o objetivo); revise e ajuste, ou peça ao seu coach para revisar.",
   "fr": "Répondez et je construis votre semaine. Elle suit des règles d'entraînement courantes (volume, répétitions et repos selon l'objectif) ; relisez-la et ajustez-la, ou demandez à votre coach de la vérifier."
  },
  "Días por semana": {
   "en": "Days per week",
   "pt-BR": "Dias por semana",
   "fr": "Jours par semaine"
  },
  "Tiempo por sesión": {
   "en": "Time per session",
   "pt-BR": "Tempo por sessão",
   "fr": "Durée par séance"
  },
  "Enfoque": {
   "en": "Focus",
   "pt-BR": "Foco",
   "fr": "Priorité"
  },
  "Cuidar (molestias o lesiones)": {
   "en": "Protect (pain or injuries)",
   "pt-BR": "Cuidar (dores ou lesões)",
   "fr": "Ménager (douleurs ou blessures)"
  },
  "Armar": {
   "en": "Build",
   "pt-BR": "Montar",
   "fr": "Construire"
  },
  "Tu rutina": {
   "en": "Your routine",
   "pt-BR": "Sua rotina",
   "fr": "Votre routine"
  },
  "Agregar": {
   "en": "Add",
   "pt-BR": "Adicionar",
   "fr": "Ajouter"
  },
  "Guardar plantillas": {
   "en": "Save templates",
   "pt-BR": "Salvar modelos",
   "fr": "Enregistrer les modèles"
  },
  "Otra variante": {
   "en": "Another variation",
   "pt-BR": "Outra variação",
   "fr": "Autre variante"
  },
  "Programarla en mi semana": {
   "en": "Schedule it in my week",
   "pt-BR": "Programar na minha semana",
   "fr": "La planifier dans ma semaine"
  },
  "Toca ⇄ para cambiar un ejercicio por otro del mismo tipo.": {
   "en": "Tap ⇄ to swap an exercise for another of the same type.",
   "pt-BR": "Toque ⇄ para trocar um exercício por outro do mesmo tipo.",
   "fr": "Touchez ⇄ pour remplacer un exercice par un autre du même type."
  },
  "Cambiar ejercicio": {
   "en": "Swap exercise",
   "pt-BR": "Trocar exercício",
   "fr": "Changer d'exercice"
  },
  "Divisiones clásicas listas para usar. Eliges tu equipo, revisas los ejercicios y quedan en": {
   "en": "Classic splits ready to use. Pick your equipment, review the exercises and they go to",
   "pt-BR": "Divisões clássicas prontas. Escolha o equipamento, revise os exercícios e eles vão para",
   "fr": "Des répartitions classiques prêtes à l'emploi. Choisissez votre matériel, vérifiez les exercices et ils iront dans"
  },
  "Rutinas prehechas": {
   "en": "Ready-made routines",
   "pt-BR": "Rotinas prontas",
   "fr": "Routines prêtes"
  },
  "Suma 20–30 min de cardio moderado o 8–10 mil pasos al día.": {
   "en": "Add 20–30 min of moderate cardio or 8–10 thousand steps a day.",
   "pt-BR": "Some 20–30 min de cardio moderado ou 8–10 mil passos por dia.",
   "fr": "Ajoutez 20 à 30 min de cardio modéré ou 8 000 à 10 000 pas par jour."
  },
  "Ajusta el peso para terminar cada serie con el RIR indicado.": {
   "en": "Adjust the weight to finish each set at the indicated RIR.",
   "pt-BR": "Ajuste o peso para terminar cada série no RIR indicado.",
   "fr": "Ajustez la charge pour finir chaque série au RIR indiqué."
  },
  "Se evitaron ejercicios que suelen molestar en las zonas que marcaste; si hay dolor, consulta a tu fisioterapeuta.": {
   "en": "Exercises that often bother the areas you marked were avoided; if there's pain, see your physiotherapist.",
   "pt-BR": "Foram evitados exercícios que costumam incomodar as regiões marcadas; se houver dor, consulte seu fisioterapeuta.",
   "fr": "Les exercices qui gênent souvent les zones indiquées ont été évités ; en cas de douleur, consultez votre kiné."
  },
  "Cuerpo completo A": {
   "en": "Full body A",
   "pt-BR": "Corpo inteiro A",
   "fr": "Full body A"
  },
  "Cuerpo completo B": {
   "en": "Full body B",
   "pt-BR": "Corpo inteiro B",
   "fr": "Full body B"
  },
  "Cuerpo completo C": {
   "en": "Full body C",
   "pt-BR": "Corpo inteiro C",
   "fr": "Full body C"
  },
  "Torso A": {
   "en": "Upper A",
   "pt-BR": "Superior A",
   "fr": "Haut A"
  },
  "Torso B": {
   "en": "Upper B",
   "pt-BR": "Superior B",
   "fr": "Haut B"
  },
  "Pierna A": {
   "en": "Lower A",
   "pt-BR": "Inferior A",
   "fr": "Bas A"
  },
  "Pierna B": {
   "en": "Lower B",
   "pt-BR": "Inferior B",
   "fr": "Bas B"
  },
  "Torso": {
   "en": "Upper body",
   "pt-BR": "Superior",
   "fr": "Haut du corps"
  },
  "Push (empuje)": {
   "en": "Push",
   "pt-BR": "Push (empurrar)",
   "fr": "Push (poussée)"
  },
  "Pull (tracción)": {
   "en": "Pull",
   "pt-BR": "Pull (puxar)",
   "fr": "Pull (tirage)"
  },
  "Legs (pierna)": {
   "en": "Legs",
   "pt-BR": "Legs (pernas)",
   "fr": "Legs (jambes)"
  },
  "Push B (empuje)": {
   "en": "Push B",
   "pt-BR": "Push B (empurrar)",
   "fr": "Push B (poussée)"
  },
  "Pull B (tracción)": {
   "en": "Pull B",
   "pt-BR": "Pull B (puxar)",
   "fr": "Pull B (tirage)"
  },
  "Legs B (pierna)": {
   "en": "Legs B",
   "pt-BR": "Legs B (pernas)",
   "fr": "Legs B (jambes)"
  },
  "Pecho y espalda": {
   "en": "Chest and back",
   "pt-BR": "Peito e costas",
   "fr": "Pectoraux et dos"
  },
  "Hombro y brazo": {
   "en": "Shoulders and arms",
   "pt-BR": "Ombro e braço",
   "fr": "Épaules et bras"
  },
  "Fuerza A": {
   "en": "Strength A",
   "pt-BR": "Força A",
   "fr": "Force A"
  },
  "Fuerza B": {
   "en": "Strength B",
   "pt-BR": "Força B",
   "fr": "Force B"
  },
  "Glúteo y pierna A": {
   "en": "Glutes and legs A",
   "pt-BR": "Glúteo e pernas A",
   "fr": "Fessiers et jambes A"
  },
  "Glúteo y pierna B": {
   "en": "Glutes and legs B",
   "pt-BR": "Glúteo e pernas B",
   "fr": "Fessiers et jambes B"
  },
  "Instrucciones en inglés: todavía no están traducidas para este ejercicio.": {
   "en": "Instructions in English: not yet translated for this exercise.",
   "pt-BR": "Instruções em inglês: ainda não foram traduzidas para este exercício.",
   "fr": "Instructions en anglais : pas encore traduites pour cet exercice."
  },
  "Traducción automática del navegador.": {
   "en": "Automatic browser translation.",
   "pt-BR": "Tradução automática do navegador.",
   "fr": "Traduction automatique du navigateur."
  },
  "Tipo de rutina": {
   "en": "Routine type",
   "pt-BR": "Tipo de rotina",
   "fr": "Type de routine"
  },
  "Gimnasio (peso y repeticiones)": {
   "en": "Gym (weight and reps)",
   "pt-BR": "Academia (peso e repetições)",
   "fr": "Salle (charge et répétitions)"
  },
  "En otros deportes se registra tiempo, distancia o rondas por serie, y al terminar queda como actividad.": {
   "en": "For other sports you log time, distance or rounds per set, and when you finish it's saved as an activity.",
   "pt-BR": "Em outros esportes você registra tempo, distância ou rodadas por série, e ao terminar fica salvo como atividade.",
   "fr": "Pour les autres sports, on note le temps, la distance ou les tours par série, et à la fin c'est enregistré comme activité."
  },
  "Series × distancia o tiempo": {
   "en": "Sets × distance or time",
   "pt-BR": "Séries × distância ou tempo",
   "fr": "Séries × distance ou temps"
  },
  "Dist./reps": {
   "en": "Dist./reps",
   "pt-BR": "Dist./reps",
   "fr": "Dist./reps"
  },
  "Récords": {
   "en": "Records",
   "pt-BR": "Recordes",
   "fr": "Records"
  },
  "Mejor serie": {
   "en": "Best set",
   "pt-BR": "Melhor série",
   "fr": "Meilleure série"
  },
  "Nuevo récord": {
   "en": "New record",
   "pt-BR": "Novo recorde",
   "fr": "Nouveau record"
  },
  "Más largo": {
   "en": "Longest",
   "pt-BR": "Mais longo",
   "fr": "Plus long"
  },
  "Mejor ritmo": {
   "en": "Best pace",
   "pt-BR": "Melhor ritmo",
   "fr": "Meilleure allure"
  },
  "nuevos esta semana": {
   "en": "new this week",
   "pt-BR": "novos nesta semana",
   "fr": "nouveaux cette semaine"
  },
  "Otros deportes": {
   "en": "Other sports",
   "pt-BR": "Outros esportes",
   "fr": "Autres sports"
  },
  "Running · Series 8×400 m": {
   "en": "Running · 8×400 m intervals",
   "pt-BR": "Corrida · Tiros 8×400 m",
   "fr": "Course · Fractionné 8×400 m"
  },
  "Running · Tempo de 20 min": {
   "en": "Running · 20 min tempo",
   "pt-BR": "Corrida · Tempo de 20 min",
   "fr": "Course · Tempo de 20 min"
  },
  "Ciclismo · Intervalos 5×4 min": {
   "en": "Cycling · 5×4 min intervals",
   "pt-BR": "Ciclismo · Intervalos 5×4 min",
   "fr": "Cyclisme · Intervalles 5×4 min"
  },
  "Natación · Aeróbico 1500 m": {
   "en": "Swimming · 1500 m aerobic",
   "pt-BR": "Natação · Aeróbico 1500 m",
   "fr": "Natation · Aérobie 1500 m"
  },
  "Trote de calentamiento": {
   "en": "Warm-up jog",
   "pt-BR": "Trote de aquecimento",
   "fr": "Footing d'échauffement"
  },
  "Series a ritmo de 5 km": {
   "en": "Repeats at 5K pace",
   "pt-BR": "Tiros no ritmo de 5 km",
   "fr": "Répétitions à allure 5 km"
  },
  "Trote de enfriamiento": {
   "en": "Cool-down jog",
   "pt-BR": "Trote de desaquecimento",
   "fr": "Footing de retour au calme"
  },
  "Trote suave": {
   "en": "Easy jog",
   "pt-BR": "Trote leve",
   "fr": "Footing facile"
  },
  "Tempo a ritmo cómodo-duro": {
   "en": "Tempo at comfortably hard pace",
   "pt-BR": "Tempo em ritmo confortável-forte",
   "fr": "Tempo à allure soutenue"
  },
  "Rodar suave": {
   "en": "Easy spin",
   "pt-BR": "Pedal leve",
   "fr": "Pédalage facile"
  },
  "Intervalo fuerte": {
   "en": "Hard interval",
   "pt-BR": "Intervalo forte",
   "fr": "Intervalle intense"
  },
  "Vuelta a la calma": {
   "en": "Cool-down",
   "pt-BR": "Volta à calma",
   "fr": "Retour au calme"
  },
  "Serie aeróbica": {
   "en": "Aerobic set",
   "pt-BR": "Série aeróbica",
   "fr": "Série aérobie"
  },
  "Entre series, 90 s de trote o caminata.": {
   "en": "Between repeats, 90 s of jogging or walking.",
   "pt-BR": "Entre os tiros, 90 s de trote ou caminhada.",
   "fr": "Entre les répétitions, 90 s de footing ou de marche."
  },
  "Entre intervalos, 3 min de pedaleo suave.": {
   "en": "Between intervals, 3 min of easy pedaling.",
   "pt-BR": "Entre intervalos, 3 min de pedal leve.",
   "fr": "Entre les intervalles, 3 min de pédalage facile."
  },
  "Descanso de 15 a 20 s entre cada 100 m.": {
   "en": "Rest 15 to 20 s between each 100 m.",
   "pt-BR": "Descanso de 15 a 20 s entre cada 100 m.",
   "fr": "Repos de 15 à 20 s entre chaque 100 m."
  },
  "tiempo": {
   "en": "time",
   "pt-BR": "tempo",
   "fr": "temps"
  },
  "Serie hecha": {
   "en": "Set done",
   "pt-BR": "Série feita",
   "fr": "Série faite"
  },
  "¡Listo! Abre la app para terminar.": {
   "en": "Done! Open the app to finish.",
   "pt-BR": "Pronto! Abra o app para terminar.",
   "fr": "Terminé ! Ouvre l'app pour finir."
  },
  "Sin rutina para hoy": {
   "en": "No routine for today",
   "pt-BR": "Sem rotina para hoje",
   "fr": "Pas de routine aujourd'hui"
  },
  "Programa tus rutinas en la pestaña Gym.": {
   "en": "Schedule your routines in the Gym tab.",
   "pt-BR": "Programe suas rotinas na aba Gym.",
   "fr": "Planifie tes routines dans l'onglet Gym."
  },
  "Abrir Gym": {
   "en": "Open Gym",
   "pt-BR": "Abrir Gym",
   "fr": "Ouvrir Gym"
  },
  "Hecho hoy": {
   "en": "Done today",
   "pt-BR": "Feito hoje",
   "fr": "Fait aujourd'hui"
  },
  "Sin entrenamiento en curso": {
   "en": "No workout in progress",
   "pt-BR": "Nenhum treino em andamento",
   "fr": "Aucun entraînement en cours"
  },
  "Ventana flotante": {
   "en": "Floating window",
   "pt-BR": "Janela flutuante",
   "fr": "Fenêtre flottante"
  },
  "Ve el ejercicio que sigue sobre otras apps": {
   "en": "See your next exercise on top of other apps",
   "pt-BR": "Veja o próximo exercício sobre outros apps",
   "fr": "Vois l'exercice suivant par-dessus les autres apps"
  },
  "Disponible al marcar tu primera serie": {
   "en": "Available once you check off your first set",
   "pt-BR": "Disponível ao marcar sua primeira série",
   "fr": "Disponible dès ta première série cochée"
  },
  "Entrenamiento fuera de la app": {
   "en": "Workout outside the app",
   "pt-BR": "Treino fora do app",
   "fr": "Entraînement hors de l'app"
  },
  "Mientras entrenas, el ejercicio que sigue y el descanso aparecen en la pantalla de bloqueo, con botones para marcar la serie o saltar el descanso. También puedes agregar el widget «Entrenamiento» a tu pantalla de inicio.": {
   "en": "While you train, your next exercise and rest timer show on the lock screen, with buttons to check off the set or skip the rest. You can also add the “Workout” widget to your home screen.",
   "pt-BR": "Enquanto você treina, o próximo exercício e o descanso aparecem na tela de bloqueio, com botões para marcar a série ou pular o descanso. Você também pode adicionar o widget «Treino» à tela inicial.",
   "fr": "Pendant l'entraînement, l'exercice suivant et le repos s'affichent sur l'écran de verrouillage, avec des boutons pour valider la série ou passer le repos. Tu peux aussi ajouter le widget « Entraînement » à ton écran d'accueil."
  },
  "Mostrar en la pantalla de bloqueo": {
   "en": "Show on the lock screen",
   "pt-BR": "Mostrar na tela de bloqueio",
   "fr": "Afficher sur l'écran de verrouillage"
  },
  "Dolor en la serie": {
   "en": "Pain in set",
   "pt-BR": "Dor na série",
   "fr": "Douleur à la série"
  },
  "0 = sin dolor · 10 = el peor": {
   "en": "0 = no pain · 10 = worst",
   "pt-BR": "0 = sem dor · 10 = a pior",
   "fr": "0 = aucune douleur · 10 = la pire"
  },
  "Dolor alto en esta serie.": {
   "en": "High pain in this set.",
   "pt-BR": "Dor alta nesta série.",
   "fr": "Douleur élevée sur cette série."
  },
  "Baja la carga o detén el ejercicio, y coméntalo con tu especialista.": {
   "en": "Lower the load or stop the exercise, and tell your specialist.",
   "pt-BR": "Diminua a carga ou pare o exercício, e comente com seu especialista.",
   "fr": "Baisse la charge ou arrête l'exercice, et parles-en à ton spécialiste."
  },
  "Dolor del ejercicio (NPRS)": {
   "en": "Exercise pain (NPRS)",
   "pt-BR": "Dor do exercício (NPRS)",
   "fr": "Douleur de l'exercice (NPRS)"
  },
  "Esfuerzo del ejercicio (RPE)": {
   "en": "Exercise effort (RPE)",
   "pt-BR": "Esforço do exercício (RPE)",
   "fr": "Effort de l'exercice (RPE)"
  },
  "dolor": {
   "en": "pain",
   "pt-BR": "dor",
   "fr": "douleur"
  },
  "Te faltó": {
   "en": "You missed",
   "pt-BR": "Você perdeu",
   "fr": "Tu as manqué"
  },
  "Tocaba el": {
   "en": "It was scheduled for",
   "pt-BR": "Era para",
   "fr": "C'était prévu le"
  },
  "veces esta semana": {
   "en": "times this week",
   "pt-BR": "vezes nesta semana",
   "fr": "fois cette semaine"
  },
  "Puedes hacerla hoy.": {
   "en": "You can do it today.",
   "pt-BR": "Você pode fazer hoje.",
   "fr": "Tu peux la faire aujourd'hui."
  },
  "También quedó pendiente:": {
   "en": "Also pending:",
   "pt-BR": "Também ficou pendente:",
   "fr": "Également en attente :"
  },
  "Hacerla hoy": {
   "en": "Do it today",
   "pt-BR": "Fazer hoje",
   "fr": "La faire aujourd'hui"
  },
  "Omitir": {
   "en": "Skip",
   "pt-BR": "Pular",
   "fr": "Ignorer"
  },
  "Este día ya tiene registrado": {
   "en": "This day already has",
   "pt-BR": "Este dia já tem registrado",
   "fr": "Ce jour a déjà"
  },
  "otro entrenamiento": {
   "en": "another workout",
   "pt-BR": "outro treino",
   "fr": "un autre entraînement"
  },
  "Solo se guarda un entrenamiento por día: si empiezas esta rutina, reemplaza ese registro.": {
   "en": "Only one workout is saved per day: starting this routine replaces that log.",
   "pt-BR": "Só um treino é salvo por dia: se você começar esta rotina, ela substitui esse registro.",
   "fr": "Un seul entraînement est enregistré par jour : commencer cette routine remplace cet enregistrement."
  },
  "Sin hacer (7 días)": {
   "en": "Missed (7 days)",
   "pt-BR": "Não feitos (7 dias)",
   "fr": "Manqués (7 jours)"
  },
  "Toca una posición para verla quieta.": {
   "en": "Tap a position to see it still.",
   "pt-BR": "Toque uma posição para vê-la parada.",
   "fr": "Touche une position pour la voir fixe."
  },
  "Toca la imagen para acercar.": {
   "en": "Tap the image to zoom in.",
   "pt-BR": "Toque a imagem para ampliar.",
   "fr": "Touche l'image pour zoomer."
  },
  "Ver instrucciones": {
   "en": "See instructions",
   "pt-BR": "Ver instruções",
   "fr": "Voir les instructions"
  },
  "Cardio": {
   "en": "Cardio",
   "pt-BR": "Cardio",
   "fr": "Cardio"
  },
  "máquina o ejercicio, tiempo y ajustes": {
   "en": "machine or exercise, time and settings",
   "pt-BR": "máquina ou exercício, tempo e ajustes",
   "fr": "machine ou exercice, temps et réglages"
  },
  "al final de la rutina": {
   "en": "at the end of the routine",
   "pt-BR": "no final da rotina",
   "fr": "à la fin de la routine"
  },
  "+ Agregar calentamiento": {
   "en": "+ Add warm-up",
   "pt-BR": "+ Adicionar aquecimento",
   "fr": "+ Ajouter un échauffement"
  },
  "+ Agregar cardio": {
   "en": "+ Add cardio",
   "pt-BR": "+ Adicionar cardio",
   "fr": "+ Ajouter du cardio"
  },
  "Caminadora": {
   "en": "Treadmill",
   "pt-BR": "Esteira",
   "fr": "Tapis de course"
  },
  "Elíptica": {
   "en": "Elliptical",
   "pt-BR": "Elíptico",
   "fr": "Elliptique"
  },
  "Bicicleta fija": {
   "en": "Stationary bike",
   "pt-BR": "Bicicleta ergométrica",
   "fr": "Vélo d'appartement"
  },
  "Escaladora": {
   "en": "Stair climber",
   "pt-BR": "Escada",
   "fr": "Stepper"
  },
  "Remo": {
   "en": "Rower",
   "pt-BR": "Remo",
   "fr": "Rameur"
  },
  "Air bike": {
   "en": "Air bike",
   "pt-BR": "Air bike",
   "fr": "Air bike"
  },
  "Cuerda para saltar": {
   "en": "Jump rope",
   "pt-BR": "Corda de pular",
   "fr": "Corde à sauter"
  },
  "Caminata o trote": {
   "en": "Walk or jog",
   "pt-BR": "Caminhada ou trote",
   "fr": "Marche ou footing"
  },
  "Movilidad u otro ejercicio": {
   "en": "Mobility or other exercise",
   "pt-BR": "Mobilidade ou outro exercício",
   "fr": "Mobilité ou autre exercice"
  },
  "Inclinación": {
   "en": "Incline",
   "pt-BR": "Inclinação",
   "fr": "Inclinaison"
  },
  "Pulso": {
   "en": "Heart rate",
   "pt-BR": "Pulso",
   "fr": "Pouls"
  },
  "Reps o rondas": {
   "en": "Reps or rounds",
   "pt-BR": "Reps ou rodadas",
   "fr": "Reps ou tours"
  },
  "Zancadas/min": {
   "en": "Strides/min",
   "pt-BR": "Passadas/min",
   "fr": "Foulées/min"
  },
  "Escalones/min": {
   "en": "Steps/min",
   "pt-BR": "Degraus/min",
   "fr": "Marches/min"
  },
  "Paladas/min": {
   "en": "Strokes/min",
   "pt-BR": "Remadas/min",
   "fr": "Coups/min"
  },
  "zancadas/min": {
   "en": "strides/min",
   "pt-BR": "passadas/min",
   "fr": "foulées/min"
  },
  "escalones/min": {
   "en": "steps/min",
   "pt-BR": "degraus/min",
   "fr": "marches/min"
  },
  "paladas/min": {
   "en": "strokes/min",
   "pt-BR": "remadas/min",
   "fr": "coups/min"
  },
  "Nota (opcional): intervalos, zona 2, ritmo cómodo…": {
   "en": "Note (optional): intervals, zone 2, easy pace…",
   "pt-BR": "Nota (opcional): intervalos, zona 2, ritmo confortável…",
   "fr": "Note (facultatif) : intervalles, zone 2, rythme aisé…"
  },
  "Ej. Movilidad de cadera, sentadilla sin peso": {
   "en": "E.g. Hip mobility, bodyweight squat",
   "pt-BR": "Ex. Mobilidade de quadril, agachamento sem peso",
   "fr": "Ex. Mobilité de hanche, squat au poids du corps"
  },
  "Ej. Burpees, cuerdas de batalla": {
   "en": "E.g. Burpees, battle ropes",
   "pt-BR": "Ex. Burpees, cordas navais",
   "fr": "Ex. Burpees, cordes ondulatoires"
  },
  "calentamiento y cardio": {
   "en": "warm-up and cardio",
   "pt-BR": "aquecimento e cardio",
   "fr": "échauffement et cardio"
  },
  "min de calentamiento y cardio": {
   "en": "min of warm-up and cardio",
   "pt-BR": "min de aquecimento e cardio",
   "fr": "min d'échauffement et de cardio"
  },
  "Compartir": {
   "en": "Share",
   "pt-BR": "Compartilhar",
   "fr": "Partager"
  },
  "lpm": {
   "en": "bpm",
   "pt-BR": "bpm",
   "fr": "bpm"
  },
  "Movilidad y saltos suaves": {
   "en": "Mobility and light hops",
   "pt-BR": "Mobilidade e saltos leves",
   "fr": "Mobilité et petits sauts"
  },
  "Ritmo cómodo, que puedas platicar.": {
   "en": "Easy pace, you can still talk.",
   "pt-BR": "Ritmo confortável, dá para conversar.",
   "fr": "Rythme aisé, tu peux parler."
  },
  "Moderado: respiras rápido pero puedes hablar.": {
   "en": "Moderate: breathing fast but you can talk.",
   "pt-BR": "Moderado: respira rápido mas consegue falar.",
   "fr": "Modéré : respiration rapide mais tu peux parler."
  },
  "Ver la foto en grande": {
   "en": "View the photo full size",
   "pt-BR": "Ver a foto em tamanho grande",
   "fr": "Voir la photo en grand"
  },
  "¿Qué vas a usar para calentar?": {
   "en": "What will you use to warm up?",
   "pt-BR": "O que você vai usar para aquecer?",
   "fr": "Qu'utiliseras-tu pour t'échauffer ?"
  },
  "¿Qué máquina o ejercicio de cardio?": {
   "en": "Which cardio machine or exercise?",
   "pt-BR": "Qual máquina ou exercício de cardio?",
   "fr": "Quelle machine ou exercice de cardio ?"
  },
  "Caminadora, elíptica, bici, movilidad…": {
   "en": "Treadmill, elliptical, bike, mobility…",
   "pt-BR": "Esteira, elíptico, bike, mobilidade…",
   "fr": "Tapis, elliptique, vélo, mobilité…"
  },
  "Máquina, tiempo, velocidad, resistencia…": {
   "en": "Machine, time, speed, resistance…",
   "pt-BR": "Máquina, tempo, velocidade, resistência…",
   "fr": "Machine, temps, vitesse, résistance…"
  },
  "Cambiar a mph": {
   "en": "Switch to mph",
   "pt-BR": "Mudar para mph",
   "fr": "Passer en mph"
  },
  "Cambiar a km/h": {
   "en": "Switch to km/h",
   "pt-BR": "Mudar para km/h",
   "fr": "Passer en km/h"
  },
  "¿Qué ejercicio? Ej. movilidad de cadera": {
   "en": "Which exercise? E.g. hip mobility",
   "pt-BR": "Qual exercício? Ex. mobilidade de quadril",
   "fr": "Quel exercice ? Ex. mobilité de hanche"
  },
  "Tu propio atleta: ponte rutinas, dietas, objetivos y fases": {
   "en": "Your own athlete: give yourself routines, diets, goals and phases",
   "pt-BR": "Seu próprio atleta: coloque rotinas, dietas, objetivos e fases",
   "fr": "Ton propre athlète : donne-toi routines, régimes, objectifs et phases"
  },
  "Eres tu propio atleta: lo que te asignes aquí te aparece en tu modo Atleta. No ocupa lugar en tu límite.": {
   "en": "You are your own athlete: what you assign yourself here shows up in Athlete mode. It doesn't use a spot in your limit.",
   "pt-BR": "Você é seu próprio atleta: o que atribuir aqui aparece no modo Atleta. Não ocupa vaga no seu limite.",
   "fr": "Tu es ton propre athlète : ce que tu t'assignes ici apparaît en mode Athlète. Ça n'occupe pas de place dans ta limite."
  },
  "Asignarme": {
   "en": "Assign to me",
   "pt-BR": "Atribuir a mim",
   "fr": "M'assigner"
  },
  "Tu día": {
   "en": "Your day",
   "pt-BR": "Seu dia",
   "fr": "Ta journée"
  },
  "Resumen del día": {
   "en": "Daily summary",
   "pt-BR": "Resumo do dia",
   "fr": "Résumé du jour"
  },
  "Resumen del entrenamiento": {
   "en": "Workout summary",
   "pt-BR": "Resumo do treino",
   "fr": "Résumé de l'entraînement"
  },
  "Compártelo o mándaselo a tu especialista": {
   "en": "Share it or send it to your specialist",
   "pt-BR": "Compartilhe ou envie ao seu especialista",
   "fr": "Partage-le ou envoie-le à ton spécialiste"
  },
  "Todo el día": {
   "en": "Whole day",
   "pt-BR": "Dia inteiro",
   "fr": "Toute la journée"
  },
  "Solo entrenamiento": {
   "en": "Workout only",
   "pt-BR": "Só treino",
   "fr": "Entraînement seulement"
  },
  "Compartir imagen": {
   "en": "Share image",
   "pt-BR": "Compartilhar imagem",
   "fr": "Partager l'image"
  },
  "Enviar a mi especialista": {
   "en": "Send to my specialist",
   "pt-BR": "Enviar ao meu especialista",
   "fr": "Envoyer à mon spécialiste"
  },
  "Copiar como texto": {
   "en": "Copy as text",
   "pt-BR": "Copiar como texto",
   "fr": "Copier en texte"
  },
  "Compartir resumen": {
   "en": "Share summary",
   "pt-BR": "Compartilhar resumo",
   "fr": "Partager le résumé"
  },
  "Guardar como imagen": {
   "en": "Save as image",
   "pt-BR": "Salvar como imagem",
   "fr": "Enregistrer en image"
  },
  "Nada registrado este día.": {
   "en": "Nothing logged this day.",
   "pt-BR": "Nada registrado neste dia.",
   "fr": "Rien d'enregistré ce jour-là."
  },
  "Volumen por ejercicio": {
   "en": "Volume per exercise",
   "pt-BR": "Volume por exercício",
   "fr": "Volume par exercice"
  },
  "Calentamiento y cardio": {
   "en": "Warm-up and cardio",
   "pt-BR": "Aquecimento e cardio",
   "fr": "Échauffement et cardio"
  },
  "Actividades": {
   "en": "Activities",
   "pt-BR": "Atividades",
   "fr": "Activités"
  },
  "Además": {
   "en": "Also",
   "pt-BR": "Além disso",
   "fr": "En plus"
  },
  "Ánimo": {
   "en": "Mood",
   "pt-BR": "Ânimo",
   "fr": "Humeur"
  },
  "min de entrenamiento": {
   "en": "min of training",
   "pt-BR": "min de treino",
   "fr": "min d'entraînement"
  },
  "min de cardio": {
   "en": "min of cardio",
   "pt-BR": "min de cardio",
   "fr": "min de cardio"
  },
  "vasos de agua": {
   "en": "glasses of water",
   "pt-BR": "copos de água",
   "fr": "verres d'eau"
  },
  "Te comparto mi resumen del": {
   "en": "Here's my summary for",
   "pt-BR": "Compartilho meu resumo de",
   "fr": "Voici mon résumé du"
  },
  "Enviado a": {
   "en": "Sent to",
   "pt-BR": "Enviado para",
   "fr": "Envoyé à"
  },
  "Enviando…": {
   "en": "Sending…",
   "pt-BR": "Enviando…",
   "fr": "Envoi…"
  },
  "Aún no tienes especialista. Agrégalo en Más > Especialistas.": {
   "en": "You don't have a specialist yet. Add one in More > Specialists.",
   "pt-BR": "Você ainda não tem especialista. Adicione em Mais > Especialistas.",
   "fr": "Tu n'as pas encore de spécialiste. Ajoute-le dans Plus > Spécialistes."
  },
  "¿A quién se lo mandas?": {
   "en": "Who do you want to send it to?",
   "pt-BR": "Para quem você envia?",
   "fr": "À qui l'envoies-tu ?"
  },
  "La imagen se descargó. Compártela desde tus descargas.": {
   "en": "The image was downloaded. Share it from your downloads.",
   "pt-BR": "A imagem foi baixada. Compartilhe pelos seus downloads.",
   "fr": "L'image a été téléchargée. Partage-la depuis tes téléchargements."
  },
  "Progreso por ejercicio": {
   "en": "Progress by exercise",
   "pt-BR": "Progresso por exercício",
   "fr": "Progrès par exercice"
  },
  "Ver todos los ejercicios": {
   "en": "See all exercises",
   "pt-BR": "Ver todos os exercícios",
   "fr": "Voir tous les exercices"
  },
  "Ver mi progreso en este ejercicio": {
   "en": "See my progress on this exercise",
   "pt-BR": "Ver meu progresso neste exercício",
   "fr": "Voir mes progrès sur cet exercice"
  },
  "Progreso por ejercicio · gráficas de peso, reps y RIR": {
   "en": "Progress by exercise · weight, reps and RIR charts",
   "pt-BR": "Progresso por exercício · gráficos de peso, reps e RIR",
   "fr": "Progrès par exercice · graphiques de charge, reps et RIR"
  },
  "Peso y 1RM estimado": {
   "en": "Weight and estimated 1RM",
   "pt-BR": "Peso e 1RM estimado",
   "fr": "Charge et 1RM estimé"
  },
  "Peso más alto": {
   "en": "Top weight",
   "pt-BR": "Peso mais alto",
   "fr": "Charge la plus haute"
  },
  "Repeticiones por serie": {
   "en": "Reps per set",
   "pt-BR": "Repetições por série",
   "fr": "Répétitions par série"
  },
  "Color = RIR": {
   "en": "Color = RIR",
   "pt-BR": "Cor = RIR",
   "fr": "Couleur = RIR"
  },
  "RIR 0 · al fallo": {
   "en": "RIR 0 · to failure",
   "pt-BR": "RIR 0 · até a falha",
   "fr": "RIR 0 · à l'échec"
  },
  "RIR 3 o más": {
   "en": "RIR 3 or more",
   "pt-BR": "RIR 3 ou mais",
   "fr": "RIR 3 ou plus"
  },
  "Sin RIR": {
   "en": "No RIR",
   "pt-BR": "Sem RIR",
   "fr": "Sans RIR"
  },
  "Esfuerzo · RIR promedio": {
   "en": "Effort · average RIR",
   "pt-BR": "Esforço · RIR médio",
   "fr": "Effort · RIR moyen"
  },
  "Más abajo = más esfuerzo": {
   "en": "Lower = more effort",
   "pt-BR": "Mais baixo = mais esforço",
   "fr": "Plus bas = plus d'effort"
  },
  "Volumen por sesión": {
   "en": "Volume per session",
   "pt-BR": "Volume por sessão",
   "fr": "Volume par séance"
  },
  "Registro": {
   "en": "Log",
   "pt-BR": "Registro",
   "fr": "Journal"
  },
  "Mejor 1RM": {
   "en": "Best 1RM",
   "pt-BR": "Melhor 1RM",
   "fr": "Meilleur 1RM"
  },
  "Cambio en el periodo": {
   "en": "Change in period",
   "pt-BR": "Mudança no período",
   "fr": "Évolution sur la période"
  },
  "Últimas 8": {
   "en": "Last 8",
   "pt-BR": "Últimas 8",
   "fr": "8 dernières"
  },
  "Últimas 20": {
   "en": "Last 20",
   "pt-BR": "Últimas 20",
   "fr": "20 dernières"
  },
  "Todo": {
   "en": "All",
   "pt-BR": "Tudo",
   "fr": "Tout"
  },
  "Sesión": {
   "en": "Session",
   "pt-BR": "Sessão",
   "fr": "Séance"
  },
  "Sesiones": {
   "en": "Sessions",
   "pt-BR": "Sessões",
   "fr": "Séances"
  },
  "Registra pesos y repeticiones en tus entrenamientos para ver el progreso de cada ejercicio.": {
   "en": "Log weights and reps in your workouts to see each exercise's progress.",
   "pt-BR": "Registre pesos e repetições nos treinos para ver o progresso de cada exercício.",
   "fr": "Note charges et répétitions pour voir les progrès de chaque exercice."
  },
  "Aún no hay registros de este ejercicio.": {
   "en": "No logs for this exercise yet.",
   "pt-BR": "Ainda não há registros deste exercício.",
   "fr": "Pas encore de données pour cet exercice."
  },
  "Hoy": {
   "en": "Today",
   "pt-BR": "Hoje",
   "fr": "Aujourd'hui"
  },
  "Progreso de tus ejercicios · 1RM estimado": {
   "en": "Your exercise progress · estimated 1RM",
   "pt-BR": "Progresso dos seus exercícios · 1RM estimado",
   "fr": "Progression de vos exercices · 1RM estimé"
  },
  "Sesiones anteriores de cada ejercicio hasta hoy. Color = grupo muscular.": {
   "en": "Previous sessions of each exercise up to today. Color = muscle group.",
   "pt-BR": "Sessões anteriores de cada exercício até hoje. Cor = grupo muscular.",
   "fr": "Séances précédentes de chaque exercice jusqu'à aujourd'hui. Couleur = groupe musculaire."
  },
  "Esta semana y cambio contra la anterior.": {
   "en": "This week and change vs. the previous one.",
   "pt-BR": "Esta semana e variação em relação à anterior.",
   "fr": "Cette semaine et variation par rapport à la précédente."
  },
  "General": {
   "en": "General",
   "pt-BR": "Geral",
   "fr": "Général"
  },
  "Para cualquier día: sube el pulso y suelta las articulaciones.": {
   "en": "For any day: raise your heart rate and loosen your joints.",
   "pt-BR": "Para qualquer dia: eleve o pulso e solte as articulações.",
   "fr": "Pour n'importe quel jour : faites monter le pouls et déliez les articulations."
  },
  "Círculos de brazos": {
   "en": "Arm circles",
   "pt-BR": "Círculos de braços",
   "fr": "Cercles de bras"
  },
  "Hacia adelante y hacia atrás.": {
   "en": "Forward and backward.",
   "pt-BR": "Para a frente e para trás.",
   "fr": "Vers l'avant et vers l'arrière."
  },
  "Rotaciones de tronco": {
   "en": "Trunk rotations",
   "pt-BR": "Rotações de tronco",
   "fr": "Rotations du tronc"
  },
  "Por lado.": {
   "en": "Per side.",
   "pt-BR": "Por lado.",
   "fr": "De chaque côté."
  },
  "Balanceos de pierna": {
   "en": "Leg swings",
   "pt-BR": "Balanços de perna",
   "fr": "Balancements de jambe"
  },
  "Sentadilla sin peso": {
   "en": "Bodyweight squat",
   "pt-BR": "Agachamento sem peso",
   "fr": "Squat sans charge"
  },
  "Lenta y controlada.": {
   "en": "Slow and controlled.",
   "pt-BR": "Lento e controlado.",
   "fr": "Lent et contrôlé."
  },
  "Torso: pecho, hombro y espalda": {
   "en": "Upper body: chest, shoulders and back",
   "pt-BR": "Tronco: peito, ombro e costas",
   "fr": "Haut du corps : pectoraux, épaules et dos"
  },
  "Antes de un día de torso o de cuerpo superior.": {
   "en": "Before an upper-body day.",
   "pt-BR": "Antes de um dia de tronco ou de membros superiores.",
   "fr": "Avant une séance du haut du corps."
  },
  "Usa también los brazos.": {
   "en": "Use your arms too.",
   "pt-BR": "Use também os braços.",
   "fr": "Utilisez aussi les bras."
  },
  "Rotación torácica en cuatro puntos": {
   "en": "Quadruped thoracic rotation",
   "pt-BR": "Rotação torácica em quatro apoios",
   "fr": "Rotation thoracique à quatre pattes"
  },
  "Aperturas con banda": {
   "en": "Band pull-aparts",
   "pt-BR": "Aberturas com elástico",
   "fr": "Écartés avec élastique"
  },
  "Junta las escápulas al abrir.": {
   "en": "Squeeze your shoulder blades together as you open.",
   "pt-BR": "Junte as escápulas ao abrir.",
   "fr": "Serrez les omoplates en ouvrant."
  },
  "Rotación externa de hombro con banda": {
   "en": "Banded shoulder external rotation",
   "pt-BR": "Rotação externa de ombro com elástico",
   "fr": "Rotation externe d'épaule avec élastique"
  },
  "Lagartijas escapulares": {
   "en": "Scapular push-ups",
   "pt-BR": "Flexões escapulares",
   "fr": "Pompes scapulaires"
  },
  "Brazos rectos: solo se mueven las escápulas.": {
   "en": "Arms straight: only the shoulder blades move.",
   "pt-BR": "Braços retos: só as escápulas se movem.",
   "fr": "Bras tendus : seules les omoplates bougent."
  },
  "Empuje: pecho, hombro y tríceps": {
   "en": "Push: chest, shoulders and triceps",
   "pt-BR": "Empurrar: peito, ombro e tríceps",
   "fr": "Poussée : pectoraux, épaules et triceps"
  },
  "Antes de press de banca, press militar o fondos.": {
   "en": "Before bench press, overhead press or dips.",
   "pt-BR": "Antes de supino, desenvolvimento ou paralelas.",
   "fr": "Avant le développé couché, le développé militaire ou les dips."
  },
  "Lagartijas inclinadas": {
   "en": "Incline push-ups",
   "pt-BR": "Flexões inclinadas",
   "fr": "Pompes inclinées"
  },
  "Manos sobre un banco.": {
   "en": "Hands on a bench.",
   "pt-BR": "Mãos sobre um banco.",
   "fr": "Mains sur un banc."
  },
  "Series de aproximación del primer ejercicio": {
   "en": "Ramp-up sets of your first exercise",
   "pt-BR": "Séries de aproximação do primeiro exercício",
   "fr": "Séries d'approche du premier exercice"
  },
  "Con la barra sola o poco peso, 8 a 10 repeticiones.": {
   "en": "With the empty bar or light weight, 8 to 10 reps.",
   "pt-BR": "Com a barra vazia ou pouco peso, 8 a 10 repetições.",
   "fr": "Avec la barre à vide ou une charge légère, 8 à 10 répétitions."
  },
  "Jalón: espalda y bíceps": {
   "en": "Pull: back and biceps",
   "pt-BR": "Puxar: costas e bíceps",
   "fr": "Tirage : dos et biceps"
  },
  "Antes de dominadas, remos o peso muerto.": {
   "en": "Before pull-ups, rows or deadlifts.",
   "pt-BR": "Antes de barras, remadas ou levantamento terra.",
   "fr": "Avant les tractions, les rowings ou le soulevé de terre."
  },
  "Gato-camello": {
   "en": "Cat-camel",
   "pt-BR": "Gato-camelo",
   "fr": "Chat-chameau"
  },
  "Arquea y redondea la espalda despacio.": {
   "en": "Slowly arch and round your back.",
   "pt-BR": "Arqueie e arredonde as costas devagar.",
   "fr": "Creusez et arrondissez le dos lentement."
  },
  "Colgarse de la barra": {
   "en": "Dead hang",
   "pt-BR": "Pendurar-se na barra",
   "fr": "Suspension à la barre"
  },
  "20 a 30 segundos cada vez.": {
   "en": "20 to 30 seconds each time.",
   "pt-BR": "20 a 30 segundos de cada vez.",
   "fr": "20 à 30 secondes à chaque fois."
  },
  "Retracción escapular colgado": {
   "en": "Scapular pull-ups",
   "pt-BR": "Retração escapular pendurado",
   "fr": "Rétraction scapulaire en suspension"
  },
  "Brazos rectos: sube solo con las escápulas.": {
   "en": "Arms straight: lift using only your shoulder blades.",
   "pt-BR": "Braços retos: suba só com as escápulas.",
   "fr": "Bras tendus : montez uniquement avec les omoplates."
  },
  "Jalón con banda": {
   "en": "Band pulldown",
   "pt-BR": "Puxada com elástico",
   "fr": "Tirage avec élastique"
  },
  "Codos hacia las costillas.": {
   "en": "Elbows toward your ribs.",
   "pt-BR": "Cotovelos em direção às costelas.",
   "fr": "Coudes vers les côtes."
  },
  "Pierna y glúteo": {
   "en": "Legs and glutes",
   "pt-BR": "Perna e glúteo",
   "fr": "Jambes et fessiers"
  },
  "Antes de sentadilla, peso muerto o prensa.": {
   "en": "Before squats, deadlifts or leg press.",
   "pt-BR": "Antes de agachamento, levantamento terra ou leg press.",
   "fr": "Avant le squat, le soulevé de terre ou la presse."
  },
  "Movilidad de cadera 90/90": {
   "en": "90/90 hip mobility",
   "pt-BR": "Mobilidade de quadril 90/90",
   "fr": "Mobilité de hanche 90/90"
  },
  "Movilidad de tobillo contra la pared": {
   "en": "Wall ankle mobility",
   "pt-BR": "Mobilidade de tornozelo contra a parede",
   "fr": "Mobilité de cheville contre le mur"
  },
  "Puente de glúteo": {
   "en": "Glute bridge",
   "pt-BR": "Ponte de glúteo",
   "fr": "Pont fessier"
  },
  "Aprieta el glúteo un segundo arriba.": {
   "en": "Squeeze your glutes for a second at the top.",
   "pt-BR": "Contraia o glúteo um segundo no alto.",
   "fr": "Contractez les fessiers une seconde en haut."
  },
  "Zancada con giro": {
   "en": "Lunge with rotation",
   "pt-BR": "Avanço com rotação",
   "fr": "Fente avec rotation"
  },
  "Activación de glúteo": {
   "en": "Glute activation",
   "pt-BR": "Ativação de glúteo",
   "fr": "Activation des fessiers"
  },
  "Para sentir el glúteo antes de hip thrust, sentadilla o peso muerto.": {
   "en": "To feel your glutes before hip thrusts, squats or deadlifts.",
   "pt-BR": "Para sentir o glúteo antes de hip thrust, agachamento ou levantamento terra.",
   "fr": "Pour sentir les fessiers avant le hip thrust, le squat ou le soulevé de terre."
  },
  "Almeja con banda": {
   "en": "Banded clamshell",
   "pt-BR": "Concha com elástico",
   "fr": "Clamshell avec élastique"
  },
  "Caminata lateral con banda": {
   "en": "Banded lateral walk",
   "pt-BR": "Caminhada lateral com elástico",
   "fr": "Marche latérale avec élastique"
  },
  "Pasos por lado, rodillas un poco flexionadas.": {
   "en": "Steps per side, knees slightly bent.",
   "pt-BR": "Passos por lado, joelhos um pouco flexionados.",
   "fr": "Pas de chaque côté, genoux légèrement fléchis."
  },
  "Patada de glúteo en cuatro puntos": {
   "en": "Quadruped glute kickback",
   "pt-BR": "Coice de glúteo em quatro apoios",
   "fr": "Extension de hanche à quatre pattes"
  },
  "Hip thrust sin peso": {
   "en": "Bodyweight hip thrust",
   "pt-BR": "Hip thrust sem peso",
   "fr": "Hip thrust sans charge"
  },
  "Cuerpo completo": {
   "en": "Full body",
   "pt-BR": "Corpo inteiro",
   "fr": "Corps entier"
  },
  "Antes de una rutina de cuerpo completo o de fuerza.": {
   "en": "Before a full-body or strength routine.",
   "pt-BR": "Antes de um treino de corpo inteiro ou de força.",
   "fr": "Avant une séance corps entier ou de force."
  },
  "Gusano (caminar con las manos)": {
   "en": "Inchworm (walk out on your hands)",
   "pt-BR": "Minhoca (caminhar com as mãos)",
   "fr": "Chenille (marcher sur les mains)"
  },
  "Baja a tabla y regresa.": {
   "en": "Walk out to a plank and come back.",
   "pt-BR": "Desça até a prancha e volte.",
   "fr": "Descendez en planche et revenez."
  },
  "Lagartijas": {
   "en": "Push-ups",
   "pt-BR": "Flexões",
   "fr": "Pompes"
  },
  "Con rodillas apoyadas si hace falta.": {
   "en": "On your knees if needed.",
   "pt-BR": "Com os joelhos apoiados se precisar.",
   "fr": "Sur les genoux si nécessaire."
  },
  "Cuidado de hombro": {
   "en": "Shoulder care",
   "pt-BR": "Cuidado do ombro",
   "fr": "Soin des épaules"
  },
  "Si el hombro te molesta o vas a hacer press pesado.": {
   "en": "If your shoulder bothers you or you're pressing heavy.",
   "pt-BR": "Se o ombro incomoda ou você vai fazer press pesado.",
   "fr": "Si l'épaule vous gêne ou avant des développés lourds."
  },
  "Deslizamientos en la pared": {
   "en": "Wall slides",
   "pt-BR": "Deslizamentos na parede",
   "fr": "Glissements au mur"
  },
  "Espalda y brazos pegados a la pared.": {
   "en": "Back and arms against the wall.",
   "pt-BR": "Costas e braços encostados na parede.",
   "fr": "Dos et bras collés au mur."
  },
  "Face pull con banda": {
   "en": "Band face pull",
   "pt-BR": "Face pull com elástico",
   "fr": "Face pull avec élastique"
  },
  "Codos altos, jala hacia la cara.": {
   "en": "Elbows high, pull toward your face.",
   "pt-BR": "Cotovelos altos, puxe em direção ao rosto.",
   "fr": "Coudes hauts, tirez vers le visage."
  },
  "Y-T-W boca abajo": {
   "en": "Prone Y-T-W",
   "pt-BR": "Y-T-W de bruços",
   "fr": "Y-T-W à plat ventre"
  },
  "Sin peso, 8 de cada letra.": {
   "en": "No weight, 8 of each letter.",
   "pt-BR": "Sem peso, 8 de cada letra.",
   "fr": "Sans charge, 8 de chaque lettre."
  },
  "Espalda baja y core": {
   "en": "Lower back and core",
   "pt-BR": "Lombar e core",
   "fr": "Bas du dos et gainage"
  },
  "Para preparar la espalda baja antes de cargar peso.": {
   "en": "To prepare your lower back before lifting.",
   "pt-BR": "Para preparar a lombar antes de levantar peso.",
   "fr": "Pour préparer le bas du dos avant de soulever."
  },
  "Perro de caza (bird dog)": {
   "en": "Bird dog",
   "pt-BR": "Bird dog (perdigueiro)",
   "fr": "Bird dog"
  },
  "Bicho muerto (dead bug)": {
   "en": "Dead bug",
   "pt-BR": "Dead bug (inseto morto)",
   "fr": "Dead bug"
  },
  "Plancha lateral": {
   "en": "Side plank",
   "pt-BR": "Prancha lateral",
   "fr": "Planche latérale"
  },
  "20 segundos por lado.": {
   "en": "20 seconds per side.",
   "pt-BR": "20 segundos por lado.",
   "fr": "20 secondes de chaque côté."
  },
  "Antes de correr o de cardio": {
   "en": "Before running or cardio",
   "pt-BR": "Antes de correr ou de cardio",
   "fr": "Avant de courir ou le cardio"
  },
  "Para correr, hacer intervalos o un deporte de cancha.": {
   "en": "For running, intervals or a court sport.",
   "pt-BR": "Para correr, fazer intervalos ou um esporte de quadra.",
   "fr": "Pour courir, faire du fractionné ou un sport de terrain."
  },
  "Trote muy suave.": {
   "en": "Very easy jog.",
   "pt-BR": "Trote bem leve.",
   "fr": "Footing très léger."
  },
  "Zancadas caminando": {
   "en": "Walking lunges",
   "pt-BR": "Avanços caminhando",
   "fr": "Fentes marchées"
  },
  "Rodillas arriba (skipping)": {
   "en": "High knees",
   "pt-BR": "Joelhos altos (skipping)",
   "fr": "Montées de genoux"
  },
  "Tramos de 20 metros.": {
   "en": "20-meter stretches.",
   "pt-BR": "Trechos de 20 metros.",
   "fr": "Sur 20 mètres."
  },
  "Talones al glúteo": {
   "en": "Butt kicks",
   "pt-BR": "Calcanhares no glúteo",
   "fr": "Talons-fesses"
  },
  "Aceleraciones progresivas": {
   "en": "Strides",
   "pt-BR": "Acelerações progressivas",
   "fr": "Accélérations progressives"
  },
  "De 60 a 80 metros, sin llegar al máximo.": {
   "en": "60 to 80 meters, without going all out.",
   "pt-BR": "De 60 a 80 metros, sem chegar ao máximo.",
   "fr": "De 60 à 80 mètres, sans aller au maximum."
  },
  "En casa, sin equipo": {
   "en": "At home, no equipment",
   "pt-BR": "Em casa, sem equipamento",
   "fr": "À la maison, sans matériel"
  },
  "No necesitas máquinas ni bandas.": {
   "en": "No machines or bands needed.",
   "pt-BR": "Não precisa de máquinas nem elásticos.",
   "fr": "Ni machines ni élastiques nécessaires."
  },
  "Trote en tu lugar o saltos suaves": {
   "en": "Jog in place or easy jumps",
   "pt-BR": "Trote no lugar ou saltos leves",
   "fr": "Course sur place ou petits sauts"
  },
  "Manos sobre una silla firme o la cama.": {
   "en": "Hands on a sturdy chair or the bed.",
   "pt-BR": "Mãos sobre uma cadeira firme ou a cama.",
   "fr": "Mains sur une chaise stable ou le lit."
  },
  "Rápido": {
   "en": "Quick",
   "pt-BR": "Rápido",
   "fr": "Rapide"
  },
  "Cuando traes poco tiempo: lo mínimo para no empezar en frío.": {
   "en": "When you're short on time: the minimum so you don't start cold.",
   "pt-BR": "Quando o tempo é curto: o mínimo para não começar a frio.",
   "fr": "Quand le temps manque : le minimum pour ne pas démarrer à froid."
  },
  "Plantillas de calentamiento": {
   "en": "Warm-up templates",
   "pt-BR": "Modelos de aquecimento",
   "fr": "Modèles d'échauffement"
  },
  "Calentamientos listos según lo que vas a entrenar. Después puedes cambiar, quitar o agregar lo que quieras.": {
   "en": "Ready-made warm-ups for what you're about to train. You can change, remove or add anything afterwards.",
   "pt-BR": "Aquecimentos prontos conforme o que você vai treinar. Depois pode mudar, tirar ou adicionar o que quiser.",
   "fr": "Échauffements prêts selon ce que vous allez travailler. Vous pourrez ensuite modifier, retirer ou ajouter ce que vous voulez."
  },
  "Reemplazar mi calentamiento": {
   "en": "Replace my warm-up",
   "pt-BR": "Substituir meu aquecimento",
   "fr": "Remplacer mon échauffement"
  },
  "Usar este calentamiento": {
   "en": "Use this warm-up",
   "pt-BR": "Usar este aquecimento",
   "fr": "Utiliser cet échauffement"
  },
  "Agregar al que ya tengo": {
   "en": "Add to the one I have",
   "pt-BR": "Adicionar ao que já tenho",
   "fr": "Ajouter à celui que j'ai"
  },
  "Torso, pierna, glúteo, hombro, rápido…": {
   "en": "Upper body, legs, glutes, shoulders, quick…",
   "pt-BR": "Tronco, perna, glúteo, ombro, rápido…",
   "fr": "Haut du corps, jambes, fessiers, épaules, rapide…"
  },
  "Comparado con la vez anterior": {
   "en": "Compared with last time",
   "pt-BR": "Comparado com a vez anterior",
   "fr": "Par rapport à la dernière fois"
  },
  "Tu progreso": {
   "en": "Your progress",
   "pt-BR": "Seu progresso",
   "fr": "Votre progression"
  },
  "Primera vez que registras estos ejercicios. La próxima vez verás aquí cuánto subiste.": {
   "en": "First time you log these exercises. Next time you'll see here how much you improved.",
   "pt-BR": "Primeira vez que você registra estes exercícios. Na próxima vez verá aqui o quanto evoluiu.",
   "fr": "Première fois que vous enregistrez ces exercices. La prochaine fois, vous verrez ici votre progression."
  },
  "subió": {
   "en": "went up",
   "pt-BR": "subiu",
   "fr": "en hausse"
  },
  "subieron": {
   "en": "went up",
   "pt-BR": "subiram",
   "fr": "en hausse"
  },
  "igual": {
   "en": "same",
   "pt-BR": "igual",
   "fr": "identique"
  },
  "bajó": {
   "en": "went down",
   "pt-BR": "caiu",
   "fr": "en baisse"
  },
  "bajaron": {
   "en": "went down",
   "pt-BR": "caíram",
   "fr": "en baisse"
  },
  "Récord": {
   "en": "Record",
   "pt-BR": "Recorde",
   "fr": "Record"
  },
  "récord": {
   "en": "record",
   "pt-BR": "recorde",
   "fr": "record"
  },
  "récords": {
   "en": "records",
   "pt-BR": "recordes",
   "fr": "records"
  },
  "Series hechas de las planeadas": {
   "en": "Sets done out of planned",
   "pt-BR": "Séries feitas das planejadas",
   "fr": "Séries faites sur les prévues"
  },
  "Sin hacer:": {
   "en": "Not done:",
   "pt-BR": "Sem fazer:",
   "fr": "Non faits :"
  },
  "Vez anterior": {
   "en": "Last time",
   "pt-BR": "Vez anterior",
   "fr": "Dernière fois"
  },
  "Igual": {
   "en": "Same",
   "pt-BR": "Igual",
   "fr": "Identique"
  },
  "Te comparto mi entrenamiento del": {
   "en": "Here's my workout from",
   "pt-BR": "Compartilho meu treino de",
   "fr": "Voici mon entraînement du"
  },
  "Contra la vez anterior:": {
   "en": "Versus last time:",
   "pt-BR": "Em relação à vez anterior:",
   "fr": "Par rapport à la dernière fois :"
  },
  "Entrenamiento guardado. Así te fue; puedes mandárselo a tu especialista.": {
   "en": "Workout saved. Here's how it went; you can send it to your specialist.",
   "pt-BR": "Treino salvo. Veja como foi; você pode enviá-lo ao seu especialista.",
   "fr": "Entraînement enregistré. Voici le bilan ; vous pouvez l'envoyer à votre spécialiste."
  },
  "Buscando a tus especialistas…": {
   "en": "Looking up your specialists…",
   "pt-BR": "Procurando seus especialistas…",
   "fr": "Recherche de vos spécialistes…"
  },
  "Se enviará a": {
   "en": "It will be sent to",
   "pt-BR": "Será enviado a",
   "fr": "Sera envoyé à"
  },
  "Mensaje (opcional): cómo te sentiste, dudas, qué te costó…": {
   "en": "Message (optional): how you felt, questions, what was hard…",
   "pt-BR": "Mensagem (opcional): como você se sentiu, dúvidas, o que foi difícil…",
   "fr": "Message (facultatif) : vos sensations, vos questions, ce qui a été difficile…"
  },
  "Enviar resumen": {
   "en": "Send summary",
   "pt-BR": "Enviar resumo",
   "fr": "Envoyer le résumé"
  },
  "Elige al menos a una persona.": {
   "en": "Choose at least one person.",
   "pt-BR": "Escolha pelo menos uma pessoa.",
   "fr": "Choisissez au moins une personne."
  },
  "Responderle": {
   "en": "Reply",
   "pt-BR": "Responder",
   "fr": "Répondre"
  },
  "Comentario de esta serie (opcional)": {
   "en": "Comment on this set (optional)",
   "pt-BR": "Comentário desta série (opcional)",
   "fr": "Commentaire sur cette série (facultatif)"
  },
  "Nota": {
   "en": "Note",
   "pt-BR": "Nota",
   "fr": "Note"
  },
  "Comentario de la serie": {
   "en": "Set comment",
   "pt-BR": "Comentário da série",
   "fr": "Commentaire de la série"
  },
  "Toca el número de una serie para dejarle un comentario.": {
   "en": "Tap a set number to leave a comment on it.",
   "pt-BR": "Toque no número de uma série para deixar um comentário.",
   "fr": "Touchez le numéro d'une série pour y laisser un commentaire."
  },
  "Toca el número de una serie para marcar la técnica, el dolor o dejarle un comentario.": {
   "en": "Tap a set number to mark technique, pain or leave a comment.",
   "pt-BR": "Toque no número de uma série para marcar a técnica, a dor ou deixar um comentário.",
   "fr": "Touchez le numéro d'une série pour indiquer la technique, la douleur ou laisser un commentaire."
  },
  "Comentario del ejercicio (opcional): algo que haga falta explicar": {
   "en": "Exercise comment (optional): anything that needs explaining",
   "pt-BR": "Comentário do exercício (opcional): algo que precise explicar",
   "fr": "Commentaire sur l'exercice (facultatif) : ce qu'il faut expliquer"
  },
  "Comentario": {
   "en": "Comment",
   "pt-BR": "Comentário",
   "fr": "Commentaire"
  },
  "Busca en español o inglés (ej. press inclinado, remo, glúteo)": {
   "en": "Search in Spanish or English (e.g. incline press, row, glute)",
   "pt-BR": "Busque em espanhol ou inglês (ex.: press inclinado, remada, glúteo)",
   "fr": "Cherchez en espagnol ou en anglais (ex. : développé incliné, rowing, fessier)"
  },
  "+ nota": {
   "en": "+ note",
   "pt-BR": "+ nota",
   "fr": "+ note"
  },
  "Hábitos en la pantalla de bloqueo": {
   "en": "Habits on the lock screen",
   "pt-BR": "Hábitos na tela de bloqueio",
   "fr": "Habitudes sur l'écran de verrouillage"
  },
  "Una notificación fija y silenciosa con tus hábitos de hoy y botones para marcarlos sin desbloquear el teléfono. Se quita sola cuando terminas todos.": {
   "en": "A silent, persistent notification with today's habits and buttons to check them off without unlocking your phone. It goes away once you finish them all.",
   "pt-BR": "Uma notificação fixa e silenciosa com seus hábitos de hoje e botões para marcá-los sem desbloquear o telefone. Ela some quando você conclui todos.",
   "fr": "Une notification fixe et silencieuse avec vos habitudes du jour et des boutons pour les cocher sans déverrouiller le téléphone. Elle disparaît quand tout est fait."
  },
  "Mostrar mis hábitos en la pantalla de bloqueo": {
   "en": "Show my habits on the lock screen",
   "pt-BR": "Mostrar meus hábitos na tela de bloqueio",
   "fr": "Afficher mes habitudes sur l'écran de verrouillage"
  },
  "Los widgets de Rutinal (Hábitos, Comida, Ahora, Pomodoro y Entrenamiento) también se pueden poner en la pantalla de bloqueo donde el teléfono lo permite. En Samsung: instala Good Lock desde Galaxy Store, abre LockStar y agrega el widget a la pantalla de bloqueo.": {
   "en": "Rutinal's widgets (Habits, Food, Now, Pomodoro and Workout) can also go on the lock screen where the phone allows it. On Samsung: install Good Lock from the Galaxy Store, open LockStar and add the widget to the lock screen.",
   "pt-BR": "Os widgets do Rutinal (Hábitos, Comida, Agora, Pomodoro e Treino) também podem ir para a tela de bloqueio onde o telefone permite. Na Samsung: instale o Good Lock na Galaxy Store, abra o LockStar e adicione o widget à tela de bloqueio.",
   "fr": "Les widgets de Rutinal (Habitudes, Repas, Maintenant, Pomodoro et Entraînement) peuvent aussi aller sur l'écran de verrouillage lorsque le téléphone le permet. Sur Samsung : installez Good Lock depuis le Galaxy Store, ouvrez LockStar et ajoutez le widget à l'écran de verrouillage."
  },
  "Una notificación fija y silenciosa con tus hábitos de hoy y botones para marcarlos sin desbloquear el teléfono.": {
   "en": "A silent, persistent notification with today's habits and buttons to check them off without unlocking your phone.",
   "pt-BR": "Uma notificação fixa e silenciosa com seus hábitos de hoje e botões para marcá-los sem desbloquear o telefone.",
   "fr": "Une notification fixe et silencieuse avec vos habitudes du jour et des boutons pour les cocher sans déverrouiller le téléphone."
  },
  "Cardio y pasos": {
   "en": "Cardio & steps",
   "pt-BR": "Cardio e passos",
   "fr": "Cardio et pas"
  },
  "Celular": {
   "en": "Phone",
   "pt-BR": "Celular",
   "fr": "Téléphone"
  },
  "Meta cumplida": {
   "en": "Goal met",
   "pt-BR": "Meta cumprida",
   "fr": "Objectif atteint"
  },
  "Te faltan": {
   "en": "You have",
   "pt-BR": "Faltam",
   "fr": "Il te reste"
  },
  "pasos": {
   "en": "steps",
   "pt-BR": "passos",
   "fr": "pas"
  },
  "de cardio": {
   "en": "of cardio",
   "pt-BR": "de cardio",
   "fr": "de cardio"
  },
  "Metas de hoy cumplidas.": {
   "en": "Today's goals met.",
   "pt-BR": "Metas de hoje cumpridas.",
   "fr": "Objectifs du jour atteints."
  },
  "Toca para poner tus metas.": {
   "en": "Tap to set your goals.",
   "pt-BR": "Toque para definir suas metas.",
   "fr": "Touche pour fixer tes objectifs."
  },
  "Toca para contar tus pasos con el celular.": {
   "en": "Tap to count your steps with your phone.",
   "pt-BR": "Toque para contar seus passos com o celular.",
   "fr": "Touche pour compter tes pas avec ton téléphone."
  },
  "Registrar cardio": {
   "en": "Log cardio",
   "pt-BR": "Registrar cardio",
   "fr": "Enregistrer du cardio"
  },
  "Pasos de hoy": {
   "en": "Today's steps",
   "pt-BR": "Passos de hoje",
   "fr": "Pas du jour"
  },
  "Cardio de hoy": {
   "en": "Today's cardio",
   "pt-BR": "Cardio de hoje",
   "fr": "Cardio du jour"
  },
  "Últimos 7 días: pasos y minutos de cardio. El punto se llena al cumplir tus metas.": {
   "en": "Last 7 days: steps and cardio minutes. The dot fills in when you meet your goals.",
   "pt-BR": "Últimos 7 dias: passos e minutos de cardio. O ponto se preenche ao cumprir suas metas.",
   "fr": "7 derniers jours : pas et minutes de cardio. Le point se remplit quand tu atteins tes objectifs."
  },
  "En la app de Android los pasos se cuentan solos con el sensor del teléfono. Aquí puedes anotarlos a mano.": {
   "en": "In the Android app, steps are counted automatically with the phone's sensor. Here you can enter them by hand.",
   "pt-BR": "No app Android os passos são contados sozinhos com o sensor do telefone. Aqui você pode anotá-los à mão.",
   "fr": "Dans l'app Android, les pas sont comptés automatiquement par le capteur du téléphone. Ici tu peux les saisir à la main."
  },
  "Este teléfono no tiene contador de pasos; anótalos a mano.": {
   "en": "This phone has no step counter; enter them by hand.",
   "pt-BR": "Este telefone não tem contador de passos; anote-os à mão.",
   "fr": "Ce téléphone n'a pas de compteur de pas ; saisis-les à la main."
  },
  "Los pasos se cuentan solos con el sensor de tu celular.": {
   "en": "Steps are counted automatically with your phone's sensor.",
   "pt-BR": "Os passos são contados sozinhos com o sensor do seu celular.",
   "fr": "Les pas sont comptés automatiquement par le capteur de ton téléphone."
  },
  "Última lectura:": {
   "en": "Last reading:",
   "pt-BR": "Última leitura:",
   "fr": "Dernière lecture :"
  },
  "Dejar de usar el contador del celular": {
   "en": "Stop using the phone's counter",
   "pt-BR": "Parar de usar o contador do celular",
   "fr": "Ne plus utiliser le compteur du téléphone"
  },
  "Usar el contador de pasos del celular": {
   "en": "Use the phone's step counter",
   "pt-BR": "Usar o contador de passos do celular",
   "fr": "Utiliser le compteur de pas du téléphone"
  },
  "No se dio el permiso. Puedes darlo en los ajustes del teléfono: Apps › Rutinal › Permisos › Actividad física.": {
   "en": "Permission wasn't granted. You can grant it in the phone's settings: Apps › Rutinal › Permissions › Physical activity.",
   "pt-BR": "A permissão não foi concedida. Você pode concedê-la nos ajustes do telefone: Apps › Rutinal › Permissões › Atividade física.",
   "fr": "L'autorisation n'a pas été accordée. Tu peux l'accorder dans les réglages du téléphone : Applis › Rutinal › Autorisations › Activité physique."
  },
  "Android te pedirá el permiso de actividad física. Solo se leen los pasos; no se usa tu ubicación.": {
   "en": "Android will ask for the physical activity permission. Only steps are read; your location isn't used.",
   "pt-BR": "O Android pedirá a permissão de atividade física. Só os passos são lidos; sua localização não é usada.",
   "fr": "Android demandera l'autorisation d'activité physique. Seuls les pas sont lus ; ta position n'est pas utilisée."
  },
  "Metas de cada día": {
   "en": "Daily goals",
   "pt-BR": "Metas de cada dia",
   "fr": "Objectifs quotidiens"
  },
  "Pon 0 en la meta que no quieras llevar.": {
   "en": "Set 0 for a goal you don't want to track.",
   "pt-BR": "Coloque 0 na meta que não quiser acompanhar.",
   "fr": "Mets 0 pour l'objectif que tu ne veux pas suivre."
  },
  "Todavía no registras cardio hoy. Cuenta el que haces en tu rutina y las actividades que anotes.": {
   "en": "No cardio logged today yet. Cardio done in your routine and the activities you log both count.",
   "pt-BR": "Você ainda não registrou cardio hoje. Conta o que você faz na rotina e as atividades que anotar.",
   "fr": "Pas encore de cardio aujourd'hui. Le cardio de ta routine et les activités que tu notes comptent."
  },
  "Tu meta diaria de pasos y de minutos de cardio": {
   "en": "Your daily goal for steps and cardio minutes",
   "pt-BR": "Sua meta diária de passos e de minutos de cardio",
   "fr": "Ton objectif quotidien de pas et de minutes de cardio"
  },
  "Minutos de cardio": {
   "en": "Cardio minutes",
   "pt-BR": "Minutos de cardio",
   "fr": "Minutes de cardio"
  },
  "días con registro": {
   "en": "days logged",
   "pt-BR": "dias com registro",
   "fr": "jours enregistrés"
  },
  "Sin pasos registrados esta semana": {
   "en": "No steps logged this week",
   "pt-BR": "Sem passos registrados esta semana",
   "fr": "Aucun pas enregistré cette semaine"
  },
  "al día": {
   "en": "per day",
   "pt-BR": "por dia",
   "fr": "par jour"
  },
  "Pasos por día, últimas 4 semanas": {
   "en": "Steps per day, last 4 weeks",
   "pt-BR": "Passos por dia, últimas 4 semanas",
   "fr": "Pas par jour, 4 dernières semaines"
  },
  "la línea verde es su meta": {
   "en": "the green line is their goal",
   "pt-BR": "a linha verde é a meta",
   "fr": "la ligne verte est son objectif"
  },
  "cumplida": {
   "en": "met",
   "pt-BR": "cumprida",
   "fr": "atteint"
  },
  "meta cumplida": {
   "en": "goal met",
   "pt-BR": "meta cumprida",
   "fr": "objectif atteint"
  },
  "Comida": {
   "en": "Food",
   "pt-BR": "Comida",
   "fr": "Repas"
  },
  "Hábitos": {
   "en": "Habits",
   "pt-BR": "Hábitos",
   "fr": "Habitudes"
  },
  "Registra lo que comes": {
   "en": "Log what you eat",
   "pt-BR": "Registre o que você come",
   "fr": "Enregistre ce que tu manges"
  },
  "Toca para contarlos con el celular": {
   "en": "Tap to count them with your phone",
   "pt-BR": "Toque para contá-los com o celular",
   "fr": "Touche pour les compter avec ton téléphone"
  },
  "Todos hechos": {
   "en": "All done",
   "pt-BR": "Todos feitos",
   "fr": "Toutes faites"
  },
  "Falta": {
   "en": "Left",
   "pt-BR": "Falta",
   "fr": "Reste"
  },
  "Pendientes": {
   "en": "To do",
   "pt-BR": "Pendentes",
   "fr": "À faire"
  },
  "Hacer": {
   "en": "Do it",
   "pt-BR": "Fazer",
   "fr": "Faire"
  },
  "Respondieron tu check-in": {
   "en": "Your check-in was answered",
   "pt-BR": "Responderam seu check-in",
   "fr": "On a répondu à ton check-in"
  },
  "Cita con": {
   "en": "Appointment with",
   "pt-BR": "Consulta com",
   "fr": "Rendez-vous avec"
  },
  "Peso, objetivos y tu semana": {
   "en": "Weight, goals and your week",
   "pt-BR": "Peso, objetivos e sua semana",
   "fr": "Poids, objectifs et ta semaine"
  },
  "objetivo": {
   "en": "goal",
   "pt-BR": "objetivo",
   "fr": "objectif"
  },
  "para tu meta": {
   "en": "to go",
   "pt-BR": "para a meta",
   "fr": "avant l'objectif"
  },
  "Personalizar esta pantalla": {
   "en": "Customize this screen",
   "pt-BR": "Personalizar esta tela",
   "fr": "Personnaliser cet écran"
  },
  "Personalizar Hoy": {
   "en": "Customize Today",
   "pt-BR": "Personalizar Hoje",
   "fr": "Personnaliser Aujourd'hui"
  },
  "Arrastra una tarjeta o usa las flechas para cambiar el orden. Apaga las que no quieras ver en Hoy: no se borra nada y siguen en su sección.": {
   "en": "Drag a card or use the arrows to change the order. Turn off the ones you don't want on Today: nothing is deleted and they stay in their section.",
   "pt-BR": "Arraste um cartão ou use as setas para mudar a ordem. Desligue os que não quiser ver em Hoje: nada é apagado e continuam na sua seção.",
   "fr": "Fais glisser une carte ou utilise les flèches pour changer l'ordre. Désactive celles que tu ne veux pas voir : rien n'est supprimé et elles restent dans leur section."
  },
  "Volver al orden original": {
   "en": "Back to the original order",
   "pt-BR": "Voltar à ordem original",
   "fr": "Revenir à l'ordre d'origine"
  },
  "Pantalla de Hoy": {
   "en": "Today screen",
   "pt-BR": "Tela de Hoje",
   "fr": "Écran Aujourd'hui"
  },
  "Ordenar y ocultar las tarjetas de Hoy": {
   "en": "Reorder and hide Today's cards",
   "pt-BR": "Ordenar e ocultar os cartões de Hoje",
   "fr": "Réorganiser et masquer les cartes d'Aujourd'hui"
  },
  "Arma tu pantalla de Hoy": {
   "en": "Set up your Today screen",
   "pt-BR": "Monte sua tela de Hoje",
   "fr": "Configure ton écran Aujourd'hui"
  },
  "¿Cuánto quieres ver aquí?": {
   "en": "How much do you want to see here?",
   "pt-BR": "Quanto você quer ver aqui?",
   "fr": "Que veux-tu voir ici ?"
  },
  "Lo esencial deja lo de hoy: entrenamiento, pasos, comida y mensajes. Lo demás sigue en su sección y lo puedes cambiar cuando quieras.": {
   "en": "The essentials keep today's things: workout, steps, food and messages. Everything else stays in its section, and you can change this anytime.",
   "pt-BR": "O essencial deixa o de hoje: treino, passos, comida e mensagens. O resto continua na sua seção e você pode mudar quando quiser.",
   "fr": "L'essentiel garde ce qui compte aujourd'hui : entraînement, pas, repas et messages. Le reste demeure dans sa section et tu peux changer quand tu veux."
  },
  "Lo esencial": {
   "en": "The essentials",
   "pt-BR": "O essencial",
   "fr": "L'essentiel"
  },
  "Ver todo": {
   "en": "Show everything",
   "pt-BR": "Ver tudo",
   "fr": "Tout voir"
  },
  "Elegir yo": {
   "en": "Let me choose",
   "pt-BR": "Eu escolho",
   "fr": "Je choisis"
  },
  "Meta de pasos cumplida": {
   "en": "Step goal met",
   "pt-BR": "Meta de passos cumprida",
   "fr": "Objectif de pas atteint"
  },
  "Llevas {n} de {g} pasos hoy.": {
   "en": "You're at {n} of {g} steps today.",
   "pt-BR": "Você tem {n} de {g} passos hoje.",
   "fr": "Tu en es à {n} pas sur {g} aujourd'hui."
  },
  "Avisarme al cumplir la meta de pasos": {
   "en": "Notify me when I hit my step goal",
   "pt-BR": "Avisar-me ao cumprir a meta de passos",
   "fr": "Me prévenir quand j'atteins mon objectif de pas"
  },
  "Una notificación al día, cuando llegas a tu meta": {
   "en": "One notification a day, when you reach your goal",
   "pt-BR": "Uma notificação por dia, quando você atinge a meta",
   "fr": "Une notification par jour, quand tu atteins ton objectif"
  },
  "Esa contraseña es muy fácil de adivinar. Usa una más larga, que no sea una palabra, una secuencia o tu usuario.": {
   "en": "That password is too easy to guess. Use a longer one that is not a word, a sequence or your username.",
   "pt-BR": "Essa senha é fácil demais de adivinhar. Use uma mais longa, que não seja uma palavra, uma sequência ou seu usuário.",
   "fr": "Ce mot de passe est trop facile à deviner. Choisis-en un plus long, qui ne soit ni un mot, ni une suite, ni ton identifiant."
  },
  "Plantilla guardada": {
   "en": "Template saved",
   "pt-BR": "Modelo salvo",
   "fr": "Modèle enregistré"
  },
  "Plantillas guardadas": {
   "en": "Templates saved",
   "pt-BR": "Modelos salvos",
   "fr": "Modèles enregistrés"
  },
  "Asignármela": {
   "en": "Assign it to me",
   "pt-BR": "Atribuir a mim",
   "fr": "Me l’assigner"
  },
  "Asignármelas": {
   "en": "Assign them to me",
   "pt-BR": "Atribuir a mim",
   "fr": "Me les assigner"
  },
  "Te aparece en tu modo Atleta, como a cualquiera de tus atletas.": {
   "en": "It shows up in your Athlete mode, just like for any of your athletes.",
   "pt-BR": "Aparece no seu modo Atleta, como para qualquer um dos seus atletas.",
   "fr": "Il apparaît dans ton mode Athlète, comme pour tes athlètes."
  },
  "Asignar a atletas": {
   "en": "Assign to athletes",
   "pt-BR": "Atribuir a atletas",
   "fr": "Assigner aux athlètes"
  },
  "Para mí": {
   "en": "For me",
   "pt-BR": "Para mim",
   "fr": "Pour moi"
  },
  "Asignada": {
   "en": "Assigned",
   "pt-BR": "Atribuída",
   "fr": "Assignée"
  },
  "plantillas": {
   "en": "templates",
   "pt-BR": "modelos",
   "fr": "modèles"
  },
  "Listo: ya está en tu modo Atleta.": {
   "en": "Done: it’s now in your Athlete mode.",
   "pt-BR": "Pronto: já está no seu modo Atleta.",
   "fr": "C’est fait : c’est dans ton mode Athlète."
  },
  "Listo: ya están en tu modo Atleta.": {
   "en": "Done: they’re now in your Athlete mode.",
   "pt-BR": "Pronto: já estão no seu modo Atleta.",
   "fr": "C’est fait : ils sont dans ton mode Athlète."
  },
  "Tu cuenta no tiene la especialidad para asignarte esto.": {
   "en": "Your account doesn’t have the specialty to assign this to yourself.",
   "pt-BR": "Sua conta não tem a especialidade para atribuir isso a você.",
   "fr": "Ton compte n’a pas la spécialité pour te l’assigner."
  },
  "Segundos al bajar · pausa · al subir. Ej. 3-1-2. Vacío para quitarlo.": {
   "en": "Seconds lowering · pause · lifting. E.g. 3-1-2. Leave empty to remove it.",
   "pt-BR": "Segundos descendo · pausa · subindo. Ex. 3-1-2. Vazio para remover.",
   "fr": "Secondes en descente · pause · en montée. Ex. 3-1-2. Vide pour l’enlever."
  },
  "Principal": {
   "en": "Main",
   "pt-BR": "Principal",
   "fr": "Principal"
  },
  "Principal:": {
   "en": "Main:",
   "pt-BR": "Principal:",
   "fr": "Principal :"
  },
  "Sin especialista": {
   "en": "No specialist",
   "pt-BR": "Sem especialista",
   "fr": "Sans spécialiste"
  },
  "Mostrar": {
   "en": "Show",
   "pt-BR": "Mostrar",
   "fr": "Afficher"
  },
  "Todos": {
   "en": "All",
   "pt-BR": "Todos",
   "fr": "Tous"
  },
  "Atletas sin especialista": {
   "en": "Athletes without a specialist",
   "pt-BR": "Atletas sem especialista",
   "fr": "Athlètes sans spécialiste"
  },
  "Atletas de": {
   "en": "Athletes of",
   "pt-BR": "Atletas de",
   "fr": "Athlètes de"
  },
  "(desactivado)": {
   "en": "(deactivated)",
   "pt-BR": "(desativado)",
   "fr": "(désactivé)"
  },
  "atleta": {
   "en": "athlete",
   "pt-BR": "atleta",
   "fr": "athlète"
  },
  "atletas": {
   "en": "athletes",
   "pt-BR": "atletas",
   "fr": "athlètes"
  },
  "Ninguno": {
   "en": "None",
   "pt-BR": "Nenhum",
   "fr": "Aucun"
  },
  "Especialista principal": {
   "en": "Main specialist",
   "pt-BR": "Especialista principal",
   "fr": "Spécialiste principal"
  },
  "Eres su especialista principal": {
   "en": "You are their main specialist",
   "pt-BR": "Você é o especialista principal",
   "fr": "Vous êtes son spécialiste principal"
  },
  "Nadie en esta lista.": {
   "en": "No one in this list.",
   "pt-BR": "Ninguém nesta lista.",
   "fr": "Personne dans cette liste."
  },
  "Creada por": {
   "en": "Created by",
   "pt-BR": "Criada por",
   "fr": "Créé par"
  },
  "Sus atletas siguen activos y quedan sin especialista principal:": {
   "en": "Their athletes stay active and are left without a main specialist:",
   "pt-BR": "Os atletas continuam ativos e ficam sem especialista principal:",
   "fr": "Ses athlètes restent actifs et n’ont plus de spécialiste principal :"
  },
  "De quién depende esta cuenta. Se asigna solo al crearla desde un especialista o al aceptar su primera invitación.": {
   "en": "Who this account depends on. It is set automatically when a specialist creates the account or when its first invitation is accepted.",
   "pt-BR": "De quem esta conta depende. É definido automaticamente quando um especialista cria a conta ou quando o primeiro convite é aceito.",
   "fr": "De qui dépend ce compte. Il est défini automatiquement quand un spécialiste crée le compte ou quand sa première invitation est acceptée."
  },
  "El especialista principal debe ser un especialista con acceso activo (y no la misma cuenta).": {
   "en": "The main specialist must be a specialist with active access (and not the same account).",
   "pt-BR": "O especialista principal deve ser um especialista com acesso ativo (e não a mesma conta).",
   "fr": "Le spécialiste principal doit être un spécialiste avec un accès actif (et pas le même compte)."
  },
  "+ más": {
   "en": "+ more",
   "pt-BR": "+ mais",
   "fr": "+ plus"
  },
  "+ Comentario del ejercicio": {
   "en": "+ Exercise comment",
   "pt-BR": "+ Comentário do exercício",
   "fr": "+ Commentaire de l’exercice"
  },
  "Toca una tarjeta para ver su detalle": {
   "en": "Tap a card to see its details",
   "pt-BR": "Toque um cartão para ver os detalhes",
   "fr": "Touchez une carte pour voir le détail"
  },
  "Promedio de los pesajes de la semana. Sirve más que un solo día porque el agua, la sal y la comida del día anterior mueven la báscula de un día a otro.": {
   "en": "Average of the week's weigh-ins. It tells you more than a single day, because water, salt and the previous day's food move the scale from one day to the next.",
   "pt-BR": "Média das pesagens da semana. Diz mais que um único dia, porque a água, o sal e a comida do dia anterior mudam a balança de um dia para o outro.",
   "fr": "Moyenne des pesées de la semaine. Elle en dit plus qu'un seul jour, car l'eau, le sel et le repas de la veille font varier la balance d'un jour à l'autre."
  },
  "Sesiones de gym marcadas como hechas en los 7 días, contra los días que tiene la rutina en el calendario.": {
   "en": "Gym sessions marked as done in the 7 days, against the days the routine has on the calendar.",
   "pt-BR": "Sessões de academia marcadas como feitas nos 7 dias, contra os dias que a rotina tem no calendário.",
   "fr": "Séances marquées comme faites sur les 7 jours, comparées aux jours prévus au calendrier."
  },
  "Carreras, bici y otros deportes registrados en la semana, con su distancia y tiempo.": {
   "en": "Runs, rides and other sports logged this week, with distance and time.",
   "pt-BR": "Corridas, bike e outros esportes registrados na semana, com distância e tempo.",
   "fr": "Courses, vélo et autres sports enregistrés dans la semaine, avec distance et durée."
  },
  "Días con al menos una comida registrada. Las calorías promedio solo cuentan esos días, así que con pocos días el promedio dice menos.": {
   "en": "Days with at least one meal logged. Average calories only count those days, so with few days the average tells you less.",
   "pt-BR": "Dias com pelo menos uma refeição registrada. As calorias médias só contam esses dias; com poucos dias, a média diz menos.",
   "fr": "Jours avec au moins un repas enregistré. Les calories moyennes ne comptent que ces jours ; avec peu de jours, la moyenne en dit moins."
  },
  "Gramos de proteína al día, en promedio de los días con comidas registradas. Ayuda a cuidar el músculo, sobre todo en déficit.": {
   "en": "Grams of protein per day, averaged over days with meals logged. It helps protect muscle, especially in a deficit.",
   "pt-BR": "Gramas de proteína por dia, na média dos dias com refeições registradas. Ajuda a preservar o músculo, sobretudo em déficit.",
   "fr": "Grammes de protéines par jour, en moyenne sur les jours avec repas. Aide à préserver le muscle, surtout en déficit."
  },
  "Qué tanto se siguió el plan de alimentación, según el propio atleta. Abajo está lo que registró la app para compararlo.": {
   "en": "How closely the meal plan was followed, according to the athlete. Below is what the app logged, to compare.",
   "pt-BR": "Quanto o plano alimentar foi seguido, segundo o próprio atleta. Abaixo está o que o app registrou para comparar.",
   "fr": "Dans quelle mesure le plan alimentaire a été suivi, selon l'athlète. En dessous, ce que l'app a enregistré pour comparer."
  },
  "Qué tanto se siguió la rutina (series, cargas y descansos), según el propio atleta. Abajo están las sesiones que registró la app.": {
   "en": "How closely the routine was followed (sets, loads and rests), according to the athlete. Below are the sessions the app logged.",
   "pt-BR": "Quanto a rotina foi seguida (séries, cargas e descansos), segundo o próprio atleta. Abaixo estão as sessões que o app registrou.",
   "fr": "Dans quelle mesure la routine a été suivie (séries, charges, repos), selon l'athlète. En dessous, les séances enregistrées par l'app."
  },
  "Horas que duerme por noche, en promedio. Entre 7 y 9 horas es lo recomendado para recuperarse bien.": {
   "en": "Hours of sleep per night, on average. Between 7 and 9 hours is recommended to recover well.",
   "pt-BR": "Horas de sono por noite, em média. Entre 7 e 9 horas é o recomendado para se recuperar bem.",
   "fr": "Heures de sommeil par nuit, en moyenne. Entre 7 et 9 heures est recommandé pour bien récupérer."
  },
  "Promedio de pasos al día en los días con registro. Si el atleta no lo escribe, se toma de lo que registró la app.": {
   "en": "Average steps per day on days with data. If the athlete doesn't enter it, it comes from what the app logged.",
   "pt-BR": "Média de passos por dia nos dias com registro. Se o atleta não preencher, vem do que o app registrou.",
   "fr": "Moyenne de pas par jour sur les jours enregistrés. Si l'athlète ne la saisit pas, elle vient de ce que l'app a enregistré."
  },
  "Minutos de cardio sumados en la semana. Si el atleta no lo escribe, se toma de lo que registró la app.": {
   "en": "Cardio minutes added up over the week. If the athlete doesn't enter it, it comes from what the app logged.",
   "pt-BR": "Minutos de cardio somados na semana. Se o atleta não preencher, vem do que o app registrou.",
   "fr": "Minutes de cardio cumulées sur la semaine. Si l'athlète ne les saisit pas, elles viennent de ce que l'app a enregistré."
  },
  "Medida a la altura del ombligo. Junto con el peso ayuda a ver si se pierde grasa o se gana músculo.": {
   "en": "Measured at navel height. Along with weight, it helps show whether fat is being lost or muscle gained.",
   "pt-BR": "Medida na altura do umbigo. Junto com o peso, ajuda a ver se está perdendo gordura ou ganhando músculo.",
   "fr": "Mesure au niveau du nombril. Avec le poids, elle aide à voir si l'on perd du gras ou gagne du muscle."
  },
  "1 = sin energía, 5 = mucha energía durante el día.": {
   "en": "1 = no energy, 5 = lots of energy during the day.",
   "pt-BR": "1 = sem energia, 5 = muita energia durante o dia.",
   "fr": "1 = aucune énergie, 5 = beaucoup d'énergie dans la journée."
  },
  "1 = casi sin hambre, 5 = mucha hambre. Si se queda alta varias semanas en déficit, conviene más volumen de comida o más fibra.": {
   "en": "1 = barely hungry, 5 = very hungry. If it stays high for several weeks in a deficit, more food volume or fiber helps.",
   "pt-BR": "1 = quase sem fome, 5 = muita fome. Se ficar alta por várias semanas em déficit, vale mais volume de comida ou fibra.",
   "fr": "1 = presque pas faim, 5 = très faim. Si elle reste haute plusieurs semaines en déficit, plus de volume ou de fibres aide."
  },
  "1 = durmió muy mal, 5 = descansó muy bien.": {
   "en": "1 = slept very badly, 5 = rested very well.",
   "pt-BR": "1 = dormiu muito mal, 5 = descansou muito bem.",
   "fr": "1 = très mal dormi, 5 = très bien reposé."
  },
  "1 = tranquilo, 5 = mucho estrés. El estrés alto afecta el hambre, el sueño y la recuperación.": {
   "en": "1 = calm, 5 = very stressed. High stress affects hunger, sleep and recovery.",
   "pt-BR": "1 = tranquilo, 5 = muito estresse. Estresse alto afeta a fome, o sono e a recuperação.",
   "fr": "1 = calme, 5 = très stressé. Un stress élevé affecte la faim, le sommeil et la récupération."
  },
  "1 = molestias frecuentes, 5 = sin molestias.": {
   "en": "1 = frequent discomfort, 5 = no discomfort.",
   "pt-BR": "1 = desconforto frequente, 5 = sem desconforto.",
   "fr": "1 = gênes fréquentes, 5 = aucune gêne."
  },
  "1 = muy adolorido o cansado, 5 = recuperado para entrenar.": {
   "en": "1 = very sore or tired, 5 = recovered and ready to train.",
   "pt-BR": "1 = muito dolorido ou cansado, 5 = recuperado para treinar.",
   "fr": "1 = très courbaturé ou fatigué, 5 = récupéré pour s'entraîner."
  },
  "1 = sin ganas, 5 = muy motivado.": {
   "en": "1 = no drive, 5 = very motivated.",
   "pt-BR": "1 = sem vontade, 5 = muito motivado.",
   "fr": "1 = aucune envie, 5 = très motivé."
  },
  "Sesiones de la semana": {
   "en": "Sessions this week",
   "pt-BR": "Sessões da semana",
   "fr": "Séances de la semaine"
  },
  "No hay sesiones registradas en esos días.": {
   "en": "No sessions logged on those days.",
   "pt-BR": "Nenhuma sessão registrada nesses dias.",
   "fr": "Aucune séance enregistrée ces jours-là."
  },
  "Proteína por día": {
   "en": "Protein per day",
   "pt-BR": "Proteína por dia",
   "fr": "Protéines par jour"
  },
  "✓ a ±10 % de la meta": {
   "en": "✓ within ±10% of the goal",
   "pt-BR": "✓ a ±10% da meta",
   "fr": "✓ à ±10 % de l'objectif"
  },
  "Pesajes de la semana": {
   "en": "Weigh-ins this week",
   "pt-BR": "Pesagens da semana",
   "fr": "Pesées de la semaine"
  },
  "Rango": {
   "en": "Range",
   "pt-BR": "Faixa",
   "fr": "Plage"
  },
  "Registrado en la app": {
   "en": "Logged in the app",
   "pt-BR": "Registrado no app",
   "fr": "Enregistré dans l'app"
  },
  "días con comidas": {
   "en": "days with meals",
   "pt-BR": "dias com refeições",
   "fr": "jours avec repas"
  },
  "de la meta de calorías": {
   "en": "of the calorie goal",
   "pt-BR": "da meta de calorias",
   "fr": "de l'objectif calorique"
  },
  "Minutos de cardio por día": {
   "en": "Cardio minutes per day",
   "pt-BR": "Minutos de cardio por dia",
   "fr": "Minutes de cardio par jour"
  },
  "Semana a semana": {
   "en": "Week by week",
   "pt-BR": "Semana a semana",
   "fr": "Semaine après semaine"
  },
  "Mínimo": {
   "en": "Minimum",
   "pt-BR": "Mínimo",
   "fr": "Minimum"
  },
  "Máximo": {
   "en": "Maximum",
   "pt-BR": "Máximo",
   "fr": "Maximum"
  },
  "Semana anterior": {
   "en": "Previous week",
   "pt-BR": "Semana anterior",
   "fr": "Semaine précédente"
  },
  "Semana siguiente": {
   "en": "Next week",
   "pt-BR": "Semana seguinte",
   "fr": "Semaine suivante"
  },
  "vs. semana anterior": {
   "en": "vs. previous week",
   "pt-BR": "vs. semana anterior",
   "fr": "vs. semaine précédente"
  },
  "Igual que la semana anterior": {
   "en": "Same as the previous week",
   "pt-BR": "Igual à semana anterior",
   "fr": "Comme la semaine précédente"
  },
  "Anterior": {
   "en": "Previous",
   "pt-BR": "Anterior",
   "fr": "Précédent"
  },
  "Siguiente": {
   "en": "Next",
   "pt-BR": "Seguinte",
   "fr": "Suivant"
  },
  "Pesaje": {
   "en": "Weigh-in",
   "pt-BR": "Pesagem",
   "fr": "Pesée"
  },
  "Ver la evaluación de este día": {
   "en": "See this day's assessment",
   "pt-BR": "Ver a avaliação deste dia",
   "fr": "Voir l'évaluation de ce jour"
  },
  "No hubo evaluación este día; se muestran los últimos valores registrados.": {
   "en": "No assessment on this day; showing the latest recorded values.",
   "pt-BR": "Não houve avaliação neste dia; mostramos os últimos valores registrados.",
   "fr": "Pas d'évaluation ce jour-là ; voici les dernières valeurs enregistrées."
  },
  "Todavía no había evaluaciones en esta fecha.": {
   "en": "There were no assessments yet on this date.",
   "pt-BR": "Ainda não havia avaliações nesta data.",
   "fr": "Il n'y avait pas encore d'évaluation à cette date."
  },
  "Medido este día": {
   "en": "Measured this day",
   "pt-BR": "Medido neste dia",
   "fr": "Mesuré ce jour"
  },
  "Pesaje de este día": {
   "en": "Weigh-in from this day",
   "pt-BR": "Pesagem deste dia",
   "fr": "Pesée de ce jour"
  },
  "Último:": {
   "en": "Latest:",
   "pt-BR": "Último:",
   "fr": "Dernier :"
  },
  "En el periodo": {
   "en": "In this period",
   "pt-BR": "No período",
   "fr": "Sur la période"
  },
  "Sin registros en este periodo.": {
   "en": "No entries in this period.",
   "pt-BR": "Sem registros neste período.",
   "fr": "Aucun relevé sur cette période."
  },
  "Sin datos en este periodo:": {
   "en": "No data in this period:",
   "pt-BR": "Sem dados neste período:",
   "fr": "Pas de données sur cette période :"
  },
  "En meta": {
   "en": "On target",
   "pt-BR": "Na meta",
   "fr": "Dans l'objectif"
  },
  "Abajo": {
   "en": "Below",
   "pt-BR": "Abaixo",
   "fr": "En dessous"
  },
  "Arriba": {
   "en": "Above",
   "pt-BR": "Acima",
   "fr": "Au-dessus"
  },
  "Entreno": {
   "en": "Workout",
   "pt-BR": "Treino",
   "fr": "Entraînement"
  },
  "Abajo de la meta": {
   "en": "Below the goal",
   "pt-BR": "Abaixo da meta",
   "fr": "En dessous de l'objectif"
  },
  "Este día todavía no llega.": {
   "en": "This day hasn't come yet.",
   "pt-BR": "Este dia ainda não chegou.",
   "fr": "Ce jour n'est pas encore arrivé."
  },
  "No registró comidas este día.": {
   "en": "No meals logged this day.",
   "pt-BR": "Não registrou refeições neste dia.",
   "fr": "Aucun repas enregistré ce jour."
  },
  "No entrenó este día.": {
   "en": "No workout this day.",
   "pt-BR": "Não treinou neste dia.",
   "fr": "Pas d'entraînement ce jour."
  },
  "Cualquier día": {
   "en": "Any day",
   "pt-BR": "Qualquer dia",
   "fr": "N'importe quel jour"
  },
  "Ordenar": {
   "en": "Sort",
   "pt-BR": "Ordenar",
   "fr": "Trier"
  },
  "Más recientes": {
   "en": "Newest",
   "pt-BR": "Mais recentes",
   "fr": "Plus récents"
  },
  "Más antiguos": {
   "en": "Oldest",
   "pt-BR": "Mais antigos",
   "fr": "Plus anciens"
  },
  "Tipo": {
   "en": "Type",
   "pt-BR": "Tipo",
   "fr": "Type"
  },
  "Día de la semana": {
   "en": "Day of the week",
   "pt-BR": "Dia da semana",
   "fr": "Jour de la semaine"
  },
  "Nada coincide con el filtro.": {
   "en": "Nothing matches the filter.",
   "pt-BR": "Nada corresponde ao filtro.",
   "fr": "Rien ne correspond au filtre."
  },
  "Ninguna plantilla coincide con el filtro.": {
   "en": "No template matches the filter.",
   "pt-BR": "Nenhum modelo corresponde ao filtro.",
   "fr": "Aucun modèle ne correspond au filtre."
  },
  "Aún no tienes plantillas. Crea la primera arriba.": {
   "en": "You don't have templates yet. Create the first one above.",
   "pt-BR": "Você ainda não tem modelos. Crie o primeiro acima.",
   "fr": "Vous n'avez pas encore de modèles. Créez le premier ci-dessus."
  },
  "Glúteo": {
   "en": "Glutes",
   "pt-BR": "Glúteos",
   "fr": "Fessiers"
  },
  "Encontré un programa de": {
   "en": "I found a program of",
   "pt-BR": "Encontrei um programa de",
   "fr": "J'ai trouvé un programme de"
  },
  "Revisa y guarda; después puedes editar cada rutina.": {
   "en": "Review and save; you can edit each routine later.",
   "pt-BR": "Revise e salve; depois você pode editar cada rotina.",
   "fr": "Vérifiez et enregistrez ; vous pourrez modifier chaque routine ensuite."
  },
  "Nombre del programa": {
   "en": "Program name",
   "pt-BR": "Nome do programa",
   "fr": "Nom du programme"
  },
  "Nombre del programa (prefijo de las plantillas)": {
   "en": "Program name (template prefix)",
   "pt-BR": "Nome do programa (prefixo dos modelos)",
   "fr": "Nom du programme (préfixe des modèles)"
  },
  "Programarla en mi semana como dice el PDF": {
   "en": "Schedule it in my week as the PDF says",
   "pt-BR": "Programar na minha semana como diz o PDF",
   "fr": "La programmer dans ma semaine comme l'indique le PDF"
  },
  "Usar sus metas:": {
   "en": "Use its goals:",
   "pt-BR": "Usar as metas:",
   "fr": "Utiliser ses objectifs :"
  },
  "pasos al día": {
   "en": "steps a day",
   "pt-BR": "passos por dia",
   "fr": "pas par jour"
  },
  "Indicaciones generales del PDF": {
   "en": "General instructions from the PDF",
   "pt-BR": "Instruções gerais do PDF",
   "fr": "Consignes générales du PDF"
  },
  "Se guardan en cada rutina.": {
   "en": "They're saved in each routine.",
   "pt-BR": "Ficam salvas em cada rotina.",
   "fr": "Elles sont enregistrées dans chaque routine."
  },
  "Agregar rutinas": {
   "en": "Add routines",
   "pt-BR": "Adicionar rotinas",
   "fr": "Ajouter les routines"
  },
  "rutinas agregadas": {
   "en": "routines added",
   "pt-BR": "rotinas adicionadas",
   "fr": "routines ajoutées"
  },
  "Abdomen al final de este día.": {
   "en": "Abs at the end of this day.",
   "pt-BR": "Abdômen no final deste dia.",
   "fr": "Abdos à la fin de cette journée."
  },
  "Tiene indicación": {
   "en": "Has a note",
   "pt-BR": "Tem indicação",
   "fr": "A une consigne"
  },
  "Nombre y apellido": {
   "en": "First and last name",
   "pt-BR": "Nome e sobrenome",
   "fr": "Prénom et nom"
  },
  "Se llenan solos con el nombre; puedes cambiarlos.": {
   "en": "Filled in from the name; you can change them.",
   "pt-BR": "Preenchidos a partir do nome; você pode mudá-los.",
   "fr": "Remplis à partir du nom ; vous pouvez les modifier."
  },
  "Otra contraseña": {
   "en": "Another password",
   "pt-BR": "Outra senha",
   "fr": "Autre mot de passe"
  },
  "Le das": {
   "en": "You provide",
   "pt-BR": "Você oferece",
   "fr": "Vous fournissez"
  },
  "Asignar de una vez": {
   "en": "Assign right away",
   "pt-BR": "Atribuir agora",
   "fr": "Attribuer tout de suite"
  },
  "Nada por ahora": {
   "en": "Nothing for now",
   "pt-BR": "Nada por enquanto",
   "fr": "Rien pour l'instant"
  },
  "Programas": {
   "en": "Programs",
   "pt-BR": "Programas",
   "fr": "Programmes"
  },
  "Un programa queda programado en su semana.": {
   "en": "A program gets scheduled in their week.",
   "pt-BR": "Um programa fica agendado na semana dele.",
   "fr": "Un programme est planifié dans sa semaine."
  },
  "Queda como tu atleta en cuanto crees la cuenta. Al entrar, la app le avisa que tú la creaste y qué ves de sus registros.": {
   "en": "They become your athlete as soon as you create the account. When they sign in, the app tells them you created it and what you can see.",
   "pt-BR": "Vira seu atleta assim que você cria a conta. Ao entrar, o app avisa que você a criou e o que você vê dos registros.",
   "fr": "Il devient votre athlète dès la création du compte. À sa connexion, l'app lui indique que vous l'avez créé et ce que vous voyez."
  },
  "Ya tiene cuenta: darle un código": {
   "en": "Already has an account: give a code",
   "pt-BR": "Já tem conta: dar um código",
   "fr": "A déjà un compte : donner un code"
  },
  "Crear y asignar": {
   "en": "Create and assign",
   "pt-BR": "Criar e atribuir",
   "fr": "Créer et attribuer"
  },
  "ya es tu atleta": {
   "en": "is now your athlete",
   "pt-BR": "já é seu atleta",
   "fr": "est maintenant votre athlète"
  },
  "Le asignaste": {
   "en": "You assigned",
   "pt-BR": "Você atribuiu",
   "fr": "Vous avez attribué"
  },
  "Lo verá al entrar.": {
   "en": "They'll see it when they sign in.",
   "pt-BR": "Verá ao entrar.",
   "fr": "Il le verra à sa connexion."
  },
  "Ya puedes asignarle rutinas y planes desde su ficha.": {
   "en": "You can now assign routines and plans from their profile.",
   "pt-BR": "Agora você pode atribuir rotinas e planos pela ficha.",
   "fr": "Vous pouvez maintenant lui attribuer routines et plans depuis sa fiche."
  },
  "No se pudo asignar:": {
   "en": "Couldn't assign:",
   "pt-BR": "Não foi possível atribuir:",
   "fr": "Impossible d'attribuer :"
  },
  "Pásale estos datos por un medio privado. La contraseña no se vuelve a mostrar.": {
   "en": "Send these details privately. The password won't be shown again.",
   "pt-BR": "Envie esses dados por um meio privado. A senha não será mostrada de novo.",
   "fr": "Transmettez ces données en privé. Le mot de passe ne sera plus affiché."
  },
  "Enviar por WhatsApp": {
   "en": "Send via WhatsApp",
   "pt-BR": "Enviar pelo WhatsApp",
   "fr": "Envoyer par WhatsApp"
  },
  "Ver su ficha": {
   "en": "See their profile",
   "pt-BR": "Ver a ficha",
   "fr": "Voir sa fiche"
  },
  "Bienvenida": {
   "en": "Welcome",
   "pt-BR": "Boas-vindas",
   "fr": "Bienvenue"
  },
  "creó tu cuenta": {
   "en": "created your account",
   "pt-BR": "criou sua conta",
   "fr": "a créé votre compte"
  },
  "Te acompaña como": {
   "en": "Works with you as",
   "pt-BR": "Acompanha você como",
   "fr": "Vous accompagne en tant que"
  },
  "Lo que te asigne aparece en Gym y en Comida.": {
   "en": "What they assign shows up in Gym and Food.",
   "pt-BR": "O que atribuir aparece em Gym e em Comida.",
   "fr": "Ce qu'il vous attribue apparaît dans Gym et Repas."
  },
  "Ve tus": {
   "en": "Sees your",
   "pt-BR": "Vê seus",
   "fr": "Voit vos"
  },
  "Así ajusta tu plan. No puede cambiar lo que registras. Tus datos se respaldan en la nube.": {
   "en": "That's how they adjust your plan. They can't change what you log. Your data is backed up in the cloud.",
   "pt-BR": "Assim ajusta seu plano. Não pode mudar o que você registra. Seus dados ficam salvos na nuvem.",
   "fr": "C'est ainsi qu'il ajuste votre plan. Il ne peut pas modifier vos entrées. Vos données sont sauvegardées dans le cloud."
  },
  "Puedes dejar de compartir cuando quieras en Más → Especialistas y atletas.": {
   "en": "You can stop sharing anytime in More → Specialists and athletes.",
   "pt-BR": "Você pode parar de compartilhar quando quiser em Mais → Especialistas e atletas.",
   "fr": "Vous pouvez arrêter le partage à tout moment dans Plus → Spécialistes et athlètes."
  },
  "Check-in de la semana": {
   "en": "This week's check-in",
   "pt-BR": "Check-in da semana",
   "fr": "Bilan de la semaine"
  },
  "Unos minutos · tu especialista lo revisa": {
   "en": "A few minutes · your specialist reviews it",
   "pt-BR": "Alguns minutos · seu especialista revisa",
   "fr": "Quelques minutes · votre spécialiste le lit"
  },
  "Respuesta a tu check-in": {
   "en": "Reply to your check-in",
   "pt-BR": "Resposta ao seu check-in",
   "fr": "Réponse à votre bilan"
  },
  "Mensaje de": {
   "en": "Message from",
   "pt-BR": "Mensagem de",
   "fr": "Message de"
  },
  "+ Peso": {
   "en": "+ Weight",
   "pt-BR": "+ Peso",
   "fr": "+ Poids"
  },
  "esta semana": {
   "en": "this week",
   "pt-BR": "esta semana",
   "fr": "cette semaine"
  },
  "Estable esta semana": {
   "en": "Steady this week",
   "pt-BR": "Estável esta semana",
   "fr": "Stable cette semaine"
  },
  "en 3 meses": {
   "en": "in 3 months",
   "pt-BR": "em 3 meses",
   "fr": "en 3 mois"
  },
  "Lo que sigue:": {
   "en": "Up next:",
   "pt-BR": "A seguir:",
   "fr": "Ensuite :"
  },
  "No tienes rutina programada esta semana.": {
   "en": "No routine scheduled this week.",
   "pt-BR": "Nenhuma rotina agendada esta semana.",
   "fr": "Aucune routine prévue cette semaine."
  },
  "Qué tarjetas ves y en qué orden": {
   "en": "Which cards you see and in what order",
   "pt-BR": "Quais cartões você vê e em que ordem",
   "fr": "Quelles cartes et dans quel ordre"
  },
  "Indicaciones de tus especialistas": {
   "en": "Instructions from your specialists",
   "pt-BR": "Instruções dos seus especialistas",
   "fr": "Consignes de vos spécialistes"
  },
  "Ver todo el historial": {
   "en": "See full history",
   "pt-BR": "Ver todo o histórico",
   "fr": "Voir tout l'historique"
  },
  "Nada esta semana": {
   "en": "Nothing this week",
   "pt-BR": "Nada esta semana",
   "fr": "Rien cette semaine"
  },
  "Agregar rutina: plantillas, importar PDF o nueva": {
   "en": "Add routine: templates, import PDF or new",
   "pt-BR": "Adicionar rotina: modelos, importar PDF ou nova",
   "fr": "Ajouter une routine : modèles, importer un PDF ou nouvelle"
  },
  "Tu día: comida, pasos y cardio": {
   "en": "Your day: food, steps and cardio",
   "pt-BR": "Seu dia: comida, passos e cardio",
   "fr": "Votre journée : repas, pas et cardio"
  },
  "Pendientes: check-in y mensajes": {
   "en": "To do: check-in and messages",
   "pt-BR": "Pendências: check-in e mensagens",
   "fr": "À faire : bilan et messages"
  },
  "Unidad de este ejercicio": {
   "en": "Unit for this exercise",
   "pt-BR": "Unidade deste exercício",
   "fr": "Unité de cet exercice"
  },
  "Tempo de la serie": {
   "en": "Set tempo",
   "pt-BR": "Tempo da série",
   "fr": "Tempo de la série"
  },
  "Por atender": {
   "en": "Needs attention",
   "pt-BR": "Para atender",
   "fr": "À traiter"
  },
  "Todo al día": {
   "en": "All caught up",
   "pt-BR": "Tudo em dia",
   "fr": "Tout est à jour"
  },
  "Nadie tiene check-ins sin responder, días sin registrar ni dolor alto.": {
   "en": "No unanswered check-ins, missed logging days or high pain.",
   "pt-BR": "Ninguém tem check-ins sem resposta, dias sem registro nem dor alta.",
   "fr": "Aucun bilan sans réponse, jour sans saisie ni douleur élevée."
  },
  "Agrega a tu primer atleta con el botón +.": {
   "en": "Add your first athlete with the + button.",
   "pt-BR": "Adicione seu primeiro atleta com o botão +.",
   "fr": "Ajoutez votre premier athlète avec le bouton +."
  },
  "1 mensaje sin leer": {
   "en": "1 unread message",
   "pt-BR": "1 mensagem não lida",
   "fr": "1 message non lu"
  },
  "mensajes sin leer": {
   "en": "unread messages",
   "pt-BR": "mensagens não lidas",
   "fr": "messages non lus"
  },
  "check-ins sin responder": {
   "en": "unanswered check-ins",
   "pt-BR": "check-ins sem resposta",
   "fr": "bilans sans réponse"
  },
  "Check-in sin responder": {
   "en": "Unanswered check-in",
   "pt-BR": "Check-in sem resposta",
   "fr": "Bilan sans réponse"
  },
  "Mensaje sin leer": {
   "en": "Unread message",
   "pt-BR": "Mensagem não lida",
   "fr": "Message non lu"
  },
  "Sin registros desde hace": {
   "en": "No logs for",
   "pt-BR": "Sem registros há",
   "fr": "Aucune saisie depuis"
  },
  "Registró ayer": {
   "en": "Logged yesterday",
   "pt-BR": "Registrou ontem",
   "fr": "Saisi hier"
  },
  "Último registro hace": {
   "en": "Last log",
   "pt-BR": "Último registro há",
   "fr": "Dernière saisie il y a"
  },
  "entreno": {
   "en": "workout",
   "pt-BR": "treino",
   "fr": "séance"
  },
  "entrenos": {
   "en": "workouts",
   "pt-BR": "treinos",
   "fr": "séances"
  },
  "en 7 días": {
   "en": "in 7 days",
   "pt-BR": "em 7 dias",
   "fr": "sur 7 jours"
  },
  "entreno en 7 días": {
   "en": "workout in 7 days",
   "pt-BR": "treino em 7 dias",
   "fr": "séance sur 7 jours"
  },
  "entrenos en 7 días": {
   "en": "workouts in 7 days",
   "pt-BR": "treinos em 7 dias",
   "fr": "séances sur 7 jours"
  },
  "Tú como atleta": {
   "en": "You as an athlete",
   "pt-BR": "Você como atleta",
   "fr": "Vous en tant qu'athlète"
  },
  "Ponte rutinas, dietas, objetivos y fases a ti mismo": {
   "en": "Give yourself routines, diets, goals and phases",
   "pt-BR": "Defina rotinas, dietas, objetivos e fases para você",
   "fr": "Attribuez-vous routines, régimes, objectifs et phases"
  },
  "Entrenos": {
   "en": "Workouts",
   "pt-BR": "Treinos",
   "fr": "Séances"
  },
  "Cuerpo": {
   "en": "Body",
   "pt-BR": "Corpo",
   "fr": "Corps"
  },
  "Peso por semana": {
   "en": "Weight by week",
   "pt-BR": "Peso por semana",
   "fr": "Poids par semaine"
  },
  "promedio de cada semana": {
   "en": "average of each week",
   "pt-BR": "média de cada semana",
   "fr": "moyenne de chaque semaine"
  },
  "En": {
   "en": "In",
   "pt-BR": "Em",
   "fr": "En"
  },
  "peso × reps": {
   "en": "weight × reps",
   "pt-BR": "peso × reps",
   "fr": "poids × reps"
  },
  "Sin entrenos esta semana.": {
   "en": "No workouts this week.",
   "pt-BR": "Sem treinos nesta semana.",
   "fr": "Aucune séance cette semaine."
  },
  "Aún no registra entrenamientos.": {
   "en": "No workouts logged yet.",
   "pt-BR": "Ainda não registrou treinos.",
   "fr": "Aucune séance enregistrée pour l'instant."
  },
  "hechos": {
   "en": "done",
   "pt-BR": "feitos",
   "fr": "faites"
  },
  "volumen": {
   "en": "volume",
   "pt-BR": "volume",
   "fr": "volume"
  },
  "Peso, reps y RIR de cada ejercicio en el tiempo": {
   "en": "Weight, reps and RIR of each exercise over time",
   "pt-BR": "Peso, reps e RIR de cada exercício ao longo do tempo",
   "fr": "Poids, reps et RIR de chaque exercice dans le temps"
  },
  "Calendario de entrenos": {
   "en": "Workout calendar",
   "pt-BR": "Calendário de treinos",
   "fr": "Calendrier des séances"
  },
  "Todos sus registros por día": {
   "en": "All their logs by day",
   "pt-BR": "Todos os registros por dia",
   "fr": "Toutes ses saisies par jour"
  },
  "Toca una fila para editarla, ver sus cargas o quitarla.": {
   "en": "Tap a row to edit it, see its loads or remove it.",
   "pt-BR": "Toque em uma linha para editá-la, ver as cargas ou removê-la.",
   "fr": "Touchez une ligne pour la modifier, voir ses charges ou la retirer."
  },
  "Editar fases": {
   "en": "Edit phases",
   "pt-BR": "Editar fases",
   "fr": "Modifier les phases"
  },
  "Agendar cita": {
   "en": "Schedule appointment",
   "pt-BR": "Agendar consulta",
   "fr": "Planifier un rendez-vous"
  },
  "Copiar resumen de la semana": {
   "en": "Copy weekly summary",
   "pt-BR": "Copiar resumo da semana",
   "fr": "Copier le résumé de la semaine"
  },
  "Guardar PDF del resumen": {
   "en": "Save summary as PDF",
   "pt-BR": "Salvar PDF do resumo",
   "fr": "Enregistrer le résumé en PDF"
  },
  "Ajustar rutina": {
   "en": "Adjust routine",
   "pt-BR": "Ajustar rotina",
   "fr": "Ajuster la routine"
  },
  "Comentar": {
   "en": "Comment",
   "pt-BR": "Comentar",
   "fr": "Commenter"
  },
  "Plan:": {
   "en": "Plan:",
   "pt-BR": "Plano:",
   "fr": "Plan :"
  },
  "Todos los cálculos": {
   "en": "All calculations",
   "pt-BR": "Todos os cálculos",
   "fr": "Tous les calculs"
  },
  "IMC, % de grasa por fórmula, somatotipo, gasto energético, pliegues y perímetros": {
   "en": "BMI, body fat % by formula, somatotype, energy expenditure, skinfolds and girths",
   "pt-BR": "IMC, % de gordura por fórmula, somatotipo, gasto energético, dobras e perímetros",
   "fr": "IMC, % de graisse par formule, somatotype, dépense énergétique, plis et périmètres"
  },
  "Última evaluación": {
   "en": "Latest assessment",
   "pt-BR": "Última avaliação",
   "fr": "Dernière évaluation"
  },
  "sin hacer": {
   "en": "missed",
   "pt-BR": "não feitos",
   "fr": "manquées"
  },
  "Tu progreso · peso por semana": {
   "en": "Your progress · weight by week",
   "pt-BR": "Seu progresso · peso por semana",
   "fr": "Vos progrès · poids par semaine"
  },
  "Registra tu peso varios días para ver cómo va cada semana": {
   "en": "Log your weight on several days to see each week",
   "pt-BR": "Registre seu peso em vários dias para ver cada semana",
   "fr": "Notez votre poids plusieurs jours pour voir chaque semaine"
  },
  "Lo que reporta cada semana y tus respuestas": {
   "en": "What they report each week and your replies",
   "pt-BR": "O que ele relata a cada semana e suas respostas",
   "fr": "Ce qu'il signale chaque semaine et vos réponses"
  },
  "igual que la vez pasada": {
   "en": "same as last time",
   "pt-BR": "igual à última vez",
   "fr": "comme la dernière fois"
  },
  "Más opciones": {
   "en": "More options",
   "pt-BR": "Mais opções",
   "fr": "Plus d'options"
  },
  "Sin series registradas.": {
   "en": "No sets logged.",
   "pt-BR": "Sem séries registradas.",
   "fr": "Aucune série enregistrée."
  },
  "sin registros todavía": {
   "en": "no logs yet",
   "pt-BR": "sem registros ainda",
   "fr": "aucune saisie pour l'instant"
  },
  "registró hoy": {
   "en": "logged today",
   "pt-BR": "registrou hoje",
   "fr": "a saisi aujourd'hui"
  },
  "registró ayer": {
   "en": "logged yesterday",
   "pt-BR": "registrou ontem",
   "fr": "a saisi hier"
  },
  "último registro hace": {
   "en": "last log",
   "pt-BR": "último registro há",
   "fr": "dernière saisie il y a"
  },
  "ejercicio": {
   "en": "exercise",
   "pt-BR": "exercício",
   "fr": "exercice"
  },
  "Le aparece esos días en su semana de Gym. Si no eliges ninguno, el atleta decide cuándo hacerla.": {
   "en": "It shows up on those days in their Gym week. If you pick none, the athlete decides when to do it.",
   "pt-BR": "Aparece nesses dias na semana de Gym. Se não escolher nenhum, o atleta decide quando fazer.",
   "fr": "Elle apparaît ces jours-là dans sa semaine de Gym. Si vous n'en choisissez aucun, l'athlète décide quand la faire."
  },
  "Cambiar días": {
   "en": "Change days",
   "pt-BR": "Mudar dias",
   "fr": "Changer les jours"
  },
  "Guardar días": {
   "en": "Save days",
   "pt-BR": "Salvar dias",
   "fr": "Enregistrer les jours"
  },
  "Elige qué días de la semana le toca. Se acomoda en su semana de Gym en cuanto abra la app.": {
   "en": "Choose which weekdays it falls on. Their Gym week updates as soon as they open the app.",
   "pt-BR": "Escolha em quais dias da semana ela cai. A semana de Gym se ajusta assim que abrir o app.",
   "fr": "Choisissez les jours de la semaine. Sa semaine de Gym s'ajuste dès qu'il ouvre l'app."
  },
  "Cambié los días de tu rutina": {
   "en": "I changed the days of your routine",
   "pt-BR": "Mudei os dias da sua rotina",
   "fr": "J'ai changé les jours de ta routine"
  },
  "Quité los días fijos de tu rutina": {
   "en": "I removed the fixed days of your routine",
   "pt-BR": "Tirei os dias fixos da sua rotina",
   "fr": "J'ai retiré les jours fixes de ta routine"
  },
  "Dos días de torso y pierna y tres de empuje, tracción y pierna.": {
   "en": "Two upper/lower days and three push, pull and legs days.",
   "pt-BR": "Dois dias de superior/inferior e três de empurrar, puxar e pernas.",
   "fr": "Deux jours haut/bas et trois jours poussée, tirage et jambes."
  },
  "Básicos de 3 a 5 repeticiones al inicio y accesorios después.": {
   "en": "Main lifts for 3 to 5 reps first, accessories after.",
   "pt-BR": "Básicos de 3 a 5 repetições primeiro e acessórios depois.",
   "fr": "Mouvements de base de 3 à 5 répétitions d'abord, accessoires ensuite."
  },
  "Sentadilla, peso muerto, banca y press con descansos largos.": {
   "en": "Squat, deadlift, bench and press with long rests.",
   "pt-BR": "Agachamento, levantamento terra, supino e desenvolvimento com descansos longos.",
   "fr": "Squat, soulevé de terre, développé couché et militaire avec de longs repos."
  },
  "Básicos para mantener el músculo, aislados en biseries y cardio al final.": {
   "en": "Main lifts to keep muscle, supersets for isolation work and cardio at the end.",
   "pt-BR": "Básicos para manter o músculo, isolados em bi-séries e cardio no final.",
   "fr": "Mouvements de base pour garder le muscle, isolation en supersets et cardio à la fin."
  },
  "Más frecuencia para gastar más con descansos cortos.": {
   "en": "More frequency to burn more, with short rests.",
   "pt-BR": "Mais frequência para gastar mais, com descansos curtos.",
   "fr": "Plus de fréquence pour dépenser plus, avec des repos courts."
  },
  "Circuitos por tiempo: kettlebell, saltos, cargas y máquina de cardio.": {
   "en": "Timed circuits: kettlebell, jumps, carries and cardio machine.",
   "pt-BR": "Circuitos por tempo: kettlebell, saltos, cargas e máquina de cardio.",
   "fr": "Circuits chronométrés : kettlebell, sauts, portés et machine cardio."
  },
  "Dos sesiones cortas para sumar a tu rutina de fuerza.": {
   "en": "Two short sessions to add to your strength routine.",
   "pt-BR": "Duas sessões curtas para somar à sua rotina de força.",
   "fr": "Deux séances courtes à ajouter à votre routine de force."
  },
  "Circuitos sin aparatos: saltos, escaladores, sentadillas y lagartijas.": {
   "en": "No-equipment circuits: jumps, mountain climbers, squats and push-ups.",
   "pt-BR": "Circuitos sem aparelhos: saltos, escaladores, agachamentos e flexões.",
   "fr": "Circuits sans matériel : sauts, mountain climbers, squats et pompes."
  },
  "Dos días de fuerza en torso y pierna y dos de circuitos.": {
   "en": "Two upper/lower strength days and two circuit days.",
   "pt-BR": "Dois dias de força superior/inferior e dois de circuitos.",
   "fr": "Deux jours de force haut/bas et deux jours de circuits."
  },
  "Series de 15 a 20 repeticiones con poco descanso.": {
   "en": "Sets of 15 to 20 reps with little rest.",
   "pt-BR": "Séries de 15 a 20 repetições com pouco descanso.",
   "fr": "Séries de 15 à 20 répétitions avec peu de repos."
  },
  "Saltos y movimientos olímpicos al inicio, fuerza después.": {
   "en": "Jumps and Olympic lifts first, strength after.",
   "pt-BR": "Saltos e levantamentos olímpicos primeiro, força depois.",
   "fr": "Sauts et mouvements olympiques d'abord, force ensuite."
  },
  "Para sumar a tu deporte: saltos, cargadas y básicos.": {
   "en": "To add to your sport: jumps, cleans and main lifts.",
   "pt-BR": "Para somar ao seu esporte: saltos, arremessos e básicos.",
   "fr": "À ajouter à votre sport : sauts, épaulés et mouvements de base."
  },
  "Mitad de series y más reserva para recuperar. Úsala cada 4 a 8 semanas.": {
   "en": "Half the sets and more reps in reserve to recover. Use it every 4 to 8 weeks.",
   "pt-BR": "Metade das séries e mais reserva para recuperar. Use a cada 4 a 8 semanas.",
   "fr": "Moitié des séries et plus de réserve pour récupérer. À faire toutes les 4 à 8 semaines."
  },
  "La misma división, con menos volumen e intensidad.": {
   "en": "The same split, with less volume and intensity.",
   "pt-BR": "A mesma divisão, com menos volume e intensidade.",
   "fr": "La même répartition, avec moins de volume et d'intensité."
  },
  "Para quien entrena PPL: misma estructura, la mitad de trabajo.": {
   "en": "For PPL trainees: same structure, half the work.",
   "pt-BR": "Para quem treina PPL: mesma estrutura, metade do trabalho.",
   "fr": "Pour ceux qui font PPL : même structure, moitié du travail."
  },
  "Sin cargas pesadas: movilidad, core y cardio ligero.": {
   "en": "No heavy loads: mobility, core and light cardio.",
   "pt-BR": "Sem cargas pesadas: mobilidade, core e cardio leve.",
   "fr": "Sans charges lourdes : mobilité, gainage et cardio léger."
  },
  "Cadera, columna y hombro para moverte mejor y recuperar.": {
   "en": "Hips, spine and shoulders to move better and recover.",
   "pt-BR": "Quadril, coluna e ombro para se mover melhor e recuperar.",
   "fr": "Hanches, colonne et épaules pour mieux bouger et récupérer."
  },
  "Tres días de tren inferior con glúteo como prioridad y uno de torso.": {
   "en": "Three lower-body days with glutes first and one upper-body day.",
   "pt-BR": "Três dias de inferiores com glúteo como prioridade e um de superiores.",
   "fr": "Trois jours bas du corps axés fessiers et un jour haut du corps."
  },
  "Todo con mancuernas: para casa o gimnasios pequeños.": {
   "en": "All with dumbbells: for home or small gyms.",
   "pt-BR": "Tudo com halteres: para casa ou academias pequenas.",
   "fr": "Tout aux haltères : pour la maison ou les petites salles."
  },
  "Peso corporal con barra de dominadas y paralelas.": {
   "en": "Bodyweight with a pull-up bar and dip bars.",
   "pt-BR": "Peso corporal com barra fixa e paralelas.",
   "fr": "Poids du corps avec barre de traction et barres parallèles."
  },
  "Más volumen de dominadas, fondos y pierna a una pierna.": {
   "en": "More pull-ups, dips and single-leg work.",
   "pt-BR": "Mais volume de barras, mergulhos e trabalho unilateral de pernas.",
   "fr": "Plus de tractions, dips et travail unilatéral des jambes."
  },
  "Cuatro ejercicios por sesión, lo esencial.": {
   "en": "Four exercises per session, just the essentials.",
   "pt-BR": "Quatro exercícios por sessão, o essencial.",
   "fr": "Quatre exercices par séance, l'essentiel."
  },
  "Sesiones cortas para días ocupados.": {
   "en": "Short sessions for busy days.",
   "pt-BR": "Sessões curtas para dias ocupados.",
   "fr": "Séances courtes pour les jours chargés."
  },
  "Para volver o empezar: técnica, cargas ligeras y mucha reserva.": {
   "en": "To start or come back: technique, light loads and plenty in reserve.",
   "pt-BR": "Para começar ou voltar: técnica, cargas leves e bastante reserva.",
   "fr": "Pour débuter ou reprendre : technique, charges légères et beaucoup de réserve."
  },
  "Fuerza suave cuidando rodilla y espalda baja. Buena opción para adultos mayores.": {
   "en": "Gentle strength that protects knees and lower back. A good option for older adults.",
   "pt-BR": "Força suave cuidando do joelho e da lombar. Boa opção para idosos.",
   "fr": "Force douce qui ménage genoux et bas du dos. Bonne option pour les seniors."
  },
  "Intermedio a avanzado": {
   "en": "Intermediate to advanced",
   "pt-BR": "Intermediário a avançado",
   "fr": "Intermédiaire à avancé"
  },
  "Hipertrofia": {
   "en": "Hypertrophy",
   "pt-BR": "Hipertrofia",
   "fr": "Hypertrophie"
  },
  "Potencia": {
   "en": "Power",
   "pt-BR": "Potência",
   "fr": "Puissance"
  },
  "Casa y calistenia": {
   "en": "Home and calisthenics",
   "pt-BR": "Casa e calistenia",
   "fr": "Maison et callisthénie"
  },
  "Exprés 30 min": {
   "en": "Express 30 min",
   "pt-BR": "Expresso 30 min",
   "fr": "Express 30 min"
  },
  "Principiantes": {
   "en": "Beginners",
   "pt-BR": "Iniciantes",
   "fr": "Débutants"
  },
  "Deportes": {
   "en": "Sports",
   "pt-BR": "Esportes",
   "fr": "Sports"
  },
  "Cualquier número de días": {
   "en": "Any number of days",
   "pt-BR": "Qualquer número de dias",
   "fr": "N'importe quel nombre de jours"
  },
  "Elige el tipo de entrenamiento, revisa los ejercicios y quedan en": {
   "en": "Pick the type of training, review the exercises and they go to",
   "pt-BR": "Escolha o tipo de treino, revise os exercícios e eles ficam em",
   "fr": "Choisissez le type d'entraînement, vérifiez les exercices et ils vont dans"
  },
  "Nada con ese filtro.": {
   "en": "Nothing matches that filter.",
   "pt-BR": "Nada com esse filtro.",
   "fr": "Rien ne correspond à ce filtre."
  },
  "Ver rutinas por deporte": {
   "en": "See routines by sport",
   "pt-BR": "Ver rotinas por esporte",
   "fr": "Voir les routines par sport"
  },
  "Resistencia muscular": {
   "en": "Muscular endurance",
   "pt-BR": "Resistência muscular",
   "fr": "Endurance musculaire"
  },
  "Movilidad y recuperación": {
   "en": "Mobility and recovery",
   "pt-BR": "Mobilidade e recuperação",
   "fr": "Mobilité et récupération"
  },
  "Fuerza y acondicionamiento": {
   "en": "Strength and conditioning",
   "pt-BR": "Força e condicionamento",
   "fr": "Force et conditionnement"
  },
  "Circuito: un ejercicio tras otro (40 s de trabajo y 20 s de pausa). Al terminar la vuelta descansa 1–2 min. Haz 3 o 4 vueltas.": {
   "en": "Circuit: one exercise after another (40 s work, 20 s pause). Rest 1–2 min after each round. Do 3 or 4 rounds.",
   "pt-BR": "Circuito: um exercício após o outro (40 s de trabalho e 20 s de pausa). Ao terminar a volta, descanse 1–2 min. Faça 3 ou 4 voltas.",
   "fr": "Circuit : un exercice après l'autre (40 s d'effort, 20 s de pause). Reposez-vous 1–2 min après chaque tour. Faites 3 ou 4 tours."
  },
  "Semana de descarga: la mitad de series y deja 3 o 4 repeticiones en reserva. Úsala cada 4 a 8 semanas o cuando notes mucho cansancio.": {
   "en": "Deload week: half the sets, leaving 3 or 4 reps in reserve. Use it every 4 to 8 weeks or when you feel very tired.",
   "pt-BR": "Semana de descarga: metade das séries, deixando 3 ou 4 repetições em reserva. Use a cada 4 a 8 semanas ou quando sentir muito cansaço.",
   "fr": "Semaine de décharge : moitié des séries, en gardant 3 ou 4 répétitions en réserve. À faire toutes les 4 à 8 semaines ou en cas de grande fatigue."
  },
  "Muévete sin dolor y respira lento. Termina con el cardio suave.": {
   "en": "Move without pain and breathe slowly. Finish with light cardio.",
   "pt-BR": "Mova-se sem dor e respire devagar. Termine com cardio leve.",
   "fr": "Bougez sans douleur et respirez lentement. Terminez par du cardio léger."
  },
  "Los saltos y cargadas van primero y rápidos, con descanso completo; para antes de perder velocidad.": {
   "en": "Jumps and cleans go first and fast, with full rest; stop before you lose speed.",
   "pt-BR": "Saltos e arremessos vêm primeiro e rápidos, com descanso completo; pare antes de perder velocidade.",
   "fr": "Sauts et épaulés en premier et rapides, avec repos complet ; arrêtez avant de perdre en vitesse."
  },
  "Descansos cortos: busca terminar cada serie con 2 repeticiones en reserva.": {
   "en": "Short rests: aim to finish each set with 2 reps in reserve.",
   "pt-BR": "Descansos curtos: termine cada série com 2 repetições em reserva.",
   "fr": "Repos courts : terminez chaque série avec 2 répétitions en réserve."
  },
  "Cuerpo completo · 3 días": {
   "en": "Full body · 3 days",
   "pt-BR": "Corpo inteiro · 3 dias",
   "fr": "Corps complet · 3 jours"
  },
  "AB · Torso / Pierna · 4 días": {
   "en": "AB · Upper / Lower · 4 days",
   "pt-BR": "AB · Superior / Inferior · 4 dias",
   "fr": "AB · Haut / Bas · 4 jours"
  },
  "Push Pull Legs · 3 días": {
   "en": "Push Pull Legs · 3 days",
   "pt-BR": "Push Pull Legs · 3 dias",
   "fr": "Push Pull Legs · 3 jours"
  },
  "Push Pull Legs · 6 días": {
   "en": "Push Pull Legs · 6 days",
   "pt-BR": "Push Pull Legs · 6 dias",
   "fr": "Push Pull Legs · 6 jours"
  },
  "Torso/Pierna + PPL · 5 días": {
   "en": "Upper/Lower + PPL · 5 days",
   "pt-BR": "Superior/Inferior + PPL · 5 dias",
   "fr": "Haut/Bas + PPL · 5 jours"
  },
  "Arnold · 6 días": {
   "en": "Arnold · 6 days",
   "pt-BR": "Arnold · 6 dias",
   "fr": "Arnold · 6 jours"
  },
  "Weider · 5 días": {
   "en": "Weider · 5 days",
   "pt-BR": "Weider · 5 dias",
   "fr": "Weider · 5 jours"
  },
  "PHUL · 4 días": {
   "en": "PHUL · 4 days",
   "pt-BR": "PHUL · 4 dias",
   "fr": "PHUL · 4 jours"
  },
  "Fuerza 5×5 · A/B": {
   "en": "Strength 5×5 · A/B",
   "pt-BR": "Força 5×5 · A/B",
   "fr": "Force 5×5 · A/B"
  },
  "Fuerza · Cuerpo completo 3 días": {
   "en": "Strength · Full body 3 days",
   "pt-BR": "Força · Corpo inteiro 3 dias",
   "fr": "Force · Corps complet 3 jours"
  },
  "Fuerza · Torso / Pierna 4 días": {
   "en": "Strength · Upper / Lower 4 days",
   "pt-BR": "Força · Superior / Inferior 4 dias",
   "fr": "Force · Haut / Bas 4 jours"
  },
  "Definición · Cuerpo completo 3 días": {
   "en": "Cut · Full body 3 days",
   "pt-BR": "Definição · Corpo inteiro 3 dias",
   "fr": "Sèche · Corps complet 3 jours"
  },
  "Definición · Torso / Pierna 4 días": {
   "en": "Cut · Upper / Lower 4 days",
   "pt-BR": "Definição · Superior / Inferior 4 dias",
   "fr": "Sèche · Haut / Bas 4 jours"
  },
  "Acondicionamiento metabólico · 3 días": {
   "en": "Metabolic conditioning · 3 days",
   "pt-BR": "Condicionamento metabólico · 3 dias",
   "fr": "Conditionnement métabolique · 3 jours"
  },
  "Intervalos (HIIT) · 2 días": {
   "en": "Intervals (HIIT) · 2 days",
   "pt-BR": "Intervalos (HIIT) · 2 dias",
   "fr": "Intervalles (HIIT) · 2 jours"
  },
  "Acondicionamiento en casa · 3 días": {
   "en": "Home conditioning · 3 days",
   "pt-BR": "Condicionamento em casa · 3 dias",
   "fr": "Conditionnement à la maison · 3 jours"
  },
  "Fuerza + acondicionamiento · 4 días": {
   "en": "Strength + conditioning · 4 days",
   "pt-BR": "Força + condicionamento · 4 dias",
   "fr": "Force + conditionnement · 4 jours"
  },
  "Resistencia muscular · 3 días": {
   "en": "Muscular endurance · 3 days",
   "pt-BR": "Resistência muscular · 3 dias",
   "fr": "Endurance musculaire · 3 jours"
  },
  "Potencia y atletismo · 3 días": {
   "en": "Power and athleticism · 3 days",
   "pt-BR": "Potência e atletismo · 3 dias",
   "fr": "Puissance et athlétisme · 3 jours"
  },
  "Potencia para deportistas · 2 días": {
   "en": "Power for athletes · 2 days",
   "pt-BR": "Potência para atletas · 2 dias",
   "fr": "Puissance pour sportifs · 2 jours"
  },
  "Semana de descarga · Cuerpo completo 3 días": {
   "en": "Deload week · Full body 3 days",
   "pt-BR": "Semana de descarga · Corpo inteiro 3 dias",
   "fr": "Semaine de décharge · Corps complet 3 jours"
  },
  "Semana de descarga · Torso / Pierna 4 días": {
   "en": "Deload week · Upper / Lower 4 days",
   "pt-BR": "Semana de descarga · Superior / Inferior 4 dias",
   "fr": "Semaine de décharge · Haut / Bas 4 jours"
  },
  "Semana de descarga · Push Pull Legs 3 días": {
   "en": "Deload week · Push Pull Legs 3 days",
   "pt-BR": "Semana de descarga · Push Pull Legs 3 dias",
   "fr": "Semaine de décharge · Push Pull Legs 3 jours"
  },
  "Descarga activa · movilidad y cardio suave · 2 días": {
   "en": "Active deload · mobility and light cardio · 2 days",
   "pt-BR": "Descarga ativa · mobilidade e cardio leve · 2 dias",
   "fr": "Décharge active · mobilité et cardio léger · 2 jours"
  },
  "Movilidad y recuperación · 2 días": {
   "en": "Mobility and recovery · 2 days",
   "pt-BR": "Mobilidade e recuperação · 2 dias",
   "fr": "Mobilité et récupération · 2 jours"
  },
  "Glúteo y pierna · 3 días": {
   "en": "Glutes and legs · 3 days",
   "pt-BR": "Glúteo e perna · 3 dias",
   "fr": "Fessiers et jambes · 3 jours"
  },
  "Glúteo y pierna · 4 días": {
   "en": "Glutes and legs · 4 days",
   "pt-BR": "Glúteo e perna · 4 dias",
   "fr": "Fessiers et jambes · 4 jours"
  },
  "En casa sin equipo · 3 días": {
   "en": "Home, no equipment · 3 days",
   "pt-BR": "Em casa sem equipamento · 3 dias",
   "fr": "Maison sans matériel · 3 jours"
  },
  "Mancuernas y banco · 3 días": {
   "en": "Dumbbells and bench · 3 days",
   "pt-BR": "Halteres e banco · 3 dias",
   "fr": "Haltères et banc · 3 jours"
  },
  "Calistenia · 3 días": {
   "en": "Calisthenics · 3 days",
   "pt-BR": "Calistenia · 3 dias",
   "fr": "Callisthénie · 3 jours"
  },
  "Calistenia · Torso / Pierna 4 días": {
   "en": "Calisthenics · Upper / Lower 4 days",
   "pt-BR": "Calistenia · Superior / Inferior 4 dias",
   "fr": "Callisthénie · Haut / Bas 4 jours"
  },
  "Exprés 30 min · Cuerpo completo 3 días": {
   "en": "Express 30 min · Full body 3 days",
   "pt-BR": "Expresso 30 min · Corpo inteiro 3 dias",
   "fr": "Express 30 min · Corps complet 3 jours"
  },
  "Exprés 30 min · Torso / Pierna 4 días": {
   "en": "Express 30 min · Upper / Lower 4 days",
   "pt-BR": "Expresso 30 min · Superior / Inferior 4 dias",
   "fr": "Express 30 min · Haut / Bas 4 jours"
  },
  "Primeros pasos · 2 días": {
   "en": "First steps · 2 days",
   "pt-BR": "Primeiros passos · 2 dias",
   "fr": "Premiers pas · 2 jours"
  },
  "Salud y movilidad · 3 días": {
   "en": "Health and mobility · 3 days",
   "pt-BR": "Saúde e mobilidade · 3 dias",
   "fr": "Santé et mobilité · 3 jours"
  },
  "Prepárate": {
   "en": "Get ready",
   "pt-BR": "Prepare-se",
   "fr": "Préparez-vous"
  },
  "Aguanta": {
   "en": "Hold it",
   "pt-BR": "Aguente",
   "fr": "Tenez bon"
  },
  "Tiempo que falta": {
   "en": "Time left",
   "pt-BR": "Tempo restante",
   "fr": "Temps restant"
  },
  "Segundos": {
   "en": "Seconds",
   "pt-BR": "Segundos",
   "fr": "Secondes"
  },
  "5 s para acomodarte": {
   "en": "5 s to get in position",
   "pt-BR": "5 s para se posicionar",
   "fr": "5 s pour vous placer"
  },
  "Terminar ya": {
   "en": "Finish now",
   "pt-BR": "Terminar agora",
   "fr": "Terminer"
  },
  "La serie dura": {
   "en": "The set lasts",
   "pt-BR": "A série dura",
   "fr": "La série dure"
  },
  "Temporizador de la serie": {
   "en": "Set timer",
   "pt-BR": "Temporizador da série",
   "fr": "Minuteur de la série"
  },
  "Iniciar temporizador": {
   "en": "Start timer",
   "pt-BR": "Iniciar temporizador",
   "fr": "Démarrer le minuteur"
  },
  "Segundos de la serie": {
   "en": "Seconds for this set",
   "pt-BR": "Segundos da série",
   "fr": "Secondes de la série"
  },
  "Escanear código de barras": {
   "en": "Scan barcode",
   "pt-BR": "Escanear código de barras",
   "fr": "Scanner le code-barres"
  },
  "Movido a": {
   "en": "Moved to",
   "pt-BR": "Movido para",
   "fr": "Déplacé vers"
  },
  "Instalar en iPhone (es la versión web; el APK solo sirve en Android):": {
   "en": "Install on iPhone (it's the web version; the APK only works on Android):",
   "pt-BR": "Instalar no iPhone (é a versão web; o APK só funciona no Android):",
   "fr": "Installer sur iPhone (c'est la version web ; l'APK ne marche que sur Android) :"
  },
  "Abre": {
   "en": "Open",
   "pt-BR": "Abra",
   "fr": "Ouvrez"
  },
  "en Safari. Tiene que ser Safari: desde Chrome no se puede instalar.": {
   "en": "in Safari. It has to be Safari: it can't be installed from Chrome.",
   "pt-BR": "no Safari. Tem que ser o Safari: pelo Chrome não dá para instalar.",
   "fr": "dans Safari. Ce doit être Safari : depuis Chrome on ne peut pas l'installer."
  },
  "Toca el botón Compartir (el cuadro con la flecha hacia arriba).": {
   "en": "Tap the Share button (the square with the up arrow).",
   "pt-BR": "Toque no botão Compartilhar (o quadrado com a seta para cima).",
   "fr": "Touchez le bouton Partager (le carré avec la flèche vers le haut)."
  },
  "Elige \"Agregar a pantalla de inicio\" y luego \"Agregar\".": {
   "en": "Choose \"Add to Home Screen\" and then \"Add\".",
   "pt-BR": "Escolha \"Adicionar à Tela de Início\" e depois \"Adicionar\".",
   "fr": "Choisissez « Sur l'écran d'accueil » puis « Ajouter »."
  },
  "Ábrela desde el ícono que aparece: se ve como app, sin la barra del navegador.": {
   "en": "Open it from the new icon: it looks like an app, without the browser bar.",
   "pt-BR": "Abra pelo ícone que aparece: parece um app, sem a barra do navegador.",
   "fr": "Ouvrez-la depuis l'icône : elle s'affiche comme une app, sans la barre du navigateur."
  },
  "Instalar en Android: descarga e instala el APK": {
   "en": "Install on Android: download and install the APK",
   "pt-BR": "Instalar no Android: baixe e instale o APK",
   "fr": "Installer sur Android : téléchargez et installez l'APK"
  },
  "Rutinas por día": {
   "en": "Routines by day",
   "pt-BR": "Rotinas por dia",
   "fr": "Routines par jour"
  },
  "toca un día para cambiarla": {
   "en": "tap a day to change it",
   "pt-BR": "toque um dia para mudar",
   "fr": "touchez un jour pour la changer"
  },
  "Se acomoda cuando abra la app": {
   "en": "Updates when they open the app",
   "pt-BR": "Atualiza quando abrir o app",
   "fr": "Se met à jour à l'ouverture de l'app"
  },
  "Rutina suya": {
   "en": "Their own routine",
   "pt-BR": "Rotina própria",
   "fr": "Sa propre routine"
  },
  "De otro especialista": {
   "en": "From another specialist",
   "pt-BR": "De outro especialista",
   "fr": "D'un autre spécialiste"
  },
  "Asignada por ti": {
   "en": "Assigned by you",
   "pt-BR": "Atribuída por você",
   "fr": "Assignée par vous"
  },
  "Elige qué rutina le toca este día. Se acomoda en su semana de Gym en cuanto abra la app.": {
   "en": "Choose the routine for this day. It goes into their Gym week as soon as they open the app.",
   "pt-BR": "Escolha a rotina deste dia. Ela entra na semana de Gym assim que abrir o app.",
   "fr": "Choisissez la routine de ce jour. Elle s'ajoute à sa semaine Gym dès qu'il ouvre l'app."
  },
  "Sin días fijos": {
   "en": "No fixed days",
   "pt-BR": "Sem dias fixos",
   "fr": "Pas de jours fixes"
  },
  "Todavía no le asignas rutinas.": {
   "en": "You haven't assigned routines yet.",
   "pt-BR": "Você ainda não atribuiu rotinas.",
   "fr": "Vous n'avez pas encore assigné de routines."
  },
  "Ese día tiene": {
   "en": "That day has",
   "pt-BR": "Esse dia tem",
   "fr": "Ce jour a"
  },
  "(rutina suya). Si eliges una tuya, la tuya queda ese día.": {
   "en": "(their own routine). If you pick one of yours, yours takes that day.",
   "pt-BR": "(rotina própria). Se escolher uma sua, a sua fica nesse dia.",
   "fr": "(sa propre routine). Si vous en choisissez une à vous, la vôtre prend ce jour."
  },
  "(de otro especialista). Si eliges una tuya, la tuya queda ese día.": {
   "en": "(from another specialist). If you pick one of yours, yours takes that day.",
   "pt-BR": "(de outro especialista). Se escolher uma sua, a sua fica nesse dia.",
   "fr": "(d'un autre spécialiste). Si vous en choisissez une à vous, la vôtre prend ce jour."
  },
  "+ Asignar otra rutina": {
   "en": "+ Assign another routine",
   "pt-BR": "+ Atribuir outra rotina",
   "fr": "+ Assigner une autre routine"
  },
  "Esa rutina es suya: solo él o ella puede quitarla de ese día.": {
   "en": "That routine is theirs: only they can remove it from that day.",
   "pt-BR": "Essa rotina é dela: só ela pode tirá-la desse dia.",
   "fr": "Cette routine est la sienne : seule cette personne peut la retirer de ce jour."
  },
  "Cambié tu rutina del": {
   "en": "I changed your routine for",
   "pt-BR": "Mudei sua rotina de",
   "fr": "J'ai changé ta routine du"
  },
  "Ahora el": {
   "en": "Now",
   "pt-BR": "Agora",
   "fr": "Maintenant le"
  },
  "es de descanso.": {
   "en": "is a rest day.",
   "pt-BR": "é de descanso.",
   "fr": "est un jour de repos."
  },
  "Rutinas por semana": {
   "en": "Routines by week",
   "pt-BR": "Rotinas por semana",
   "fr": "Routines par semaine"
  },
  "lo que registró cada semana": {
   "en": "what they logged each week",
   "pt-BR": "o que registrou em cada semana",
   "fr": "ce qu'il a noté chaque semaine"
  },
  "Sin entrenos": {
   "en": "No workouts",
   "pt-BR": "Sem treinos",
   "fr": "Aucun entraînement"
  },
  "Paquetes de semana": {
   "en": "Weekly packages",
   "pt-BR": "Pacotes semanais",
   "fr": "Programmes de la semaine"
  },
  "Toda la semana de rutinas, con sus días, para asignarla de una vez.": {
   "en": "A whole week of routines, with their days, to assign at once.",
   "pt-BR": "A semana toda de rotinas, com seus dias, para atribuir de uma vez.",
   "fr": "Toute la semaine de routines, avec leurs jours, à assigner en une fois."
  },
  "+ Nuevo": {
   "en": "+ New",
   "pt-BR": "+ Novo",
   "fr": "+ Nouveau"
  },
  "Asignar semana": {
   "en": "Assign week",
   "pt-BR": "Atribuir semana",
   "fr": "Assigner la semaine"
  },
  "Junta tus rutinas en un paquete: eliges la rutina de cada día y lo asignas completo.": {
   "en": "Put your routines in a package: choose the routine for each day and assign it all at once.",
   "pt-BR": "Junte suas rotinas em um pacote: escolha a rotina de cada dia e atribua tudo de uma vez.",
   "fr": "Regroupez vos routines : choisissez la routine de chaque jour et assignez le tout."
  },
  "Editar paquete": {
   "en": "Edit package",
   "pt-BR": "Editar pacote",
   "fr": "Modifier le programme"
  },
  "Nuevo paquete de semana": {
   "en": "New weekly package",
   "pt-BR": "Novo pacote semanal",
   "fr": "Nouveau programme de la semaine"
  },
  "Nombre del paquete": {
   "en": "Package name",
   "pt-BR": "Nome do pacote",
   "fr": "Nom du programme"
  },
  "Ej. Hipertrofia 4 días": {
   "en": "E.g. Hypertrophy 4 days",
   "pt-BR": "Ex. Hipertrofia 4 dias",
   "fr": "Ex. Hypertrophie 4 jours"
  },
  "Elige la rutina de cada día. Puedes repetir una rutina en varios días.": {
   "en": "Choose the routine for each day. You can repeat a routine on several days.",
   "pt-BR": "Escolha a rotina de cada dia. Pode repetir uma rotina em vários dias.",
   "fr": "Choisissez la routine de chaque jour. Vous pouvez répéter une routine plusieurs jours."
  },
  "Primero crea o guarda algunas rutinas como plantilla.": {
   "en": "First create or save some routines as templates.",
   "pt-BR": "Primeiro crie ou salve algumas rotinas como modelo.",
   "fr": "Créez ou enregistrez d'abord des routines comme modèles."
  },
  "Eliminar paquete": {
   "en": "Delete package",
   "pt-BR": "Excluir pacote",
   "fr": "Supprimer le programme"
  },
  "Ponle nombre al paquete.": {
   "en": "Give the package a name.",
   "pt-BR": "Dê um nome ao pacote.",
   "fr": "Donnez un nom au programme."
  },
  "Ya tienes un paquete con ese nombre.": {
   "en": "You already have a package with that name.",
   "pt-BR": "Você já tem um pacote com esse nome.",
   "fr": "Vous avez déjà un programme avec ce nom."
  },
  "Elige la rutina de al menos un día.": {
   "en": "Choose the routine for at least one day.",
   "pt-BR": "Escolha a rotina de pelo menos um dia.",
   "fr": "Choisissez la routine d'au moins un jour."
  },
  "Paquete guardado": {
   "en": "Package saved",
   "pt-BR": "Pacote salvo",
   "fr": "Programme enregistré"
  },
  "Guardar paquete": {
   "en": "Save package",
   "pt-BR": "Salvar pacote",
   "fr": "Enregistrer le programme"
  },
  "¿Eliminar este paquete y sus rutinas? Lo que ya asignaste no cambia.": {
   "en": "Delete this package and its routines? What you already assigned doesn't change.",
   "pt-BR": "Excluir este pacote e suas rotinas? O que você já atribuiu não muda.",
   "fr": "Supprimer ce programme et ses routines ? Ce que vous avez déjà assigné ne change pas."
  },
  "Paquete de semana": {
   "en": "Weekly package",
   "pt-BR": "Pacote semanal",
   "fr": "Programme de la semaine"
  },
  "No tienes atletas a los que puedas asignar rutinas.": {
   "en": "You have no athletes you can assign routines to.",
   "pt-BR": "Você não tem atletas para atribuir rotinas.",
   "fr": "Vous n'avez aucun athlète à qui assigner des routines."
  },
  "Días de cada rutina": {
   "en": "Days for each routine",
   "pt-BR": "Dias de cada rotina",
   "fr": "Jours de chaque routine"
  },
  "Reemplazar las rutinas que ya le asignaste": {
   "en": "Replace the routines you already assigned",
   "pt-BR": "Substituir as rotinas que você já atribuiu",
   "fr": "Remplacer les routines déjà assignées"
  },
  "Si no lo marcas, sus otras rutinas tuyas se quedan, pero dejan libres los días de este paquete.": {
   "en": "If unchecked, your other routines stay, but free up this package's days.",
   "pt-BR": "Se não marcar, suas outras rotinas ficam, mas liberam os dias deste pacote.",
   "fr": "Si décoché, vos autres routines restent mais libèrent les jours de ce programme."
  },
  "Elige al menos un día.": {
   "en": "Choose at least one day.",
   "pt-BR": "Escolha pelo menos um dia.",
   "fr": "Choisissez au moins un jour."
  },
  "Cada día solo puede tener una rutina.": {
   "en": "Each day can only have one routine.",
   "pt-BR": "Cada dia só pode ter uma rotina.",
   "fr": "Chaque jour ne peut avoir qu'une routine."
  },
  "Te asigné la semana": {
   "en": "I assigned you the week",
   "pt-BR": "Atribuí a semana",
   "fr": "Je t'ai assigné la semaine"
  },
  "Semana asignada": {
   "en": "Week assigned",
   "pt-BR": "Semana atribuída",
   "fr": "Semaine assignée"
  },
  "Su semana": {
   "en": "Their week",
   "pt-BR": "Semana dele",
   "fr": "Sa semaine"
  },
  "Asignar semana completa": {
   "en": "Assign full week",
   "pt-BR": "Atribuir semana completa",
   "fr": "Assigner la semaine complète"
  },
  "Todo lo asignado": {
   "en": "Everything assigned",
   "pt-BR": "Tudo o que foi atribuído",
   "fr": "Tout ce qui est assigné"
  },
  "Asignar desde la biblioteca": {
   "en": "Assign from the library",
   "pt-BR": "Atribuir da biblioteca",
   "fr": "Assigner depuis la bibliothèque"
  },
  "Buscar rutina…": {
   "en": "Search routine…",
   "pt-BR": "Buscar rotina…",
   "fr": "Chercher une routine…"
  },
  "+ Crear desde cero": {
   "en": "+ Create from scratch",
   "pt-BR": "+ Criar do zero",
   "fr": "+ Créer de zéro"
  },
  "Prehechas": {
   "en": "Ready-made",
   "pt-BR": "Prontas",
   "fr": "Prêtes à l'emploi"
  },
  "Ya asignadas a": {
   "en": "Already assigned to",
   "pt-BR": "Já atribuídas a",
   "fr": "Déjà assignées à"
  },
  "De tu biblioteca": {
   "en": "From your library",
   "pt-BR": "Da sua biblioteca",
   "fr": "De votre bibliothèque"
  },
  "Nada con ese nombre.": {
   "en": "Nothing with that name.",
   "pt-BR": "Nada com esse nome.",
   "fr": "Rien avec ce nom."
  },
  "Tu biblioteca no tiene rutinas todavía.": {
   "en": "Your library has no routines yet.",
   "pt-BR": "Sua biblioteca ainda não tem rotinas.",
   "fr": "Votre bibliothèque n'a pas encore de routines."
  },
  "Tiene": {
   "en": "Has",
   "pt-BR": "Tem",
   "fr": "A"
  },
  "Editar ejercicios": {
   "en": "Edit exercises",
   "pt-BR": "Editar exercícios",
   "fr": "Modifier les exercices"
  },
  "Cargas": {
   "en": "Loads",
   "pt-BR": "Cargas",
   "fr": "Charges"
  },
  "también queda en tu biblioteca": {
   "en": "also saved in your library",
   "pt-BR": "também fica na sua biblioteca",
   "fr": "reste aussi dans votre bibliothèque"
  },
  "Elige una semana: cada rutina queda en sus días.": {
   "en": "Pick a week: each routine goes on its days.",
   "pt-BR": "Escolha uma semana: cada rotina fica nos seus dias.",
   "fr": "Choisissez une semaine : chaque routine va sur ses jours."
  },
  "Todavía no tienes semanas armadas.": {
   "en": "You don't have any weeks built yet.",
   "pt-BR": "Você ainda não montou semanas.",
   "fr": "Vous n'avez pas encore de semaines."
  },
  "+ Armar una semana nueva": {
   "en": "+ Build a new week",
   "pt-BR": "+ Montar uma semana nova",
   "fr": "+ Créer une nouvelle semaine"
  },
  "Puede crear sus propias rutinas": {
   "en": "Can create their own routines",
   "pt-BR": "Pode criar as próprias rotinas",
   "fr": "Peut créer ses propres routines"
  },
  "Puede armar, importar y editar rutinas por su cuenta.": {
   "en": "Can build, import and edit routines on their own.",
   "pt-BR": "Pode montar, importar e editar rotinas por conta própria.",
   "fr": "Peut créer, importer et modifier des routines seul."
  },
  "Solo entrena lo que tú le asignas.": {
   "en": "Only trains what you assign.",
   "pt-BR": "Só treina o que você atribui.",
   "fr": "S'entraîne uniquement avec ce que vous assignez."
  },
  "Ya puedes crear tus propias rutinas.": {
   "en": "You can now create your own routines.",
   "pt-BR": "Agora você pode criar suas próprias rotinas.",
   "fr": "Tu peux maintenant créer tes propres routines."
  },
  "Desde ahora tus rutinas te las asigno yo.": {
   "en": "From now on I'll assign your routines.",
   "pt-BR": "A partir de agora eu atribuo suas rotinas.",
   "fr": "Désormais, c'est moi qui t'assigne tes routines."
  },
  "Tus rutinas te las asigna": {
   "en": "Your routines are assigned by",
   "pt-BR": "Suas rotinas são atribuídas por",
   "fr": "Tes routines sont assignées par"
  },
  "tu especialista": {
   "en": "your specialist",
   "pt-BR": "seu especialista",
   "fr": "ton spécialiste"
  },
  "Todavía sin rutinas": {
   "en": "No routines yet",
   "pt-BR": "Ainda sem rotinas",
   "fr": "Pas encore de routines"
  },
  ". En cuanto te mande una, aparece aquí.": {
   "en": ". As soon as they send one, it shows up here.",
   "pt-BR": ". Assim que enviar uma, ela aparece aqui.",
   "fr": ". Dès qu'il en envoie une, elle apparaît ici."
  },
  "Solo": {
   "en": "Only",
   "pt-BR": "Só",
   "fr": "Seulement"
  },
  "del día": {
   "en": "of the day",
   "pt-BR": "do dia",
   "fr": "de la journée"
  },
  "Cambiar reparto": {
   "en": "Change split",
   "pt-BR": "Mudar divisão",
   "fr": "Changer la répartition"
  },
  "Reparto del día": {
   "en": "Daily split",
   "pt-BR": "Divisão do dia",
   "fr": "Répartition de la journée"
  },
  "Qué parte de tus calorías y macros va en cada comida. Debe sumar 100%.": {
   "en": "How much of your calories and macros goes into each meal. It must add up to 100%.",
   "pt-BR": "Quanto das suas calorias e macros vai em cada refeição. Deve somar 100%.",
   "fr": "Quelle part de vos calories et macros va dans chaque repas. Le total doit faire 100 %."
  },
  "Volver a 25 / 35 / 25 / 15": {
   "en": "Reset to 25 / 35 / 25 / 15",
   "pt-BR": "Voltar para 25 / 35 / 25 / 15",
   "fr": "Revenir à 25 / 35 / 25 / 15"
  },
  "Suma": {
   "en": "Total",
   "pt-BR": "Soma",
   "fr": "Total"
  },
  "Calcular para": {
   "en": "Calculate for",
   "pt-BR": "Calcular para",
   "fr": "Calculer pour"
  },
  "en esta comida": {
   "en": "in this meal",
   "pt-BR": "nesta refeição",
   "fr": "dans ce repas"
  },
  "de esta comida": {
   "en": "of this meal",
   "pt-BR": "desta refeição",
   "fr": "de ce repas"
  },
  "parte de tu meta de esta comida que cubre tu porción": {
   "en": "share of this meal's goal covered by your portion",
   "pt-BR": "parte da meta desta refeição que sua porção cobre",
   "fr": "part de l'objectif de ce repas couverte par votre portion"
  },
  "parte de tu meta del día que cubre tu porción": {
   "en": "share of your daily goal covered by your portion",
   "pt-BR": "parte da sua meta do dia que sua porção cobre",
   "fr": "part de votre objectif du jour couverte par votre portion"
  },
  "Según las calorías que te quedan en esta comida.": {
   "en": "Based on the calories left for this meal.",
   "pt-BR": "Com base nas calorias que restam nesta refeição.",
   "fr": "Selon les calories qui restent pour ce repas."
  },
  "Según la grasa que te queda en esta comida.": {
   "en": "Based on the fat left for this meal.",
   "pt-BR": "Com base na gordura que resta nesta refeição.",
   "fr": "Selon les lipides qui restent pour ce repas."
  },
  "Según los carbohidratos que te quedan en esta comida.": {
   "en": "Based on the carbs left for this meal.",
   "pt-BR": "Com base nos carboidratos que restam nesta refeição.",
   "fr": "Selon les glucides qui restent pour ce repas."
  },
  "Para no pasarte del azúcar que le toca a esta comida.": {
   "en": "So you don't go over this meal's share of sugar.",
   "pt-BR": "Para não passar do açúcar desta refeição.",
   "fr": "Pour ne pas dépasser le sucre prévu pour ce repas."
  },
  "Para no pasarte del sodio que le toca a esta comida.": {
   "en": "So you don't go over this meal's share of sodium.",
   "pt-BR": "Para não passar do sódio desta refeição.",
   "fr": "Pour ne pas dépasser le sodium prévu pour ce repas."
  },
  "Es un gusto ocasional: lo ideal es que no pase de ~10% de las calorías de esta comida.": {
   "en": "It's an occasional treat: ideally no more than ~10% of this meal's calories.",
   "pt-BR": "É um agrado ocasional: o ideal é não passar de ~10% das calorias desta refeição.",
   "fr": "C'est un plaisir occasionnel : idéalement pas plus de ~10 % des calories de ce repas."
  },
  "Ya alcanzaste las calorías de esta comida.": {
   "en": "You've reached this meal's calories.",
   "pt-BR": "Você já atingiu as calorias desta refeição.",
   "fr": "Vous avez atteint les calories de ce repas."
  },
  "Ya alcanzaste la grasa de esta comida.": {
   "en": "You've reached this meal's fat.",
   "pt-BR": "Você já atingiu a gordura desta refeição.",
   "fr": "Vous avez atteint les lipides de ce repas."
  },
  "Ya alcanzaste los carbohidratos de esta comida.": {
   "en": "You've reached this meal's carbs.",
   "pt-BR": "Você já atingiu os carboidratos desta refeição.",
   "fr": "Vous avez atteint les glucides de ce repas."
  },
  "Ya alcanzaste el azúcar de esta comida.": {
   "en": "You've reached this meal's sugar.",
   "pt-BR": "Você já atingiu o açúcar desta refeição.",
   "fr": "Vous avez atteint le sucre de ce repas."
  },
  "Ya alcanzaste el sodio de esta comida.": {
   "en": "You've reached this meal's sodium.",
   "pt-BR": "Você já atingiu o sódio desta refeição.",
   "fr": "Vous avez atteint le sodium de ce repas."
  },
  "Cambiar": {
   "en": "Change",
   "pt-BR": "Mudar",
   "fr": "Changer"
  },
  "Metas": {
   "en": "Goals",
   "pt-BR": "Metas",
   "fr": "Objectifs"
  },
  "Sin metas de kcal y macros": {
   "en": "No calorie and macro goals",
   "pt-BR": "Sem metas de kcal e macros",
   "fr": "Pas d'objectifs de kcal et macros"
  },
  "Sin plan de comidas": {
   "en": "No meal plan",
   "pt-BR": "Sem plano de refeições",
   "fr": "Pas de plan de repas"
  },
  "Poner": {
   "en": "Set",
   "pt-BR": "Definir",
   "fr": "Définir"
  },
  "Metas de kcal y macros": {
   "en": "Calorie and macro goals",
   "pt-BR": "Metas de kcal e macros",
   "fr": "Objectifs de kcal et macros"
  },
  "Calcular macros desde las calorías (30 / 40 / 30)": {
   "en": "Calculate macros from calories (30 / 40 / 30)",
   "pt-BR": "Calcular macros pelas calorias (30 / 40 / 30)",
   "fr": "Calculer les macros à partir des calories (30 / 40 / 30)"
  },
  "Pon calorías entre 800 y 6000.": {
   "en": "Enter calories between 800 and 6000.",
   "pt-BR": "Coloque calorias entre 800 e 6000.",
   "fr": "Indiquez des calories entre 800 et 6000."
  },
  "Tus metas ahora son": {
   "en": "Your goals are now",
   "pt-BR": "Suas metas agora são",
   "fr": "Tes objectifs sont maintenant"
  },
  "Buscar…": {
   "en": "Search…",
   "pt-BR": "Buscar…",
   "fr": "Rechercher…"
  },
  "Planes de comidas": {
   "en": "Meal plans",
   "pt-BR": "Planos de refeições",
   "fr": "Plans de repas"
  },
  "No tienes planes de comidas en tu biblioteca.": {
   "en": "You have no meal plans in your library.",
   "pt-BR": "Você não tem planos de refeições na biblioteca.",
   "fr": "Vous n'avez pas de plans de repas dans votre bibliothèque."
  },
  "+ Poner metas a mano": {
   "en": "+ Set goals manually",
   "pt-BR": "+ Definir metas manualmente",
   "fr": "+ Définir les objectifs à la main"
  },
  "Reemplaza": {
   "en": "Replaces",
   "pt-BR": "Substitui",
   "fr": "Remplace"
  },
  "Por": {
   "en": "With",
   "pt-BR": "Por",
   "fr": "Par"
  },
  "Le asignas": {
   "en": "You assign",
   "pt-BR": "Você atribui",
   "fr": "Vous assignez"
  },
  "Te asigné": {
   "en": "I assigned you",
   "pt-BR": "Atribuí a você",
   "fr": "Je t'ai assigné"
  },
  "Biblioteca": {
   "en": "Library",
   "pt-BR": "Biblioteca",
   "fr": "Bibliothèque"
  },
  "Rutinas, semanas y planes que reutilizas con tus atletas": {
   "en": "Routines, weeks and plans you reuse with your athletes",
   "pt-BR": "Rotinas, semanas e planos que você reutiliza com seus atletas",
   "fr": "Routines, semaines et plans que vous réutilisez avec vos athlètes"
  },
  "Buscar en tu biblioteca…": {
   "en": "Search your library…",
   "pt-BR": "Buscar na sua biblioteca…",
   "fr": "Rechercher dans votre bibliothèque…"
  },
  "+ Rutina": {
   "en": "+ Routine",
   "pt-BR": "+ Rotina",
   "fr": "+ Routine"
  },
  "+ Plan de comidas": {
   "en": "+ Meal plan",
   "pt-BR": "+ Plano de refeições",
   "fr": "+ Plan de repas"
  },
  "+ Metas": {
   "en": "+ Goals",
   "pt-BR": "+ Metas",
   "fr": "+ Objectifs"
  },
  "+ Indicaciones": {
   "en": "+ Instructions",
   "pt-BR": "+ Orientações",
   "fr": "+ Consignes"
  },
  "+ Objetivo": {
   "en": "+ Objective",
   "pt-BR": "+ Objetivo",
   "fr": "+ Objectif"
  },
  "+ Fases": {
   "en": "+ Phases",
   "pt-BR": "+ Fases",
   "fr": "+ Phases"
  },
  "Rutinas": {
   "en": "Routines",
   "pt-BR": "Rotinas",
   "fr": "Routines"
  },
  "Fases": {
   "en": "Phases",
   "pt-BR": "Fases",
   "fr": "Phases"
  },
  "Semanas": {
   "en": "Weeks",
   "pt-BR": "Semanas",
   "fr": "Semaines"
  },
  "Tu biblioteca está vacía. Crea lo primero arriba.": {
   "en": "Your library is empty. Create the first item above.",
   "pt-BR": "Sua biblioteca está vazia. Crie o primeiro item acima.",
   "fr": "Votre bibliothèque est vide. Créez le premier élément ci-dessus."
  },
  "Sin plan": {
   "en": "No plan",
   "pt-BR": "Sem plano",
   "fr": "Sans plan"
  },
  "sin rutina": {
   "en": "no routine",
   "pt-BR": "sem rotina",
   "fr": "sans routine"
  },
  "sin alimentación": {
   "en": "no nutrition plan",
   "pt-BR": "sem plano alimentar",
   "fr": "sans plan alimentaire"
  },
  "Armar ›": {
   "en": "Build ›",
   "pt-BR": "Montar ›",
   "fr": "Préparer ›"
  },
  "Solo para": {
   "en": "Only for",
   "pt-BR": "Só para",
   "fr": "Seulement pour"
  },
  "Guardar también en la plantilla": {
   "en": "Also save to the template",
   "pt-BR": "Salvar também no modelo",
   "fr": "Enregistrer aussi dans le modèle"
  },
  "Actualizar desde": {
   "en": "Update from",
   "pt-BR": "Atualizar de",
   "fr": "Mettre à jour depuis"
  },
  "Plantilla actualizada": {
   "en": "Template updated",
   "pt-BR": "Modelo atualizado",
   "fr": "Modèle mis à jour"
  },
  "¿Traer los cambios de la plantilla? Los ajustes que le hiciste solo a esta persona se reemplazan.": {
   "en": "Bring in the template's changes? Adjustments you made only for this person will be replaced.",
   "pt-BR": "Trazer as mudanças do modelo? Os ajustes feitos só para esta pessoa serão substituídos.",
   "fr": "Importer les modifications du modèle ? Les ajustements faits uniquement pour cette personne seront remplacés."
  },
  "Rutina actualizada": {
   "en": "Routine updated",
   "pt-BR": "Rotina atualizada",
   "fr": "Routine mise à jour"
  },
  "O copia una rutina que tú entrenas": {
   "en": "Or copy a routine you train",
   "pt-BR": "Ou copie uma rotina que você treina",
   "fr": "Ou copiez une routine que vous faites"
  },
  "Tus rutinas": {
   "en": "Your routines",
   "pt-BR": "Suas rotinas",
   "fr": "Vos routines"
  },
  "Toca «Crear rutina nueva» para armarla.": {
   "en": "Tap \"Create new routine\" to build it.",
   "pt-BR": "Toque em «Criar rotina nova» para montá-la.",
   "fr": "Touchez « Créer une nouvelle routine » pour la créer."
  },
  "Leyendo la foto…": {
   "en": "Reading the photo…",
   "pt-BR": "Lendo a foto…",
   "fr": "Lecture de la photo…"
  },
  "No se vio un código en la foto. Acércalo, con buena luz y sin reflejos, o escríbelo abajo.": {
   "en": "No barcode found in the photo. Get closer, with good light and no glare, or type it below.",
   "pt-BR": "Nenhum código encontrado na foto. Aproxime, com boa luz e sem reflexos, ou digite abaixo.",
   "fr": "Aucun code trouvé sur la photo. Rapprochez-vous, avec une bonne lumière et sans reflets, ou saisissez-le ci-dessous."
  },
  "La cámara está bloqueada para Rutinal. En el iPhone: Ajustes → Apps → Safari → Cámara → Permitir. Luego vuelve a abrir el escáner, o toma una foto del código.": {
   "en": "The camera is blocked for Rutinal. On iPhone: Settings → Apps → Safari → Camera → Allow. Then reopen the scanner, or take a photo of the barcode.",
   "pt-BR": "A câmera está bloqueada para o Rutinal. No iPhone: Ajustes → Apps → Safari → Câmera → Permitir. Depois abra o leitor de novo, ou tire uma foto do código.",
   "fr": "La caméra est bloquée pour Rutinal. Sur iPhone : Réglages → Apps → Safari → Appareil photo → Autoriser. Rouvrez ensuite le scanner, ou prenez le code en photo."
  },
  "La cámara está bloqueada. Dale permiso de cámara a Rutinal en los ajustes del navegador, o toma una foto del código.": {
   "en": "The camera is blocked. Allow camera access for Rutinal in your browser settings, or take a photo of the barcode.",
   "pt-BR": "A câmera está bloqueada. Dê permissão de câmera ao Rutinal nas configurações do navegador, ou tire uma foto do código.",
   "fr": "La caméra est bloquée. Autorisez la caméra pour Rutinal dans les réglages du navigateur, ou prenez le code en photo."
  },
  "No se encontró la cámara trasera. Toma una foto del código o escríbelo abajo.": {
   "en": "The rear camera wasn't found. Take a photo of the barcode or type it below.",
   "pt-BR": "A câmera traseira não foi encontrada. Tire uma foto do código ou digite abaixo.",
   "fr": "Caméra arrière introuvable. Prenez le code en photo ou saisissez-le ci-dessous."
  },
  "Otra app está usando la cámara. Ciérrala y vuelve a intentar, o toma una foto del código.": {
   "en": "Another app is using the camera. Close it and try again, or take a photo of the barcode.",
   "pt-BR": "Outro app está usando a câmera. Feche-o e tente de novo, ou tire uma foto do código.",
   "fr": "Une autre app utilise la caméra. Fermez-la et réessayez, ou prenez le code en photo."
  },
  "No se pudo abrir la cámara. Toma una foto del código o escríbelo abajo.": {
   "en": "The camera couldn't be opened. Take a photo of the barcode or type it below.",
   "pt-BR": "Não foi possível abrir a câmera. Tire uma foto do código ou digite abaixo.",
   "fr": "Impossible d'ouvrir la caméra. Prenez le code en photo ou saisissez-le ci-dessous."
  },
  "Abriendo la cámara…": {
   "en": "Opening the camera…",
   "pt-BR": "Abrindo a câmera…",
   "fr": "Ouverture de la caméra…"
  },
  "Este navegador no deja usar la cámara en vivo. Toma una foto del código o escríbelo.": {
   "en": "This browser doesn't allow the live camera. Take a photo of the barcode or type it.",
   "pt-BR": "Este navegador não permite a câmera ao vivo. Tire uma foto do código ou digite.",
   "fr": "Ce navigateur ne permet pas la caméra en direct. Prenez le code en photo ou saisissez-le."
  },
  "Preparando el lector…": {
   "en": "Getting the reader ready…",
   "pt-BR": "Preparando o leitor…",
   "fr": "Préparation du lecteur…"
  },
  "No se pudo cargar el lector (revisa tu conexión). Toma una foto del código o escríbelo abajo.": {
   "en": "The reader couldn't load (check your connection). Take a photo of the barcode or type it below.",
   "pt-BR": "Não foi possível carregar o leitor (verifique sua conexão). Tire uma foto do código ou digite abaixo.",
   "fr": "Le lecteur n'a pas pu se charger (vérifiez votre connexion). Prenez le code en photo ou saisissez-le ci-dessous."
  },
  "Apunta al código de barras": {
   "en": "Point at the barcode",
   "pt-BR": "Aponte para o código de barras",
   "fr": "Visez le code-barres"
  },
  "¿No lo lee? Aleja un poco el teléfono, busca buena luz y que el código quepa en el recuadro. También puedes tomarle foto.": {
   "en": "Not reading? Move the phone back a little, find good light and fit the barcode in the frame. You can also take a photo.",
   "pt-BR": "Não lê? Afaste um pouco o celular, procure boa luz e encaixe o código no quadro. Você também pode tirar uma foto.",
   "fr": "Il ne lit pas ? Éloignez un peu le téléphone, cherchez une bonne lumière et cadrez le code. Vous pouvez aussi le prendre en photo."
  },
  "Tomar foto del código": {
   "en": "Take a photo of the barcode",
   "pt-BR": "Tirar foto do código",
   "fr": "Prendre le code en photo"
  },
  "Linterna": {
   "en": "Flashlight",
   "pt-BR": "Lanterna",
   "fr": "Lampe torche"
  },
  "Recientes": {
   "en": "Recent",
   "pt-BR": "Recentes",
   "fr": "Récents"
  },
  "Nombre del alimento": {
   "en": "Food name",
   "pt-BR": "Nome do alimento",
   "fr": "Nom de l'aliment"
  },
  "Buscar rutina": {
   "en": "Search routine",
   "pt-BR": "Buscar rotina",
   "fr": "Rechercher une routine"
  },
  "Marca las rutinas que van en el grupo.": {
   "en": "Check the routines that go in the group.",
   "pt-BR": "Marque as rotinas que vão no grupo.",
   "fr": "Cochez les routines du groupe."
  },
  "La semana que tienes ahora no está guardada en ningún grupo y se va a cambiar. ¿Continuar?": {
   "en": "Your current week isn't saved in any group and will be replaced. Continue?",
   "pt-BR": "A semana que você tem agora não está salva em nenhum grupo e vai mudar. Continuar?",
   "fr": "Votre semaine actuelle n'est enregistrée dans aucun groupe et va être remplacée. Continuer ?"
  },
  "Tu semana ahora es": {
   "en": "Your week is now",
   "pt-BR": "Sua semana agora é",
   "fr": "Votre semaine est maintenant"
  },
  "Grupos": {
   "en": "Groups",
   "pt-BR": "Grupos",
   "fr": "Groupes"
  },
  "Editar grupo": {
   "en": "Edit group",
   "pt-BR": "Editar grupo",
   "fr": "Modifier le groupe"
  },
  "Nuevo grupo": {
   "en": "New group",
   "pt-BR": "Novo grupo",
   "fr": "Nouveau groupe"
  },
  "Nuevo grupo…": {
   "en": "New group…",
   "pt-BR": "Novo grupo…",
   "fr": "Nouveau groupe…"
  },
  "Nombre del grupo": {
   "en": "Group name",
   "pt-BR": "Nome do grupo",
   "fr": "Nom du groupe"
  },
  "Ej. Semana A, Fase 1, Volumen": {
   "en": "E.g. Week A, Phase 1, Bulk",
   "pt-BR": "Ex.: Semana A, Fase 1, Volume",
   "fr": "Ex. Semaine A, Phase 1, Volume"
  },
  "Empieza con tu semana de ahora. Agrega o quita rutinas y marca sus días.": {
   "en": "It starts with your current week. Add or remove routines and set their days.",
   "pt-BR": "Começa com a sua semana de agora. Adicione ou tire rotinas e marque os dias.",
   "fr": "Il part de votre semaine actuelle. Ajoutez ou retirez des routines et choisissez leurs jours."
  },
  "Marca las rutinas del grupo y los días de cada una. Los días son opcionales.": {
   "en": "Check the group's routines and the days for each. Days are optional.",
   "pt-BR": "Marque as rotinas do grupo e os dias de cada uma. Os dias são opcionais.",
   "fr": "Cochez les routines du groupe et les jours de chacune. Les jours sont facultatifs."
  },
  "Primero agrega algunas rutinas.": {
   "en": "Add some routines first.",
   "pt-BR": "Primeiro adicione algumas rotinas.",
   "fr": "Ajoutez d'abord quelques routines."
  },
  "Eliminar grupo": {
   "en": "Delete group",
   "pt-BR": "Excluir grupo",
   "fr": "Supprimer le groupe"
  },
  "Tus rutinas no se borran.": {
   "en": "Your routines are not deleted.",
   "pt-BR": "Suas rotinas não são apagadas.",
   "fr": "Vos routines ne sont pas supprimées."
  },
  "Ponle nombre al grupo.": {
   "en": "Give the group a name.",
   "pt-BR": "Dê um nome ao grupo.",
   "fr": "Donnez un nom au groupe."
  },
  "Ya tienes un grupo con ese nombre.": {
   "en": "You already have a group with that name.",
   "pt-BR": "Você já tem um grupo com esse nome.",
   "fr": "Vous avez déjà un groupe portant ce nom."
  },
  "Elige al menos una rutina.": {
   "en": "Choose at least one routine.",
   "pt-BR": "Escolha pelo menos uma rotina.",
   "fr": "Choisissez au moins une routine."
  },
  "Grupo guardado": {
   "en": "Group saved",
   "pt-BR": "Grupo salvo",
   "fr": "Groupe enregistré"
  },
  "¿Eliminar este grupo? Tus rutinas se quedan.": {
   "en": "Delete this group? Your routines stay.",
   "pt-BR": "Excluir este grupo? Suas rotinas ficam.",
   "fr": "Supprimer ce groupe ? Vos routines restent."
  },
  "Usar un grupo": {
   "en": "Use a group",
   "pt-BR": "Usar um grupo",
   "fr": "Utiliser un groupe"
  },
  "Toca un grupo y tu semana queda con sus rutinas en sus días.": {
   "en": "Tap a group and your week is set with its routines on their days.",
   "pt-BR": "Toque em um grupo e sua semana fica com as rotinas dele nos dias certos.",
   "fr": "Touchez un groupe et votre semaine reprend ses routines aux bons jours."
  },
  "En uso": {
   "en": "In use",
   "pt-BR": "Em uso",
   "fr": "En cours"
  },
  "Tus grupos todavía no tienen días.": {
   "en": "Your groups have no days yet.",
   "pt-BR": "Seus grupos ainda não têm dias.",
   "fr": "Vos groupes n'ont pas encore de jours."
  },
  "Usar esta semana": {
   "en": "Use this week",
   "pt-BR": "Usar esta semana",
   "fr": "Utiliser cette semaine"
  },
  "Este grupo todavía no tiene rutinas.": {
   "en": "This group has no routines yet.",
   "pt-BR": "Este grupo ainda não tem rotinas.",
   "fr": "Ce groupe n'a pas encore de routines."
  },
  "Sin grupo": {
   "en": "No group",
   "pt-BR": "Sem grupo",
   "fr": "Sans groupe"
  },
  "Grupo en uso:": {
   "en": "Group in use:",
   "pt-BR": "Grupo em uso:",
   "fr": "Groupe en cours :"
  },
  "Guardar semana como grupo": {
   "en": "Save week as a group",
   "pt-BR": "Salvar semana como grupo",
   "fr": "Enregistrer la semaine comme groupe"
  },
  "+ Grupo": {
   "en": "+ Group",
   "pt-BR": "+ Grupo",
   "fr": "+ Groupe"
  },
  "Junta las rutinas de una semana en un grupo para ponerlas todas de un toque.": {
   "en": "Put a week's routines in a group to set them all with one tap.",
   "pt-BR": "Junte as rotinas de uma semana em um grupo para colocá-las todas com um toque.",
   "fr": "Regroupez les routines d'une semaine pour les placer toutes d'un seul geste."
  },
  "Programa": {
   "en": "Program",
   "pt-BR": "Programa",
   "fr": "Programme"
  },
  "Marca las rutinas del grupo y los días de cada una. Las sueltas pasan al grupo; no se duplican.": {
   "en": "Check the group's routines and the days for each. Loose routines move into the group; they aren't duplicated.",
   "pt-BR": "Marque as rotinas do grupo e os dias de cada uma. As soltas passam para o grupo; não são duplicadas.",
   "fr": "Cochez les routines du groupe et les jours de chacune. Les routines isolées passent dans le groupe sans être dupliquées."
  },
  "Primero crea o guarda algunas rutinas en tu biblioteca.": {
   "en": "First create or save some routines in your library.",
   "pt-BR": "Primeiro crie ou salve algumas rotinas na sua biblioteca.",
   "fr": "Créez ou enregistrez d'abord quelques routines dans votre bibliothèque."
  },
  "Desagrupar (las rutinas se quedan)": {
   "en": "Ungroup (routines stay)",
   "pt-BR": "Desagrupar (as rotinas ficam)",
   "fr": "Dégrouper (les routines restent)"
  },
  "Eliminar grupo y sus rutinas": {
   "en": "Delete group and its routines",
   "pt-BR": "Excluir grupo e suas rotinas",
   "fr": "Supprimer le groupe et ses routines"
  },
  "se copia desde": {
   "en": "copied from",
   "pt-BR": "copiada de",
   "fr": "copiée depuis"
  },
  "¿Desagrupar? Las rutinas se quedan sueltas en tu biblioteca.": {
   "en": "Ungroup? The routines stay in your library as loose routines.",
   "pt-BR": "Desagrupar? As rotinas ficam soltas na sua biblioteca.",
   "fr": "Dégrouper ? Les routines restent isolées dans votre bibliothèque."
  },
  "¿Eliminar este grupo y sus rutinas? Lo que ya asignaste no cambia.": {
   "en": "Delete this group and its routines? What you already assigned doesn't change.",
   "pt-BR": "Excluir este grupo e suas rotinas? O que você já atribuiu não muda.",
   "fr": "Supprimer ce groupe et ses routines ? Ce que vous avez déjà attribué ne change pas."
  },
  "Grupos de rutinas": {
   "en": "Routine groups",
   "pt-BR": "Grupos de rotinas",
   "fr": "Groupes de routines"
  },
  "Varias rutinas con sus días, para asignarlas de una vez.": {
   "en": "Several routines with their days, to assign all at once.",
   "pt-BR": "Várias rotinas com seus dias, para atribuir de uma vez.",
   "fr": "Plusieurs routines avec leurs jours, à attribuer en une fois."
  },
  "Asignar grupo": {
   "en": "Assign group",
   "pt-BR": "Atribuir grupo",
   "fr": "Attribuer le groupe"
  },
  "Junta tus rutinas en un grupo: las marcas, eliges sus días y lo asignas completo.": {
   "en": "Put your routines in a group: check them, pick their days and assign it all at once.",
   "pt-BR": "Junte suas rotinas em um grupo: marque-as, escolha os dias e atribua tudo de uma vez.",
   "fr": "Regroupez vos routines : cochez-les, choisissez leurs jours et attribuez le tout."
  },
  "Grupo de rutinas": {
   "en": "Routine group",
   "pt-BR": "Grupo de rotinas",
   "fr": "Groupe de routines"
  },
  "Si no lo marcas, sus otras rutinas tuyas se quedan, pero dejan libres los días de este grupo.": {
   "en": "If you leave it unchecked, their other routines from you stay but free up this group's days.",
   "pt-BR": "Se não marcar, as outras rotinas suas ficam, mas liberam os dias deste grupo.",
   "fr": "Si vous ne cochez pas, ses autres routines venant de vous restent mais libèrent les jours de ce groupe."
  },
  "Te asigné el grupo": {
   "en": "I assigned you the group",
   "pt-BR": "Atribuí a você o grupo",
   "fr": "Je vous ai attribué le groupe"
  },
  "Grupo asignado": {
   "en": "Group assigned",
   "pt-BR": "Grupo atribuído",
   "fr": "Groupe attribué"
  },
  "Asignar un grupo": {
   "en": "Assign a group",
   "pt-BR": "Atribuir um grupo",
   "fr": "Attribuer un groupe"
  },
  "Elige un grupo: cada rutina queda en sus días.": {
   "en": "Choose a group: each routine lands on its days.",
   "pt-BR": "Escolha um grupo: cada rotina fica nos seus dias.",
   "fr": "Choisissez un groupe : chaque routine se place sur ses jours."
  },
  "Todavía no tienes grupos de rutinas.": {
   "en": "You don't have routine groups yet.",
   "pt-BR": "Você ainda não tem grupos de rotinas.",
   "fr": "Vous n'avez pas encore de groupes de routines."
  },
  "días a la semana": {
   "en": "days a week",
   "pt-BR": "dias por semana",
   "fr": "jours par semaine"
  },
  "día a la semana": {
   "en": "day a week",
   "pt-BR": "dia por semana",
   "fr": "jour par semaine"
  },
  "Filtrar rutinas": {
   "en": "Filter routines",
   "pt-BR": "Filtrar rotinas",
   "fr": "Filtrer les routines"
  },
  "Variante": {
   "en": "Variant",
   "pt-BR": "Variante",
   "fr": "Variante"
  },
  "Etapa": {
   "en": "Stage",
   "pt-BR": "Etapa",
   "fr": "Étape"
  },
  "Quitar filtros": {
   "en": "Clear filters",
   "pt-BR": "Limpar filtros",
   "fr": "Effacer les filtres"
  },
  "Ninguna rutina coincide con el filtro.": {
   "en": "No routine matches the filter.",
   "pt-BR": "Nenhuma rotina corresponde ao filtro.",
   "fr": "Aucune routine ne correspond au filtre."
  },
  "Clasificación": {
   "en": "Classification",
   "pt-BR": "Classificação",
   "fr": "Classement"
  },
  "para filtrar tus rutinas": {
   "en": "to filter your routines",
   "pt-BR": "para filtrar suas rotinas",
   "fr": "pour filtrer vos routines"
  },
  "Otro…": {
   "en": "Other…",
   "pt-BR": "Outro…",
   "fr": "Autre…"
  },
  "Escribe el tipo": {
   "en": "Type the type",
   "pt-BR": "Escreva o tipo",
   "fr": "Saisissez le type"
  },
  "Escribe la variante": {
   "en": "Type the variant",
   "pt-BR": "Escreva a variante",
   "fr": "Saisissez la variante"
  },
  "Escribe la etapa": {
   "en": "Type the stage",
   "pt-BR": "Escreva a etapa",
   "fr": "Saisissez l'étape"
  },
  "Gimnasio": {
   "en": "Gym",
   "pt-BR": "Academia",
   "fr": "Salle"
  },
  "Casa": {
   "en": "Home",
   "pt-BR": "Casa",
   "fr": "Maison"
  },
  "Adaptación": {
   "en": "Adaptation",
   "pt-BR": "Adaptação",
   "fr": "Adaptation"
  },
  "Rutinas, grupos y planes que reutilizas con tus atletas": {
   "en": "Routines, groups and plans you reuse with your athletes",
   "pt-BR": "Rotinas, grupos e planos que você reutiliza com seus atletas",
   "fr": "Routines, groupes et plans que vous réutilisez avec vos athlètes"
  },
  "Reemplazado": {
   "en": "Replaced",
   "pt-BR": "Substituído",
   "fr": "Remplacé"
  },
  "No se hizo": {
   "en": "Not done",
   "pt-BR": "Não feito",
   "fr": "Pas fait"
  },
  "Hice otra": {
   "en": "I did another",
   "pt-BR": "Fiz outra",
   "fr": "J'en ai fait une autre"
  },
  "¿Qué rutina hiciste en su lugar?": {
   "en": "Which routine did you do instead?",
   "pt-BR": "Qual rotina você fez no lugar?",
   "fr": "Quelle routine avez-vous faite à la place ?"
  },
  "Listo: quedó como sustituta": {
   "en": "Done: saved as a substitute",
   "pt-BR": "Pronto: ficou como substituta",
   "fr": "C'est fait : enregistrée comme remplacement"
  },
  "¿Solo esta semana?": {
   "en": "Just this week?",
   "pt-BR": "Só esta semana?",
   "fr": "Seulement cette semaine ?"
  },
  "Solo esta semana": {
   "en": "Just this week",
   "pt-BR": "Só esta semana",
   "fr": "Seulement cette semaine"
  },
  "Se marca en amarillo. La próxima semana vuelve tu plan.": {
   "en": "It's marked in yellow. Next week your plan comes back.",
   "pt-BR": "Fica marcado em amarelo. Na próxima semana volta o seu plano.",
   "fr": "C'est marqué en jaune. La semaine prochaine, votre plan revient."
  },
  "Cambiar el plan": {
   "en": "Change the plan",
   "pt-BR": "Mudar o plano",
   "fr": "Modifier le plan"
  },
  "Todas las semanas.": {
   "en": "Every week.",
   "pt-BR": "Todas as semanas.",
   "fr": "Toutes les semaines."
  },
  "Todas las semanas y en tu grupo en uso.": {
   "en": "Every week and in the group in use.",
   "pt-BR": "Todas as semanas e no grupo em uso.",
   "fr": "Toutes les semaines et dans le groupe en cours."
  },
  "8 semanas": {
   "en": "8 weeks",
   "pt-BR": "8 semanas",
   "fr": "8 semaines"
  },
  "Hasta una fecha": {
   "en": "Until a date",
   "pt-BR": "Até uma data",
   "fr": "Jusqu'à une date"
  },
  "Último día": {
   "en": "Last day",
   "pt-BR": "Último dia",
   "fr": "Dernier jour"
  },
  "Después se quita sola de tu lista; tu historial se queda.": {
   "en": "After that it leaves your list on its own; your history stays.",
   "pt-BR": "Depois ela sai sozinha da sua lista; seu histórico fica.",
   "fr": "Ensuite elle quitte votre liste toute seule ; votre historique reste."
  },
  "Se queda en tu lista hasta que la borres.": {
   "en": "It stays in your list until you delete it.",
   "pt-BR": "Fica na sua lista até você apagar.",
   "fr": "Elle reste dans votre liste jusqu'à ce que vous la supprimiez."
  },
  "Elige una fecha de hoy en adelante.": {
   "en": "Choose a date from today onward.",
   "pt-BR": "Escolha uma data de hoje em diante.",
   "fr": "Choisissez une date à partir d'aujourd'hui."
  },
  "Último día hoy": {
   "en": "Last day today",
   "pt-BR": "Último dia hoje",
   "fr": "Dernier jour aujourd'hui"
  },
  "Último día mañana": {
   "en": "Last day tomorrow",
   "pt-BR": "Último dia amanhã",
   "fr": "Dernier jour demain"
  },
  "Le quedan": {
   "en": "Days left:",
   "pt-BR": "Restam",
   "fr": "Il reste"
  },
  "Hasta el": {
   "en": "Until",
   "pt-BR": "Até",
   "fr": "Jusqu'au"
  },
  "Terminó": {
   "en": "Ended:",
   "pt-BR": "Terminou",
   "fr": "Terminée :"
  },
  "Terminaron": {
   "en": "Ended:",
   "pt-BR": "Terminaram",
   "fr": "Terminées :"
  },
  "¿Cuánto tiempo la vas a usar?": {
   "en": "How long will you use it?",
   "pt-BR": "Por quanto tempo vai usar?",
   "fr": "Combien de temps allez-vous l'utiliser ?"
  },
  "toca un día para ver qué hiciste": {
   "en": "tap a day to see what you did",
   "pt-BR": "toque em um dia para ver o que fez",
   "fr": "touchez un jour pour voir ce que vous avez fait"
  },
  "Toca": {
   "en": "Scheduled",
   "pt-BR": "Previsto",
   "fr": "Prévu"
  },
  "Toca hoy": {
   "en": "Today's plan",
   "pt-BR": "Hoje é",
   "fr": "Prévu aujourd'hui"
  },
  "Tocaba": {
   "en": "Was scheduled",
   "pt-BR": "Estava previsto",
   "fr": "Était prévu"
  },
  "solo esta semana": {
   "en": "this week only",
   "pt-BR": "só esta semana",
   "fr": "cette semaine seulement"
  },
  "En tu plan": {
   "en": "In your plan",
   "pt-BR": "No seu plano",
   "fr": "Dans votre plan"
  },
  "La cubriste": {
   "en": "Covered with",
   "pt-BR": "Você cobriu com",
   "fr": "Remplacée par"
  },
  "Hiciste": {
   "en": "You did",
   "pt-BR": "Você fez",
   "fr": "Vous avez fait"
  },
  "Sesión marcada como hecha.": {
   "en": "Session marked as done.",
   "pt-BR": "Sessão marcada como feita.",
   "fr": "Séance marquée comme faite."
  },
  "No hay entrenamiento registrado este día.": {
   "en": "No workout logged this day.",
   "pt-BR": "Nenhum treino registrado neste dia.",
   "fr": "Aucun entraînement enregistré ce jour-là."
  },
  "Registrar lo que hice": {
   "en": "Log what I did",
   "pt-BR": "Registrar o que fiz",
   "fr": "Enregistrer ce que j'ai fait"
  },
  "Cambiar la rutina de este día": {
   "en": "Change this day's routine",
   "pt-BR": "Mudar a rotina deste dia",
   "fr": "Changer la routine de ce jour"
  },
  "No encontré ese usuario. Pídele que lo revise en Más → Cuenta.": {
   "en": "I couldn't find that username. Ask them to check it in More → Account.",
   "pt-BR": "Não encontrei esse usuário. Peça para conferir em Mais → Conta.",
   "fr": "Utilisateur introuvable. Demandez-lui de vérifier dans Plus → Compte."
  },
  "Esa cuenta ya se usó: quien la tiene puede cambiar su contraseña desde la app.": {
   "en": "That account has already been used: its owner can change the password in the app.",
   "pt-BR": "Essa conta já foi usada: quem a tem pode mudar a senha no app.",
   "fr": "Ce compte a déjà été utilisé : son titulaire peut changer le mot de passe dans l'app."
  },
  "No ha entrado": {
   "en": "Hasn't signed in",
   "pt-BR": "Não entrou",
   "fr": "Jamais connecté"
  },
  "Reenviar acceso": {
   "en": "Resend access",
   "pt-BR": "Reenviar acesso",
   "fr": "Renvoyer l'accès"
  },
  "Acceso nuevo": {
   "en": "New access",
   "pt-BR": "Novo acesso",
   "fr": "Nouvel accès"
  },
  "Generar contraseña nueva": {
   "en": "Generate new password",
   "pt-BR": "Gerar nova senha",
   "fr": "Générer un nouveau mot de passe"
  },
  "Se le pone una contraseña nueva a la cuenta de": {
   "en": "A new password will be set on the account of",
   "pt-BR": "Uma nova senha será definida na conta de",
   "fr": "Un nouveau mot de passe sera défini pour le compte de"
  },
  "y te doy el mensaje para mandársela. La anterior deja de servir.": {
   "en": "and I'll give you the message to send. The old one stops working.",
   "pt-BR": "e eu te dou a mensagem para enviar. A anterior deixa de funcionar.",
   "fr": "et je vous donne le message à envoyer. L'ancien ne fonctionnera plus."
  },
  "Escribe su usuario de Rutinal. La invitación le aparece al abrir la app y la acepta con un toque: así no se crean dos cuentas.": {
   "en": "Type their Rutinal username. The invitation shows up when they open the app and they accept with one tap, so no duplicate account is created.",
   "pt-BR": "Escreva o usuário dela no Rutinal. O convite aparece ao abrir o app e ela aceita com um toque: assim não se criam duas contas.",
   "fr": "Saisissez son nom d'utilisateur Rutinal. L'invitation apparaît à l'ouverture de l'app et s'accepte d'un geste : pas de compte en double."
  },
  "Su usuario": {
   "en": "Their username",
   "pt-BR": "Usuário",
   "fr": "Son nom d'utilisateur"
  },
  "Lo ve en Más → Cuenta. No es su nombre ni su correo.": {
   "en": "They can see it in More → Account. It's not their name or email.",
   "pt-BR": "Ela vê em Mais → Conta. Não é o nome nem o e-mail.",
   "fr": "Visible dans Plus → Compte. Ce n'est ni son nom ni son e-mail."
  },
  "No sé su usuario: darle un código": {
   "en": "I don't know the username: give a code",
   "pt-BR": "Não sei o usuário: dar um código",
   "fr": "Je ne connais pas son identifiant : donner un code"
  },
  "Enviar invitación": {
   "en": "Send invitation",
   "pt-BR": "Enviar convite",
   "fr": "Envoyer l'invitation"
  },
  "Ya es tu atleta": {
   "en": "Already your athlete",
   "pt-BR": "Já é seu atleta",
   "fr": "Déjà votre athlète"
  },
  "ya es tu atleta con esos servicios. Búscalo en tu lista.": {
   "en": "is already your athlete with those services. Find them in your list.",
   "pt-BR": "já é seu atleta com esses serviços. Procure na sua lista.",
   "fr": "est déjà votre athlète pour ces services. Cherchez dans votre liste."
  },
  "Te invité a Rutinal como tu especialista. Abre la app y toca «Aceptar y compartir».": {
   "en": "I invited you on Rutinal as your specialist. Open the app and tap “Accept and share”.",
   "pt-BR": "Convidei você no Rutinal como seu especialista. Abra o app e toque em «Aceitar e compartilhar».",
   "fr": "Je vous ai invité sur Rutinal en tant que spécialiste. Ouvrez l'app et touchez « Accepter et partager »."
  },
  "Si no te aparece, ve a Más → Especialistas y atletas y escribe este código:": {
   "en": "If it doesn't show up, go to More → Specialists and athletes and type this code:",
   "pt-BR": "Se não aparecer, vá em Mais → Especialistas e atletas e escreva este código:",
   "fr": "Si elle n'apparaît pas, allez dans Plus → Spécialistes et athlètes et saisissez ce code :"
  },
  "Invitación enviada": {
   "en": "Invitation sent",
   "pt-BR": "Convite enviado",
   "fr": "Invitation envoyée"
  },
  "Invitación para": {
   "en": "Invitation for",
   "pt-BR": "Convite para",
   "fr": "Invitation pour"
  },
  "Le aparece al abrir Rutinal. En cuanto acepte sale en tu lista y ya le puedes asignar rutinas.": {
   "en": "It shows up when they open Rutinal. Once accepted they appear in your list and you can assign routines.",
   "pt-BR": "Aparece ao abrir o Rutinal. Assim que aceitar, aparece na sua lista e você já pode atribuir rotinas.",
   "fr": "Elle apparaît à l'ouverture de Rutinal. Dès acceptation, la personne figure dans votre liste."
  },
  "Avisarle por WhatsApp": {
   "en": "Let them know on WhatsApp",
   "pt-BR": "Avisar por WhatsApp",
   "fr": "Prévenir sur WhatsApp"
  },
  "Si no le aparece, que escriba este código en Más → Especialistas y atletas:": {
   "en": "If it doesn't show up, have them type this code in More → Specialists and athletes:",
   "pt-BR": "Se não aparecer, peça para escrever este código em Mais → Especialistas e atletas:",
   "fr": "Si elle n'apparaît pas, saisir ce code dans Plus → Spécialistes et athlètes :"
  },
  "Vence en 14 días.": {
   "en": "Expires in 14 days.",
   "pt-BR": "Vence em 14 dias.",
   "fr": "Expire dans 14 jours."
  },
  "¿Esta persona ya usa Rutinal?": {
   "en": "Does this person already use Rutinal?",
   "pt-BR": "Essa pessoa já usa o Rutinal?",
   "fr": "Cette personne utilise-t-elle déjà Rutinal ?"
  },
  "Es nueva: crearle su cuenta": {
   "en": "New: create their account",
   "pt-BR": "É nova: criar a conta",
   "fr": "Nouvelle : créer son compte"
  },
  "Le das usuario y contraseña y queda como tu atleta de una vez": {
   "en": "You give them a username and password and they're your athlete right away",
   "pt-BR": "Você dá usuário e senha e já fica como seu atleta",
   "fr": "Vous lui donnez identifiant et mot de passe ; c'est votre athlète tout de suite"
  },
  "La invitas con su usuario; acepta desde su app": {
   "en": "Invite them by username; they accept in their app",
   "pt-BR": "Convide pelo usuário; ela aceita no app",
   "fr": "Invitez par identifiant ; acceptation dans son app"
  },
  "Si ya tiene cuenta, no le crees otra: lo que le asignes llegaría a una cuenta que no usa.": {
   "en": "If they already have an account, don't create another: what you assign would go to an account they don't use.",
   "pt-BR": "Se já tem conta, não crie outra: o que você atribuir iria para uma conta que ela não usa.",
   "fr": "S'il a déjà un compte, n'en créez pas un autre : vos attributions iraient sur un compte inutilisé."
  },
  "Prefiero darle un código": {
   "en": "I'd rather give a code",
   "pt-BR": "Prefiro dar um código",
   "fr": "Je préfère donner un code"
  },
  "Ya tiene cuenta: invitarla": {
   "en": "Already has an account: invite",
   "pt-BR": "Já tem conta: convidar",
   "fr": "A déjà un compte : inviter"
  },
  "Lo verá al entrar con este usuario.": {
   "en": "They'll see it when they sign in with this username.",
   "pt-BR": "Vai ver ao entrar com este usuário.",
   "fr": "Visible dès la connexion avec cet identifiant."
  },
  "Todavía no entra a su cuenta": {
   "en": "Hasn't signed in to their account yet",
   "pt-BR": "Ainda não entrou na conta",
   "fr": "Ne s'est pas encore connecté"
  },
  "todavía no entra a esta cuenta": {
   "en": "hasn't signed in to this account yet",
   "pt-BR": "ainda não entrou nesta conta",
   "fr": "ne s'est pas encore connecté à ce compte"
  },
  "Lo que le asignes aquí no lo verá hasta que entre con el usuario": {
   "en": "What you assign here won't be seen until they sign in with the username",
   "pt-BR": "O que você atribuir aqui não será visto até entrar com o usuário",
   "fr": "Vos attributions ne seront visibles qu'après connexion avec l'identifiant"
  },
  "Si ya usa Rutinal con otra cuenta, invita esa.": {
   "en": "If they already use Rutinal with another account, invite that one.",
   "pt-BR": "Se já usa o Rutinal com outra conta, convide essa.",
   "fr": "S'il utilise déjà Rutinal avec un autre compte, invitez celui-là."
  },
  "Usa otra cuenta": {
   "en": "Uses another account",
   "pt-BR": "Usa outra conta",
   "fr": "Utilise un autre compte"
  },
  "te invita para acompañarte como": {
   "en": "invites you, to support you as",
   "pt-BR": "convida você para te acompanhar como",
   "fr": "vous invite pour vous accompagner en tant que"
  },
  "Ojo:": {
   "en": "Heads up:",
   "pt-BR": "Atenção:",
   "fr": "Attention :"
  },
  "todavía no entra a su cuenta y no lo verá hasta que entre.": {
   "en": "hasn't signed in yet and won't see it until they do.",
   "pt-BR": "ainda não entrou na conta e não verá até entrar.",
   "fr": "ne s'est pas encore connecté et ne le verra pas avant."
  },
  "Poner rutina": {
   "en": "Assign routine",
   "pt-BR": "Passar rotina",
   "fr": "Attribuer une routine"
  },
  "Poner rutina a un atleta": {
   "en": "Assign a routine to an athlete",
   "pt-BR": "Passar rotina a um atleta",
   "fr": "Attribuer une routine à un athlète"
  },
  "Para quién": {
   "en": "For whom",
   "pt-BR": "Para quem",
   "fr": "Pour qui"
  },
  "Qué rutina": {
   "en": "Which routine",
   "pt-BR": "Qual rotina",
   "fr": "Quelle routine"
  },
  "Qué días": {
   "en": "Which days",
   "pt-BR": "Quais dias",
   "fr": "Quels jours"
  },
  "Aún no tienes atletas a los que puedas ponerles rutinas.": {
   "en": "You have no athletes you can assign routines to yet.",
   "pt-BR": "Você ainda não tem atletas para passar rotinas.",
   "fr": "Vous n'avez pas encore d'athlètes à qui attribuer des routines."
  },
  "¿A quién le pones la rutina?": {
   "en": "Who is the routine for?",
   "pt-BR": "Para quem é a rotina?",
   "fr": "Pour qui est la routine ?"
  },
  "Tu propio atleta": {
   "en": "Your own athlete",
   "pt-BR": "Seu próprio atleta",
   "fr": "Votre propre athlète"
  },
  "¿Qué rutina le pones a": {
   "en": "Which routine for",
   "pt-BR": "Qual rotina para",
   "fr": "Quelle routine pour"
  },
  "El archivo que ya tienes": {
   "en": "The file you already have",
   "pt-BR": "O arquivo que você já tem",
   "fr": "Le fichier que vous avez déjà"
  },
  "Crear nueva": {
   "en": "Create new",
   "pt-BR": "Criar nova",
   "fr": "Créer"
  },
  "Listas para usar": {
   "en": "Ready to use",
   "pt-BR": "Prontas para usar",
   "fr": "Prêtes à l'emploi"
  },
  "Tu biblioteca no tiene rutinas todavía. Importa un PDF o crea la primera aquí arriba.": {
   "en": "Your library has no routines yet. Import a PDF or create the first one above.",
   "pt-BR": "Sua biblioteca ainda não tem rotinas. Importe um PDF ou crie a primeira aqui em cima.",
   "fr": "Votre bibliothèque n'a pas encore de routines. Importez un PDF ou créez la première ci-dessus."
  },
  "Semanas completas": {
   "en": "Full weeks",
   "pt-BR": "Semanas completas",
   "fr": "Semaines complètes"
  },
  "Rutinas sueltas": {
   "en": "Single routines",
   "pt-BR": "Rotinas avulsas",
   "fr": "Routines isolées"
  },
  "semana completa": {
   "en": "full week",
   "pt-BR": "semana completa",
   "fr": "semaine complète"
  },
  "¿Qué día va cada rutina?": {
   "en": "Which day for each routine?",
   "pt-BR": "Qual dia para cada rotina?",
   "fr": "Quel jour pour chaque routine ?"
  },
  "Quitar las rutinas que ya le habías puesto": {
   "en": "Remove the routines you had already assigned",
   "pt-BR": "Tirar as rotinas que você já tinha passado",
   "fr": "Retirer les routines déjà attribuées"
  },
  "¿Qué días la hace?": {
   "en": "Which days?",
   "pt-BR": "Em quais dias?",
   "fr": "Quels jours ?"
  },
  "Le aparece esos días en su semana. Si ese día ya tenía una rutina tuya, esta la reemplaza. Sin días, el atleta decide cuándo hacerla.": {
   "en": "It shows on those days in their week. If that day already had one of your routines, this one replaces it. With no days, the athlete decides when.",
   "pt-BR": "Aparece nesses dias na semana. Se o dia já tinha uma rotina sua, esta substitui. Sem dias, o atleta decide quando.",
   "fr": "Elle apparaît ces jours-là. Si ce jour avait déjà une de vos routines, celle-ci la remplace. Sans jour, l'athlète décide."
  },
  "Poniendo…": {
   "en": "Assigning…",
   "pt-BR": "Passando…",
   "fr": "Attribution…"
  },
  "Poner a": {
   "en": "Assign to",
   "pt-BR": "Passar para",
   "fr": "Attribuer à"
  },
  "Te puse la rutina": {
   "en": "I assigned you the routine",
   "pt-BR": "Passei a rotina",
   "fr": "Je vous ai attribué la routine"
  },
  "Todavía no entra a su cuenta: no la verá hasta que entre con el usuario": {
   "en": "Hasn't signed in yet: they won't see it until they sign in with the username",
   "pt-BR": "Ainda não entrou: não verá até entrar com o usuário",
   "fr": "Pas encore connecté : invisible avant connexion avec l'identifiant"
  },
  "Ya está en tu modo Atleta": {
   "en": "It's already in your Athlete mode",
   "pt-BR": "Já está no seu modo Atleta",
   "fr": "Déjà dans votre mode Athlète"
  },
  "La ve al abrir la app y le llegó un aviso al chat": {
   "en": "They'll see it when they open the app, and got a chat notice",
   "pt-BR": "Vê ao abrir o app e recebeu um aviso no chat",
   "fr": "Visible à l'ouverture de l'app ; un message a été envoyé"
  },
  "Poner otra rutina": {
   "en": "Assign another routine",
   "pt-BR": "Passar outra rotina",
   "fr": "Attribuer une autre routine"
  },
  "Ver su semana": {
   "en": "See their week",
   "pt-BR": "Ver a semana",
   "fr": "Voir sa semaine"
  },
  "Cerrar": {
   "en": "Close",
   "pt-BR": "Fechar",
   "fr": "Fermer"
  },
  "Asignar dieta, metas u otra plantilla": {
   "en": "Assign diet, targets or another template",
   "pt-BR": "Atribuir dieta, metas ou outro modelo",
   "fr": "Attribuer régime, objectifs ou autre modèle"
  },
  "Asignar otra plantilla": {
   "en": "Assign another template",
   "pt-BR": "Atribuir outro modelo",
   "fr": "Attribuer un autre modèle"
  },
  "Sentado casi todo el día": {
   "en": "Sitting most of the day",
   "pt-BR": "Sentado quase o dia todo",
   "fr": "Assis presque toute la journée"
  },
  "Oficina, clases o manejar. Menos de 5 mil pasos": {
   "en": "Office, classes or driving. Under 5,000 steps",
   "pt-BR": "Escritório, aulas ou dirigir. Menos de 5 mil passos",
   "fr": "Bureau, cours ou conduite. Moins de 5 000 pas"
  },
  "De pie o caminando parte del día": {
   "en": "On your feet or walking part of the day",
   "pt-BR": "Em pé ou caminhando parte do dia",
   "fr": "Debout ou en marche une partie de la journée"
  },
  "Ventas, docencia, mandados. 5 a 8 mil pasos": {
   "en": "Retail, teaching, errands. 5,000–8,000 steps",
   "pt-BR": "Vendas, ensino, tarefas. 5 a 8 mil passos",
   "fr": "Vente, enseignement, courses. 5 000 à 8 000 pas"
  },
  "Caminas mucho": {
   "en": "You walk a lot",
   "pt-BR": "Caminha muito",
   "fr": "Vous marchez beaucoup"
  },
  "Mesero, enfermería, reparto a pie. 8 a 12 mil pasos": {
   "en": "Waiting tables, nursing, delivery on foot. 8,000–12,000 steps",
   "pt-BR": "Garçom, enfermagem, entregas a pé. 8 a 12 mil passos",
   "fr": "Service, soins, livraison à pied. 8 000 à 12 000 pas"
  },
  "Trabajo físico pesado": {
   "en": "Heavy physical work",
   "pt-BR": "Trabalho físico pesado",
   "fr": "Travail physique intense"
  },
  "Construcción, campo, carga. Más de 12 mil pasos": {
   "en": "Construction, farm work, loading. Over 12,000 steps",
   "pt-BR": "Construção, campo, carga. Mais de 12 mil passos",
   "fr": "Chantier, agriculture, manutention. Plus de 12 000 pas"
  },
  "Sin ejercicio planeado": {
   "en": "No planned exercise",
   "pt-BR": "Sem exercício planejado",
   "fr": "Pas d'exercice planifié"
  },
  "1 o 2 días": {
   "en": "1 or 2 days",
   "pt-BR": "1 ou 2 dias",
   "fr": "1 ou 2 jours"
  },
  "3 o 4 días": {
   "en": "3 or 4 days",
   "pt-BR": "3 ou 4 dias",
   "fr": "3 ou 4 jours"
  },
  "5 o 6 días": {
   "en": "5 or 6 days",
   "pt-BR": "5 ou 6 dias",
   "fr": "5 ou 6 jours"
  },
  "Por semana, sesiones de 45 a 75 min": {
   "en": "Per week, 45–75 min sessions",
   "pt-BR": "Por semana, sessões de 45 a 75 min",
   "fr": "Par semaine, séances de 45 à 75 min"
  },
  "Todos los días o doble sesión": {
   "en": "Every day or two-a-days",
   "pt-BR": "Todos os dias ou sessão dupla",
   "fr": "Tous les jours ou biquotidien"
  },
  "Deportista de alto volumen": {
   "en": "High-volume athlete",
   "pt-BR": "Atleta de alto volume",
   "fr": "Sportif à gros volume"
  },
  "Suave": {
   "en": "Gentle",
   "pt-BR": "Suave",
   "fr": "Doux"
  },
  "Déficit 10%. Más fácil de sostener": {
   "en": "10% deficit. Easier to sustain",
   "pt-BR": "Déficit de 10%. Mais fácil de manter",
   "fr": "Déficit de 10 %. Plus facile à tenir"
  },
  "Déficit 20%. El recomendado": {
   "en": "20% deficit. Recommended",
   "pt-BR": "Déficit de 20%. O recomendado",
   "fr": "Déficit de 20 %. Recommandé"
  },
  "Déficit 25%. Por pocas semanas": {
   "en": "25% deficit. For a few weeks only",
   "pt-BR": "Déficit de 25%. Por poucas semanas",
   "fr": "Déficit de 25 %. Quelques semaines seulement"
  },
  "Déficit de calorías con proteína alta": {
   "en": "Calorie deficit with high protein",
   "pt-BR": "Déficit calórico com proteína alta",
   "fr": "Déficit calorique, protéines élevées"
  },
  "Comes lo que gastas": {
   "en": "You eat what you burn",
   "pt-BR": "Você come o que gasta",
   "fr": "Vous mangez ce que vous dépensez"
  },
  "Superávit pequeño, casi sin grasa": {
   "en": "Small surplus, almost no fat gain",
   "pt-BR": "Superávit pequeno, quase sem gordura",
   "fr": "Petit surplus, presque sans gras"
  },
  "Superávit mayor; sube también algo de grasa": {
   "en": "Bigger surplus; some fat gain too",
   "pt-BR": "Superávit maior; sobe também um pouco de gordura",
   "fr": "Surplus plus grand ; un peu de gras aussi"
  },
  "Peso estable": {
   "en": "Stable weight",
   "pt-BR": "Peso estável",
   "fr": "Poids stable"
  },
  "Bajarías": {
   "en": "You'd lose",
   "pt-BR": "Você perderia",
   "fr": "Vous perdriez"
  },
  "Subirías": {
   "en": "You'd gain",
   "pt-BR": "Você ganharia",
   "fr": "Vous prendriez"
  },
  "En reposo": {
   "en": "At rest",
   "pt-BR": "Em repouso",
   "fr": "Au repos"
  },
  "Gasto diario": {
   "en": "Daily burn",
   "pt-BR": "Gasto diário",
   "fr": "Dépense quotidienne"
  },
  "con tus registros": {
   "en": "from your logs",
   "pt-BR": "com seus registros",
   "fr": "d'après vos données"
  },
  "Afinamos el cálculo": {
   "en": "We refined the calculation",
   "pt-BR": "Ajustamos o cálculo",
   "fr": "Calcul affiné"
  },
  "Usar el cálculo nuevo": {
   "en": "Use the new calculation",
   "pt-BR": "Usar o cálculo novo",
   "fr": "Utiliser le nouveau calcul"
  },
  "Revisa abajo «Tu día» y «Entrenas» para que quede exacto.": {
   "en": "Check “Your day” and “Training” below to make it exact.",
   "pt-BR": "Confira abaixo «Seu dia» e «Treina» para ficar exato.",
   "fr": "Vérifiez « Votre journée » et « Entraînement » ci-dessous."
  },
  "Tu gasto según tus registros": {
   "en": "Your burn according to your logs",
   "pt-BR": "Seu gasto segundo seus registros",
   "fr": "Votre dépense d'après vos données"
  },
  "Usar mi gasto real": {
   "en": "Use my real burn",
   "pt-BR": "Usar meu gasto real",
   "fr": "Utiliser ma dépense réelle"
  },
  "Volver a la fórmula": {
   "en": "Back to the formula",
   "pt-BR": "Voltar à fórmula",
   "fr": "Revenir à la formule"
  },
  "Lo calculé con tus registros de comida y peso.": {
   "en": "Calculated from your food and weight logs.",
   "pt-BR": "Calculei com seus registros de comida e peso.",
   "fr": "Calculé d'après vos repas et votre poids."
  },
  "(sin contar el ejercicio)": {
   "en": "(not counting exercise)",
   "pt-BR": "(sem contar o exercício)",
   "fr": "(hors exercice)"
  },
  "Entrenas": {
   "en": "Training",
   "pt-BR": "Treina",
   "fr": "Entraînement"
  },
  "Ritmo para bajar": {
   "en": "Pace",
   "pt-BR": "Ritmo para perder",
   "fr": "Rythme"
  },
  "Tus pasos de los últimos días:": {
   "en": "Your steps in recent days:",
   "pt-BR": "Seus passos dos últimos dias:",
   "fr": "Vos pas ces derniers jours :"
  },
  "en promedio": {
   "en": "on average",
   "pt-BR": "em média",
   "fr": "en moyenne"
  },
  "¿Cómo es tu día?": {
   "en": "What's your day like?",
   "pt-BR": "Como é o seu dia?",
   "fr": "Comment est votre journée ?"
  },
  "Sin contar el ejercicio: tu trabajo o escuela y lo que caminas. Es lo que más mueve tus calorías.": {
   "en": "Not counting exercise: your job or school and how much you walk. It's what moves your calories the most.",
   "pt-BR": "Sem contar o exercício: seu trabalho ou escola e o quanto caminha. É o que mais mexe nas calorias.",
   "fr": "Hors exercice : votre travail ou vos études et vos déplacements à pied. C'est ce qui pèse le plus."
  },
  "¿Cuántos días entrenas?": {
   "en": "How many days do you train?",
   "pt-BR": "Quantos dias você treina?",
   "fr": "Combien de jours vous entraînez-vous ?"
  },
  "Pesas, deporte o cardio planeado, en una semana normal. Si dudas entre dos, elige la menor.": {
   "en": "Weights, sport or planned cardio in a normal week. If unsure between two, pick the lower.",
   "pt-BR": "Musculação, esporte ou cardio planejado, em uma semana normal. Na dúvida entre duas, escolha a menor.",
   "fr": "Musculation, sport ou cardio planifié, sur une semaine normale. Entre deux, choisissez la plus basse."
  },
  "¿Qué tan rápido quieres bajar?": {
   "en": "How fast do you want to lose?",
   "pt-BR": "Com que rapidez quer perder?",
   "fr": "À quel rythme voulez-vous perdre ?"
  },
  "Más rápido no siempre es mejor: con un déficit grande se pierde más músculo y cuesta sostenerlo.": {
   "en": "Faster isn't always better: a big deficit costs more muscle and is hard to sustain.",
   "pt-BR": "Mais rápido nem sempre é melhor: com déficit grande perde-se mais músculo e é difícil manter.",
   "fr": "Plus vite n'est pas toujours mieux : un gros déficit coûte du muscle et tient mal."
  },
  "Según tus pasos de los últimos días": {
   "en": "Based on your recent steps",
   "pt-BR": "Segundo seus passos dos últimos dias",
   "fr": "D'après vos pas récents"
  },
  "te marqué la opción que te toca.": {
   "en": "I preselected the matching option.",
   "pt-BR": "marquei a opção que te corresponde.",
   "fr": "j'ai présélectionné l'option correspondante."
  },
  "Listo: tu meta usa el cálculo nuevo": {
   "en": "Done: your target uses the new calculation",
   "pt-BR": "Pronto: sua meta usa o cálculo novo",
   "fr": "C'est fait : votre objectif utilise le nouveau calcul"
  },
  "Culturismo": {
   "en": "Bodybuilding",
   "pt-BR": "Fisiculturismo",
   "fr": "Culturisme"
  },
  "Especialización": {
   "en": "Specialization",
   "pt-BR": "Especialização",
   "fr": "Spécialisation"
  },
  "Sin equipo": {
   "en": "No equipment",
   "pt-BR": "Sem equipamento",
   "fr": "Sans matériel"
  },
  "Solo Smith": {
   "en": "Smith only",
   "pt-BR": "Só Smith",
   "fr": "Smith seul"
  },
  "Solo barra": {
   "en": "Barbell only",
   "pt-BR": "Só barra",
   "fr": "Barre seule"
  },
  "Gym en casa": {
   "en": "Home gym",
   "pt-BR": "Academia em casa",
   "fr": "Salle à domicile"
  },
  "Kettlebells": {
   "en": "Kettlebells",
   "pt-BR": "Kettlebells",
   "fr": "Kettlebells"
  },
  "Máquinas": {
   "en": "Machines",
   "pt-BR": "Máquinas",
   "fr": "Machines"
  },
  "Poleas": {
   "en": "Cables",
   "pt-BR": "Polias",
   "fr": "Poulies"
  },
  "Solo máquina Smith": {
   "en": "Smith machine only",
   "pt-BR": "Só máquina Smith",
   "fr": "Machine Smith uniquement"
  },
  "Solo barra y discos": {
   "en": "Barbell and plates only",
   "pt-BR": "Só barra e anilhas",
   "fr": "Barre et disques uniquement"
  },
  "Gimnasio en casa: barra, mancuernas y dominadas": {
   "en": "Home gym: barbell, dumbbells and pull-up bar",
   "pt-BR": "Academia em casa: barra, halteres e barra fixa",
   "fr": "Salle à domicile : barre, haltères et barre de traction"
  },
  "Solo kettlebells": {
   "en": "Kettlebells only",
   "pt-BR": "Só kettlebells",
   "fr": "Kettlebells uniquement"
  },
  "Solo bandas elásticas": {
   "en": "Resistance bands only",
   "pt-BR": "Só elásticos",
   "fr": "Élastiques uniquement"
  },
  "Solo máquinas y poleas": {
   "en": "Machines and cables only",
   "pt-BR": "Só máquinas e polias",
   "fr": "Machines et poulies uniquement"
  },
  "Solo poleas": {
   "en": "Cables only",
   "pt-BR": "Só polias",
   "fr": "Poulies uniquement"
  },
  "rutinas listas. Elige con qué equipo cuentas y el tipo de entrenamiento; quedan en tus plantillas para asignarlas y puedes editar todo.": {
   "en": "ready-made routines. Choose the equipment you have and the type of training; they go to your templates to assign, and you can edit everything.",
   "pt-BR": "rotinas prontas. Escolha o equipamento que tem e o tipo de treino; ficam nos seus modelos para atribuir e você pode editar tudo.",
   "fr": "routines prêtes. Choisissez votre matériel et le type d'entraînement ; elles vont dans vos modèles et tout est modifiable."
  },
  "rutinas listas. Elige con qué equipo cuentas y el tipo de entrenamiento; quedan en Mis rutinas, programadas en tu semana y puedes editar todo.": {
   "en": "ready-made routines. Choose the equipment you have and the type of training; they go to My routines, scheduled in your week, and you can edit everything.",
   "pt-BR": "rotinas prontas. Escolha o equipamento que tem e o tipo de treino; ficam em Minhas rotinas, programadas na sua semana, e você pode editar tudo.",
   "fr": "routines prêtes. Choisissez votre matériel et le type d'entraînement ; elles vont dans Mes routines, planifiées dans votre semaine, et tout est modifiable."
  },
  "Avena con plátano y proteína": {
   "en": "Oatmeal with banana and protein",
   "pt-BR": "Aveia com banana e proteína",
   "fr": "Porridge à la banane et à la protéine"
  },
  "Avena con proteína vegetal y frutos rojos": {
   "en": "Oatmeal with plant protein and berries",
   "pt-BR": "Aveia com proteína vegetal e frutas vermelhas",
   "fr": "Porridge à la protéine végétale et aux fruits rouges"
  },
  "Avena fría con yogur griego y fresas": {
   "en": "Overnight oats with Greek yogurt and strawberries",
   "pt-BR": "Aveia adormecida com iogurte grego e morangos",
   "fr": "Porridge froid au yaourt grec et aux fraises"
  },
  "Omelette de claras con espinaca y panela": {
   "en": "Egg-white omelette with spinach and panela cheese",
   "pt-BR": "Omelete de claras com espinafre e queijo panela",
   "fr": "Omelette de blancs d'œufs aux épinards et au fromage panela"
  },
  "Huevos a la mexicana con frijoles": {
   "en": "Mexican-style scrambled eggs with beans",
   "pt-BR": "Ovos à mexicana com feijão",
   "fr": "Œufs à la mexicaine avec haricots"
  },
  "Huevos rancheros ligeros": {
   "en": "Light huevos rancheros",
   "pt-BR": "Huevos rancheros leves",
   "fr": "Huevos rancheros légers"
  },
  "Chilaquiles verdes horneados con pollo": {
   "en": "Baked green chilaquiles with chicken",
   "pt-BR": "Chilaquiles verdes assados com frango",
   "fr": "Chilaquiles verts au four avec poulet"
  },
  "Molletes con pavo y pico de gallo": {
   "en": "Molletes with turkey and pico de gallo",
   "pt-BR": "Molletes com peru e pico de gallo",
   "fr": "Molletes à la dinde et au pico de gallo"
  },
  "Hot cakes de avena y plátano": {
   "en": "Oat and banana pancakes",
   "pt-BR": "Panquecas de aveia e banana",
   "fr": "Pancakes à l'avoine et à la banane"
  },
  "Licuado de plátano, avena y proteína": {
   "en": "Banana, oat and protein smoothie",
   "pt-BR": "Vitamina de banana, aveia e proteína",
   "fr": "Smoothie banane, avoine et protéine"
  },
  "Yogur griego con fruta y granola": {
   "en": "Greek yogurt with fruit and granola",
   "pt-BR": "Iogurte grego com frutas e granola",
   "fr": "Yaourt grec aux fruits et au granola"
  },
  "Sándwich de huevo y pavo": {
   "en": "Egg and turkey sandwich",
   "pt-BR": "Sanduíche de ovo e peru",
   "fr": "Sandwich à l'œuf et à la dinde"
  },
  "Burrito de huevo con frijoles": {
   "en": "Egg and bean burrito",
   "pt-BR": "Burrito de ovo com feijão",
   "fr": "Burrito aux œufs et aux haricots"
  },
  "Tofu revuelto a la mexicana": {
   "en": "Mexican-style tofu scramble",
   "pt-BR": "Tofu mexido à mexicana",
   "fr": "Tofu brouillé à la mexicaine"
  },
  "Pan francés con yogur y fresas": {
   "en": "French toast with yogurt and strawberries",
   "pt-BR": "Rabanada com iogurte e morangos",
   "fr": "Pain perdu au yaourt et aux fraises"
  },
  "Machaca con huevo": {
   "en": "Machaca with eggs",
   "pt-BR": "Machaca com ovos",
   "fr": "Machaca aux œufs"
  },
  "Pan tostado con aguacate, huevo y cottage": {
   "en": "Avocado toast with egg and cottage cheese",
   "pt-BR": "Torrada com abacate, ovo e cottage",
   "fr": "Toast à l'avocat, œuf et cottage cheese"
  },
  "Pudín de chía con yogur y mango": {
   "en": "Chia pudding with yogurt and mango",
   "pt-BR": "Pudim de chia com iogurte e manga",
   "fr": "Pudding de chia au yaourt et à la mangue"
  },
  "Enfrijoladas con panela": {
   "en": "Enfrijoladas with panela cheese",
   "pt-BR": "Enfrijoladas com queijo panela",
   "fr": "Enfrijoladas au fromage panela"
  },
  "Quesadillas de panela con champiñones": {
   "en": "Panela cheese quesadillas with mushrooms",
   "pt-BR": "Quesadillas de queijo panela com cogumelos",
   "fr": "Quesadillas au fromage panela et aux champignons"
  },
  "Cottage con papaya, amaranto y nuez": {
   "en": "Cottage cheese with papaya, amaranth and walnuts",
   "pt-BR": "Cottage com mamão, amaranto e nozes",
   "fr": "Cottage cheese à la papaye, à l'amarante et aux noix"
  },
  "Claras con nopales": {
   "en": "Egg whites with nopales",
   "pt-BR": "Claras com nopales",
   "fr": "Blancs d'œufs aux nopales"
  },
  "Licuado vegano de avena, plátano y proteína": {
   "en": "Vegan oat, banana and protein smoothie",
   "pt-BR": "Vitamina vegana de aveia, banana e proteína",
   "fr": "Smoothie végan avoine, banane et protéine"
  },
  "Molletes de frijol con tofu": {
   "en": "Bean molletes with tofu",
   "pt-BR": "Molletes de feijão com tofu",
   "fr": "Molletes aux haricots et au tofu"
  },
  "Tacos de soya con nopales": {
   "en": "Soy tacos with nopales",
   "pt-BR": "Tacos de soja com nopales",
   "fr": "Tacos de soja aux nopales"
  },
  "Pudín de chía con leche de soya y mango": {
   "en": "Chia pudding with soy milk and mango",
   "pt-BR": "Pudim de chia com leite de soja e manga",
   "fr": "Pudding de chia au lait de soja et à la mangue"
  },
  "Pechuga a la plancha con arroz y brócoli": {
   "en": "Grilled chicken breast with rice and broccoli",
   "pt-BR": "Peito de frango grelhado com arroz e brócolis",
   "fr": "Blanc de poulet grillé avec riz et brocoli"
  },
  "Tostadas de tinga de pollo": {
   "en": "Chicken tinga tostadas",
   "pt-BR": "Tostadas de tinga de frango",
   "fr": "Tostadas de tinga de poulet"
  },
  "Fajitas de pollo con pimientos": {
   "en": "Chicken fajitas with peppers",
   "pt-BR": "Fajitas de frango com pimentões",
   "fr": "Fajitas de poulet aux poivrons"
  },
  "Bistec a la mexicana con arroz y frijoles": {
   "en": "Mexican-style steak with rice and beans",
   "pt-BR": "Bife à mexicana com arroz e feijão",
   "fr": "Steak à la mexicaine avec riz et haricots"
  },
  "Picadillo de res con papa y arroz": {
   "en": "Beef picadillo with potato and rice",
   "pt-BR": "Picadinho de carne com batata e arroz",
   "fr": "Picadillo de bœuf avec pomme de terre et riz"
  },
  "Salmón al horno con papa y espárragos": {
   "en": "Baked salmon with potato and asparagus",
   "pt-BR": "Salmão assado com batata e aspargos",
   "fr": "Saumon au four avec pomme de terre et asperges"
  },
  "Tacos de pescado a la plancha": {
   "en": "Grilled fish tacos",
   "pt-BR": "Tacos de peixe grelhado",
   "fr": "Tacos de poisson grillé"
  },
  "Ceviche de pescado con tostadas": {
   "en": "Fish ceviche with tostadas",
   "pt-BR": "Ceviche de peixe com tostadas",
   "fr": "Ceviche de poisson avec tostadas"
  },
  "Camarones al ajillo con arroz": {
   "en": "Garlic shrimp with rice",
   "pt-BR": "Camarões ao alho com arroz",
   "fr": "Crevettes à l'ail avec riz"
  },
  "Ensalada de atún con garbanzos": {
   "en": "Tuna salad with chickpeas",
   "pt-BR": "Salada de atum com grão-de-bico",
   "fr": "Salade de thon aux pois chiches"
  },
  "Tostadas de atún con aguacate": {
   "en": "Tuna tostadas with avocado",
   "pt-BR": "Tostadas de atum com abacate",
   "fr": "Tostadas de thon à l'avocat"
  },
  "Espagueti a la boloñesa": {
   "en": "Spaghetti bolognese",
   "pt-BR": "Espaguete à bolonhesa",
   "fr": "Spaghetti à la bolognaise"
  },
  "Pasta con pollo, espinaca y champiñones": {
   "en": "Pasta with chicken, spinach and mushrooms",
   "pt-BR": "Macarrão com frango, espinafre e cogumelos",
   "fr": "Pâtes au poulet, aux épinards et aux champignons"
  },
  "Bowl de pollo con arroz y frijoles": {
   "en": "Chicken bowl with rice and beans",
   "pt-BR": "Bowl de frango com arroz e feijão",
   "fr": "Bol de poulet avec riz et haricots"
  },
  "Arroz frito con pollo y verduras": {
   "en": "Fried rice with chicken and vegetables",
   "pt-BR": "Arroz frito com frango e legumes",
   "fr": "Riz sauté au poulet et aux légumes"
  },
  "Caldo de pollo con verduras y arroz": {
   "en": "Chicken soup with vegetables and rice",
   "pt-BR": "Caldo de frango com legumes e arroz",
   "fr": "Bouillon de poulet aux légumes et au riz"
  },
  "Enchiladas verdes con pollo": {
   "en": "Green enchiladas with chicken",
   "pt-BR": "Enchiladas verdes com frango",
   "fr": "Enchiladas vertes au poulet"
  },
  "Albóndigas en caldillo con arroz": {
   "en": "Meatballs in tomato broth with rice",
   "pt-BR": "Almôndegas em caldo de tomate com arroz",
   "fr": "Boulettes en bouillon de tomate avec riz"
  },
  "Hamburguesa casera con papa al horno": {
   "en": "Homemade burger with baked potato",
   "pt-BR": "Hambúrguer caseiro com batata assada",
   "fr": "Burger maison avec pomme de terre au four"
  },
  "Tacos de pavo molido": {
   "en": "Ground turkey tacos",
   "pt-BR": "Tacos de peru moído",
   "fr": "Tacos de dinde hachée"
  },
  "Lomo de cerdo en salsa verde con nopales": {
   "en": "Pork loin in green salsa with nopales",
   "pt-BR": "Lombo de porco em molho verde com nopales",
   "fr": "Filet de porc en sauce verte aux nopales"
  },
  "Arrachera con nopales y guacamole": {
   "en": "Skirt steak with nopales and guacamole",
   "pt-BR": "Fraldinha com nopales e guacamole",
   "fr": "Bavette aux nopales et au guacamole"
  },
  "Pollo al horno con camote y ejotes": {
   "en": "Baked chicken with sweet potato and green beans",
   "pt-BR": "Frango assado com batata-doce e vagens",
   "fr": "Poulet au four avec patate douce et haricots verts"
  },
  "Pollo teriyaki con arroz y verduras": {
   "en": "Teriyaki chicken with rice and vegetables",
   "pt-BR": "Frango teriyaki com arroz e legumes",
   "fr": "Poulet teriyaki avec riz et légumes"
  },
  "Bowl de atún fresco con arroz": {
   "en": "Fresh tuna bowl with rice",
   "pt-BR": "Bowl de atum fresco com arroz",
   "fr": "Bol de thon frais avec riz"
  },
  "Pechuga de pavo con puré de papa y ejotes": {
   "en": "Turkey breast with mashed potato and green beans",
   "pt-BR": "Peito de peru com purê de batata e vagens",
   "fr": "Blanc de dinde avec purée et haricots verts"
  },
  "Chili con carne": {
   "en": "Chili con carne",
   "pt-BR": "Chili com carne",
   "fr": "Chili con carne"
  },
  "Wrap de pollo con verduras": {
   "en": "Chicken wrap with vegetables",
   "pt-BR": "Wrap de frango com legumes",
   "fr": "Wrap au poulet et aux légumes"
  },
  "Ensalada de pollo con aguacate y elote": {
   "en": "Chicken salad with avocado and corn",
   "pt-BR": "Salada de frango com abacate e milho",
   "fr": "Salade de poulet à l'avocat et au maïs"
  },
  "Ensalada César con pollo": {
   "en": "Caesar salad with chicken",
   "pt-BR": "Salada Caesar com frango",
   "fr": "Salade César au poulet"
  },
  "Sincronizadas de pavo y panela": {
   "en": "Turkey and panela cheese sincronizadas",
   "pt-BR": "Sincronizadas de peru e queijo panela",
   "fr": "Sincronizadas à la dinde et au fromage panela"
  },
  "Sándwich de atún con manzana": {
   "en": "Tuna sandwich with apple",
   "pt-BR": "Sanduíche de atum com maçã",
   "fr": "Sandwich au thon avec pomme"
  },
  "Sopa de tortilla con pollo": {
   "en": "Tortilla soup with chicken",
   "pt-BR": "Sopa de tortilha com frango",
   "fr": "Soupe de tortilla au poulet"
  },
  "Tacos de bistec con nopales": {
   "en": "Steak tacos with nopales",
   "pt-BR": "Tacos de bife com nopales",
   "fr": "Tacos de steak aux nopales"
  },
  "Omelette de champiñones con ensalada": {
   "en": "Mushroom omelette with salad",
   "pt-BR": "Omelete de cogumelos com salada",
   "fr": "Omelette aux champignons avec salade"
  },
  "Pescado a la veracruzana con arroz": {
   "en": "Veracruz-style fish with rice",
   "pt-BR": "Peixe à veracruzana com arroz",
   "fr": "Poisson à la veracruzana avec riz"
  },
  "Calabacitas con elote, pollo y queso": {
   "en": "Zucchini with corn, chicken and cheese",
   "pt-BR": "Abobrinha com milho, frango e queijo",
   "fr": "Courgettes au maïs, poulet et fromage"
  },
  "Salpicón de res con tostadas": {
   "en": "Shredded beef salad with tostadas",
   "pt-BR": "Salpicão de carne com tostadas",
   "fr": "Salpicón de bœuf avec tostadas"
  },
  "Lentejas guisadas con verduras y arroz": {
   "en": "Stewed lentils with vegetables and rice",
   "pt-BR": "Lentilhas refogadas com legumes e arroz",
   "fr": "Lentilles mijotées aux légumes et au riz"
  },
  "Tacos de soya al pastor": {
   "en": "Soy al pastor tacos",
   "pt-BR": "Tacos de soja al pastor",
   "fr": "Tacos de soja al pastor"
  },
  "Tofu salteado con verduras y arroz": {
   "en": "Stir-fried tofu with vegetables and rice",
   "pt-BR": "Tofu salteado com legumes e arroz",
   "fr": "Tofu sauté aux légumes et au riz"
  },
  "Curry de garbanzos con arroz": {
   "en": "Chickpea curry with rice",
   "pt-BR": "Curry de grão-de-bico com arroz",
   "fr": "Curry de pois chiches avec riz"
  },
  "Bowl de quinoa, frijoles y edamame": {
   "en": "Quinoa, bean and edamame bowl",
   "pt-BR": "Bowl de quinoa, feijão e edamame",
   "fr": "Bol de quinoa, haricots et edamame"
  },
  "Tempeh a la plancha con camote y brócoli": {
   "en": "Grilled tempeh with sweet potato and broccoli",
   "pt-BR": "Tempeh grelhado com batata-doce e brócolis",
   "fr": "Tempeh grillé avec patate douce et brocoli"
  },
  "Fajitas de seitán": {
   "en": "Seitan fajitas",
   "pt-BR": "Fajitas de seitan",
   "fr": "Fajitas de seitan"
  },
  "Enchiladas verdes de panela": {
   "en": "Green enchiladas with panela cheese",
   "pt-BR": "Enchiladas verdes de queijo panela",
   "fr": "Enchiladas vertes au fromage panela"
  },
  "Chili de frijol y soya": {
   "en": "Bean and soy chili",
   "pt-BR": "Chili de feijão e soja",
   "fr": "Chili aux haricots et au soja"
  },
  "Pasta con lentejas y jitomate": {
   "en": "Pasta with lentils and tomato",
   "pt-BR": "Macarrão com lentilhas e tomate",
   "fr": "Pâtes aux lentilles et à la tomate"
  },
  "Rajas con elote y panela": {
   "en": "Poblano strips with corn and panela cheese",
   "pt-BR": "Rajas com milho e queijo panela",
   "fr": "Rajas au maïs et au fromage panela"
  },
  "Ensalada griega con garbanzos y huevo": {
   "en": "Greek salad with chickpeas and egg",
   "pt-BR": "Salada grega com grão-de-bico e ovo",
   "fr": "Salade grecque aux pois chiches et à l'œuf"
  },
  "Yogur griego con fresas y nuez": {
   "en": "Greek yogurt with strawberries and walnuts",
   "pt-BR": "Iogurte grego com morangos e nozes",
   "fr": "Yaourt grec aux fraises et aux noix"
  },
  "Licuado de proteína con plátano": {
   "en": "Protein smoothie with banana",
   "pt-BR": "Vitamina de proteína com banana",
   "fr": "Smoothie protéiné à la banane"
  },
  "Licuado vegano de proteína y frutos rojos": {
   "en": "Vegan protein and berry smoothie",
   "pt-BR": "Vitamina vegana de proteína e frutas vermelhas",
   "fr": "Smoothie végan protéine et fruits rouges"
  },
  "Edamame con mandarina": {
   "en": "Edamame with mandarin",
   "pt-BR": "Edamame com tangerina",
   "fr": "Edamame et mandarine"
  },
  "Hummus con verduras y pan pita": {
   "en": "Hummus with vegetables and pita bread",
   "pt-BR": "Homus com legumes e pão pita",
   "fr": "Houmous avec légumes et pain pita"
  },
  "Cottage con piña y almendras": {
   "en": "Cottage cheese with pineapple and almonds",
   "pt-BR": "Cottage com abacaxi e amêndoas",
   "fr": "Cottage cheese à l'ananas et aux amandes"
  },
  "Medio sándwich de pavo y panela": {
   "en": "Half turkey and panela cheese sandwich",
   "pt-BR": "Meio sanduíche de peru e queijo panela",
   "fr": "Demi-sandwich à la dinde et au fromage panela"
  },
  "Atún con galletas saladas": {
   "en": "Tuna with crackers",
   "pt-BR": "Atum com bolachas salgadas",
   "fr": "Thon avec crackers"
  },
  "Huevos cocidos con manzana": {
   "en": "Boiled eggs with apple",
   "pt-BR": "Ovos cozidos com maçã",
   "fr": "Œufs durs avec pomme"
  },
  "Jícama y pepino con cacahuates": {
   "en": "Jicama and cucumber with peanuts",
   "pt-BR": "Jicama e pepino com amendoins",
   "fr": "Jicama et concombre aux cacahuètes"
  },
  "Quesadilla de panela": {
   "en": "Panela cheese quesadilla",
   "pt-BR": "Quesadilla de queijo panela",
   "fr": "Quesadilla au fromage panela"
  },
  "Yogur de soya con proteína, amaranto y fresas": {
   "en": "Soy yogurt with protein, amaranth and strawberries",
   "pt-BR": "Iogurte de soja com proteína, amaranto e morangos",
   "fr": "Yaourt de soja avec protéine, amarante et fraises"
  },
  "Rollitos de pavo con queso y uvas": {
   "en": "Turkey roll-ups with cheese and grapes",
   "pt-BR": "Rolinhos de peru com queijo e uvas",
   "fr": "Roulés de dinde au fromage et aux raisins"
  },
  "Cuece la avena con la leche a fuego bajo 5 minutos, sin dejar de mover.": {
   "en": "Cook the oats with the milk over low heat for 5 minutes, stirring constantly.",
   "pt-BR": "Cozinhe a aveia com o leite em fogo baixo por 5 minutos, mexendo sempre.",
   "fr": "Faites cuire les flocons d'avoine avec le lait à feu doux 5 minutes, sans cesser de remuer."
  },
  "Retira del fuego y mezcla la proteína.": {
   "en": "Remove from the heat and stir in the protein.",
   "pt-BR": "Retire do fogo e misture a proteína.",
   "fr": "Retirez du feu et incorporez la protéine."
  },
  "Sirve con el plátano en rodajas y la crema de cacahuate.": {
   "en": "Serve with the sliced banana and the peanut butter.",
   "pt-BR": "Sirva com a banana em rodelas e a pasta de amendoim.",
   "fr": "Servez avec la banane en rondelles et le beurre de cacahuète."
  },
  "Cuece la avena con la leche de soya a fuego bajo 5 minutos.": {
   "en": "Cook the oats with the soy milk over low heat for 5 minutes.",
   "pt-BR": "Cozinhe a aveia com o leite de soja em fogo baixo por 5 minutos.",
   "fr": "Faites cuire les flocons d'avoine avec le lait de soja à feu doux 5 minutes."
  },
  "Sirve con los frutos rojos y las almendras picadas.": {
   "en": "Serve with the berries and the chopped almonds.",
   "pt-BR": "Sirva com as frutas vermelhas e as amêndoas picadas.",
   "fr": "Servez avec les fruits rouges et les amandes hachées."
  },
  "Mezcla la avena, el yogur, la leche y la chía en un frasco.": {
   "en": "Mix the oats, yogurt, milk and chia in a jar.",
   "pt-BR": "Misture a aveia, o iogurte, o leite e a chia em um pote.",
   "fr": "Mélangez l'avoine, le yaourt, le lait et le chia dans un bocal."
  },
  "Refrigera toda la noche, o al menos 4 horas.": {
   "en": "Refrigerate overnight, or at least 4 hours.",
   "pt-BR": "Leve à geladeira durante a noite, ou pelo menos 4 horas.",
   "fr": "Réfrigérez toute la nuit, ou au moins 4 heures."
  },
  "Sirve con las fresas y la miel.": {
   "en": "Serve with the strawberries and the honey.",
   "pt-BR": "Sirva com os morangos e o mel.",
   "fr": "Servez avec les fraises et le miel."
  },
  "Bate los huevos con las claras y una pizca de sal.": {
   "en": "Beat the eggs with the egg whites and a pinch of salt.",
   "pt-BR": "Bata os ovos com as claras e uma pitada de sal.",
   "fr": "Battez les œufs avec les blancs et une pincée de sel."
  },
  "Saltea la espinaca con el aceite, vierte el huevo y cocina a fuego medio.": {
   "en": "Sauté the spinach with the oil, pour in the egg and cook over medium heat.",
   "pt-BR": "Refogue o espinafre com o azeite, despeje o ovo e cozinhe em fogo médio.",
   "fr": "Faites revenir les épinards avec l'huile, versez l'œuf et faites cuire à feu moyen."
  },
  "Agrega el queso, dobla el omelette y sirve con el pan tostado.": {
   "en": "Add the cheese, fold the omelette and serve with the toast.",
   "pt-BR": "Adicione o queijo, dobre a omelete e sirva com o pão tostado.",
   "fr": "Ajoutez le fromage, pliez l'omelette et servez avec le pain grillé."
  },
  "Sofríe la cebolla, el chile y el jitomate picados con el aceite.": {
   "en": "Sauté the chopped onion, chili and tomato with the oil.",
   "pt-BR": "Refogue a cebola, a pimenta e o tomate picados com o óleo.",
   "fr": "Faites revenir l'oignon, le piment et la tomate hachés avec l'huile."
  },
  "Agrega los huevos y las claras; revuelve hasta que cuajen.": {
   "en": "Add the eggs and egg whites; stir until set.",
   "pt-BR": "Adicione os ovos e as claras; mexa até firmarem.",
   "fr": "Ajoutez les œufs et les blancs ; remuez jusqu'à ce qu'ils prennent."
  },
  "Sirve con los frijoles y las tortillas calientes.": {
   "en": "Serve with the beans and warm tortillas.",
   "pt-BR": "Sirva com o feijão e as tortilhas quentes.",
   "fr": "Servez avec les haricots et les tortillas chaudes."
  },
  "Calienta las tortillas en un comal y la salsa en una olla pequeña.": {
   "en": "Warm the tortillas on a griddle and the salsa in a small pot.",
   "pt-BR": "Aqueça as tortilhas em uma chapa e o molho em uma panela pequena.",
   "fr": "Réchauffez les tortillas sur une plaque et la sauce dans une petite casserole."
  },
  "Cocina los huevos y las claras en un sartén antiadherente.": {
   "en": "Cook the eggs and egg whites in a non-stick pan.",
   "pt-BR": "Cozinhe os ovos e as claras em uma frigideira antiaderente.",
   "fr": "Faites cuire les œufs et les blancs dans une poêle antiadhésive."
  },
  "Monta los huevos sobre las tortillas, baña con la salsa y acompaña con frijoles, queso y aguacate.": {
   "en": "Place the eggs on the tortillas, cover with the salsa and serve with beans, cheese and avocado.",
   "pt-BR": "Coloque os ovos sobre as tortilhas, cubra com o molho e acompanhe com feijão, queijo e abacate.",
   "fr": "Posez les œufs sur les tortillas, nappez de sauce et accompagnez de haricots, de fromage et d'avocat."
  },
  "Calienta la salsa verde y rompe las tostadas en trozos.": {
   "en": "Heat the green salsa and break the tostadas into pieces.",
   "pt-BR": "Aqueça o molho verde e quebre as tostadas em pedaços.",
   "fr": "Réchauffez la sauce verte et cassez les tostadas en morceaux."
  },
  "Mezcla las tostadas con la salsa justo antes de servir, para que no se ablanden.": {
   "en": "Mix the tostadas with the salsa just before serving so they don't go soft.",
   "pt-BR": "Misture as tostadas com o molho pouco antes de servir, para não amolecerem.",
   "fr": "Mélangez les tostadas avec la sauce juste avant de servir pour qu'elles ne ramollissent pas."
  },
  "Sirve con el pollo deshebrado, el queso, la crema, la cebolla y los frijoles.": {
   "en": "Serve with the shredded chicken, cheese, cream, onion and beans.",
   "pt-BR": "Sirva com o frango desfiado, o queijo, o creme, a cebola e o feijão.",
   "fr": "Servez avec le poulet effiloché, le fromage, la crème, l'oignon et les haricots."
  },
  "Abre el bolillo, unta los frijoles y cubre con el jamón y el queso.": {
   "en": "Split the roll, spread the beans and top with the ham and cheese.",
   "pt-BR": "Abra o pão, passe o feijão e cubra com o presunto e o queijo.",
   "fr": "Ouvrez le petit pain, tartinez les haricots et couvrez de jambon et de fromage."
  },
  "Hornea o gratina 5 minutos, hasta que el queso se dore.": {
   "en": "Bake or broil for 5 minutes, until the cheese browns.",
   "pt-BR": "Asse ou gratine por 5 minutos, até o queijo dourar.",
   "fr": "Enfournez ou gratinez 5 minutes, jusqu'à ce que le fromage dore."
  },
  "Sirve con el jitomate, la cebolla y el cilantro picados, y el aguacate.": {
   "en": "Serve with the chopped tomato, onion and cilantro, and the avocado.",
   "pt-BR": "Sirva com o tomate, a cebola e o coentro picados, e o abacate.",
   "fr": "Servez avec la tomate, l'oignon et la coriandre hachés, et l'avocat."
  },
  "Licúa la avena, el plátano, el huevo y las claras hasta tener una mezcla tersa.": {
   "en": "Blend the oats, banana, egg and egg whites until smooth.",
   "pt-BR": "Bata a aveia, a banana, o ovo e as claras até ficar homogêneo.",
   "fr": "Mixez l'avoine, la banane, l'œuf et les blancs jusqu'à obtenir une pâte lisse."
  },
  "Cocina porciones pequeñas en un sartén antiadherente, 2 minutos por lado.": {
   "en": "Cook small portions in a non-stick pan, 2 minutes per side.",
   "pt-BR": "Cozinhe porções pequenas em frigideira antiaderente, 2 minutos de cada lado.",
   "fr": "Faites cuire de petites portions dans une poêle antiadhésive, 2 minutes par face."
  },
  "Sirve con el yogur griego y la miel.": {
   "en": "Serve with the Greek yogurt and the honey.",
   "pt-BR": "Sirva com o iogurte grego e o mel.",
   "fr": "Servez avec le yaourt grec et le miel."
  },
  "Pon todos los ingredientes en la licuadora con hielo.": {
   "en": "Put all the ingredients in the blender with ice.",
   "pt-BR": "Coloque todos os ingredientes no liquidificador com gelo.",
   "fr": "Mettez tous les ingrédients dans le blender avec de la glace."
  },
  "Licúa 30 segundos y sirve de inmediato.": {
   "en": "Blend for 30 seconds and serve right away.",
   "pt-BR": "Bata por 30 segundos e sirva na hora.",
   "fr": "Mixez 30 secondes et servez aussitôt."
  },
  "Sirve el yogur en un tazón.": {
   "en": "Serve the yogurt in a bowl.",
   "pt-BR": "Sirva o iogurte em uma tigela.",
   "fr": "Servez le yaourt dans un bol."
  },
  "Agrega la fruta picada, la granola, las nueces y la miel.": {
   "en": "Add the chopped fruit, granola, walnuts and honey.",
   "pt-BR": "Adicione a fruta picada, a granola, as nozes e o mel.",
   "fr": "Ajoutez les fruits coupés, le granola, les noix et le miel."
  },
  "Cocina el huevo y las claras en un sartén antiadherente.": {
   "en": "Cook the egg and egg whites in a non-stick pan.",
   "pt-BR": "Cozinhe o ovo e as claras em uma frigideira antiaderente.",
   "fr": "Faites cuire l'œuf et les blancs dans une poêle antiadhésive."
  },
  "Tuesta el pan y unta el aguacate.": {
   "en": "Toast the bread and spread the avocado.",
   "pt-BR": "Toste o pão e passe o abacate.",
   "fr": "Grillez le pain et tartinez l'avocat."
  },
  "Arma el sándwich con el huevo, el jamón, el jitomate y la espinaca.": {
   "en": "Build the sandwich with the egg, ham, tomato and spinach.",
   "pt-BR": "Monte o sanduíche com o ovo, o presunto, o tomate e o espinafre.",
   "fr": "Montez le sandwich avec l'œuf, le jambon, la tomate et les épinards."
  },
  "Revuelve los huevos y las claras en un sartén hasta que cuajen.": {
   "en": "Scramble the eggs and egg whites in a pan until set.",
   "pt-BR": "Mexa os ovos e as claras em uma frigideira até firmarem.",
   "fr": "Brouillez les œufs et les blancs dans une poêle jusqu'à ce qu'ils prennent."
  },
  "Calienta las tortillas y los frijoles.": {
   "en": "Warm the tortillas and the beans.",
   "pt-BR": "Aqueça as tortilhas e o feijão.",
   "fr": "Réchauffez les tortillas et les haricots."
  },
  "Rellena las tortillas con el huevo, los frijoles, el queso y la salsa; enrolla.": {
   "en": "Fill the tortillas with the egg, beans, cheese and salsa; roll up.",
   "pt-BR": "Recheie as tortilhas com o ovo, o feijão, o queijo e o molho; enrole.",
   "fr": "Garnissez les tortillas d'œuf, de haricots, de fromage et de sauce ; roulez."
  },
  "Desmorona el tofu con un tenedor.": {
   "en": "Crumble the tofu with a fork.",
   "pt-BR": "Esfarele o tofu com um garfo.",
   "fr": "Émiettez le tofu à la fourchette."
  },
  "Sofríe la cebolla, el chile y el jitomate con el aceite; agrega el tofu y cocina 5 minutos.": {
   "en": "Sauté the onion, chili and tomato with the oil; add the tofu and cook for 5 minutes.",
   "pt-BR": "Refogue a cebola, a pimenta e o tomate com o azeite; adicione o tofu e cozinhe por 5 minutos.",
   "fr": "Faites revenir l'oignon, le piment et la tomate avec l'huile ; ajoutez le tofu et faites cuire 5 minutes."
  },
  "Sirve con los frijoles, las tortillas y el aguacate.": {
   "en": "Serve with the beans, tortillas and avocado.",
   "pt-BR": "Sirva com o feijão, as tortilhas e o abacate.",
   "fr": "Servez avec les haricots, les tortillas et l'avocat."
  },
  "Bate el huevo, las claras y la leche; remoja el pan en la mezcla.": {
   "en": "Beat the egg, egg whites and milk; soak the bread in the mixture.",
   "pt-BR": "Bata o ovo, as claras e o leite; mergulhe o pão na mistura.",
   "fr": "Battez l'œuf, les blancs et le lait ; trempez le pain dans le mélange."
  },
  "Dora el pan en un sartén antiadherente, 2 minutos por lado.": {
   "en": "Brown the bread in a non-stick pan, 2 minutes per side.",
   "pt-BR": "Doure o pão em frigideira antiaderente, 2 minutos de cada lado.",
   "fr": "Faites dorer le pain dans une poêle antiadhésive, 2 minutes par face."
  },
  "Sirve con el yogur griego, las fresas y la miel.": {
   "en": "Serve with the Greek yogurt, strawberries and honey.",
   "pt-BR": "Sirva com o iogurte grego, os morangos e o mel.",
   "fr": "Servez avec le yaourt grec, les fraises et le miel."
  },
  "Sofríe la cebolla y el jitomate picados; agrega la machaca y cocina 2 minutos.": {
   "en": "Sauté the chopped onion and tomato; add the dried beef and cook for 2 minutes.",
   "pt-BR": "Refogue a cebola e o tomate picados; adicione a carne seca e cozinhe por 2 minutos.",
   "fr": "Faites revenir l'oignon et la tomate hachés ; ajoutez la viande séchée et faites cuire 2 minutes."
  },
  "Tuesta el pan y unta el aguacate machacado con sal y limón.": {
   "en": "Toast the bread and spread the avocado mashed with salt and lime.",
   "pt-BR": "Toste o pão e passe o abacate amassado com sal e limão.",
   "fr": "Grillez le pain et tartinez l'avocat écrasé avec du sel et du citron vert."
  },
  "Cocina los huevos a tu gusto y ponlos encima.": {
   "en": "Cook the eggs to your liking and place them on top.",
   "pt-BR": "Cozinhe os ovos a gosto e coloque por cima.",
   "fr": "Faites cuire les œufs à votre goût et posez-les dessus."
  },
  "Acompaña con el queso cottage y el jitomate en rebanadas.": {
   "en": "Serve with the cottage cheese and the sliced tomato.",
   "pt-BR": "Acompanhe com o queijo cottage e o tomate em fatias.",
   "fr": "Accompagnez de cottage cheese et de tomate en tranches."
  },
  "Mezcla la chía con la leche de soya y la avena; refrigera toda la noche.": {
   "en": "Mix the chia with the soy milk and oats; refrigerate overnight.",
   "pt-BR": "Misture a chia com o leite de soja e a aveia; leve à geladeira durante a noite.",
   "fr": "Mélangez le chia avec le lait de soja et l'avoine ; réfrigérez toute la nuit."
  },
  "Sirve con el yogur griego y el mango en cubos.": {
   "en": "Serve with the Greek yogurt and the diced mango.",
   "pt-BR": "Sirva com o iogurte grego e a manga em cubos.",
   "fr": "Servez avec le yaourt grec et la mangue en dés."
  },
  "Licúa los frijoles con un poco de su caldo hasta tener una salsa espesa y caliéntala.": {
   "en": "Blend the beans with a little of their broth into a thick sauce and heat it.",
   "pt-BR": "Bata o feijão com um pouco do caldo até obter um molho grosso e aqueça.",
   "fr": "Mixez les haricots avec un peu de leur bouillon pour obtenir une sauce épaisse et réchauffez-la."
  },
  "Pasa las tortillas calientes por la salsa, rellénalas con queso y dóblalas.": {
   "en": "Dip the warm tortillas in the sauce, fill them with cheese and fold.",
   "pt-BR": "Passe as tortilhas quentes no molho, recheie com queijo e dobre.",
   "fr": "Passez les tortillas chaudes dans la sauce, garnissez-les de fromage et pliez-les."
  },
  "Sirve con la crema, la cebolla y la lechuga.": {
   "en": "Serve with the cream, onion and lettuce.",
   "pt-BR": "Sirva com o creme, a cebola e a alface.",
   "fr": "Servez avec la crème, l'oignon et la laitue."
  },
  "Saltea los champiñones rebanados en un sartén caliente.": {
   "en": "Sauté the sliced mushrooms in a hot pan.",
   "pt-BR": "Salteie os cogumelos fatiados em uma frigideira quente.",
   "fr": "Faites sauter les champignons émincés dans une poêle chaude."
  },
  "Rellena las tortillas con el queso y los champiñones; dóralas en el comal.": {
   "en": "Fill the tortillas with the cheese and mushrooms; brown them on the griddle.",
   "pt-BR": "Recheie as tortilhas com o queijo e os cogumelos; doure na chapa.",
   "fr": "Garnissez les tortillas de fromage et de champignons ; faites-les dorer sur la plaque."
  },
  "Sirve con la salsa, el aguacate y los frijoles.": {
   "en": "Serve with the salsa, avocado and beans.",
   "pt-BR": "Sirva com o molho, o abacate e o feijão.",
   "fr": "Servez avec la sauce, l'avocat et les haricots."
  },
  "Sirve el queso cottage con la papaya en cubos.": {
   "en": "Serve the cottage cheese with the diced papaya.",
   "pt-BR": "Sirva o queijo cottage com o mamão em cubos.",
   "fr": "Servez le cottage cheese avec la papaye en dés."
  },
  "Agrega el amaranto, las nueces y la miel.": {
   "en": "Add the amaranth, walnuts and honey.",
   "pt-BR": "Adicione o amaranto, as nozes e o mel.",
   "fr": "Ajoutez l'amarante, les noix et le miel."
  },
  "Cuece los nopales en tiras 8 minutos y escúrrelos.": {
   "en": "Boil the cactus strips for 8 minutes and drain.",
   "pt-BR": "Cozinhe o nopal em tiras por 8 minutos e escorra.",
   "fr": "Faites cuire les lanières de nopal 8 minutes et égouttez."
  },
  "Sofríe la cebolla y el jitomate, agrega los nopales, el huevo y las claras; revuelve hasta que cuajen.": {
   "en": "Sauté the onion and tomato, add the cactus, egg and egg whites; stir until set.",
   "pt-BR": "Refogue a cebola e o tomate, adicione o nopal, o ovo e as claras; mexa até firmarem.",
   "fr": "Faites revenir l'oignon et la tomate, ajoutez le nopal, l'œuf et les blancs ; remuez jusqu'à ce qu'ils prennent."
  },
  "Dora el tofu en láminas en un sartén con sal y pimienta.": {
   "en": "Brown the sliced tofu in a pan with salt and pepper.",
   "pt-BR": "Doure o tofu em fatias em uma frigideira com sal e pimenta.",
   "fr": "Faites dorer le tofu en tranches dans une poêle avec du sel et du poivre."
  },
  "Abre el bolillo, unta los frijoles, pon el tofu encima y hornea 5 minutos.": {
   "en": "Split the roll, spread the beans, top with the tofu and bake for 5 minutes.",
   "pt-BR": "Abra o pão, passe o feijão, coloque o tofu por cima e asse por 5 minutos.",
   "fr": "Ouvrez le petit pain, tartinez les haricots, posez le tofu dessus et enfournez 5 minutes."
  },
  "Sofríe la cebolla y el jitomate picados con el aceite; agrega la soya y dórala.": {
   "en": "Sauté the chopped onion and tomato with the oil; add the soy and brown it.",
   "pt-BR": "Refogue a cebola e o tomate picados com o óleo; adicione a soja e doure.",
   "fr": "Faites revenir l'oignon et la tomate hachés avec l'huile ; ajoutez le soja et faites-le dorer."
  },
  "Agrega los nopales cocidos en tiras y cocina 3 minutos.": {
   "en": "Add the cooked cactus strips and cook for 3 minutes.",
   "pt-BR": "Adicione o nopal cozido em tiras e cozinhe por 3 minutos.",
   "fr": "Ajoutez les lanières de nopal cuites et faites cuire 3 minutes."
  },
  "Arma los tacos con el aguacate y la salsa.": {
   "en": "Build the tacos with the avocado and salsa.",
   "pt-BR": "Monte os tacos com o abacate e o molho.",
   "fr": "Montez les tacos avec l'avocat et la sauce."
  },
  "Mezcla la chía, la leche de soya, la proteína y la avena; refrigera toda la noche.": {
   "en": "Mix the chia, soy milk, protein and oats; refrigerate overnight.",
   "pt-BR": "Misture a chia, o leite de soja, a proteína e a aveia; leve à geladeira durante a noite.",
   "fr": "Mélangez le chia, le lait de soja, la protéine et l'avoine ; réfrigérez toute la nuit."
  },
  "Sirve con el mango en cubos.": {
   "en": "Serve with the diced mango.",
   "pt-BR": "Sirva com a manga em cubos.",
   "fr": "Servez avec la mangue en dés."
  },
  "Sazona la pechuga con sal, pimienta y ajo; cocínala a la plancha 6 minutos por lado.": {
   "en": "Season the chicken breast with salt, pepper and garlic; grill it 6 minutes per side.",
   "pt-BR": "Tempere o peito de frango com sal, pimenta e alho; grelhe 6 minutos de cada lado.",
   "fr": "Assaisonnez le blanc de poulet de sel, poivre et ail ; faites-le griller 6 minutes par face."
  },
  "Cuece el brócoli al vapor 5 minutos.": {
   "en": "Steam the broccoli for 5 minutes.",
   "pt-BR": "Cozinhe o brócolis no vapor por 5 minutos.",
   "fr": "Faites cuire le brocoli à la vapeur 5 minutes."
  },
  "Sirve con el arroz y rocía el aceite de oliva.": {
   "en": "Serve with the rice and drizzle with the olive oil.",
   "pt-BR": "Sirva com o arroz e regue com o azeite.",
   "fr": "Servez avec le riz et arrosez d'huile d'olive."
  },
  "Licúa el jitomate con el chipotle; sofríe la cebolla en rodajas y agrega la salsa.": {
   "en": "Blend the tomato with the chipotle; sauté the sliced onion and add the sauce.",
   "pt-BR": "Bata o tomate com o chipotle; refogue a cebola em rodelas e adicione o molho.",
   "fr": "Mixez la tomate avec le chipotle ; faites revenir l'oignon en rondelles et ajoutez la sauce."
  },
  "Añade el pollo deshebrado y cocina 8 minutos.": {
   "en": "Add the shredded chicken and cook for 8 minutes.",
   "pt-BR": "Adicione o frango desfiado e cozinhe por 8 minutos.",
   "fr": "Ajoutez le poulet effiloché et faites cuire 8 minutes."
  },
  "Unta las tostadas con frijoles y sirve la tinga con lechuga, crema y aguacate.": {
   "en": "Spread the tostadas with beans and serve the tinga with lettuce, cream and avocado.",
   "pt-BR": "Passe feijão nas tostadas e sirva a tinga com alface, creme e abacate.",
   "fr": "Tartinez les tostadas de haricots et servez la tinga avec laitue, crème et avocat."
  },
  "Corta el pollo, el pimiento y la cebolla en tiras.": {
   "en": "Cut the chicken, pepper and onion into strips.",
   "pt-BR": "Corte o frango, o pimentão e a cebola em tiras.",
   "fr": "Coupez le poulet, le poivron et l'oignon en lanières."
  },
  "Saltea el pollo con el aceite a fuego alto; agrega las verduras y cocina 5 minutos más.": {
   "en": "Sauté the chicken with the oil over high heat; add the vegetables and cook 5 more minutes.",
   "pt-BR": "Salteie o frango com o azeite em fogo alto; adicione os legumes e cozinhe mais 5 minutos.",
   "fr": "Faites sauter le poulet avec l'huile à feu vif ; ajoutez les légumes et faites cuire 5 minutes de plus."
  },
  "Sirve con las tortillas calientes, el guacamole y los frijoles.": {
   "en": "Serve with the warm tortillas, guacamole and beans.",
   "pt-BR": "Sirva com as tortilhas quentes, o guacamole e o feijão.",
   "fr": "Servez avec les tortillas chaudes, le guacamole et les haricots."
  },
  "Corta el bistec en tiras y séllalo con el aceite.": {
   "en": "Cut the steak into strips and sear it with the oil.",
   "pt-BR": "Corte o bife em tiras e sele com o óleo.",
   "fr": "Coupez le steak en lanières et saisissez-le avec l'huile."
  },
  "Agrega la cebolla, el chile y el jitomate picados; cocina 8 minutos.": {
   "en": "Add the chopped onion, chili and tomato; cook for 8 minutes.",
   "pt-BR": "Adicione a cebola, a pimenta e o tomate picados; cozinhe por 8 minutos.",
   "fr": "Ajoutez l'oignon, le piment et la tomate hachés ; faites cuire 8 minutes."
  },
  "Sirve con el arroz, los frijoles y las tortillas.": {
   "en": "Serve with the rice, beans and tortillas.",
   "pt-BR": "Sirva com o arroz, o feijão e as tortilhas.",
   "fr": "Servez avec le riz, les haricots et les tortillas."
  },
  "Sofríe la cebolla con el aceite y dora la carne molida.": {
   "en": "Sauté the onion with the oil and brown the ground beef.",
   "pt-BR": "Refogue a cebola com o óleo e doure a carne moída.",
   "fr": "Faites revenir l'oignon avec l'huile et faites dorer la viande hachée."
  },
  "Agrega el jitomate molido, la zanahoria y la papa en cubos; cocina tapado 12 minutos.": {
   "en": "Add the puréed tomato, carrot and diced potato; cook covered for 12 minutes.",
   "pt-BR": "Adicione o tomate batido, a cenoura e a batata em cubos; cozinhe tampado por 12 minutos.",
   "fr": "Ajoutez la tomate mixée, la carotte et la pomme de terre en dés ; faites cuire à couvert 12 minutes."
  },
  "Sirve con el arroz.": {
   "en": "Serve with the rice.",
   "pt-BR": "Sirva com o arroz.",
   "fr": "Servez avec le riz."
  },
  "Sazona el salmón con sal, pimienta y limón.": {
   "en": "Season the salmon with salt, pepper and lime.",
   "pt-BR": "Tempere o salmão com sal, pimenta e limão.",
   "fr": "Assaisonnez le saumon de sel, poivre et citron vert."
  },
  "Hornea el salmón y los espárragos con el aceite a 200 °C durante 12 minutos.": {
   "en": "Bake the salmon and asparagus with the oil at 200 °C for 12 minutes.",
   "pt-BR": "Asse o salmão e os aspargos com o azeite a 200 °C por 12 minutos.",
   "fr": "Enfournez le saumon et les asperges avec l'huile à 200 °C pendant 12 minutes."
  },
  "Sirve con la papa horneada.": {
   "en": "Serve with the baked potato.",
   "pt-BR": "Sirva com a batata assada.",
   "fr": "Servez avec la pomme de terre au four."
  },
  "Sazona el pescado con sal, pimienta y limón; cocínalo a la plancha 3 minutos por lado.": {
   "en": "Season the fish with salt, pepper and lime; grill it 3 minutes per side.",
   "pt-BR": "Tempere o peixe com sal, pimenta e limão; grelhe 3 minutos de cada lado.",
   "fr": "Assaisonnez le poisson de sel, poivre et citron vert ; faites-le griller 3 minutes par face."
  },
  "Calienta las tortillas y desmenuza el pescado.": {
   "en": "Warm the tortillas and flake the fish.",
   "pt-BR": "Aqueça as tortilhas e desfie o peixe.",
   "fr": "Réchauffez les tortillas et émiettez le poisson."
  },
  "Arma los tacos con la col, el jitomate, el aguacate y la salsa.": {
   "en": "Build the tacos with the cabbage, tomato, avocado and salsa.",
   "pt-BR": "Monte os tacos com o repolho, o tomate, o abacate e o molho.",
   "fr": "Montez les tacos avec le chou, la tomate, l'avocat et la sauce."
  },
  "Corta el pescado en cubos pequeños y cúbrelo con el jugo de limón 15 minutos.": {
   "en": "Cut the fish into small cubes and cover it with the lime juice for 15 minutes.",
   "pt-BR": "Corte o peixe em cubos pequenos e cubra com o suco de limão por 15 minutos.",
   "fr": "Coupez le poisson en petits dés et couvrez-le de jus de citron vert 15 minutes."
  },
  "Mezcla con el jitomate, la cebolla, el pepino y el cilantro picados.": {
   "en": "Mix with the chopped tomato, onion, cucumber and cilantro.",
   "pt-BR": "Misture com o tomate, a cebola, o pepino e o coentro picados.",
   "fr": "Mélangez avec la tomate, l'oignon, le concombre et la coriandre hachés."
  },
  "Sirve con el aguacate y las tostadas.": {
   "en": "Serve with the avocado and tostadas.",
   "pt-BR": "Sirva com o abacate e as tostadas.",
   "fr": "Servez avec l'avocat et les tostadas."
  },
  "Dora el ajo picado con el aceite a fuego bajo.": {
   "en": "Brown the chopped garlic with the oil over low heat.",
   "pt-BR": "Doure o alho picado com o azeite em fogo baixo.",
   "fr": "Faites dorer l'ail haché avec l'huile à feu doux."
  },
  "Agrega los camarones y la calabacita en medias lunas; cocina 5 minutos.": {
   "en": "Add the shrimp and the sliced zucchini; cook for 5 minutes.",
   "pt-BR": "Adicione os camarões e a abobrinha em meias-luas; cozinhe por 5 minutos.",
   "fr": "Ajoutez les crevettes et la courgette en demi-lunes ; faites cuire 5 minutes."
  },
  "Pica la lechuga, el jitomate y el pepino.": {
   "en": "Chop the lettuce, tomato and cucumber.",
   "pt-BR": "Pique a alface, o tomate e o pepino.",
   "fr": "Coupez la laitue, la tomate et le concombre."
  },
  "Mezcla con el atún y los garbanzos.": {
   "en": "Mix with the tuna and chickpeas.",
   "pt-BR": "Misture com o atum e o grão-de-bico.",
   "fr": "Mélangez avec le thon et les pois chiches."
  },
  "Adereza con el aceite de oliva, limón y sal.": {
   "en": "Dress with the olive oil, lime and salt.",
   "pt-BR": "Tempere com o azeite, limão e sal.",
   "fr": "Assaisonnez d'huile d'olive, de citron vert et de sel."
  },
  "Mezcla el atún con el jitomate, la cebolla y el elote; sazona con limón y sal.": {
   "en": "Mix the tuna with the tomato, onion and corn; season with lime and salt.",
   "pt-BR": "Misture o atum com o tomate, a cebola e o milho; tempere com limão e sal.",
   "fr": "Mélangez le thon avec la tomate, l'oignon et le maïs ; assaisonnez de citron vert et de sel."
  },
  "Unta el aguacate en las tostadas.": {
   "en": "Spread the avocado on the tostadas.",
   "pt-BR": "Passe o abacate nas tostadas.",
   "fr": "Tartinez l'avocat sur les tostadas."
  },
  "Sirve la mezcla de atún encima.": {
   "en": "Serve the tuna mixture on top.",
   "pt-BR": "Sirva a mistura de atum por cima.",
   "fr": "Servez le mélange de thon par-dessus."
  },
  "Cuece la pasta en agua con sal según el paquete.": {
   "en": "Cook the pasta in salted water following the package.",
   "pt-BR": "Cozinhe o macarrão em água com sal conforme a embalagem.",
   "fr": "Faites cuire les pâtes dans de l'eau salée selon le paquet."
  },
  "Sofríe la cebolla y el ajo con el aceite, dora la carne y agrega el jitomate molido; cocina 12 minutos.": {
   "en": "Sauté the onion and garlic with the oil, brown the meat and add the puréed tomato; cook for 12 minutes.",
   "pt-BR": "Refogue a cebola e o alho com o azeite, doure a carne e adicione o tomate batido; cozinhe por 12 minutos.",
   "fr": "Faites revenir l'oignon et l'ail avec l'huile, faites dorer la viande et ajoutez la tomate mixée ; faites cuire 12 minutes."
  },
  "Mezcla la pasta con la salsa y sirve con el parmesano.": {
   "en": "Toss the pasta with the sauce and serve with the Parmesan.",
   "pt-BR": "Misture o macarrão com o molho e sirva com o parmesão.",
   "fr": "Mélangez les pâtes avec la sauce et servez avec le parmesan."
  },
  "Corta el pollo en cubos y dóralo con el aceite.": {
   "en": "Cut the chicken into cubes and brown it with the oil.",
   "pt-BR": "Corte o frango em cubos e doure com o azeite.",
   "fr": "Coupez le poulet en dés et faites-le dorer avec l'huile."
  },
  "Agrega los champiñones y la espinaca; cocina 4 minutos.": {
   "en": "Add the mushrooms and spinach; cook for 4 minutes.",
   "pt-BR": "Adicione os cogumelos e o espinafre; cozinhe por 4 minutos.",
   "fr": "Ajoutez les champignons et les épinards ; faites cuire 4 minutes."
  },
  "Mezcla con la pasta y sirve con el parmesano.": {
   "en": "Toss with the pasta and serve with the Parmesan.",
   "pt-BR": "Misture com o macarrão e sirva com o parmesão.",
   "fr": "Mélangez avec les pâtes et servez avec le parmesan."
  },
  "Sazona el pollo y cocínalo a la plancha; córtalo en tiras.": {
   "en": "Season the chicken and grill it; cut it into strips.",
   "pt-BR": "Tempere o frango e grelhe; corte em tiras.",
   "fr": "Assaisonnez le poulet et faites-le griller ; coupez-le en lanières."
  },
  "Calienta el arroz, los frijoles y el elote.": {
   "en": "Warm the rice, beans and corn.",
   "pt-BR": "Aqueça o arroz, o feijão e o milho.",
   "fr": "Réchauffez le riz, les haricots et le maïs."
  },
  "Arma el bowl con todo y termina con el aguacate y la salsa.": {
   "en": "Build the bowl with everything and finish with the avocado and salsa.",
   "pt-BR": "Monte o bowl com tudo e finalize com o abacate e o molho.",
   "fr": "Montez le bol avec le tout et terminez par l'avocat et la sauce."
  },
  "Corta el pollo en cubos pequeños y dóralo con el aceite.": {
   "en": "Cut the chicken into small cubes and brown it with the oil.",
   "pt-BR": "Corte o frango em cubos pequenos e doure com o óleo.",
   "fr": "Coupez le poulet en petits dés et faites-le dorer avec l'huile."
  },
  "Agrega la zanahoria, los chícharos y el huevo; revuelve hasta que cuaje.": {
   "en": "Add the carrot, peas and egg; stir until set.",
   "pt-BR": "Adicione a cenoura, as ervilhas e o ovo; mexa até firmar.",
   "fr": "Ajoutez la carotte, les petits pois et l'œuf ; remuez jusqu'à ce qu'il prenne."
  },
  "Añade el arroz frío, saltea 3 minutos y termina con el cebollín.": {
   "en": "Add the cold rice, stir-fry for 3 minutes and finish with the chives.",
   "pt-BR": "Adicione o arroz frio, salteie por 3 minutos e finalize com a cebolinha.",
   "fr": "Ajoutez le riz froid, faites sauter 3 minutes et terminez par la ciboulette."
  },
  "Cuece el pollo en agua con sal, cebolla y ajo durante 20 minutos; deshébralo.": {
   "en": "Simmer the chicken in salted water with onion and garlic for 20 minutes; shred it.",
   "pt-BR": "Cozinhe o frango em água com sal, cebola e alho por 20 minutos; desfie.",
   "fr": "Faites cuire le poulet dans de l'eau salée avec oignon et ail 20 minutes ; effilochez-le."
  },
  "Agrega las verduras en trozos al caldo y cocina 10 minutos.": {
   "en": "Add the chopped vegetables to the broth and cook for 10 minutes.",
   "pt-BR": "Adicione os legumes em pedaços ao caldo e cozinhe por 10 minutos.",
   "fr": "Ajoutez les légumes en morceaux au bouillon et faites cuire 10 minutes."
  },
  "Sirve con el pollo, el arroz, el aguacate y las tortillas.": {
   "en": "Serve with the chicken, rice, avocado and tortillas.",
   "pt-BR": "Sirva com o frango, o arroz, o abacate e as tortilhas.",
   "fr": "Servez avec le poulet, le riz, l'avocat et les tortillas."
  },
  "Calienta la salsa verde y las tortillas.": {
   "en": "Heat the green salsa and the tortillas.",
   "pt-BR": "Aqueça o molho verde e as tortilhas.",
   "fr": "Réchauffez la sauce verte et les tortillas."
  },
  "Rellena las tortillas con el pollo deshebrado, enróllalas y báñalas con la salsa.": {
   "en": "Fill the tortillas with the shredded chicken, roll them up and cover with the salsa.",
   "pt-BR": "Recheie as tortilhas com o frango desfiado, enrole e cubra com o molho.",
   "fr": "Garnissez les tortillas de poulet effiloché, roulez-les et nappez-les de sauce."
  },
  "Sirve con la crema, el queso, la cebolla, la lechuga y los frijoles.": {
   "en": "Serve with the cream, cheese, onion, lettuce and beans.",
   "pt-BR": "Sirva com o creme, o queijo, a cebola, a alface e o feijão.",
   "fr": "Servez avec la crème, le fromage, l'oignon, la laitue et les haricots."
  },
  "Sazona la carne y forma albóndigas pequeñas.": {
   "en": "Season the meat and shape small meatballs.",
   "pt-BR": "Tempere a carne e forme almôndegas pequenas.",
   "fr": "Assaisonnez la viande et formez de petites boulettes."
  },
  "Hierve el jitomate molido con un poco de agua; agrega las albóndigas y las verduras, y cocina tapado 20 minutos.": {
   "en": "Boil the puréed tomato with a little water; add the meatballs and vegetables, and cook covered for 20 minutes.",
   "pt-BR": "Ferva o tomate batido com um pouco de água; adicione as almôndegas e os legumes e cozinhe tampado por 20 minutos.",
   "fr": "Faites bouillir la tomate mixée avec un peu d'eau ; ajoutez les boulettes et les légumes, et faites cuire à couvert 20 minutes."
  },
  "Sirve con el arroz y las tortillas.": {
   "en": "Serve with the rice and tortillas.",
   "pt-BR": "Sirva com o arroz e as tortilhas.",
   "fr": "Servez avec le riz et les tortillas."
  },
  "Sazona la carne, forma la hamburguesa y cocínala a la plancha 4 minutos por lado.": {
   "en": "Season the meat, shape the patty and grill it 4 minutes per side.",
   "pt-BR": "Tempere a carne, forme o hambúrguer e grelhe 4 minutos de cada lado.",
   "fr": "Assaisonnez la viande, formez le steak et faites-le griller 4 minutes par face."
  },
  "Tuesta el pan y arma la hamburguesa con lechuga, jitomate, cebolla y aguacate.": {
   "en": "Toast the bun and build the burger with lettuce, tomato, onion and avocado.",
   "pt-BR": "Toste o pão e monte o hambúrguer com alface, tomate, cebola e abacate.",
   "fr": "Grillez le pain et montez le burger avec laitue, tomate, oignon et avocat."
  },
  "Sirve con la papa al horno.": {
   "en": "Serve with the baked potato.",
   "pt-BR": "Sirva com a batata ao forno.",
   "fr": "Servez avec la pomme de terre cuite au four."
  },
  "Dora el pavo molido con la cebolla; sazona con comino, ajo y sal.": {
   "en": "Brown the ground turkey with the onion; season with cumin, garlic and salt.",
   "pt-BR": "Doure o peru moído com a cebola; tempere com cominho, alho e sal.",
   "fr": "Faites dorer la dinde hachée avec l'oignon ; assaisonnez de cumin, d'ail et de sel."
  },
  "Calienta las tortillas.": {
   "en": "Warm the tortillas.",
   "pt-BR": "Aqueça as tortilhas.",
   "fr": "Réchauffez les tortillas."
  },
  "Arma los tacos con el jitomate, la lechuga, el aguacate y la salsa; acompaña con frijoles.": {
   "en": "Build the tacos with the tomato, lettuce, avocado and salsa; serve with beans.",
   "pt-BR": "Monte os tacos com o tomate, a alface, o abacate e o molho; acompanhe com feijão.",
   "fr": "Montez les tacos avec la tomate, la laitue, l'avocat et la sauce ; accompagnez de haricots."
  },
  "Corta el lomo en cubos y séllalo con el aceite.": {
   "en": "Cut the pork loin into cubes and sear it with the oil.",
   "pt-BR": "Corte o lombo em cubos e sele com o óleo.",
   "fr": "Coupez le filet de porc en dés et saisissez-le avec l'huile."
  },
  "Agrega la salsa verde y los nopales en tiras; cocina tapado 20 minutos.": {
   "en": "Add the green salsa and the cactus strips; cook covered for 20 minutes.",
   "pt-BR": "Adicione o molho verde e o nopal em tiras; cozinhe tampado por 20 minutos.",
   "fr": "Ajoutez la sauce verte et les lanières de nopal ; faites cuire à couvert 20 minutes."
  },
  "Asa la arrachera a fuego alto 4 minutos por lado y déjala reposar.": {
   "en": "Grill the skirt steak over high heat 4 minutes per side and let it rest.",
   "pt-BR": "Grelhe a fraldinha em fogo alto 4 minutos de cada lado e deixe descansar.",
   "fr": "Faites griller la bavette à feu vif 4 minutes par face et laissez-la reposer."
  },
  "Asa los nopales y la cebolla en la misma plancha.": {
   "en": "Grill the cactus and onion on the same griddle.",
   "pt-BR": "Grelhe o nopal e a cebola na mesma chapa.",
   "fr": "Faites griller le nopal et l'oignon sur la même plaque."
  },
  "Rebana la carne y sirve con el guacamole, las tortillas y los frijoles.": {
   "en": "Slice the meat and serve with the guacamole, tortillas and beans.",
   "pt-BR": "Fatie a carne e sirva com o guacamole, as tortilhas e o feijão.",
   "fr": "Tranchez la viande et servez avec le guacamole, les tortillas et les haricots."
  },
  "Sazona el pollo con sal, pimienta, ajo y paprika.": {
   "en": "Season the chicken with salt, pepper, garlic and paprika.",
   "pt-BR": "Tempere o frango com sal, pimenta, alho e páprica.",
   "fr": "Assaisonnez le poulet de sel, poivre, ail et paprika."
  },
  "Hornea el pollo a 200 °C durante 25 minutos; a media cocción agrega los ejotes con el aceite.": {
   "en": "Bake the chicken at 200 °C for 25 minutes; halfway through, add the green beans with the oil.",
   "pt-BR": "Asse o frango a 200 °C por 25 minutos; na metade do tempo, adicione as vagens com o azeite.",
   "fr": "Enfournez le poulet à 200 °C pendant 25 minutes ; à mi-cuisson, ajoutez les haricots verts avec l'huile."
  },
  "Sirve con el camote.": {
   "en": "Serve with the sweet potato.",
   "pt-BR": "Sirva com a batata-doce.",
   "fr": "Servez avec la patate douce."
  },
  "Corta el pollo en trozos y dóralo con el aceite.": {
   "en": "Cut the chicken into pieces and brown it with the oil.",
   "pt-BR": "Corte o frango em pedaços e doure com o óleo.",
   "fr": "Coupez le poulet en morceaux et faites-le dorer avec l'huile."
  },
  "Agrega salsa de soya, la miel y jengibre; cocina hasta que espese. Saltea aparte las verduras.": {
   "en": "Add soy sauce, the honey and ginger; cook until it thickens. Stir-fry the vegetables separately.",
   "pt-BR": "Adicione molho de soja, o mel e gengibre; cozinhe até engrossar. Salteie os legumes à parte.",
   "fr": "Ajoutez de la sauce soja, le miel et du gingembre ; faites cuire jusqu'à épaississement. Faites sauter les légumes à part."
  },
  "Sirve sobre el arroz y espolvorea el ajonjolí.": {
   "en": "Serve over the rice and sprinkle with the sesame seeds.",
   "pt-BR": "Sirva sobre o arroz e polvilhe o gergelim.",
   "fr": "Servez sur le riz et parsemez de sésame."
  },
  "Corta el atún en cubos y marínalo 5 minutos con salsa de soya y limón.": {
   "en": "Cut the tuna into cubes and marinate it for 5 minutes with soy sauce and lime.",
   "pt-BR": "Corte o atum em cubos e marine por 5 minutos com molho de soja e limão.",
   "fr": "Coupez le thon en dés et faites-le mariner 5 minutes avec de la sauce soja et du citron vert."
  },
  "Corta el pepino, el aguacate y la zanahoria.": {
   "en": "Cut the cucumber, avocado and carrot.",
   "pt-BR": "Corte o pepino, o abacate e a cenoura.",
   "fr": "Coupez le concombre, l'avocat et la carotte."
  },
  "Sirve todo sobre el arroz y termina con el edamame y el ajonjolí.": {
   "en": "Serve everything over the rice and finish with the edamame and sesame seeds.",
   "pt-BR": "Sirva tudo sobre o arroz e finalize com o edamame e o gergelim.",
   "fr": "Servez le tout sur le riz et terminez par l'edamame et le sésame."
  },
  "Sazona la pechuga de pavo y cocínala a la plancha 5 minutos por lado.": {
   "en": "Season the turkey breast and grill it 5 minutes per side.",
   "pt-BR": "Tempere o peito de peru e grelhe 5 minutos de cada lado.",
   "fr": "Assaisonnez le blanc de dinde et faites-le griller 5 minutes par face."
  },
  "Cuece los ejotes al vapor y rocíalos con el aceite.": {
   "en": "Steam the green beans and drizzle them with the oil.",
   "pt-BR": "Cozinhe as vagens no vapor e regue com o azeite.",
   "fr": "Faites cuire les haricots verts à la vapeur et arrosez-les d'huile."
  },
  "Sirve con el puré de papa caliente.": {
   "en": "Serve with the hot mashed potato.",
   "pt-BR": "Sirva com o purê de batata quente.",
   "fr": "Servez avec la purée de pommes de terre chaude."
  },
  "Dora la carne con la cebolla y el pimiento picados.": {
   "en": "Brown the meat with the chopped onion and pepper.",
   "pt-BR": "Doure a carne com a cebola e o pimentão picados.",
   "fr": "Faites dorer la viande avec l'oignon et le poivron hachés."
  },
  "Agrega el jitomate molido, los frijoles, comino y chile en polvo; cocina 20 minutos.": {
   "en": "Add the puréed tomato, beans, cumin and chili powder; cook for 20 minutes.",
   "pt-BR": "Adicione o tomate batido, o feijão, cominho e pimenta em pó; cozinhe por 20 minutos.",
   "fr": "Ajoutez la tomate mixée, les haricots, du cumin et du piment en poudre ; faites cuire 20 minutes."
  },
  "Sirve con el arroz y el aguacate.": {
   "en": "Serve with the rice and avocado.",
   "pt-BR": "Sirva com o arroz e o abacate.",
   "fr": "Servez avec le riz et l'avocat."
  },
  "Rellena con el pollo en tiras, la lechuga, el jitomate, el queso y el aguacate.": {
   "en": "Fill with the chicken strips, lettuce, tomato, cheese and avocado.",
   "pt-BR": "Recheie com o frango em tiras, a alface, o tomate, o queijo e o abacate.",
   "fr": "Garnissez de lanières de poulet, de laitue, de tomate, de fromage et d'avocat."
  },
  "Enrolla apretando y corta por la mitad.": {
   "en": "Roll up tightly and cut in half.",
   "pt-BR": "Enrole apertando e corte ao meio.",
   "fr": "Roulez en serrant et coupez en deux."
  },
  "Agrega el pollo en cubos, el elote y el aguacate.": {
   "en": "Add the diced chicken, corn and avocado.",
   "pt-BR": "Adicione o frango em cubos, o milho e o abacate.",
   "fr": "Ajoutez le poulet en dés, le maïs et l'avocat."
  },
  "Adereza con el aceite de oliva, limón y sal; acompaña con el pan.": {
   "en": "Dress with the olive oil, lime and salt; serve with the bread.",
   "pt-BR": "Tempere com o azeite, limão e sal; acompanhe com o pão.",
   "fr": "Assaisonnez d'huile d'olive, de citron vert et de sel ; accompagnez de pain."
  },
  "Mezcla el yogur, el aceite, limón, ajo y la mitad del parmesano para el aderezo.": {
   "en": "Mix the yogurt, oil, lime, garlic and half the Parmesan for the dressing.",
   "pt-BR": "Misture o iogurte, o azeite, limão, alho e metade do parmesão para o molho.",
   "fr": "Mélangez le yaourt, l'huile, le citron vert, l'ail et la moitié du parmesan pour la sauce."
  },
  "Tuesta el pan y córtalo en cubos.": {
   "en": "Toast the bread and cut it into cubes.",
   "pt-BR": "Toste o pão e corte em cubos.",
   "fr": "Grillez le pain et coupez-le en dés."
  },
  "Mezcla la lechuga con el aderezo y sirve con el pollo, el pan y el resto del parmesano.": {
   "en": "Toss the lettuce with the dressing and serve with the chicken, bread and remaining Parmesan.",
   "pt-BR": "Misture a alface com o molho e sirva com o frango, o pão e o restante do parmesão.",
   "fr": "Mélangez la laitue avec la sauce et servez avec le poulet, le pain et le reste du parmesan."
  },
  "Pon el jamón y el queso entre dos tortillas.": {
   "en": "Place the ham and cheese between two tortillas.",
   "pt-BR": "Coloque o presunto e o queijo entre duas tortilhas.",
   "fr": "Placez le jambon et le fromage entre deux tortillas."
  },
  "Dora en el comal 2 minutos por lado, hasta que el queso se ablande.": {
   "en": "Brown on the griddle 2 minutes per side, until the cheese softens.",
   "pt-BR": "Doure na chapa 2 minutos de cada lado, até o queijo amolecer.",
   "fr": "Faites dorer sur la plaque 2 minutes par face, jusqu'à ce que le fromage ramollisse."
  },
  "Corta en triángulos y sirve con el aguacate, el jitomate y la salsa.": {
   "en": "Cut into triangles and serve with the avocado, tomato and salsa.",
   "pt-BR": "Corte em triângulos e sirva com o abacate, o tomate e o molho.",
   "fr": "Coupez en triangles et servez avec l'avocat, la tomate et la sauce."
  },
  "Mezcla el atún con la mayonesa y el apio picado.": {
   "en": "Mix the tuna with the mayonnaise and chopped celery.",
   "pt-BR": "Misture o atum com a maionese e o aipo picado.",
   "fr": "Mélangez le thon avec la mayonnaise et le céleri haché."
  },
  "Arma el sándwich con la lechuga y el jitomate.": {
   "en": "Build the sandwich with the lettuce and tomato.",
   "pt-BR": "Monte o sanduíche com a alface e o tomate.",
   "fr": "Montez le sandwich avec la laitue et la tomate."
  },
  "Acompaña con la manzana.": {
   "en": "Serve with the apple.",
   "pt-BR": "Acompanhe com a maçã.",
   "fr": "Accompagnez de la pomme."
  },
  "Licúa el jitomate, la cebolla y el chile remojado; hierve la salsa con caldo 10 minutos.": {
   "en": "Blend the tomato, onion and soaked chili; boil the sauce with broth for 10 minutes.",
   "pt-BR": "Bata o tomate, a cebola e a pimenta hidratada; ferva o molho com caldo por 10 minutos.",
   "fr": "Mixez la tomate, l'oignon et le piment réhydraté ; faites bouillir la sauce avec du bouillon 10 minutes."
  },
  "Rompe las tostadas en tiras.": {
   "en": "Break the tostadas into strips.",
   "pt-BR": "Quebre as tostadas em tiras.",
   "fr": "Cassez les tostadas en lanières."
  },
  "Sirve la sopa con el pollo deshebrado, las tostadas, el aguacate y el queso.": {
   "en": "Serve the soup with the shredded chicken, tostadas, avocado and cheese.",
   "pt-BR": "Sirva a sopa com o frango desfiado, as tostadas, o abacate e o queijo.",
   "fr": "Servez la soupe avec le poulet effiloché, les tostadas, l'avocat et le fromage."
  },
  "Asa el bistec con sal a fuego alto y pícalo.": {
   "en": "Grill the steak with salt over high heat and chop it.",
   "pt-BR": "Grelhe o bife com sal em fogo alto e pique.",
   "fr": "Faites griller le steak avec du sel à feu vif et hachez-le."
  },
  "Asa los nopales y la cebolla.": {
   "en": "Grill the cactus and onion.",
   "pt-BR": "Grelhe o nopal e a cebola.",
   "fr": "Faites griller le nopal et l'oignon."
  },
  "Arma los tacos con la carne, los nopales, la cebolla, el cilantro, la salsa y el aguacate.": {
   "en": "Build the tacos with the meat, cactus, onion, cilantro, salsa and avocado.",
   "pt-BR": "Monte os tacos com a carne, o nopal, a cebola, o coentro, o molho e o abacate.",
   "fr": "Montez les tacos avec la viande, le nopal, l'oignon, la coriandre, la sauce et l'avocat."
  },
  "Saltea los champiñones rebanados con el aceite.": {
   "en": "Sauté the sliced mushrooms with the oil.",
   "pt-BR": "Salteie os cogumelos fatiados com o azeite.",
   "fr": "Faites sauter les champignons émincés avec l'huile."
  },
  "Vierte los huevos batidos con las claras, agrega el queso y dobla el omelette.": {
   "en": "Pour in the eggs beaten with the egg whites, add the cheese and fold the omelette.",
   "pt-BR": "Despeje os ovos batidos com as claras, adicione o queijo e dobre a omelete.",
   "fr": "Versez les œufs battus avec les blancs, ajoutez le fromage et pliez l'omelette."
  },
  "Sirve con la ensalada y el pan tostado.": {
   "en": "Serve with the salad and the toast.",
   "pt-BR": "Sirva com a salada e o pão tostado.",
   "fr": "Servez avec la salade et le pain grillé."
  },
  "Sofríe la cebolla y el pimiento con el aceite; agrega el jitomate picado y cocina 8 minutos.": {
   "en": "Sauté the onion and pepper with the oil; add the chopped tomato and cook for 8 minutes.",
   "pt-BR": "Refogue a cebola e o pimentão com o azeite; adicione o tomate picado e cozinhe por 8 minutos.",
   "fr": "Faites revenir l'oignon et le poivron avec l'huile ; ajoutez la tomate hachée et faites cuire 8 minutes."
  },
  "Acomoda el pescado sobre la salsa, tapa y cocina 8 minutos más.": {
   "en": "Place the fish on the sauce, cover and cook 8 more minutes.",
   "pt-BR": "Acomode o peixe sobre o molho, tampe e cozinhe mais 8 minutos.",
   "fr": "Posez le poisson sur la sauce, couvrez et faites cuire 8 minutes de plus."
  },
  "Sofríe la cebolla y el jitomate picados con el aceite.": {
   "en": "Sauté the chopped onion and tomato with the oil.",
   "pt-BR": "Refogue a cebola e o tomate picados com o óleo.",
   "fr": "Faites revenir l'oignon et la tomate hachés avec l'huile."
  },
  "Agrega las calabacitas en cubos y el elote; cocina tapado 8 minutos.": {
   "en": "Add the diced zucchini and corn; cook covered for 8 minutes.",
   "pt-BR": "Adicione a abobrinha em cubos e o milho; cozinhe tampado por 8 minutos.",
   "fr": "Ajoutez la courgette en dés et le maïs ; faites cuire à couvert 8 minutes."
  },
  "Añade el pollo deshebrado y el queso; sirve con las tortillas.": {
   "en": "Add the shredded chicken and cheese; serve with the tortillas.",
   "pt-BR": "Adicione o frango desfiado e o queijo; sirva com as tortilhas.",
   "fr": "Ajoutez le poulet effiloché et le fromage ; servez avec les tortillas."
  },
  "Deshebra la carne cocida.": {
   "en": "Shred the cooked beef.",
   "pt-BR": "Desfie a carne cozida.",
   "fr": "Effilochez la viande cuite."
  },
  "Mezcla con la lechuga, el jitomate y la cebolla picados; adereza con el aceite, limón, orégano y sal.": {
   "en": "Mix with the chopped lettuce, tomato and onion; dress with the oil, lime, oregano and salt.",
   "pt-BR": "Misture com a alface, o tomate e a cebola picados; tempere com o azeite, limão, orégano e sal.",
   "fr": "Mélangez avec la laitue, la tomate et l'oignon hachés ; assaisonnez d'huile, de citron vert, d'origan et de sel."
  },
  "Sirve sobre las tostadas con el aguacate.": {
   "en": "Serve on the tostadas with the avocado.",
   "pt-BR": "Sirva sobre as tostadas com o abacate.",
   "fr": "Servez sur les tostadas avec l'avocat."
  },
  "Sofríe la cebolla, la zanahoria y el jitomate picados con el aceite.": {
   "en": "Sauté the chopped onion, carrot and tomato with the oil.",
   "pt-BR": "Refogue a cebola, a cenoura e o tomate picados com o azeite.",
   "fr": "Faites revenir l'oignon, la carotte et la tomate hachés avec l'huile."
  },
  "Agrega las lentejas con un poco de su caldo y la espinaca; cocina 10 minutos.": {
   "en": "Add the lentils with a little of their broth and the spinach; cook for 10 minutes.",
   "pt-BR": "Adicione as lentilhas com um pouco do caldo e o espinafre; cozinhe por 10 minutos.",
   "fr": "Ajoutez les lentilles avec un peu de leur bouillon et les épinards ; faites cuire 10 minutes."
  },
  "Licúa el chile remojado con ajo, vinagre y especias; marina la soya 10 minutos.": {
   "en": "Blend the soaked chili with garlic, vinegar and spices; marinate the soy for 10 minutes.",
   "pt-BR": "Bata a pimenta hidratada com alho, vinagre e especiarias; marine a soja por 10 minutos.",
   "fr": "Mixez le piment réhydraté avec ail, vinaigre et épices ; faites mariner le soja 10 minutes."
  },
  "Dora la soya con el aceite y agrega la piña en cubos.": {
   "en": "Brown the soy with the oil and add the diced pineapple.",
   "pt-BR": "Doure a soja com o óleo e adicione o abacaxi em cubos.",
   "fr": "Faites dorer le soja avec l'huile et ajoutez l'ananas en dés."
  },
  "Arma los tacos con cebolla, cilantro y aguacate; acompaña con frijoles.": {
   "en": "Build the tacos with onion, cilantro and avocado; serve with beans.",
   "pt-BR": "Monte os tacos com cebola, coentro e abacate; acompanhe com feijão.",
   "fr": "Montez les tacos avec oignon, coriandre et avocat ; accompagnez de haricots."
  },
  "Corta el tofu en cubos y dóralo con el aceite.": {
   "en": "Cut the tofu into cubes and brown it with the oil.",
   "pt-BR": "Corte o tofu em cubos e doure com o óleo.",
   "fr": "Coupez le tofu en dés et faites-le dorer avec l'huile."
  },
  "Agrega las verduras en trozos, salsa de soya y jengibre; saltea 5 minutos.": {
   "en": "Add the chopped vegetables, soy sauce and ginger; stir-fry for 5 minutes.",
   "pt-BR": "Adicione os legumes em pedaços, molho de soja e gengibre; salteie por 5 minutos.",
   "fr": "Ajoutez les légumes en morceaux, de la sauce soja et du gingembre ; faites sauter 5 minutes."
  },
  "Sofríe la cebolla con el aceite, ajo, jengibre y curry en polvo.": {
   "en": "Sauté the onion with the oil, garlic, ginger and curry powder.",
   "pt-BR": "Refogue a cebola com o azeite, alho, gengibre e curry em pó.",
   "fr": "Faites revenir l'oignon avec l'huile, l'ail, le gingembre et le curry en poudre."
  },
  "Agrega el jitomate molido, los garbanzos y la espinaca; cocina 12 minutos.": {
   "en": "Add the puréed tomato, chickpeas and spinach; cook for 12 minutes.",
   "pt-BR": "Adicione o tomate batido, o grão-de-bico e o espinafre; cozinhe por 12 minutos.",
   "fr": "Ajoutez la tomate mixée, les pois chiches et les épinards ; faites cuire 12 minutes."
  },
  "Calienta la quinoa, los frijoles y el elote.": {
   "en": "Warm the quinoa, beans and corn.",
   "pt-BR": "Aqueça a quinoa, o feijão e o milho.",
   "fr": "Réchauffez le quinoa, les haricots et le maïs."
  },
  "Arma el bowl con el jitomate picado y el edamame.": {
   "en": "Build the bowl with the chopped tomato and edamame.",
   "pt-BR": "Monte o bowl com o tomate picado e o edamame.",
   "fr": "Montez le bol avec la tomate hachée et l'edamame."
  },
  "Termina con el aguacate, limón y sal.": {
   "en": "Finish with the avocado, lime and salt.",
   "pt-BR": "Finalize com o abacate, limão e sal.",
   "fr": "Terminez par l'avocat, le citron vert et le sel."
  },
  "Rebana el tempeh y marínalo 5 minutos con salsa de soya y ajo.": {
   "en": "Slice the tempeh and marinate it for 5 minutes with soy sauce and garlic.",
   "pt-BR": "Fatie o tempeh e marine por 5 minutos com molho de soja e alho.",
   "fr": "Tranchez le tempeh et faites-le mariner 5 minutes avec de la sauce soja et de l'ail."
  },
  "Dóralo a la plancha con el aceite, 3 minutos por lado.": {
   "en": "Grill it with the oil, 3 minutes per side.",
   "pt-BR": "Grelhe com o azeite, 3 minutos de cada lado.",
   "fr": "Faites-le griller avec l'huile, 3 minutes par face."
  },
  "Sirve con el camote y el brócoli al vapor.": {
   "en": "Serve with the sweet potato and steamed broccoli.",
   "pt-BR": "Sirva com a batata-doce e o brócolis no vapor.",
   "fr": "Servez avec la patate douce et le brocoli vapeur."
  },
  "Corta el seitán, el pimiento y la cebolla en tiras.": {
   "en": "Cut the seitan, pepper and onion into strips.",
   "pt-BR": "Corte o seitan, o pimentão e a cebola em tiras.",
   "fr": "Coupez le seitan, le poivron et l'oignon en lanières."
  },
  "Saltea todo con el aceite a fuego alto 6 minutos.": {
   "en": "Stir-fry everything with the oil over high heat for 6 minutes.",
   "pt-BR": "Salteie tudo com o óleo em fogo alto por 6 minutos.",
   "fr": "Faites sauter le tout avec l'huile à feu vif 6 minutes."
  },
  "Rellena las tortillas con el queso en tiras, enróllalas y báñalas con la salsa.": {
   "en": "Fill the tortillas with the cheese strips, roll them up and cover with the salsa.",
   "pt-BR": "Recheie as tortilhas com o queijo em tiras, enrole e cubra com o molho.",
   "fr": "Garnissez les tortillas de lanières de fromage, roulez-les et nappez-les de sauce."
  },
  "Sirve con la crema, la cebolla, la lechuga y los frijoles.": {
   "en": "Serve with the cream, onion, lettuce and beans.",
   "pt-BR": "Sirva com o creme, a cebola, a alface e o feijão.",
   "fr": "Servez avec la crème, l'oignon, la laitue et les haricots."
  },
  "Sofríe la cebolla y el pimiento picados; agrega la soya y dórala.": {
   "en": "Sauté the chopped onion and pepper; add the soy and brown it.",
   "pt-BR": "Refogue a cebola e o pimentão picados; adicione a soja e doure.",
   "fr": "Faites revenir l'oignon et le poivron hachés ; ajoutez le soja et faites-le dorer."
  },
  "Agrega el jitomate molido, los frijoles, comino y chile en polvo; cocina 15 minutos.": {
   "en": "Add the puréed tomato, beans, cumin and chili powder; cook for 15 minutes.",
   "pt-BR": "Adicione o tomate batido, o feijão, cominho e pimenta em pó; cozinhe por 15 minutos.",
   "fr": "Ajoutez la tomate mixée, les haricots, du cumin et du piment en poudre ; faites cuire 15 minutes."
  },
  "Sofríe ajo con el aceite y agrega el jitomate molido; cocina 8 minutos.": {
   "en": "Sauté garlic with the oil and add the puréed tomato; cook for 8 minutes.",
   "pt-BR": "Refogue alho com o azeite e adicione o tomate batido; cozinhe por 8 minutos.",
   "fr": "Faites revenir de l'ail avec l'huile et ajoutez la tomate mixée ; faites cuire 8 minutes."
  },
  "Agrega las lentejas y la espinaca; cocina 5 minutos más.": {
   "en": "Add the lentils and spinach; cook 5 more minutes.",
   "pt-BR": "Adicione as lentilhas e o espinafre; cozinhe mais 5 minutos.",
   "fr": "Ajoutez les lentilles et les épinards ; faites cuire 5 minutes de plus."
  },
  "Mezcla con la pasta caliente.": {
   "en": "Toss with the hot pasta.",
   "pt-BR": "Misture com o macarrão quente.",
   "fr": "Mélangez avec les pâtes chaudes."
  },
  "Asa los chiles, pélalos y córtalos en rajas.": {
   "en": "Roast the peppers, peel them and cut them into strips.",
   "pt-BR": "Asse as pimentas, descasque e corte em tiras.",
   "fr": "Faites griller les piments, pelez-les et coupez-les en lanières."
  },
  "Sofríe la cebolla, agrega las rajas, el elote y la crema; cocina 5 minutos.": {
   "en": "Sauté the onion, add the pepper strips, corn and cream; cook for 5 minutes.",
   "pt-BR": "Refogue a cebola, adicione as tiras de pimenta, o milho e o creme; cozinhe por 5 minutos.",
   "fr": "Faites revenir l'oignon, ajoutez les lanières de piment, le maïs et la crème ; faites cuire 5 minutes."
  },
  "Agrega el queso en cubos y sirve con las tortillas y los frijoles.": {
   "en": "Add the diced cheese and serve with the tortillas and beans.",
   "pt-BR": "Adicione o queijo em cubos e sirva com as tortilhas e o feijão.",
   "fr": "Ajoutez le fromage en dés et servez avec les tortillas et les haricots."
  },
  "Corta el pepino, el jitomate y la cebolla; mezcla con los garbanzos.": {
   "en": "Cut the cucumber, tomato and onion; mix with the chickpeas.",
   "pt-BR": "Corte o pepino, o tomate e a cebola; misture com o grão-de-bico.",
   "fr": "Coupez le concombre, la tomate et l'oignon ; mélangez avec les pois chiches."
  },
  "Agrega el queso feta y los huevos cocidos en cuartos.": {
   "en": "Add the feta and the quartered boiled eggs.",
   "pt-BR": "Adicione o queijo feta e os ovos cozidos em quartos.",
   "fr": "Ajoutez la feta et les œufs durs en quartiers."
  },
  "Adereza con el yogur griego, limón, orégano y sal.": {
   "en": "Dress with the Greek yogurt, lime, oregano and salt.",
   "pt-BR": "Tempere com o iogurte grego, limão, orégano e sal.",
   "fr": "Assaisonnez de yaourt grec, de citron vert, d'origan et de sel."
  },
  "Agrega las fresas, las nueces y la miel.": {
   "en": "Add the strawberries, walnuts and honey.",
   "pt-BR": "Adicione os morangos, as nozes e o mel.",
   "fr": "Ajoutez les fraises, les noix et le miel."
  },
  "Calienta el edamame y agrégale sal de grano.": {
   "en": "Warm the edamame and add coarse salt.",
   "pt-BR": "Aqueça o edamame e adicione sal grosso.",
   "fr": "Réchauffez l'edamame et ajoutez du gros sel."
  },
  "Acompaña con la mandarina.": {
   "en": "Serve with the mandarin.",
   "pt-BR": "Acompanhe com a tangerina.",
   "fr": "Accompagnez de la mandarine."
  },
  "Corta la zanahoria y el pepino en bastones.": {
   "en": "Cut the carrot and cucumber into sticks.",
   "pt-BR": "Corte a cenoura e o pepino em palitos.",
   "fr": "Coupez la carotte et le concombre en bâtonnets."
  },
  "Sirve con el hummus, el pan pita y el edamame.": {
   "en": "Serve with the hummus, pita bread and edamame.",
   "pt-BR": "Sirva com o homus, o pão pita e o edamame.",
   "fr": "Servez avec le houmous, le pain pita et l'edamame."
  },
  "Sirve el queso cottage con la piña en cubos.": {
   "en": "Serve the cottage cheese with the diced pineapple.",
   "pt-BR": "Sirva o queijo cottage com o abacaxi em cubos.",
   "fr": "Servez le cottage cheese avec l'ananas en dés."
  },
  "Agrega las almendras.": {
   "en": "Add the almonds.",
   "pt-BR": "Adicione as amêndoas.",
   "fr": "Ajoutez les amandes."
  },
  "Arma con el pavo, el queso, el jitomate y la lechuga.": {
   "en": "Build it with the turkey, cheese, tomato and lettuce.",
   "pt-BR": "Monte com o peru, o queijo, o tomate e a alface.",
   "fr": "Montez avec la dinde, le fromage, la tomate et la laitue."
  },
  "Mezcla el atún con el jitomate picado, limón y sal.": {
   "en": "Mix the tuna with the chopped tomato, lime and salt.",
   "pt-BR": "Misture o atum com o tomate picado, limão e sal.",
   "fr": "Mélangez le thon avec la tomate hachée, le citron vert et le sel."
  },
  "Sirve con las galletas y el aguacate.": {
   "en": "Serve with the crackers and avocado.",
   "pt-BR": "Sirva com as bolachas e o abacate.",
   "fr": "Servez avec les crackers et l'avocat."
  },
  "Cuece los huevos 10 minutos en agua hirviendo; pélalos.": {
   "en": "Boil the eggs for 10 minutes; peel them.",
   "pt-BR": "Cozinhe os ovos por 10 minutos em água fervente; descasque.",
   "fr": "Faites cuire les œufs 10 minutes dans l'eau bouillante ; écalez-les."
  },
  "Corta la jícama y el pepino en bastones; agrega limón, sal y chile en polvo.": {
   "en": "Cut the jicama and cucumber into sticks; add lime, salt and chili powder.",
   "pt-BR": "Corte a jicama e o pepino em palitos; adicione limão, sal e pimenta em pó.",
   "fr": "Coupez le jicama et le concombre en bâtonnets ; ajoutez citron vert, sel et piment en poudre."
  },
  "Acompaña con los cacahuates y el edamame.": {
   "en": "Serve with the peanuts and edamame.",
   "pt-BR": "Acompanhe com os amendoins e o edamame.",
   "fr": "Accompagnez de cacahuètes et d'edamame."
  },
  "Rellena las tortillas con el queso y dóralas en el comal.": {
   "en": "Fill the tortillas with the cheese and brown them on the griddle.",
   "pt-BR": "Recheie as tortilhas com o queijo e doure na chapa.",
   "fr": "Garnissez les tortillas de fromage et faites-les dorer sur la plaque."
  },
  "Sirve con la salsa.": {
   "en": "Serve with the salsa.",
   "pt-BR": "Sirva com o molho.",
   "fr": "Servez avec la sauce."
  },
  "Mezcla el yogur de soya con la proteína.": {
   "en": "Mix the soy yogurt with the protein.",
   "pt-BR": "Misture o iogurte de soja com a proteína.",
   "fr": "Mélangez le yaourt de soja avec la protéine."
  },
  "Agrega las fresas, el amaranto y las nueces.": {
   "en": "Add the strawberries, amaranth and walnuts.",
   "pt-BR": "Adicione os morangos, o amaranto e as nozes.",
   "fr": "Ajoutez les fraises, l'amarante et les noix."
  },
  "Enrolla el pavo con tiras de queso.": {
   "en": "Roll the turkey with strips of cheese.",
   "pt-BR": "Enrole o peru com tiras de queijo.",
   "fr": "Roulez la dinde avec des lanières de fromage."
  },
  "Acompaña con las uvas y las almendras.": {
   "en": "Serve with the grapes and almonds.",
   "pt-BR": "Acompanhe com as uvas e as amêndoas.",
   "fr": "Accompagnez de raisins et d'amandes."
  },
  "Tu plan no cubre este día.": {
   "en": "Your plan doesn't cover this day.",
   "pt-BR": "Seu plano não cobre este dia.",
   "fr": "Votre plan ne couvre pas ce jour."
  },
  "Tu plan de la semana ya terminó.": {
   "en": "Your plan for the week has ended.",
   "pt-BR": "Seu plano da semana já terminou.",
   "fr": "Votre plan de la semaine est terminé."
  },
  "Recetas a la medida de tus macros, repartidas entre tus comidas.": {
   "en": "Recipes fitted to your macros, spread across your meals.",
   "pt-BR": "Receitas sob medida para seus macros, distribuídas entre suas refeições.",
   "fr": "Des recettes adaptées à vos macros, réparties entre vos repas."
  },
  "Ver mi plan": {
   "en": "View my plan",
   "pt-BR": "Ver meu plano",
   "fr": "Voir mon plan"
  },
  "Hacer plan nuevo": {
   "en": "Make a new plan",
   "pt-BR": "Fazer novo plano",
   "fr": "Faire un nouveau plan"
  },
  "Crear mi plan": {
   "en": "Create my plan",
   "pt-BR": "Criar meu plano",
   "fr": "Créer mon plan"
  },
  "Ver recetas": {
   "en": "Browse recipes",
   "pt-BR": "Ver receitas",
   "fr": "Voir les recettes"
  },
  "Ver semana ›": {
   "en": "View week ›",
   "pt-BR": "Ver semana ›",
   "fr": "Voir la semaine ›"
  },
  "Registrada": {
   "en": "Logged",
   "pt-BR": "Registrada",
   "fr": "Enregistrée"
  },
  "Tu plan de alimentación": {
   "en": "Your meal plan",
   "pt-BR": "Seu plano alimentar",
   "fr": "Votre plan alimentaire"
  },
  "¿Cómo comes?": {
   "en": "How do you eat?",
   "pt-BR": "Como você come?",
   "fr": "Comment mangez-vous ?"
  },
  "¿Algo que evites?": {
   "en": "Anything you avoid?",
   "pt-BR": "Algo que você evita?",
   "fr": "Quelque chose à éviter ?"
  },
  "Comidas al día": {
   "en": "Meals per day",
   "pt-BR": "Refeições por dia",
   "fr": "Repas par jour"
  },
  "Tiempo para cocinar": {
   "en": "Time to cook",
   "pt-BR": "Tempo para cozinhar",
   "fr": "Temps pour cuisiner"
  },
  "Cambiar el reparto entre comidas": {
   "en": "Change the split between meals",
   "pt-BR": "Mudar a divisão entre refeições",
   "fr": "Modifier la répartition entre les repas"
  },
  "Mostrar fotos (se cargan de Wikipedia)": {
   "en": "Show photos (loaded from Wikipedia)",
   "pt-BR": "Mostrar fotos (carregadas da Wikipédia)",
   "fr": "Afficher les photos (chargées depuis Wikipédia)"
  },
  "Con esas opciones no hay recetas para": {
   "en": "With those options there are no recipes for",
   "pt-BR": "Com essas opções não há receitas para",
   "fr": "Avec ces options, il n'y a pas de recettes pour"
  },
  "Tu meta del día": {
   "en": "Your daily target",
   "pt-BR": "Sua meta do dia",
   "fr": "Votre objectif du jour"
  },
  "La proteína se reparte entre todas tus comidas, no en una sola.": {
   "en": "Protein is spread across all your meals, not packed into one.",
   "pt-BR": "A proteína é distribuída entre todas as refeições, não em uma só.",
   "fr": "Les protéines sont réparties sur tous vos repas, pas sur un seul."
  },
  "Como de todo": {
   "en": "I eat everything",
   "pt-BR": "Como de tudo",
   "fr": "Je mange de tout"
  },
  "Sin carne, sí pescado": {
   "en": "No meat, fish is fine",
   "pt-BR": "Sem carne, com peixe",
   "fr": "Sans viande, avec poisson"
  },
  "Vegetariana": {
   "en": "Vegetarian",
   "pt-BR": "Vegetariana",
   "fr": "Végétarienne"
  },
  "Vegana": {
   "en": "Vegan",
   "pt-BR": "Vegana",
   "fr": "Végane"
  },
  "Lácteos": {
   "en": "Dairy",
   "pt-BR": "Laticínios",
   "fr": "Produits laitiers"
  },
  "Gluten": {
   "en": "Gluten",
   "pt-BR": "Glúten",
   "fr": "Gluten"
  },
  "Pescado y mariscos": {
   "en": "Fish and seafood",
   "pt-BR": "Peixes e frutos do mar",
   "fr": "Poisson et fruits de mer"
  },
  "Frutos secos": {
   "en": "Nuts",
   "pt-BR": "Oleaginosas",
   "fr": "Fruits à coque"
  },
  "Cerdo": {
   "en": "Pork",
   "pt-BR": "Porco",
   "fr": "Porc"
  },
  "Mis macros": {
   "en": "My macros",
   "pt-BR": "Meus macros",
   "fr": "Mes macros"
  },
  "Menos carbohidratos": {
   "en": "Lower carb",
   "pt-BR": "Menos carboidratos",
   "fr": "Moins de glucides"
  },
  "El que haga falta": {
   "en": "As long as it takes",
   "pt-BR": "O que for preciso",
   "fr": "Le temps qu'il faut"
  },
  "15 minutos o menos": {
   "en": "15 minutes or less",
   "pt-BR": "15 minutos ou menos",
   "fr": "15 minutes ou moins"
  },
  "Este día": {
   "en": "This day",
   "pt-BR": "Este dia",
   "fr": "Ce jour"
  },
  "Tu meta": {
   "en": "Your target",
   "pt-BR": "Sua meta",
   "fr": "Votre objectif"
  },
  "Cambiar receta": {
   "en": "Swap recipe",
   "pt-BR": "Trocar receita",
   "fr": "Changer de recette"
  },
  "Lista de compras": {
   "en": "Shopping list",
   "pt-BR": "Lista de compras",
   "fr": "Liste de courses"
  },
  "No hay otra receta para esta comida con tus opciones.": {
   "en": "There's no other recipe for this meal with your options.",
   "pt-BR": "Não há outra receita para esta refeição com suas opções.",
   "fr": "Il n'y a pas d'autre recette pour ce repas avec vos options."
  },
  "Esta receta": {
   "en": "This recipe",
   "pt-BR": "Esta receita",
   "fr": "Cette recette"
  },
  "Meta de esta comida": {
   "en": "Target for this meal",
   "pt-BR": "Meta desta refeição",
   "fr": "Objectif de ce repas"
  },
  "Ingredientes": {
   "en": "Ingredients",
   "pt-BR": "Ingredientes",
   "fr": "Ingrédients"
  },
  "Las cantidades ya están ajustadas a lo que te toca en esta comida.": {
   "en": "Amounts are already adjusted to your share for this meal.",
   "pt-BR": "As quantidades já estão ajustadas à sua parte nesta refeição.",
   "fr": "Les quantités sont déjà ajustées à votre part pour ce repas."
  },
  "Preparación": {
   "en": "Preparation",
   "pt-BR": "Preparo",
   "fr": "Préparation"
  },
  "Registrar en": {
   "en": "Log to",
   "pt-BR": "Registrar em",
   "fr": "Enregistrer dans"
  },
  "Elegir otra de la lista": {
   "en": "Pick another from the list",
   "pt-BR": "Escolher outra da lista",
   "fr": "En choisir une autre dans la liste"
  },
  "Usar en mi plan": {
   "en": "Use in my plan",
   "pt-BR": "Usar no meu plano",
   "fr": "Utiliser dans mon plan"
  },
  "No me gusta: no volver a ponerla": {
   "en": "I don't like it: don't suggest it again",
   "pt-BR": "Não gosto: não sugerir de novo",
   "fr": "Je n'aime pas : ne plus la proposer"
  },
  "Registrada en": {
   "en": "Logged to",
   "pt-BR": "Registrada em",
   "fr": "Enregistrée dans"
  },
  "Listo: ya no aparecerá en tus planes.": {
   "en": "Done: it won't show up in your plans anymore.",
   "pt-BR": "Pronto: não aparecerá mais nos seus planos.",
   "fr": "C'est fait : elle n'apparaîtra plus dans vos plans."
  },
  "Recetas": {
   "en": "Recipes",
   "pt-BR": "Receitas",
   "fr": "Recettes"
  },
  "Buscar receta…": {
   "en": "Search recipes…",
   "pt-BR": "Buscar receita…",
   "fr": "Rechercher une recette…"
  },
  "No hay recetas para esta comida con tus opciones.": {
   "en": "There are no recipes for this meal with your options.",
   "pt-BR": "Não há receitas para esta refeição com suas opções.",
   "fr": "Il n'y a pas de recettes pour ce repas avec vos options."
  },
  "Mis opciones": {
   "en": "My options",
   "pt-BR": "Minhas opções",
   "fr": "Mes options"
  },
  "Lo que te falta por preparar de tu plan, desde hoy.": {
   "en": "What you still need to prepare from your plan, starting today.",
   "pt-BR": "O que falta preparar do seu plano, a partir de hoje.",
   "fr": "Ce qu'il vous reste à préparer de votre plan, à partir d'aujourd'hui."
  },
  "Ya registraste todo lo de tu plan.": {
   "en": "You've already logged everything in your plan.",
   "pt-BR": "Você já registrou tudo do seu plano.",
   "fr": "Vous avez déjà tout enregistré de votre plan."
  },
  "Copiar lista": {
   "en": "Copy list",
   "pt-BR": "Copiar lista",
   "fr": "Copier la liste"
  },
  "Lista copiada": {
   "en": "List copied",
   "pt-BR": "Lista copiada",
   "fr": "Liste copiée"
  },
  "Foto ilustrativa": {
   "en": "Illustrative photo",
   "pt-BR": "Foto ilustrativa",
   "fr": "Photo d'illustration"
  },
  "Carnes": {
   "en": "Meat",
   "pt-BR": "Carnes",
   "fr": "Viandes"
  },
  "Pescados y mariscos": {
   "en": "Fish and seafood",
   "pt-BR": "Peixes e frutos do mar",
   "fr": "Poissons et fruits de mer"
  },
  "Proteína vegetal": {
   "en": "Plant protein",
   "pt-BR": "Proteína vegetal",
   "fr": "Protéines végétales"
  },
  "Legumbres": {
   "en": "Legumes",
   "pt-BR": "Leguminosas",
   "fr": "Légumineuses"
  },
  "Cereales, pan y tortillas": {
   "en": "Grains, bread and tortillas",
   "pt-BR": "Cereais, pão e tortilhas",
   "fr": "Céréales, pain et tortillas"
  },
  "Semillas y frutos secos": {
   "en": "Seeds and nuts",
   "pt-BR": "Sementes e oleaginosas",
   "fr": "Graines et fruits à coque"
  },
  "Aceites y aderezos": {
   "en": "Oils and dressings",
   "pt-BR": "Óleos e molhos",
   "fr": "Huiles et sauces"
  },
  "Salsas y preparados": {
   "en": "Salsas and prepared foods",
   "pt-BR": "Molhos e preparados",
   "fr": "Sauces et préparations"
  },
  "Endulzantes": {
   "en": "Sweeteners",
   "pt-BR": "Adoçantes",
   "fr": "Édulcorants"
  },
  "Bebidas": {
   "en": "Drinks",
   "pt-BR": "Bebidas",
   "fr": "Boissons"
  },
  "Otros": {
   "en": "Other",
   "pt-BR": "Outros",
   "fr": "Autres"
  },
  "Huevos": {
   "en": "Eggs",
   "pt-BR": "Ovos",
   "fr": "Œufs"
  },
  "Clara": {
   "en": "Egg white",
   "pt-BR": "Clara",
   "fr": "Blanc d'œuf"
  },
  "Claras": {
   "en": "Egg whites",
   "pt-BR": "Claras",
   "fr": "Blancs d'œufs"
  },
  "Tortilla": {
   "en": "Tortilla",
   "pt-BR": "Tortilha",
   "fr": "Tortilla"
  },
  "Tortillas": {
   "en": "Tortillas",
   "pt-BR": "Tortilhas",
   "fr": "Tortillas"
  },
  "Tostada": {
   "en": "Tostada",
   "pt-BR": "Tostada",
   "fr": "Tostada"
  },
  "Tostadas": {
   "en": "Tostadas",
   "pt-BR": "Tostadas",
   "fr": "Tostadas"
  },
  "Rebanada": {
   "en": "Slice",
   "pt-BR": "Fatia",
   "fr": "Tranche"
  },
  "Rebanadas": {
   "en": "Slices",
   "pt-BR": "Fatias",
   "fr": "Tranches"
  },
  "Pieza": {
   "en": "Piece",
   "pt-BR": "Unidade",
   "fr": "Pièce"
  },
  "Piezas": {
   "en": "Pieces",
   "pt-BR": "Unidades",
   "fr": "Pièces"
  },
  "Cucharadita": {
   "en": "Teaspoon",
   "pt-BR": "Colher de chá",
   "fr": "Cuillère à café"
  },
  "Cucharaditas": {
   "en": "Teaspoons",
   "pt-BR": "Colheres de chá",
   "fr": "Cuillères à café"
  },
  "Cucharada": {
   "en": "Tablespoon",
   "pt-BR": "Colher de sopa",
   "fr": "Cuillère à soupe"
  },
  "Cucharadas": {
   "en": "Tablespoons",
   "pt-BR": "Colheres de sopa",
   "fr": "Cuillères à soupe"
  },
  "Medida": {
   "en": "Scoop",
   "pt-BR": "Medida",
   "fr": "Mesure"
  },
  "Medidas": {
   "en": "Scoops",
   "pt-BR": "Medidas",
   "fr": "Mesures"
  },
  "Proteína en polvo": {
   "en": "Protein powder",
   "pt-BR": "Proteína em pó",
   "fr": "Protéine en poudre"
  },
  "Sí la uso": {
   "en": "I use it",
   "pt-BR": "Uso",
   "fr": "J'en utilise"
  },
  "No la uso": {
   "en": "I don't use it",
   "pt-BR": "Não uso",
   "fr": "Je n'en utilise pas"
  },
  "Importar PDF o foto": {
   "en": "Import PDF or photo",
   "pt-BR": "Importar PDF ou foto",
   "fr": "Importer un PDF ou une photo"
  },
  "La rutina que te mandaron, en PDF o en imagen.": {
   "en": "The routine you were sent, as a PDF or an image.",
   "pt-BR": "A rotina que te enviaram, em PDF ou em imagem.",
   "fr": "La routine qu'on vous a envoyée, en PDF ou en image."
  },
  "Importar rutina": {
   "en": "Import routine",
   "pt-BR": "Importar rotina",
   "fr": "Importer une routine"
  },
  "Este navegador no puede leer el texto de una imagen.": {
   "en": "This browser can't read text from an image.",
   "pt-BR": "Este navegador não consegue ler o texto de uma imagem.",
   "fr": "Ce navigateur ne peut pas lire le texte d'une image."
  },
  "Actualízalo o sube la rutina en PDF.": {
   "en": "Update it or upload the routine as a PDF.",
   "pt-BR": "Atualize-o ou envie a rotina em PDF.",
   "fr": "Mettez-le à jour ou envoyez la routine en PDF."
  },
  "Leyendo la imagen…": {
   "en": "Reading the image…",
   "pt-BR": "Lendo a imagem…",
   "fr": "Lecture de l'image…"
  },
  "El texto se lee en tu teléfono, sin enviar la imagen a ningún lado. Puede tardar unos segundos.": {
   "en": "The text is read on your phone; the image isn't sent anywhere. It can take a few seconds.",
   "pt-BR": "O texto é lido no seu celular, sem enviar a imagem a lugar nenhum. Pode levar alguns segundos.",
   "fr": "Le texte est lu sur votre téléphone, sans envoyer l'image nulle part. Cela peut prendre quelques secondes."
  },
  "No encontré una rutina en esta imagen.": {
   "en": "I couldn't find a routine in this image.",
   "pt-BR": "Não encontrei uma rotina nesta imagem.",
   "fr": "Je n'ai pas trouvé de routine dans cette image."
  },
  "Funciona mejor con una captura nítida y derecha, donde se lea la tabla completa.": {
   "en": "It works best with a sharp, straight screenshot where the whole table is readable.",
   "pt-BR": "Funciona melhor com uma captura nítida e reta, onde a tabela inteira esteja legível.",
   "fr": "Cela fonctionne mieux avec une capture nette et droite, où tout le tableau est lisible."
  },
  "Encontré": {
   "en": "I found",
   "pt-BR": "Encontrei",
   "fr": "J'ai trouvé"
  },
  "rutina": {
   "en": "routine",
   "pt-BR": "rotina",
   "fr": "routine"
  },
  "con": {
   "en": "with",
   "pt-BR": "com",
   "fr": "avec"
  },
  "No pude leer las series o repeticiones de": {
   "en": "I couldn't read the sets or reps of",
   "pt-BR": "Não consegui ler as séries ou repetições de",
   "fr": "Je n'ai pas pu lire les séries ou répétitions de"
  },
  "Están marcados; corrígelos al abrir la rutina.": {
   "en": "They're highlighted; fix them when you open the routine.",
   "pt-BR": "Estão marcados; corrija ao abrir a rotina.",
   "fr": "Ils sont signalés ; corrigez-les en ouvrant la routine."
  },
  "Rutina importada": {
   "en": "Imported routine",
   "pt-BR": "Rotina importada",
   "fr": "Routine importée"
  },
  "toca un día para verlo": {
   "en": "tap a day to view it",
   "pt-BR": "toque em um dia para vê-lo",
   "fr": "touchez un jour pour le voir"
  },
  "Cambiar la rutina de hoy": {
   "en": "Change today's routine",
   "pt-BR": "Mudar a rotina de hoje",
   "fr": "Changer la routine d'aujourd'hui"
  },
  "Quitar plan": {
   "en": "Remove plan",
   "pt-BR": "Remover plano",
   "fr": "Retirer le plan"
  },
  "¿Quitar tu plan de alimentación? Lo que ya registraste en Comida se queda.": {
   "en": "Remove your meal plan? What you already logged in Food stays.",
   "pt-BR": "Remover seu plano alimentar? O que você já registrou em Alimentação continua.",
   "fr": "Retirer ton plan alimentaire ? Ce que tu as déjà enregistré dans Nutrition est conservé."
  },
  "Plan de alimentación quitado": {
   "en": "Meal plan removed",
   "pt-BR": "Plano alimentar removido",
   "fr": "Plan alimentaire retiré"
  },
  "Deltoides anterior": {
   "en": "Front Delts",
   "pt-BR": "Deltoide anterior",
   "fr": "Deltoïde antérieur"
  },
  "Deltoides posterior": {
   "en": "Rear Delts",
   "pt-BR": "Deltoide posterior",
   "fr": "Deltoïde postérieur"
  },
  "Deltoides lateral": {
   "en": "Side Delts",
   "pt-BR": "Deltoide lateral",
   "fr": "Deltoïde latéral"
  },
  "Espalda alta": {
   "en": "Upper Back",
   "pt-BR": "Parte alta das costas",
   "fr": "Haut du dos"
  },
  "Oblicuos": {
   "en": "Obliques",
   "pt-BR": "Oblíquos",
   "fr": "Obliques"
  },
  "Flexores de cadera": {
   "en": "Hip Flexors",
   "pt-BR": "Flexores do quadril",
   "fr": "Fléchisseurs de hanche"
  },
  "Tibial anterior": {
   "en": "Tibialis",
   "pt-BR": "Tibial anterior",
   "fr": "Tibial antérieur"
  },
  "El brazo no se estira del todo": {
   "en": "Arm does not straighten",
   "pt-BR": "O braço não estende por completo",
   "fr": "Le bras ne se tend pas complètement"
  },
  "El brazo se queda corto": {
   "en": "Arm stops short",
   "pt-BR": "O braço para antes do fim",
   "fr": "Le bras s'arrête trop tôt"
  },
  "Los brazos no terminan de extenderse": {
   "en": "Arms do not lock out",
   "pt-BR": "Os braços não estendem até o fim",
   "fr": "Les bras ne se verrouillent pas"
  },
  "Los brazos no se estiran del todo": {
   "en": "Arms do not straighten",
   "pt-BR": "Os braços não estendem por completo",
   "fr": "Les bras ne se tendent pas complètement"
  },
  "Los brazos suben de más": {
   "en": "Arms go too high",
   "pt-BR": "Os braços sobem demais",
   "fr": "Les bras montent trop haut"
  },
  "Los brazos bajan de más": {
   "en": "Arms go too low",
   "pt-BR": "Os braços descem demais",
   "fr": "Les bras descendent trop bas"
  },
  "Los brazos se quedan cortos": {
   "en": "Arms stop short",
   "pt-BR": "Os braços param antes do fim",
   "fr": "Les bras s'arrêtent trop tôt"
  },
  "La rodilla de atrás se queda muy arriba": {
   "en": "Back knee stays too high",
   "pt-BR": "O joelho de trás fica alto demais",
   "fr": "Le genou arrière reste trop haut"
  },
  "La espalda se despega del respaldo": {
   "en": "Back leaves the pad",
   "pt-BR": "As costas saem do encosto",
   "fr": "Le dos décolle du dossier"
  },
  "La espalda se mueve muy poco": {
   "en": "Back moves only a little",
   "pt-BR": "As costas se movem muito pouco",
   "fr": "Le dos bouge très peu"
  },
  "La espalda se encorva": {
   "en": "Back rounds",
   "pt-BR": "As costas arredondam",
   "fr": "Le dos s'arrondit"
  },
  "La espalda se encorva al jalar": {
   "en": "Back rounds in the pull",
   "pt-BR": "As costas arredondam na puxada",
   "fr": "Le dos s'arrondit pendant le tirage"
  },
  "La espalda se queda plana": {
   "en": "Back stays flat",
   "pt-BR": "As costas ficam retas",
   "fr": "Le dos reste plat"
  },
  "La barra se queda muy arriba": {
   "en": "Bar stops too high",
   "pt-BR": "A barra para alta demais",
   "fr": "La barre s'arrête trop haut"
  },
  "Además te inclinas al frente": {
   "en": "Bending forward as well",
   "pt-BR": "Inclinar-se também para a frente",
   "fr": "Se pencher aussi vers l'avant"
  },
  "El cuerpo sube de un tirón": {
   "en": "Body jerks up",
   "pt-BR": "O corpo sobe com um tranco",
   "fr": "Le corps monte par à-coup"
  },
  "El cuerpo se inclina hacia el otro lado": {
   "en": "Body leans away",
   "pt-BR": "O corpo inclina para o outro lado",
   "fr": "Le corps penche de l'autre côté"
  },
  "El cuerpo se inclina al frente para ayudarse": {
   "en": "Body leans forward to help",
   "pt-BR": "O corpo inclina para a frente para ajudar",
   "fr": "Le corps se penche en avant pour aider"
  },
  "El cuerpo se va hacia el frente": {
   "en": "Body rocks forward",
   "pt-BR": "O corpo balança para a frente",
   "fr": "Le corps bascule vers l'avant"
  },
  "El cuerpo se balancea": {
   "en": "Body swings",
   "pt-BR": "O corpo balança",
   "fr": "Le corps se balance"
  },
  "El cuerpo se balancea para ayudarse": {
   "en": "Body swings to help",
   "pt-BR": "O corpo balança para ajudar",
   "fr": "Le corps se balance pour aider"
  },
  "El cuerpo se va hacia un lado": {
   "en": "Body tips to one side",
   "pt-BR": "O corpo cai para um lado",
   "fr": "Le corps penche d'un côté"
  },
  "Recibir con las piernas rígidas": {
   "en": "Catching with stiff legs",
   "pt-BR": "Receber com as pernas rígidas",
   "fr": "Rattraper la charge jambes raides"
  },
  "El pecho se hunde": {
   "en": "Chest caves in",
   "pt-BR": "O peito afunda",
   "fr": "La poitrine s'affaisse"
  },
  "El pecho se cae hacia el frente": {
   "en": "Chest falls forward",
   "pt-BR": "O peito cai para a frente",
   "fr": "La poitrine tombe vers l'avant"
  },
  "El pecho se cierra hacia el frente": {
   "en": "Chest rolls forward",
   "pt-BR": "O peito rola para a frente",
   "fr": "La poitrine s'enroule vers l'avant"
  },
  "El pecho se queda lejos de la barra": {
   "en": "Chest stays far from the bar",
   "pt-BR": "O peito fica longe da barra",
   "fr": "La poitrine reste loin de la barre"
  },
  "El pecho sube con impulso": {
   "en": "Chest swings up",
   "pt-BR": "O peito sobe com impulso",
   "fr": "La poitrine monte avec élan"
  },
  "La barbilla se pega al pecho": {
   "en": "Chin is pulled to the chest",
   "pt-BR": "O queixo é puxado para o peito",
   "fr": "Le menton est tiré vers la poitrine"
  },
  "La barbilla se estira hacia la barra": {
   "en": "Chin reaches for the bar",
   "pt-BR": "O queixo se estica até a barra",
   "fr": "Le menton se tend vers la barre"
  },
  "La barbilla no pasa la barra": {
   "en": "Chin stays below the bar",
   "pt-BR": "O queixo fica abaixo da barra",
   "fr": "Le menton reste sous la barre"
  },
  "El codo se cae": {
   "en": "Elbow drops",
   "pt-BR": "O cotovelo cai",
   "fr": "Le coude tombe"
  },
  "El codo se despega del costado": {
   "en": "Elbow leaves the side",
   "pt-BR": "O cotovelo se afasta do corpo",
   "fr": "Le coude s'écarte du corps"
  },
  "Los codos se doblan y se vuelve un press": {
   "en": "Elbows bend into a press",
   "pt-BR": "Os cotovelos dobram e vira um press",
   "fr": "Les coudes plient et ça devient un développé"
  },
  "Los codos se doblan y se vuelve un remo": {
   "en": "Elbows bend into a row",
   "pt-BR": "Os cotovelos dobram e vira uma remada",
   "fr": "Les coudes plient et ça devient un rowing"
  },
  "Los codos se doblan de más": {
   "en": "Elbows bend too much",
   "pt-BR": "Os cotovelos dobram demais",
   "fr": "Les coudes plient trop"
  },
  "Los codos se doblan y se vuelve una extensión de tríceps": {
   "en": "Elbows bend, it becomes a pushdown",
   "pt-BR": "Os cotovelos dobram e vira uma extensão de tríceps",
   "fr": "Les coudes plient et ça devient une extension triceps"
  },
  "Los codos se van hacia el frente": {
   "en": "Elbows drift forward",
   "pt-BR": "Os cotovelos vão para a frente",
   "fr": "Les coudes partent vers l'avant"
  },
  "Los codos se caen": {
   "en": "Elbows drop",
   "pt-BR": "Os cotovelos caem",
   "fr": "Les coudes tombent"
  },
  "Los codos se abren": {
   "en": "Elbows flare out",
   "pt-BR": "Os cotovelos abrem",
   "fr": "Les coudes s'écartent"
  },
  "Los codos suben de más": {
   "en": "Elbows go too high",
   "pt-BR": "Os cotovelos sobem demais",
   "fr": "Les coudes montent trop haut"
  },
  "Los codos se separan": {
   "en": "Elbows spread apart",
   "pt-BR": "Os cotovelos se afastam",
   "fr": "Les coudes s'éloignent l'un de l'autre"
  },
  "Los codos se detienen antes de tiempo": {
   "en": "Elbows stop too early",
   "pt-BR": "Os cotovelos param cedo demais",
   "fr": "Les coudes s'arrêtent trop tôt"
  },
  "La vista se despega del peso": {
   "en": "Eyes leave the weight",
   "pt-BR": "Os olhos saem do peso",
   "fr": "Le regard quitte la charge"
  },
  "El pie cae muy adelante": {
   "en": "Foot lands too far in front",
   "pt-BR": "O pé cai muito à frente",
   "fr": "Le pied se pose trop loin devant"
  },
  "Los antebrazos se despegan de las piernas": {
   "en": "Forearms lift off the legs",
   "pt-BR": "Os antebraços saem das pernas",
   "fr": "Les avant-bras décollent des cuisses"
  },
  "Subes de más": {
   "en": "Going up too far",
   "pt-BR": "Subir demais",
   "fr": "Monter trop haut"
  },
  "Las manos se quedan muy arriba": {
   "en": "Hands stop too high",
   "pt-BR": "As mãos param altas demais",
   "fr": "Les mains s'arrêtent trop haut"
  },
  "Colgarse de los agarres": {
   "en": "Hanging on the handles",
   "pt-BR": "Pendurar-se nas alças",
   "fr": "Se suspendre aux poignées"
  },
  "La cabeza se cae hacia el frente": {
   "en": "Head drops forward",
   "pt-BR": "A cabeça cai para a frente",
   "fr": "La tête tombe vers l'avant"
  },
  "La cabeza se va hacia atrás": {
   "en": "Head is thrown back",
   "pt-BR": "A cabeça é jogada para trás",
   "fr": "La tête part en arrière"
  },
  "La cabeza se adelanta": {
   "en": "Head pokes forward",
   "pt-BR": "A cabeça avança",
   "fr": "La tête avance"
  },
  "La cabeza empuja hacia el frente": {
   "en": "Head pushes forward",
   "pt-BR": "A cabeça empurra para a frente",
   "fr": "La tête pousse vers l'avant"
  },
  "Los talones se despegan del piso": {
   "en": "Heels come off the floor",
   "pt-BR": "Os calcanhares saem do chão",
   "fr": "Les talons décollent du sol"
  },
  "Los talones suben solo a la mitad": {
   "en": "Heels rise only half of the way",
   "pt-BR": "Os calcanhares sobem só até a metade",
   "fr": "Les talons ne montent qu'à moitié"
  },
  "La cadera queda muy arriba": {
   "en": "Hips are too high",
   "pt-BR": "O quadril fica alto demais",
   "fr": "Les hanches sont trop hautes"
  },
  "La cadera se dobla": {
   "en": "Hips bend",
   "pt-BR": "O quadril dobra",
   "fr": "Les hanches se plient"
  },
  "La cadera se despega del banco": {
   "en": "Hips come off the bench",
   "pt-BR": "O quadril sai do banco",
   "fr": "Les hanches décollent du banc"
  },
  "La cadera se cae": {
   "en": "Hips drop",
   "pt-BR": "O quadril cai",
   "fr": "Les hanches tombent"
  },
  "La cadera sube para ayudarse": {
   "en": "Hips lift to help",
   "pt-BR": "O quadril sobe para ajudar",
   "fr": "Les hanches montent pour aider"
  },
  "La cadera se abre": {
   "en": "Hips roll open",
   "pt-BR": "O quadril abre",
   "fr": "Les hanches s'ouvrent"
  },
  "La cadera se hunde": {
   "en": "Hips sag",
   "pt-BR": "O quadril afunda",
   "fr": "Les hanches s'affaissent"
  },
  "La cadera se va hacia atrás para jalar": {
   "en": "Hips sit back to pull",
   "pt-BR": "O quadril vai para trás para puxar",
   "fr": "Les hanches reculent pour tirer"
  },
  "La cadera empieza muy abajo": {
   "en": "Hips start too low",
   "pt-BR": "O quadril começa baixo demais",
   "fr": "Les hanches partent trop bas"
  },
  "La cadera se queda muy abajo": {
   "en": "Hips stop too low",
   "pt-BR": "O quadril para baixo demais",
   "fr": "Les hanches s'arrêtent trop bas"
  },
  "La cadera gira con el remo": {
   "en": "Hips turn with the row",
   "pt-BR": "O quadril gira com a remada",
   "fr": "Les hanches tournent avec le rowing"
  },
  "Las rodillas se doblan de más": {
   "en": "Knees bend too much",
   "pt-BR": "Os joelhos dobram demais",
   "fr": "Les genoux plient trop"
  },
  "Las rodillas se meten": {
   "en": "Knees cave in",
   "pt-BR": "Os joelhos caem para dentro",
   "fr": "Les genoux rentrent vers l'intérieur"
  },
  "Las rodillas no se estiran": {
   "en": "Knees do not straighten",
   "pt-BR": "Os joelhos não estendem",
   "fr": "Les genoux ne se tendent pas"
  },
  "Las rodillas apuntan hacia afuera": {
   "en": "Knees point outwards",
   "pt-BR": "Os joelhos apontam para fora",
   "fr": "Les genoux pointent vers l'extérieur"
  },
  "Las rodillas se suben": {
   "en": "Knees pull up",
   "pt-BR": "Os joelhos sobem",
   "fr": "Les genoux remontent"
  },
  "Las rodillas se quedan muy abajo": {
   "en": "Knees stay too low",
   "pt-BR": "Os joelhos ficam baixos demais",
   "fr": "Les genoux restent trop bas"
  },
  "Caer con las piernas rígidas": {
   "en": "Landing on stiff legs",
   "pt-BR": "Aterrissar com as pernas rígidas",
   "fr": "Réception jambes raides"
  },
  "Inclinarse hacia atrás al final": {
   "en": "Leaning back at the top",
   "pt-BR": "Inclinar-se para trás no topo",
   "fr": "Se pencher en arrière en haut"
  },
  "Inclinarse hacia atrás para ayudarse": {
   "en": "Leaning back to help",
   "pt-BR": "Inclinar-se para trás para ajudar",
   "fr": "Se pencher en arrière pour aider"
  },
  "Inclinarse hacia atrás para jalar": {
   "en": "Leaning back to pull",
   "pt-BR": "Inclinar-se para trás para puxar",
   "fr": "Se pencher en arrière pour tirer"
  },
  "Inclinarse mucho hacia atrás": {
   "en": "Leaning far back",
   "pt-BR": "Inclinar-se muito para trás",
   "fr": "Se pencher loin en arrière"
  },
  "Recargarse en el peso": {
   "en": "Leaning on the weight",
   "pt-BR": "Apoiar-se no peso",
   "fr": "S'appuyer sur la charge"
  },
  "Inclinarse para impulsarse": {
   "en": "Leaning over to push off",
   "pt-BR": "Inclinar-se para dar impulso",
   "fr": "Se pencher pour prendre de l'élan"
  },
  "Inclinarse demasiado hacia atrás": {
   "en": "Leaning too far back",
   "pt-BR": "Inclinar-se demais para trás",
   "fr": "Se pencher trop en arrière"
  },
  "La pierna se queda a la mitad": {
   "en": "Leg stops halfway",
   "pt-BR": "A perna para na metade",
   "fr": "La jambe s'arrête à mi-chemin"
  },
  "Las piernas cierran solo a la mitad": {
   "en": "Legs close only halfway",
   "pt-BR": "As pernas fecham só até a metade",
   "fr": "Les jambes ne se ferment qu'à moitié"
  },
  "Las piernas patean para ayudarse": {
   "en": "Legs kick to help",
   "pt-BR": "As pernas chutam para ajudar",
   "fr": "Les jambes donnent un coup pour aider"
  },
  "Las piernas suben muy poco": {
   "en": "Legs lift only a little",
   "pt-BR": "As pernas sobem muito pouco",
   "fr": "Les jambes montent très peu"
  },
  "Las piernas abren solo a la mitad": {
   "en": "Legs open only halfway",
   "pt-BR": "As pernas abrem só até a metade",
   "fr": "Les jambes ne s'ouvrent qu'à moitié"
  },
  "Las piernas se quedan muy rectas": {
   "en": "Legs stay too straight",
   "pt-BR": "As pernas ficam retas demais",
   "fr": "Les jambes restent trop tendues"
  },
  "La espalda baja se arquea": {
   "en": "Lower back arches",
   "pt-BR": "A lombar arqueia",
   "fr": "Le bas du dos se cambre"
  },
  "La espalda baja se despega del piso": {
   "en": "Lower back lifts off the floor",
   "pt-BR": "A lombar sai do chão",
   "fr": "Le bas du dos décolle du sol"
  },
  "El movimiento es muy corto": {
   "en": "Movement is too small",
   "pt-BR": "O movimento é curto demais",
   "fr": "Le mouvement est trop court"
  },
  "Falta profundidad": {
   "en": "Not deep enough",
   "pt-BR": "Falta profundidade",
   "fr": "Pas assez profond"
  },
  "Falta recorrido": {
   "en": "Not far enough",
   "pt-BR": "Falta amplitude",
   "fr": "Pas assez loin"
  },
  "Solo la mitad del recorrido": {
   "en": "Only half of the way",
   "pt-BR": "Só metade do percurso",
   "fr": "Seulement la moitié du mouvement"
  },
  "Bajas solo a la mitad": {
   "en": "Only half of the way down",
   "pt-BR": "Só metade da descida",
   "fr": "Seulement la moitié de la descente"
  },
  "Solo se mueven los brazos": {
   "en": "Only the arms move",
   "pt-BR": "Só os braços se movem",
   "fr": "Seuls les bras bougent"
  },
  "Jalar del cuello": {
   "en": "Pulling on the neck",
   "pt-BR": "Puxar o pescoço",
   "fr": "Tirer sur la nuque"
  },
  "Las costillas se abren y la espalda se arquea": {
   "en": "Ribs lift and the back arches",
   "pt-BR": "As costelas sobem e as costas arqueiam",
   "fr": "Les côtes se soulèvent et le dos se cambre"
  },
  "Repeticiones muy rápidas": {
   "en": "Rushing the reps",
   "pt-BR": "Repetições apressadas",
   "fr": "Répétitions trop rapides"
  },
  "Los hombros se suben a las orejas": {
   "en": "Shoulders creep up to the ears",
   "pt-BR": "Os ombros sobem até as orelhas",
   "fr": "Les épaules remontent vers les oreilles"
  },
  "Los hombros suben muy poco": {
   "en": "Shoulders rise only a little",
   "pt-BR": "Os ombros sobem muito pouco",
   "fr": "Les épaules montent très peu"
  },
  "Los hombros se van hacia el frente": {
   "en": "Shoulders roll forward",
   "pt-BR": "Os ombros rolam para a frente",
   "fr": "Les épaules s'enroulent vers l'avant"
  },
  "La sentadilla queda muy alta": {
   "en": "Squat is too shallow",
   "pt-BR": "O agachamento fica raso demais",
   "fr": "Le squat n'est pas assez profond"
  },
  "Hacer sentadilla en vez de bisagra de cadera": {
   "en": "Squatting instead of hinging",
   "pt-BR": "Agachar em vez de dobrar o quadril",
   "fr": "S'accroupir au lieu de fléchir les hanches"
  },
  "Detenerse antes de tiempo": {
   "en": "Stopping too early",
   "pt-BR": "Parar cedo demais",
   "fr": "S'arrêter trop tôt"
  },
  "Demasiado sube y baja": {
   "en": "Too much up and down",
   "pt-BR": "Sobe e desce demais",
   "fr": "Trop de mouvement de haut en bas"
  },
  "El torso se va sobre la pierna de adelante": {
   "en": "Torso tips over the front leg",
   "pt-BR": "O tronco cai sobre a perna da frente",
   "fr": "Le buste bascule sur la jambe avant"
  },
  "El tronco cede al jalón": {
   "en": "Trunk gives way to the pull",
   "pt-BR": "O tronco cede à puxada",
   "fr": "Le tronc cède à la traction"
  },
  "El tronco gira": {
   "en": "Trunk twists",
   "pt-BR": "O tronco gira",
   "fr": "Le tronc pivote"
  },
  "La espalda alta se encorva": {
   "en": "Upper back slouches",
   "pt-BR": "A parte alta das costas curva",
   "fr": "Le haut du dos s'affaisse"
  },
  "El peso se va hacia el frente": {
   "en": "Weight drifts forward",
   "pt-BR": "O peso vai para a frente",
   "fr": "La charge part vers l'avant"
  },
  "Las muñecas se doblan hacia atrás": {
   "en": "Wrists bend back",
   "pt-BR": "Os punhos dobram para trás",
   "fr": "Les poignets se cassent vers l'arrière"
  },
  "Ver en 3D": {
   "en": "View in 3D",
   "pt-BR": "Ver em 3D",
   "fr": "Voir en 3D"
  },
  "Cargando animación…": {
   "en": "Loading animation…",
   "pt-BR": "Carregando animação…",
   "fr": "Chargement de l'animation…"
  },
  "No se pudo cargar la animación. Revisa tu conexión y toca para reintentar.": {
   "en": "Couldn't load the animation. Check your connection and tap to retry.",
   "pt-BR": "Não foi possível carregar a animação. Verifique sua conexão e toque para tentar de novo.",
   "fr": "Impossible de charger l'animation. Vérifie ta connexion et touche pour réessayer."
  },
  "Tu dispositivo no puede mostrar 3D.": {
   "en": "Your device can't show 3D.",
   "pt-BR": "Seu dispositivo não consegue mostrar 3D.",
   "fr": "Ton appareil ne peut pas afficher la 3D."
  },
  "Arrastra para girar · pellizca para acercar · toca un músculo": {
   "en": "Drag to rotate · pinch to zoom · tap a muscle",
   "pt-BR": "Arraste para girar · faça pinça para aproximar · toque em um músculo",
   "fr": "Fais glisser pour tourner · pince pour zoomer · touche un muscle"
  },
  "Errores comunes": {
   "en": "Common mistakes",
   "pt-BR": "Erros comuns",
   "fr": "Erreurs fréquentes"
  },
  "Con el error": {
   "en": "With the mistake",
   "pt-BR": "Com o erro",
   "fr": "Avec l'erreur"
  },
  "Forma correcta": {
   "en": "Correct form",
   "pt-BR": "Forma correta",
   "fr": "Bonne exécution"
  },
  "Pausar": {
   "en": "Pause",
   "pt-BR": "Pausar",
   "fr": "Pause"
  },
  "Reproducir": {
   "en": "Play",
   "pt-BR": "Reproduzir",
   "fr": "Lecture"
  },
  "Animación de referencia hecha por computadora: es una guía, no sustituye a tu entrenador. Se descarga de internet la primera vez.": {
   "en": "Computer-made reference animation: a guide, not a replacement for your coach. It downloads from the internet the first time.",
   "pt-BR": "Animação de referência feita por computador: é um guia, não substitui seu treinador. É baixada da internet na primeira vez.",
   "fr": "Animation de référence générée par ordinateur : un guide, qui ne remplace pas ton coach. Elle se télécharge depuis Internet la première fois."
  },
  "Animación 3D:": {
   "en": "3D animation:",
   "pt-BR": "Animação 3D:",
   "fr": "Animation 3D :"
  },
  "· máquinas:": {
   "en": "· machines:",
   "pt-BR": "· máquinas:",
   "fr": "· machines :"
  },
  "· licencia MIT": {
   "en": "· MIT license",
   "pt-BR": "· licença MIT",
   "fr": "· licence MIT"
  },
  "Descargando… La primera vez son unos 2 MB y puede tardar con mala señal.": {
   "en": "Downloading… The first time is about 2 MB and can take a while on a weak signal.",
   "pt-BR": "Baixando… Na primeira vez são cerca de 2 MB e pode demorar com sinal fraco.",
   "fr": "Téléchargement… La première fois, environ 2 Mo : cela peut être long avec un réseau faible."
  },
  "Favoritos": {
   "en": "Favorites",
   "pt-BR": "Favoritos",
   "fr": "Favoris"
  },
  "Agregar a favoritos": {
   "en": "Add to favorites",
   "pt-BR": "Adicionar aos favoritos",
   "fr": "Ajouter aux favoris"
  },
  "Quitar de favoritos": {
   "en": "Remove from favorites",
   "pt-BR": "Remover dos favoritos",
   "fr": "Retirer des favoris"
  },
  "Toca la estrella para dejar un alimento fijo arriba.": {
   "en": "Tap the star to keep a food pinned at the top.",
   "pt-BR": "Toque na estrela para deixar um alimento fixo no topo.",
   "fr": "Touche l'étoile pour garder un aliment épinglé en haut."
  },
  "Ya tienes 40 favoritos. Quita uno para agregar otro.": {
   "en": "You already have 40 favorites. Remove one to add another.",
   "pt-BR": "Você já tem 40 favoritos. Remova um para adicionar outro.",
   "fr": "Tu as déjà 40 favoris. Retires-en un pour en ajouter un autre."
  },
  "Horario": {
   "en": "Schedule",
   "pt-BR": "Horário",
   "fr": "Horaire"
  },
  "Bloques, imprevistos y categorías": {
   "en": "Blocks, unexpected events and categories",
   "pt-BR": "Blocos, imprevistos e categorias",
   "fr": "Blocs, imprévus et catégories"
  },
  "Perfil de atleta": {
   "en": "Athlete profile",
   "pt-BR": "Perfil de atleta",
   "fr": "Profil d'athlète"
  },
  "Tus deportes, nivel y marcas": {
   "en": "Your sports, level and personal bests",
   "pt-BR": "Seus esportes, nível e marcas",
   "fr": "Vos sports, niveau et records"
  },
  "Marca todos los deportes que practicas. Según lo que elijas cambian las marcas que llenas aquí y lo que la app te ofrece registrar.": {
   "en": "Tick every sport you practice. Your choices change the marks you fill in here and what the app offers you to log.",
   "pt-BR": "Marque todos os esportes que pratica. Conforme a escolha mudam as marcas que preenche aqui e o que o app oferece para registrar.",
   "fr": "Cochez tous les sports que vous pratiquez. Vos choix changent les records à renseigner ici et ce que l'app vous propose d'enregistrer."
  },
  "Nivel": {
   "en": "Level",
   "pt-BR": "Nível",
   "fr": "Niveau"
  },
  "Principiante": {
   "en": "Beginner",
   "pt-BR": "Iniciante",
   "fr": "Débutant"
  },
  "Intermedio": {
   "en": "Intermediate",
   "pt-BR": "Intermediário",
   "fr": "Intermédiaire"
  },
  "Avanzado": {
   "en": "Advanced",
   "pt-BR": "Avançado",
   "fr": "Avancé"
  },
  "Competidor": {
   "en": "Competitor",
   "pt-BR": "Competidor",
   "fr": "Compétiteur"
  },
  "Días de entrenamiento por semana": {
   "en": "Training days per week",
   "pt-BR": "Dias de treino por semana",
   "fr": "Jours d'entraînement par semaine"
  },
  "Objetivo principal": {
   "en": "Main goal",
   "pt-BR": "Objetivo principal",
   "fr": "Objectif principal"
  },
  "Fuerza / Gym": {
   "en": "Strength / Gym",
   "pt-BR": "Força / Academia",
   "fr": "Force / Salle"
  },
  "Running": {
   "en": "Running",
   "pt-BR": "Corrida",
   "fr": "Course à pied"
  },
  "Ciclismo": {
   "en": "Cycling",
   "pt-BR": "Ciclismo",
   "fr": "Cyclisme"
  },
  "Natación": {
   "en": "Swimming",
   "pt-BR": "Natação",
   "fr": "Natation"
  },
  "Box / combate": {
   "en": "Boxing / combat",
   "pt-BR": "Boxe / combate",
   "fr": "Boxe / combat"
  },
  "Funcional / CrossFit": {
   "en": "Functional / CrossFit",
   "pt-BR": "Funcional / CrossFit",
   "fr": "Fonctionnel / CrossFit"
  },
  "Calistenia": {
   "en": "Calisthenics",
   "pt-BR": "Calistenia",
   "fr": "Callisthénie"
  },
  "Escalada": {
   "en": "Climbing",
   "pt-BR": "Escalada",
   "fr": "Escalade"
  },
  "Fisio / rehabilitación": {
   "en": "Physio / rehab",
   "pt-BR": "Fisio / reabilitação",
   "fr": "Kiné / rééducation"
  },
  "Caminata / senderismo": {
   "en": "Walking / hiking",
   "pt-BR": "Caminhada / trilha",
   "fr": "Marche / randonnée"
  },
  "Yoga / movilidad": {
   "en": "Yoga / mobility",
   "pt-BR": "Yoga / mobilidade",
   "fr": "Yoga / mobilité"
  },
  "Deporte de equipo": {
   "en": "Team sport",
   "pt-BR": "Esporte coletivo",
   "fr": "Sport collectif"
  },
  "Cardio y otros deportes": {
   "en": "Cardio and other sports",
   "pt-BR": "Cardio e outros esportes",
   "fr": "Cardio et autres sports"
  },
  "Últimos 7 días": {
   "en": "Last 7 days",
   "pt-BR": "Últimos 7 dias",
   "fr": "7 derniers jours"
  },
  "Registrar actividad": {
   "en": "Log activity",
   "pt-BR": "Registrar atividade",
   "fr": "Enregistrer une activité"
  },
  "Editar actividad": {
   "en": "Edit activity",
   "pt-BR": "Editar atividade",
   "fr": "Modifier l'activité"
  },
  "Eliminar actividad": {
   "en": "Delete activity",
   "pt-BR": "Excluir atividade",
   "fr": "Supprimer l'activité"
  },
  "¿Eliminar esta actividad?": {
   "en": "Delete this activity?",
   "pt-BR": "Excluir esta atividade?",
   "fr": "Supprimer cette activité ?"
  },
  "Deporte": {
   "en": "Sport",
   "pt-BR": "Esporte",
   "fr": "Sport"
  },
  "Tipo de sesión": {
   "en": "Session type",
   "pt-BR": "Tipo de sessão",
   "fr": "Type de séance"
  },
  "Distancia": {
   "en": "Distance",
   "pt-BR": "Distância",
   "fr": "Distance"
  },
  "FC media": {
   "en": "Avg HR",
   "pt-BR": "FC média",
   "fr": "FC moyenne"
  },
  "FC máxima": {
   "en": "Max HR",
   "pt-BR": "FC máxima",
   "fr": "FC max"
  },
  "Desnivel": {
   "en": "Elevation gain",
   "pt-BR": "Desnível",
   "fr": "Dénivelé"
  },
  "Potencia media": {
   "en": "Avg power",
   "pt-BR": "Potência média",
   "fr": "Puissance moyenne"
  },
  "Cadencia": {
   "en": "Cadence",
   "pt-BR": "Cadência",
   "fr": "Cadence"
  },
  "Pasos": {
   "en": "Steps",
   "pt-BR": "Passos",
   "fr": "Pas"
  },
  "Rounds": {
   "en": "Rounds",
   "pt-BR": "Rounds",
   "fr": "Rounds"
  },
  "Minutos por round": {
   "en": "Minutes per round",
   "pt-BR": "Minutos por round",
   "fr": "Minutes par round"
  },
  "Nombre o descripción": {
   "en": "Name or description",
   "pt-BR": "Nome ou descrição",
   "fr": "Nom ou description"
  },
  "Resultado": {
   "en": "Result",
   "pt-BR": "Resultado",
   "fr": "Résultat"
  },
  "Grado máximo": {
   "en": "Max grade",
   "pt-BR": "Grau máximo",
   "fr": "Cotation max"
  },
  "Encadenes": {
   "en": "Sends",
   "pt-BR": "Encadeamentos",
   "fr": "Enchaînements"
  },
  "Intentos": {
   "en": "Attempts",
   "pt-BR": "Tentativas",
   "fr": "Essais"
  },
  "Dolor antes": {
   "en": "Pain before",
   "pt-BR": "Dor antes",
   "fr": "Douleur avant"
  },
  "Dolor después": {
   "en": "Pain after",
   "pt-BR": "Dor depois",
   "fr": "Douleur après"
  },
  "Tiempo total de carrera": {
   "en": "Total running time",
   "pt-BR": "Tempo total de corrida",
   "fr": "Temps total de course"
  },
  "Tiempo por estación": {
   "en": "Time per station",
   "pt-BR": "Tempo por estação",
   "fr": "Temps par station"
  },
  "opcional": {
   "en": "optional",
   "pt-BR": "opcional",
   "fr": "facultatif"
  },
  "Esfuerzo percibido (RPE)": {
   "en": "Perceived effort (RPE)",
   "pt-BR": "Esforço percebido (RPE)",
   "fr": "Effort perçu (RPE)"
  },
  "Categoría": {
   "en": "Category",
   "pt-BR": "Categoria",
   "fr": "Catégorie"
  },
  "Alberca": {
   "en": "Pool",
   "pt-BR": "Piscina",
   "fr": "Bassin"
  },
  "Estilo principal": {
   "en": "Main stroke",
   "pt-BR": "Estilo principal",
   "fr": "Nage principale"
  },
  "Cómo te sentiste, clima, ruta...": {
   "en": "How you felt, weather, route...",
   "pt-BR": "Como se sentiu, clima, rota...",
   "fr": "Ressenti, météo, parcours..."
  },
  "Anota al menos el tiempo o la distancia.": {
   "en": "Enter at least time or distance.",
   "pt-BR": "Anote pelo menos o tempo ou a distância.",
   "fr": "Saisissez au moins le temps ou la distance."
  },
  "Ritmo": {
   "en": "Pace",
   "pt-BR": "Ritmo",
   "fr": "Allure"
  },
  "Velocidad": {
   "en": "Speed",
   "pt-BR": "Velocidade",
   "fr": "Vitesse"
  },
  "sesión": {
   "en": "session",
   "pt-BR": "sessão",
   "fr": "séance"
  },
  "sesiones": {
   "en": "sessions",
   "pt-BR": "sessões",
   "fr": "séances"
  },
  "Rodaje suave": {
   "en": "Easy run",
   "pt-BR": "Rodagem leve",
   "fr": "Footing"
  },
  "Series": {
   "en": "Intervals",
   "pt-BR": "Séries",
   "fr": "Fractionné"
  },
  "Tirada larga": {
   "en": "Long run",
   "pt-BR": "Longão",
   "fr": "Sortie longue"
  },
  "Competencia": {
   "en": "Race",
   "pt-BR": "Competição",
   "fr": "Compétition"
  },
  "Ruta": {
   "en": "Road",
   "pt-BR": "Estrada",
   "fr": "Route"
  },
  "Montaña": {
   "en": "Mountain",
   "pt-BR": "Montanha",
   "fr": "VTT"
  },
  "Rodillo / spinning": {
   "en": "Trainer / spinning",
   "pt-BR": "Rolo / spinning",
   "fr": "Home trainer / spinning"
  },
  "Técnica": {
   "en": "Technique",
   "pt-BR": "Técnica",
   "fr": "Technique"
  },
  "Aeróbico": {
   "en": "Aerobic",
   "pt-BR": "Aeróbico",
   "fr": "Aérobie"
  },
  "Aguas abiertas": {
   "en": "Open water",
   "pt-BR": "Águas abertas",
   "fr": "Eau libre"
  },
  "Saco": {
   "en": "Bag",
   "pt-BR": "Saco",
   "fr": "Sac"
  },
  "Sombra": {
   "en": "Shadow",
   "pt-BR": "Sombra",
   "fr": "Shadow"
  },
  "Manoplas": {
   "en": "Mitts",
   "pt-BR": "Manoplas",
   "fr": "Pattes d'ours"
  },
  "Sparring": {
   "en": "Sparring",
   "pt-BR": "Sparring",
   "fr": "Sparring"
  },
  "Acondicionamiento": {
   "en": "Conditioning",
   "pt-BR": "Condicionamento",
   "fr": "Condition physique"
  },
  "Por tiempo": {
   "en": "For time",
   "pt-BR": "Por tempo",
   "fr": "For time"
  },
  "Simulación completa": {
   "en": "Full simulation",
   "pt-BR": "Simulação completa",
   "fr": "Simulation complète"
  },
  "Media simulación": {
   "en": "Half simulation",
   "pt-BR": "Meia simulação",
   "fr": "Demi-simulation"
  },
  "Estaciones": {
   "en": "Stations",
   "pt-BR": "Estações",
   "fr": "Stations"
  },
  "Carrera comprometida": {
   "en": "Compromised running",
   "pt-BR": "Corrida comprometida",
   "fr": "Course compromise"
  },
  "Fuerza": {
   "en": "Strength",
   "pt-BR": "Força",
   "fr": "Force"
  },
  "Resistencia": {
   "en": "Endurance",
   "pt-BR": "Resistência",
   "fr": "Endurance"
  },
  "Skills": {
   "en": "Skills",
   "pt-BR": "Skills",
   "fr": "Skills"
  },
  "Movilidad": {
   "en": "Mobility",
   "pt-BR": "Mobilidade",
   "fr": "Mobilité"
  },
  "Boulder": {
   "en": "Bouldering",
   "pt-BR": "Boulder",
   "fr": "Bloc"
  },
  "Deportiva": {
   "en": "Sport climbing",
   "pt-BR": "Esportiva",
   "fr": "Voie"
  },
  "Roca": {
   "en": "Rock",
   "pt-BR": "Rocha",
   "fr": "Falaise"
  },
  "Ejercicios en casa": {
   "en": "Home exercises",
   "pt-BR": "Exercícios em casa",
   "fr": "Exercices à domicile"
  },
  "Sesión con fisioterapeuta": {
   "en": "Session with physio",
   "pt-BR": "Sessão com fisioterapeuta",
   "fr": "Séance avec kiné"
  },
  "Readaptación": {
   "en": "Return to play",
   "pt-BR": "Readaptação",
   "fr": "Réathlétisation"
  },
  "Partido": {
   "en": "Match",
   "pt-BR": "Jogo",
   "fr": "Match"
  },
  "Por deporte": {
   "en": "By sport",
   "pt-BR": "Por esporte",
   "fr": "Par sport"
  },
  "Rutinas por deporte": {
   "en": "Routines by sport",
   "pt-BR": "Rotinas por esporte",
   "fr": "Routines par sport"
  },
  "Agregar a mis rutinas": {
   "en": "Add to my routines",
   "pt-BR": "Adicionar às minhas rotinas",
   "fr": "Ajouter à mes routines"
  },
  "Rutinas base para empezar. Al agregarla queda en Mis rutinas y la puedes editar, programar en tu semana y registrar como cualquier otra.": {
   "en": "Starter routines. Once added it sits in My routines and you can edit, schedule and log it like any other.",
   "pt-BR": "Rotinas base para começar. Ao adicionar fica em Minhas rotinas e você pode editar, programar e registrar como qualquer outra.",
   "fr": "Routines de base. Une fois ajoutée, elle est dans Mes routines : modifiez-la, planifiez-la et enregistrez-la comme les autres."
  },
  "Ejemplo general. Tu fisioterapeuta indica los ejercicios y la dosis para tu caso.": {
   "en": "General example. Your physiotherapist sets the exercises and dose for your case.",
   "pt-BR": "Exemplo geral. Seu fisioterapeuta indica os exercícios e a dose para o seu caso.",
   "fr": "Exemple général. Votre kiné indique les exercices et la dose pour votre cas."
  },
  "Marca en 5 km": {
   "en": "5K best",
   "pt-BR": "Marca em 5 km",
   "fr": "Record 5 km"
  },
  "Marca en 10 km": {
   "en": "10K best",
   "pt-BR": "Marca em 10 km",
   "fr": "Record 10 km"
  },
  "Medio maratón": {
   "en": "Half marathon",
   "pt-BR": "Meia maratona",
   "fr": "Semi-marathon"
  },
  "Maratón": {
   "en": "Marathon",
   "pt-BR": "Maratona",
   "fr": "Marathon"
  },
  "Kilómetros por semana": {
   "en": "Kilometers per week",
   "pt-BR": "Quilômetros por semana",
   "fr": "Kilomètres par semaine"
  },
  "Sentadilla (1RM)": {
   "en": "Squat (1RM)",
   "pt-BR": "Agachamento (1RM)",
   "fr": "Squat (1RM)"
  },
  "Press de banca (1RM)": {
   "en": "Bench press (1RM)",
   "pt-BR": "Supino (1RM)",
   "fr": "Développé couché (1RM)"
  },
  "Peso muerto (1RM)": {
   "en": "Deadlift (1RM)",
   "pt-BR": "Levantamento terra (1RM)",
   "fr": "Soulevé de terre (1RM)"
  },
  "Años entrenando": {
   "en": "Years training",
   "pt-BR": "Anos treinando",
   "fr": "Années d'entraînement"
  },
  "Años practicando": {
   "en": "Years practicing",
   "pt-BR": "Anos praticando",
   "fr": "Années de pratique"
  },
  "Mejor tiempo": {
   "en": "Best time",
   "pt-BR": "Melhor tempo",
   "fr": "Meilleur temps"
  },
  "Próxima competencia": {
   "en": "Next competition",
   "pt-BR": "Próxima competição",
   "fr": "Prochaine compétition"
  },
  "Dominadas seguidas": {
   "en": "Pull-ups in a row",
   "pt-BR": "Barras seguidas",
   "fr": "Tractions d'affilée"
  },
  "Flexiones seguidas": {
   "en": "Push-ups in a row",
   "pt-BR": "Flexões seguidas",
   "fr": "Pompes d'affilée"
  },
  "Fondos seguidos": {
   "en": "Dips in a row",
   "pt-BR": "Paralelas seguidas",
   "fr": "Dips d'affilée"
  },
  "Personalizar": {
   "en": "Customize",
   "pt-BR": "Personalizar",
   "fr": "Personnaliser"
  },
  "Apaga lo que no uses: desaparece del menú y de Hoy. Tus datos no se borran y puedes volver a encenderlo cuando quieras.": {
   "en": "Turn off what you don't use: it disappears from the menu and Today. Your data isn't deleted and you can turn it back on anytime.",
   "pt-BR": "Desligue o que não usa: some do menu e de Hoje. Seus dados não são apagados e você pode religar quando quiser.",
   "fr": "Désactivez ce que vous n'utilisez pas : cela disparaît du menu et d'Aujourd'hui. Vos données ne sont pas supprimées et vous pouvez le réactiver à tout moment."
  },
  "Rutinas, registro de entrenamiento y progreso": {
   "en": "Routines, workout logging and progress",
   "pt-BR": "Rotinas, registro de treino e progresso",
   "fr": "Routines, suivi d'entraînement et progression"
  },
  "Registro de alimentos, metas y plan de alimentación": {
   "en": "Food logging, goals and meal plan",
   "pt-BR": "Registro de alimentos, metas e plano alimentar",
   "fr": "Suivi alimentaire, objectifs et plan alimentaire"
  },
  "Hábitos del día, rachas e hidratación": {
   "en": "Daily habits, streaks and hydration",
   "pt-BR": "Hábitos do dia, sequências e hidratação",
   "fr": "Habitudes du jour, séries et hydratation"
  },
  "Peso, medidas y composición corporal": {
   "en": "Weight, measurements and body composition",
   "pt-BR": "Peso, medidas e composição corporal",
   "fr": "Poids, mesures et composition corporelle"
  },
  "El reporte semanal para tu especialista": {
   "en": "The weekly report for your specialist",
   "pt-BR": "O relatório semanal para seu especialista",
   "fr": "Le bilan hebdomadaire pour votre spécialiste"
  },
  "Citas con tus especialistas": {
   "en": "Appointments with your specialists",
   "pt-BR": "Consultas com seus especialistas",
   "fr": "Rendez-vous avec vos spécialistes"
  },
  "Entrenamiento": {
   "en": "Training",
   "pt-BR": "Treino",
   "fr": "Entraînement"
  },
  "Solo palomear ejercicios": {
   "en": "Just tick off exercises",
   "pt-BR": "Só marcar exercícios",
   "fr": "Cocher seulement les exercices"
  },
  "Sin anotar peso ni repeticiones: una palomita por ejercicio": {
   "en": "No weight or reps to enter: one tick per exercise",
   "pt-BR": "Sem anotar peso nem repetições: uma marca por exercício",
   "fr": "Sans saisir poids ni répétitions : une coche par exercice"
  },
  "incluida": {
   "en": "included",
   "pt-BR": "incluída",
   "fr": "incluse"
  },
  "Fórmulas": {
   "en": "Formulas",
   "pt-BR": "Fórmulas",
   "fr": "Formules"
  },
  "fórmulas": {
   "en": "formulas",
   "pt-BR": "fórmulas",
   "fr": "formules"
  },
  "Marca las fórmulas que quieres usar. El % de grasa y el IMC del reporte son el promedio de las que marques; si no marcas ninguna se usa la más completa.": {
   "en": "Tick the formulas you want to use. The report's body fat % and BMI are the average of the ticked ones; with none ticked the most complete one is used.",
   "pt-BR": "Marque as fórmulas que quer usar. O % de gordura e o IMC do relatório são a média das marcadas; sem nenhuma marcada usa-se a mais completa.",
   "fr": "Cochez les formules à utiliser. Le % de graisse et l'IMC du rapport sont la moyenne des formules cochées ; sans sélection, la plus complète est utilisée."
  },
  "Ninguna": {
   "en": "None",
   "pt-BR": "Nenhuma",
   "fr": "Aucune"
  },
  "Aún no hay datos suficientes para ninguna fórmula.": {
   "en": "Not enough data for any formula yet.",
   "pt-BR": "Ainda não há dados suficientes para nenhuma fórmula.",
   "fr": "Pas encore assez de données pour une formule."
  },
  "Promedio de las marcadas": {
   "en": "Average of ticked",
   "pt-BR": "Média das marcadas",
   "fr": "Moyenne des cochées"
  },
  "Fórmula marcada": {
   "en": "Ticked formula",
   "pt-BR": "Fórmula marcada",
   "fr": "Formule cochée"
  },
  "Automático (la más completa)": {
   "en": "Automatic (most complete)",
   "pt-BR": "Automático (a mais completa)",
   "fr": "Automatique (la plus complète)"
  },
  "IMC usado": {
   "en": "BMI used",
   "pt-BR": "IMC usado",
   "fr": "IMC utilisé"
  },
  "Promedio": {
   "en": "Average",
   "pt-BR": "Média",
   "fr": "Moyenne"
  },
  "% de grasa:": {
   "en": "Body fat %:",
   "pt-BR": "% de gordura:",
   "fr": "% de graisse :"
  },
  "promedio de las fórmulas marcadas": {
   "en": "average of ticked formulas",
   "pt-BR": "média das fórmulas marcadas",
   "fr": "moyenne des formules cochées"
  },
  "Completa los pliegues de alguna fórmula para calcular el % de grasa.": {
   "en": "Fill in the skinfolds of a formula to calculate body fat %.",
   "pt-BR": "Preencha as dobras de alguma fórmula para calcular o % de gordura.",
   "fr": "Renseignez les plis d'une formule pour calculer le % de graisse."
  },
  "% de grasa por fórmula": {
   "en": "Body fat % by formula",
   "pt-BR": "% de gordura por fórmula",
   "fr": "% de graisse par formule"
  },
  "en el promedio": {
   "en": "in the average",
   "pt-BR": "na média",
   "fr": "dans la moyenne"
  },
  "usada": {
   "en": "used",
   "pt-BR": "usada",
   "fr": "utilisée"
  },
  "Promedio de las fórmulas elegidas": {
   "en": "Average of chosen formulas",
   "pt-BR": "Média das fórmulas escolhidas",
   "fr": "Moyenne des formules choisies"
  },
  "es el % de grasa que usa todo el reporte": {
   "en": "this is the body fat % used across the report",
   "pt-BR": "é o % de gordura usado em todo o relatório",
   "fr": "c'est le % de graisse utilisé dans tout le rapport"
  },
  "Promedio de todas": {
   "en": "Average of all",
   "pt-BR": "Média de todas",
   "fr": "Moyenne de toutes"
  },
  "Rango entre fórmulas": {
   "en": "Range across formulas",
   "pt-BR": "Faixa entre fórmulas",
   "fr": "Écart entre formules"
  },
  "Índices de peso y talla": {
   "en": "Weight and height indices",
   "pt-BR": "Índices de peso e altura",
   "fr": "Indices poids-taille"
  },
  "Índice ponderal": {
   "en": "Ponderal index",
   "pt-BR": "Índice ponderal",
   "fr": "Indice pondéral"
  },
  "IMC clásico (Quetelet)": {
   "en": "Classic BMI (Quetelet)",
   "pt-BR": "IMC clássico (Quetelet)",
   "fr": "IMC classique (Quetelet)"
  },
  "IMC corregido por talla (Trefethen)": {
   "en": "Height-corrected BMI (Trefethen)",
   "pt-BR": "IMC corrigido pela altura (Trefethen)",
   "fr": "IMC corrigé par la taille (Trefethen)"
  },
  "Jackson-Pollock (4 pliegues)": {
   "en": "Jackson-Pollock (4 skinfolds)",
   "pt-BR": "Jackson-Pollock (4 dobras)",
   "fr": "Jackson-Pollock (4 plis)"
  },
  "Sloan (2 pliegues)": {
   "en": "Sloan (2 skinfolds)",
   "pt-BR": "Sloan (2 dobras)",
   "fr": "Sloan (2 plis)"
  },
  "Masa grasa relativa (RFM)": {
   "en": "Relative fat mass (RFM)",
   "pt-BR": "Massa gorda relativa (RFM)",
   "fr": "Masse grasse relative (RFM)"
  },
  "CUN-BAE (IMC, edad y sexo)": {
   "en": "CUN-BAE (BMI, age and sex)",
   "pt-BR": "CUN-BAE (IMC, idade e sexo)",
   "fr": "CUN-BAE (IMC, âge et sexe)"
  },
  "Deurenberg (IMC, edad y sexo)": {
   "en": "Deurenberg (BMI, age and sex)",
   "pt-BR": "Deurenberg (IMC, idade e sexo)",
   "fr": "Deurenberg (IMC, âge et sexe)"
  },
  "Tu cuerpo": {
   "en": "Your body",
   "pt-BR": "Seu corpo",
   "fr": "Votre corps"
  },
  "Medidas del": {
   "en": "Measured on",
   "pt-BR": "Medidas de",
   "fr": "Mesures du"
  },
  "Registrar peso": {
   "en": "Log weight",
   "pt-BR": "Registrar peso",
   "fr": "Saisir le poids"
  },
  "Peso registrado hoy": {
   "en": "Weight logged today",
   "pt-BR": "Peso registrado hoje",
   "fr": "Poids saisi aujourd'hui"
  },
  "Peso registrado ayer": {
   "en": "Weight logged yesterday",
   "pt-BR": "Peso registrado ontem",
   "fr": "Poids saisi hier"
  },
  "Peso registrado hace": {
   "en": "Weight logged",
   "pt-BR": "Peso registrado há",
   "fr": "Poids saisi il y a"
  },
  "Sin pesajes todavía": {
   "en": "No weigh-ins yet",
   "pt-BR": "Sem pesagens ainda",
   "fr": "Pas encore de pesée"
  },
  "Cambios desde": {
   "en": "Changes since",
   "pt-BR": "Mudanças desde",
   "fr": "Variations depuis"
  },
  "Toca para ver todo": {
   "en": "Tap to see everything",
   "pt-BR": "Toque para ver tudo",
   "fr": "Touchez pour tout voir"
  },
  "Toca para registrar tus medidas y ver % de grasa, masa muscular y más.": {
   "en": "Tap to log your measurements and see body fat %, muscle mass and more.",
   "pt-BR": "Toque para registrar suas medidas e ver % de gordura, massa muscular e mais.",
   "fr": "Touchez pour saisir vos mesures et voir % de graisse, masse musculaire et plus."
  },
  "Cintura-cadera": {
   "en": "Waist-hip",
   "pt-BR": "Cintura-quadril",
   "fr": "Taille-hanches"
  },
  "Gasto diario (kcal)": {
   "en": "Daily expenditure (kcal)",
   "pt-BR": "Gasto diário (kcal)",
   "fr": "Dépense quotidienne (kcal)"
  },
  "Gasto en reposo (kcal)": {
   "en": "Resting expenditure (kcal)",
   "pt-BR": "Gasto em repouso (kcal)",
   "fr": "Dépense au repos (kcal)"
  },
  "Muslo": {
   "en": "Thigh",
   "pt-BR": "Coxa",
   "fr": "Cuisse"
  },
  "Obesidad": {
   "en": "Obesity",
   "pt-BR": "Obesidade",
   "fr": "Obésité"
  },
  "Cambiar a mi perfil de atleta": {
   "en": "Switch to my athlete profile",
   "pt-BR": "Mudar para meu perfil de atleta",
   "fr": "Passer à mon profil d'athlète"
  },
  "Tus propios registros, rutinas y comidas": {
   "en": "Your own logs, routines and meals",
   "pt-BR": "Seus próprios registros, treinos e refeições",
   "fr": "Vos propres saisies, routines et repas"
  },
  "Cambiar a especialista": {
   "en": "Switch to specialist",
   "pt-BR": "Mudar para especialista",
   "fr": "Passer en mode spécialiste"
  },
  "Tus atletas, plantillas y mensajes": {
   "en": "Your athletes, templates and messages",
   "pt-BR": "Seus atletas, modelos e mensagens",
   "fr": "Vos athlètes, modèles et messages"
  },
  "Check-in semanal": {
   "en": "Weekly check-in",
   "pt-BR": "Check-in semanal",
   "fr": "Bilan hebdomadaire"
  },
  "Check-ins": {
   "en": "Check-ins",
   "pt-BR": "Check-ins",
   "fr": "Bilans"
  },
  "Tu reporte semanal y la respuesta": {
   "en": "Your weekly report and the reply",
   "pt-BR": "Seu relatório semanal e a resposta",
   "fr": "Votre bilan hebdomadaire et la réponse"
  },
  "Pendiente": {
   "en": "Pending",
   "pt-BR": "Pendente",
   "fr": "En attente"
  },
  "Respondido": {
   "en": "Answered",
   "pt-BR": "Respondido",
   "fr": "Répondu"
  },
  "Enviado": {
   "en": "Sent",
   "pt-BR": "Enviado",
   "fr": "Envoyé"
  },
  "Semana del": {
   "en": "Week of",
   "pt-BR": "Semana de",
   "fr": "Semaine du"
  },
  "Cuéntale a tu especialista cómo te fue.": {
   "en": "Tell your specialist how it went.",
   "pt-BR": "Conte ao seu especialista como foi.",
   "fr": "Dites à votre spécialiste comment ça s'est passé."
  },
  "Hacer check-in": {
   "en": "Do check-in",
   "pt-BR": "Fazer check-in",
   "fr": "Faire le bilan"
  },
  "Tu especialista aún no lo revisa. Puedes editarlo mientras tanto.": {
   "en": "Your specialist hasn't reviewed it yet. You can edit it meanwhile.",
   "pt-BR": "Seu especialista ainda não revisou. Você pode editar enquanto isso.",
   "fr": "Votre spécialiste ne l'a pas encore revu. Vous pouvez le modifier en attendant."
  },
  "Promedio 7 días": {
   "en": "7-day average",
   "pt-BR": "Média de 7 dias",
   "fr": "Moyenne 7 jours"
  },
  "Ritmo por semana": {
   "en": "Weekly rate",
   "pt-BR": "Ritmo por semana",
   "fr": "Rythme hebdo"
  },
  "registros": {
   "en": "entries",
   "pt-BR": "registros",
   "fr": "relevés"
  },
  "registro": {
   "en": "entry",
   "pt-BR": "registro",
   "fr": "relevé"
  },
  "Falta la semana anterior": {
   "en": "Previous week missing",
   "pt-BR": "Falta a semana anterior",
   "fr": "Semaine précédente manquante"
  },
  "Lo que ya registraste": {
   "en": "What you already logged",
   "pt-BR": "O que você já registrou",
   "fr": "Ce que vous avez déjà saisi"
  },
  "Se toma de tus registros de los últimos 7 días y se envía junto con tus respuestas.": {
   "en": "Taken from your logs of the last 7 days and sent with your answers.",
   "pt-BR": "Vem dos seus registros dos últimos 7 dias e é enviado com suas respostas.",
   "fr": "Tiré de vos saisies des 7 derniers jours et envoyé avec vos réponses."
  },
  "Peso promedio de 7 días": {
   "en": "7-day average weight",
   "pt-BR": "Peso médio de 7 dias",
   "fr": "Poids moyen sur 7 jours"
  },
  "Con al menos 3 pesajes en la semana el promedio es más confiable.": {
   "en": "With at least 3 weigh-ins a week the average is more reliable.",
   "pt-BR": "Com pelo menos 3 pesagens na semana a média é mais confiável.",
   "fr": "Avec au moins 3 pesées par semaine, la moyenne est plus fiable."
  },
  "1 = muy mal · 5 = muy bien": {
   "en": "1 = very bad · 5 = very good",
   "pt-BR": "1 = muito mal · 5 = muito bem",
   "fr": "1 = très mal · 5 = très bien"
  },
  "En hambre y estrés, 5 significa mucho.": {
   "en": "For hunger and stress, 5 means a lot.",
   "pt-BR": "Em fome e estresse, 5 significa muito.",
   "fr": "Pour la faim et le stress, 5 signifie beaucoup."
  },
  "Energía": {
   "en": "Energy",
   "pt-BR": "Energia",
   "fr": "Énergie"
  },
  "Hambre": {
   "en": "Hunger",
   "pt-BR": "Fome",
   "fr": "Faim"
  },
  "Calidad de sueño": {
   "en": "Sleep quality",
   "pt-BR": "Qualidade do sono",
   "fr": "Qualité du sommeil"
  },
  "Estrés": {
   "en": "Stress",
   "pt-BR": "Estresse",
   "fr": "Stress"
  },
  "Digestión": {
   "en": "Digestion",
   "pt-BR": "Digestão",
   "fr": "Digestion"
  },
  "Recuperación muscular": {
   "en": "Muscle recovery",
   "pt-BR": "Recuperação muscular",
   "fr": "Récupération musculaire"
  },
  "Ánimo y motivación": {
   "en": "Mood and motivation",
   "pt-BR": "Ânimo e motivação",
   "fr": "Humeur et motivation"
  },
  "Cumplimiento": {
   "en": "Adherence",
   "pt-BR": "Adesão",
   "fr": "Adhérence"
  },
  "Dieta": {
   "en": "Diet",
   "pt-BR": "Dieta",
   "fr": "Régime"
  },
  "Horas de sueño por noche": {
   "en": "Hours of sleep per night",
   "pt-BR": "Horas de sono por noite",
   "fr": "Heures de sommeil par nuit"
  },
  "Pasos por día (promedio)": {
   "en": "Steps per day (average)",
   "pt-BR": "Passos por dia (média)",
   "fr": "Pas par jour (moyenne)"
  },
  "Cardio en la semana": {
   "en": "Cardio this week",
   "pt-BR": "Cardio na semana",
   "fr": "Cardio de la semaine"
  },
  "En tus palabras": {
   "en": "In your words",
   "pt-BR": "Com suas palavras",
   "fr": "Avec vos mots"
  },
  "¿Qué salió bien?": {
   "en": "What went well?",
   "pt-BR": "O que deu certo?",
   "fr": "Qu'est-ce qui a bien marché ?"
  },
  "¿Qué te costó?": {
   "en": "What was hard?",
   "pt-BR": "O que foi difícil?",
   "fr": "Qu'est-ce qui a été difficile ?"
  },
  "Dudas o comentarios para tu especialista": {
   "en": "Questions or comments for your specialist",
   "pt-BR": "Dúvidas ou comentários para seu especialista",
   "fr": "Questions ou commentaires pour votre spécialiste"
  },
  "Si quieres que revise tu físico, sube y comparte las fotos de esta semana en Fotos de progreso.": {
   "en": "If you want your physique reviewed, upload and share this week's photos in Progress photos.",
   "pt-BR": "Se quiser que revise seu físico, envie e compartilhe as fotos desta semana em Fotos de progresso.",
   "fr": "Pour faire évaluer votre physique, ajoutez et partagez les photos de la semaine dans Photos de progression."
  },
  "Responde al menos tres de las escalas de cómo te sentiste.": {
   "en": "Answer at least three of the how-you-felt scales.",
   "pt-BR": "Responda pelo menos três das escalas de como se sentiu.",
   "fr": "Répondez à au moins trois des échelles de ressenti."
  },
  "Revisa los números: alguno está fuera de rango.": {
   "en": "Check the numbers: one is out of range.",
   "pt-BR": "Revise os números: algum está fora da faixa.",
   "fr": "Vérifiez les chiffres : l'un est hors plage."
  },
  "Envié mi check-in de la semana.": {
   "en": "I sent my weekly check-in.",
   "pt-BR": "Enviei meu check-in da semana.",
   "fr": "J'ai envoyé mon bilan de la semaine."
  },
  "Hacer el check-in de esta semana": {
   "en": "Do this week's check-in",
   "pt-BR": "Fazer o check-in desta semana",
   "fr": "Faire le bilan de cette semaine"
  },
  "Enviado · sin respuesta todavía": {
   "en": "Sent · no reply yet",
   "pt-BR": "Enviado · ainda sem resposta",
   "fr": "Envoyé · pas encore de réponse"
  },
  "Editar este check-in": {
   "en": "Edit this check-in",
   "pt-BR": "Editar este check-in",
   "fr": "Modifier ce bilan"
  },
  "Aún no has enviado ningún check-in. Es el reporte semanal con el que tu especialista ajusta tu plan.": {
   "en": "You haven't sent a check-in yet. It's the weekly report your specialist uses to adjust your plan.",
   "pt-BR": "Você ainda não enviou nenhum check-in. É o relatório semanal com que seu especialista ajusta seu plano.",
   "fr": "Vous n'avez pas encore envoyé de bilan. C'est le rapport hebdomadaire avec lequel votre spécialiste ajuste votre plan."
  },
  "Semanas anteriores": {
   "en": "Previous weeks",
   "pt-BR": "Semanas anteriores",
   "fr": "Semaines précédentes"
  },
  "Sin respuesta": {
   "en": "No reply",
   "pt-BR": "Sem resposta",
   "fr": "Sans réponse"
  },
  "Peso promedio": {
   "en": "Average weight",
   "pt-BR": "Peso médio",
   "fr": "Poids moyen"
  },
  "por semana": {
   "en": "per week",
   "pt-BR": "por semana",
   "fr": "par semaine"
  },
  "Cumplimiento de dieta": {
   "en": "Diet adherence",
   "pt-BR": "Adesão à dieta",
   "fr": "Adhérence au régime"
  },
  "Cumplimiento de entreno": {
   "en": "Training adherence",
   "pt-BR": "Adesão ao treino",
   "fr": "Adhérence à l'entraînement"
  },
  "Horas de sueño": {
   "en": "Hours of sleep",
   "pt-BR": "Horas de sono",
   "fr": "Heures de sommeil"
  },
  "Pasos por día": {
   "en": "Steps per day",
   "pt-BR": "Passos por dia",
   "fr": "Pas par jour"
  },
  "Cómo se sintió": {
   "en": "How they felt",
   "pt-BR": "Como se sentiu",
   "fr": "Ressenti"
  },
  "Respuesta": {
   "en": "Reply",
   "pt-BR": "Resposta",
   "fr": "Réponse"
  },
  "Tu especialista": {
   "en": "Your specialist",
   "pt-BR": "Seu especialista",
   "fr": "Votre spécialiste"
  },
  "Check-ins por revisar": {
   "en": "Check-ins to review",
   "pt-BR": "Check-ins para revisar",
   "fr": "Bilans à revoir"
  },
  "Ya respondiste": {
   "en": "You already replied",
   "pt-BR": "Você já respondeu",
   "fr": "Vous avez déjà répondu"
  },
  "Sin responder": {
   "en": "Not answered",
   "pt-BR": "Sem responder",
   "fr": "Sans réponse"
  },
  "enviado": {
   "en": "sent",
   "pt-BR": "enviado",
   "fr": "envoyé"
  },
  "Tu respuesta": {
   "en": "Your reply",
   "pt-BR": "Sua resposta",
   "fr": "Votre réponse"
  },
  "Agregar otra respuesta": {
   "en": "Add another reply",
   "pt-BR": "Adicionar outra resposta",
   "fr": "Ajouter une autre réponse"
  },
  "Qué se queda igual, qué cambia y en qué enfocarse esta semana.": {
   "en": "What stays, what changes and what to focus on this week.",
   "pt-BR": "O que fica igual, o que muda e no que focar esta semana.",
   "fr": "Ce qui reste, ce qui change et sur quoi se concentrer cette semaine."
  },
  "Todo bien, seguimos igual esta semana.": {
   "en": "All good, we keep the same this week.",
   "pt-BR": "Tudo certo, seguimos igual esta semana.",
   "fr": "Tout va bien, on garde la même chose cette semaine."
  },
  "Bajamos un poco las calorías; te actualizo el plan.": {
   "en": "We lower calories a bit; I'll update your plan.",
   "pt-BR": "Baixamos um pouco as calorias; atualizo seu plano.",
   "fr": "On baisse un peu les calories ; je mets à jour votre plan."
  },
  "Subimos el cardio; te digo cuánto.": {
   "en": "We increase cardio; I'll tell you how much.",
   "pt-BR": "Aumentamos o cardio; te digo quanto.",
   "fr": "On augmente le cardio ; je vous dis de combien."
  },
  "Prioriza el sueño esta semana.": {
   "en": "Prioritize sleep this week.",
   "pt-BR": "Priorize o sono esta semana.",
   "fr": "Priorisez le sommeil cette semaine."
  },
  "Enviar respuesta": {
   "en": "Send reply",
   "pt-BR": "Enviar resposta",
   "fr": "Envoyer la réponse"
  },
  "Escribe tu respuesta.": {
   "en": "Write your reply.",
   "pt-BR": "Escreva sua resposta.",
   "fr": "Écrivez votre réponse."
  },
  "Respondí tu check-in:": {
   "en": "I replied to your check-in:",
   "pt-BR": "Respondi seu check-in:",
   "fr": "J'ai répondu à votre bilan :"
  },
  "Últimas semanas": {
   "en": "Recent weeks",
   "pt-BR": "Últimas semanas",
   "fr": "Dernières semaines"
  },
  "Todas las semanas": {
   "en": "All weeks",
   "pt-BR": "Todas as semanas",
   "fr": "Toutes les semaines"
  },
  "Dieta %": {
   "en": "Diet %",
   "pt-BR": "Dieta %",
   "fr": "Régime %"
  },
  "Entreno %": {
   "en": "Training %",
   "pt-BR": "Treino %",
   "fr": "Entraîn. %"
  },
  "Este atleta aún no envía check-ins. Le aparece en Hoy cada semana; al enviarlo te llega un mensaje.": {
   "en": "This athlete hasn't sent check-ins yet. It shows in Today every week; you get a message when sent.",
   "pt-BR": "Este atleta ainda não enviou check-ins. Aparece em Hoje toda semana; ao enviar você recebe uma mensagem.",
   "fr": "Cet athlète n'a pas encore envoyé de bilan. Il apparaît dans Aujourd'hui chaque semaine ; vous recevez un message à l'envoi."
  },
  "Cambio desde": {
   "en": "Change since",
   "pt-BR": "Mudança desde",
   "fr": "Variation depuis"
  },
  "Al inicio": {
   "en": "At start",
   "pt-BR": "No início",
   "fr": "Au début"
  },
  "Evaluación": {
   "en": "Assessment",
   "pt-BR": "Avaliação",
   "fr": "Évaluation"
  },
  "Composición corporal": {
   "en": "Body composition",
   "pt-BR": "Composição corporal",
   "fr": "Composition corporelle"
  },
  "Mediciones, % de grasa e índices": {
   "en": "Measurements, body fat % and indices",
   "pt-BR": "Medidas, % de gordura e índices",
   "fr": "Mesures, % de graisse et indices"
  },
  "Nueva evaluación": {
   "en": "New assessment",
   "pt-BR": "Nova avaliação",
   "fr": "Nouvelle évaluation"
  },
  "Editar evaluación": {
   "en": "Edit assessment",
   "pt-BR": "Editar avaliação",
   "fr": "Modifier l'évaluation"
  },
  "Evaluación de": {
   "en": "Assessment for",
   "pt-BR": "Avaliação de",
   "fr": "Évaluation de"
  },
  "Aún no hay evaluaciones. Registra peso, talla, pliegues y perímetros; la app calcula IMC, % de grasa, masa libre de grasa, índices y gasto energético.": {
   "en": "No assessments yet. Record weight, height, skinfolds and girths; the app calculates BMI, body fat %, fat-free mass, indices and energy expenditure.",
   "pt-BR": "Ainda não há avaliações. Registre peso, altura, dobras e perímetros; o app calcula IMC, % de gordura, massa livre de gordura, índices e gasto energético.",
   "fr": "Aucune évaluation. Saisissez poids, taille, plis et périmètres ; l'app calcule l'IMC, le % de graisse, la masse maigre, les indices et la dépense énergétique."
  },
  "Fecha": {
   "en": "Date",
   "pt-BR": "Data",
   "fr": "Date"
  },
  "Talla": {
   "en": "Height",
   "pt-BR": "Altura",
   "fr": "Taille"
  },
  "Pliegues cutáneos": {
   "en": "Skinfolds",
   "pt-BR": "Dobras cutâneas",
   "fr": "Plis cutanés"
  },
  "Pliegues": {
   "en": "Skinfolds",
   "pt-BR": "Dobras",
   "fr": "Plis"
  },
  "pliegues": {
   "en": "skinfolds",
   "pt-BR": "dobras",
   "fr": "plis"
  },
  "Perímetros": {
   "en": "Girths",
   "pt-BR": "Perímetros",
   "fr": "Périmètres"
  },
  "Diámetros óseos": {
   "en": "Bone breadths",
   "pt-BR": "Diâmetros ósseos",
   "fr": "Diamètres osseux"
  },
  "Otros datos": {
   "en": "Other data",
   "pt-BR": "Outros dados",
   "fr": "Autres données"
  },
  "Lado derecho, con plicómetro. Puedes escribir 2 o 3 tomas separadas por espacio (ej.": {
   "en": "Right side, with a caliper. You can enter 2 or 3 takes separated by a space (e.g.",
   "pt-BR": "Lado direito, com adipômetro. Você pode digitar 2 ou 3 medidas separadas por espaço (ex.",
   "fr": "Côté droit, avec une pince. Vous pouvez saisir 2 ou 3 prises séparées par un espace (ex."
  },
  "): con dos se promedian y con tres se usa la mediana.": {
   "en": "): two are averaged, three use the median.",
   "pt-BR": "): com duas faz-se a média e com três usa-se a mediana.",
   "fr": ") : deux sont moyennées, trois utilisent la médiane."
  },
  "Para el somatotipo.": {
   "en": "For the somatotype.",
   "pt-BR": "Para o somatotipo.",
   "fr": "Pour le somatotype."
  },
  "% de grasa por bioimpedancia": {
   "en": "Body fat % by bioimpedance",
   "pt-BR": "% de gordura por bioimpedância",
   "fr": "% de graisse par bio-impédance"
  },
  "FC en reposo": {
   "en": "Resting HR",
   "pt-BR": "FC em repouso",
   "fr": "FC au repos"
  },
  "Presión arterial": {
   "en": "Blood pressure",
   "pt-BR": "Pressão arterial",
   "fr": "Tension artérielle"
  },
  "% de grasa objetivo": {
   "en": "Target body fat %",
   "pt-BR": "% de gordura alvo",
   "fr": "% de graisse cible"
  },
  "Método principal de % de grasa": {
   "en": "Main body fat method",
   "pt-BR": "Método principal de % de gordura",
   "fr": "Méthode principale de % de graisse"
  },
  "Automático (el más completo)": {
   "en": "Automatic (most complete)",
   "pt-BR": "Automático (o mais completo)",
   "fr": "Automatique (la plus complète)"
  },
  "Bioimpedancia": {
   "en": "Bioimpedance",
   "pt-BR": "Bioimpedância",
   "fr": "Bio-impédance"
  },
  "Condiciones de la medición, observaciones...": {
   "en": "Measurement conditions, remarks...",
   "pt-BR": "Condições da medição, observações...",
   "fr": "Conditions de mesure, remarques..."
  },
  "Captura al menos edad, peso y talla.": {
   "en": "Enter at least age, weight and height.",
   "pt-BR": "Informe ao menos idade, peso e altura.",
   "fr": "Saisissez au moins l'âge, le poids et la taille."
  },
  "Revisa edad, peso y talla: algún valor está fuera de rango.": {
   "en": "Check age, weight and height: a value is out of range.",
   "pt-BR": "Revise idade, peso e altura: algum valor está fora da faixa.",
   "fr": "Vérifiez âge, poids et taille : une valeur est hors plage."
  },
  "Revisa las mediciones: pliegues en mm, perímetros y diámetros en cm.": {
   "en": "Check the measurements: skinfolds in mm, girths and breadths in cm.",
   "pt-BR": "Revise as medidas: dobras em mm, perímetros e diâmetros em cm.",
   "fr": "Vérifiez les mesures : plis en mm, périmètres et diamètres en cm."
  },
  "Completa los pliegues de algún método para calcular el % de grasa.": {
   "en": "Fill in the skinfolds of one method to calculate body fat %.",
   "pt-BR": "Preencha as dobras de algum método para calcular o % de gordura.",
   "fr": "Renseignez les plis d'une méthode pour calculer le % de graisse."
  },
  "Método:": {
   "en": "Method:",
   "pt-BR": "Método:",
   "fr": "Méthode :"
  },
  "Σ pliegues": {
   "en": "Σ skinfolds",
   "pt-BR": "Σ dobras",
   "fr": "Σ plis"
  },
  "Σ 6 pliegues": {
   "en": "Σ 6 skinfolds",
   "pt-BR": "Σ 6 dobras",
   "fr": "Σ 6 plis"
  },
  "% de grasa": {
   "en": "Body fat %",
   "pt-BR": "% de gordura",
   "fr": "% de graisse"
  },
  "Masa grasa": {
   "en": "Fat mass",
   "pt-BR": "Massa gorda",
   "fr": "Masse grasse"
  },
  "Masa libre de grasa": {
   "en": "Fat-free mass",
   "pt-BR": "Massa livre de gordura",
   "fr": "Masse maigre"
  },
  "Masa muscular": {
   "en": "Muscle mass",
   "pt-BR": "Massa muscular",
   "fr": "Masse musculaire"
  },
  "IMC": {
   "en": "BMI",
   "pt-BR": "IMC",
   "fr": "IMC"
  },
  "IMG": {
   "en": "FMI",
   "pt-BR": "IMG",
   "fr": "IMG"
  },
  "IMLG": {
   "en": "FFMI",
   "pt-BR": "IMLG",
   "fr": "IMM"
  },
  "ICC": {
   "en": "WHR",
   "pt-BR": "RCQ",
   "fr": "RTH"
  },
  "ICT": {
   "en": "WHtR",
   "pt-BR": "RCE",
   "fr": "RTT"
  },
  "Índice de masa grasa": {
   "en": "Fat mass index",
   "pt-BR": "Índice de massa gorda",
   "fr": "Indice de masse grasse"
  },
  "Índice de masa libre de grasa": {
   "en": "Fat-free mass index",
   "pt-BR": "Índice de massa livre de gordura",
   "fr": "Indice de masse maigre"
  },
  "Normalizado": {
   "en": "Normalized",
   "pt-BR": "Normalizado",
   "fr": "Normalisé"
  },
  "del peso": {
   "en": "of body weight",
   "pt-BR": "do peso",
   "fr": "du poids"
  },
  "Cintura": {
   "en": "Waist",
   "pt-BR": "Cintura",
   "fr": "Tour de taille"
  },
  "Área muscular del brazo": {
   "en": "Arm muscle area",
   "pt-BR": "Área muscular do braço",
   "fr": "Surface musculaire du bras"
  },
  "% de grasa por método": {
   "en": "Body fat % by method",
   "pt-BR": "% de gordura por método",
   "fr": "% de graisse par méthode"
  },
  "principal": {
   "en": "main",
   "pt-BR": "principal",
   "fr": "principale"
  },
  "Promedio de los métodos": {
   "en": "Average of methods",
   "pt-BR": "Média dos métodos",
   "fr": "Moyenne des méthodes"
  },
  "Estimado solo con IMC (Deurenberg)": {
   "en": "Estimated from BMI only (Deurenberg)",
   "pt-BR": "Estimado só com IMC (Deurenberg)",
   "fr": "Estimé avec l'IMC seul (Deurenberg)"
  },
  "referencia; no distingue músculo de grasa": {
   "en": "reference; does not tell muscle from fat",
   "pt-BR": "referência; não distingue músculo de gordura",
   "fr": "référence ; ne distingue pas muscle et graisse"
  },
  "Somatotipo (Heath-Carter)": {
   "en": "Somatotype (Heath-Carter)",
   "pt-BR": "Somatotipo (Heath-Carter)",
   "fr": "Somatotype (Heath-Carter)"
  },
  "Endomorfia": {
   "en": "Endomorphy",
   "pt-BR": "Endomorfia",
   "fr": "Endomorphie"
  },
  "Mesomorfia": {
   "en": "Mesomorphy",
   "pt-BR": "Mesomorfia",
   "fr": "Mésomorphie"
  },
  "Ectomorfia": {
   "en": "Ectomorphy",
   "pt-BR": "Ectomorfia",
   "fr": "Ectomorphie"
  },
  "Para el somatotipo completo faltan diámetros de húmero y fémur, brazo contraído y pantorrilla.": {
   "en": "The full somatotype needs humerus and femur breadths, flexed arm and calf.",
   "pt-BR": "Para o somatotipo completo faltam diâmetros de úmero e fêmur, braço contraído e panturrilha.",
   "fr": "Le somatotype complet nécessite les diamètres de l'humérus et du fémur, le bras contracté et le mollet."
  },
  "Gasto energético en reposo": {
   "en": "Resting energy expenditure",
   "pt-BR": "Gasto energético em repouso",
   "fr": "Dépense énergétique au repos"
  },
  "Promedio de las fórmulas": {
   "en": "Average of formulas",
   "pt-BR": "Média das fórmulas",
   "fr": "Moyenne des formules"
  },
  "Gasto total del día": {
   "en": "Total daily expenditure",
   "pt-BR": "Gasto total do dia",
   "fr": "Dépense totale du jour"
  },
  "factor de actividad": {
   "en": "activity factor",
   "pt-BR": "fator de atividade",
   "fr": "facteur d'activité"
  },
  "Peso objetivo": {
   "en": "Target weight",
   "pt-BR": "Peso alvo",
   "fr": "Poids cible"
  },
  "de grasa y la misma masa libre de grasa pesaría": {
   "en": "body fat with the same fat-free mass, weight would be",
   "pt-BR": "de gordura e a mesma massa livre de gordura pesaria",
   "fr": "de graisse et la même masse maigre, le poids serait de"
  },
  "Peso con IMC entre 18.5 y 24.9:": {
   "en": "Weight at BMI 18.5–24.9:",
   "pt-BR": "Peso com IMC entre 18,5 e 24,9:",
   "fr": "Poids pour un IMC de 18,5 à 24,9 :"
  },
  "Frecuencia cardiaca": {
   "en": "Heart rate",
   "pt-BR": "Frequência cardíaca",
   "fr": "Fréquence cardiaque"
  },
  "FC máxima estimada": {
   "en": "Estimated max HR",
   "pt-BR": "FC máxima estimada",
   "fr": "FC max estimée"
  },
  "Zonas por reserva de frecuencia cardiaca (Karvonen).": {
   "en": "Zones by heart rate reserve (Karvonen).",
   "pt-BR": "Zonas por reserva de frequência cardíaca (Karvonen).",
   "fr": "Zones par réserve de fréquence cardiaque (Karvonen)."
  },
  "Zonas por porcentaje de la FC máxima. Con la FC en reposo se calculan por reserva.": {
   "en": "Zones by percentage of max HR. With resting HR they are calculated by reserve.",
   "pt-BR": "Zonas por porcentagem da FC máxima. Com a FC em repouso são calculadas por reserva.",
   "fr": "Zones en pourcentage de la FC max. Avec la FC au repos, elles sont calculées par réserve."
  },
  "Evolución": {
   "en": "Progress",
   "pt-BR": "Evolução",
   "fr": "Évolution"
  },
  "cambios vs.": {
   "en": "changes vs.",
   "pt-BR": "mudanças vs.",
   "fr": "variations vs"
  },
  "sin cambio": {
   "en": "no change",
   "pt-BR": "sem mudança",
   "fr": "inchangé"
  },
  "¿Eliminar esta evaluación?": {
   "en": "Delete this assessment?",
   "pt-BR": "Excluir esta avaliação?",
   "fr": "Supprimer cette évaluation ?"
  },
  "Estimaciones de campo. Sirven para comparar a la misma persona con el mismo método y la misma técnica; no sustituyen una valoración clínica.": {
   "en": "Field estimates. Useful to compare the same person with the same method and technique; they do not replace a clinical assessment.",
   "pt-BR": "Estimativas de campo. Servem para comparar a mesma pessoa com o mesmo método e técnica; não substituem uma avaliação clínica.",
   "fr": "Estimations de terrain. Utiles pour comparer la même personne avec la même méthode et la même technique ; elles ne remplacent pas une évaluation clinique."
  },
  "Registré tu evaluación de composición corporal.": {
   "en": "I recorded your body composition assessment.",
   "pt-BR": "Registrei sua avaliação de composição corporal.",
   "fr": "J'ai enregistré votre évaluation de composition corporelle."
  },
  "Evaluación antropométrica · Rutinal": {
   "en": "Anthropometric assessment · Rutinal",
   "pt-BR": "Avaliação antropométrica · Rutinal",
   "fr": "Évaluation anthropométrique · Rutinal"
  },
  "Subescapular": {
   "en": "Subscapular",
   "pt-BR": "Subescapular",
   "fr": "Sous-scapulaire"
  },
  "Cresta ilíaca (suprailíaco)": {
   "en": "Iliac crest (suprailiac)",
   "pt-BR": "Crista ilíaca (suprailíaca)",
   "fr": "Crête iliaque (supra-iliaque)"
  },
  "Supraespinal": {
   "en": "Supraspinale",
   "pt-BR": "Supraespinal",
   "fr": "Supra-épineux"
  },
  "Abdominal": {
   "en": "Abdominal",
   "pt-BR": "Abdominal",
   "fr": "Abdominal"
  },
  "Pectoral": {
   "en": "Chest",
   "pt-BR": "Peitoral",
   "fr": "Pectoral"
  },
  "Axilar medio": {
   "en": "Midaxillary",
   "pt-BR": "Axilar média",
   "fr": "Axillaire moyen"
  },
  "Muslo anterior": {
   "en": "Front thigh",
   "pt-BR": "Coxa anterior",
   "fr": "Cuisse antérieure"
  },
  "Pantorrilla medial": {
   "en": "Medial calf",
   "pt-BR": "Panturrilha medial",
   "fr": "Mollet médial"
  },
  "Tórax": {
   "en": "Chest",
   "pt-BR": "Tórax",
   "fr": "Thorax"
  },
  "Brazo relajado": {
   "en": "Arm relaxed",
   "pt-BR": "Braço relaxado",
   "fr": "Bras relâché"
  },
  "Brazo contraído": {
   "en": "Arm flexed",
   "pt-BR": "Braço contraído",
   "fr": "Bras contracté"
  },
  "Antebrazo": {
   "en": "Forearm",
   "pt-BR": "Antebraço",
   "fr": "Avant-bras"
  },
  "Abdomen (ombligo)": {
   "en": "Abdomen (navel)",
   "pt-BR": "Abdômen (umbigo)",
   "fr": "Abdomen (nombril)"
  },
  "Cadera": {
   "en": "Hip",
   "pt-BR": "Quadril",
   "fr": "Hanches"
  },
  "Muslo medio": {
   "en": "Mid thigh",
   "pt-BR": "Coxa média",
   "fr": "Mi-cuisse"
  },
  "Pantorrilla": {
   "en": "Calf",
   "pt-BR": "Panturrilha",
   "fr": "Mollet"
  },
  "Húmero (codo)": {
   "en": "Humerus (elbow)",
   "pt-BR": "Úmero (cotovelo)",
   "fr": "Humérus (coude)"
  },
  "Fémur (rodilla)": {
   "en": "Femur (knee)",
   "pt-BR": "Fêmur (joelho)",
   "fr": "Fémur (genou)"
  },
  "Muñeca": {
   "en": "Wrist",
   "pt-BR": "Punho",
   "fr": "Poignet"
  },
  "Ligero (1–3 días/sem)": {
   "en": "Light (1–3 days/wk)",
   "pt-BR": "Leve (1–3 dias/sem)",
   "fr": "Léger (1–3 j/sem)"
  },
  "Moderado (3–5 días/sem)": {
   "en": "Moderate (3–5 days/wk)",
   "pt-BR": "Moderado (3–5 dias/sem)",
   "fr": "Modéré (3–5 j/sem)"
  },
  "Intenso (6–7 días/sem)": {
   "en": "Hard (6–7 days/wk)",
   "pt-BR": "Intenso (6–7 dias/sem)",
   "fr": "Intense (6–7 j/sem)"
  },
  "Muy intenso (doble sesión)": {
   "en": "Very hard (two-a-days)",
   "pt-BR": "Muito intenso (dois treinos)",
   "fr": "Très intense (biquotidien)"
  },
  "Bajo peso": {
   "en": "Underweight",
   "pt-BR": "Baixo peso",
   "fr": "Insuffisance pondérale"
  },
  "Sobrepeso": {
   "en": "Overweight",
   "pt-BR": "Sobrepeso",
   "fr": "Surpoids"
  },
  "Obesidad I": {
   "en": "Obesity I",
   "pt-BR": "Obesidade I",
   "fr": "Obésité I"
  },
  "Obesidad II": {
   "en": "Obesity II",
   "pt-BR": "Obesidade II",
   "fr": "Obésité II"
  },
  "Obesidad III": {
   "en": "Obesity III",
   "pt-BR": "Obesidade III",
   "fr": "Obésité III"
  },
  "Grasa esencial": {
   "en": "Essential fat",
   "pt-BR": "Gordura essencial",
   "fr": "Graisse essentielle"
  },
  "Atlético": {
   "en": "Athletic",
   "pt-BR": "Atlético",
   "fr": "Athlétique"
  },
  "En forma": {
   "en": "Fit",
   "pt-BR": "Em forma",
   "fr": "En forme"
  },
  "Sin riesgo": {
   "en": "No risk",
   "pt-BR": "Sem risco",
   "fr": "Sans risque"
  },
  "Riesgo aumentado": {
   "en": "Increased risk",
   "pt-BR": "Risco aumentado",
   "fr": "Risque accru"
  },
  "Riesgo alto": {
   "en": "High risk",
   "pt-BR": "Risco alto",
   "fr": "Risque élevé"
  },
  "Durnin-Womersley (4 pliegues)": {
   "en": "Durnin-Womersley (4 skinfolds)",
   "pt-BR": "Durnin-Womersley (4 dobras)",
   "fr": "Durnin-Womersley (4 plis)"
  },
  "Jackson-Pollock (7 pliegues)": {
   "en": "Jackson-Pollock (7 skinfolds)",
   "pt-BR": "Jackson-Pollock (7 dobras)",
   "fr": "Jackson-Pollock (7 plis)"
  },
  "Jackson-Pollock (3 pliegues)": {
   "en": "Jackson-Pollock (3 skinfolds)",
   "pt-BR": "Jackson-Pollock (3 dobras)",
   "fr": "Jackson-Pollock (3 plis)"
  },
  "Faulkner (4 pliegues)": {
   "en": "Faulkner (4 skinfolds)",
   "pt-BR": "Faulkner (4 dobras)",
   "fr": "Faulkner (4 plis)"
  },
  "Yuhasz (6 pliegues)": {
   "en": "Yuhasz (6 skinfolds)",
   "pt-BR": "Yuhasz (6 dobras)",
   "fr": "Yuhasz (6 plis)"
  },
  "Perímetros (Marina de EE. UU.)": {
   "en": "Girths (US Navy)",
   "pt-BR": "Perímetros (Marinha dos EUA)",
   "fr": "Périmètres (US Navy)"
  },
  "Bioimpedancia / equipo": {
   "en": "Bioimpedance / device",
   "pt-BR": "Bioimpedância / aparelho",
   "fr": "Bio-impédance / appareil"
  },
  "Katch-McArdle (masa libre de grasa)": {
   "en": "Katch-McArdle (fat-free mass)",
   "pt-BR": "Katch-McArdle (massa livre de gordura)",
   "fr": "Katch-McArdle (masse maigre)"
  },
  "Cunningham (masa libre de grasa)": {
   "en": "Cunningham (fat-free mass)",
   "pt-BR": "Cunningham (massa livre de gordura)",
   "fr": "Cunningham (masse maigre)"
  },
  "Harris-Benedict (rev. 1984)": {
   "en": "Harris-Benedict (rev. 1984)",
   "pt-BR": "Harris-Benedict (rev. 1984)",
   "fr": "Harris-Benedict (rév. 1984)"
  },
  "Z1 · recuperación": {
   "en": "Z1 · recovery",
   "pt-BR": "Z1 · recuperação",
   "fr": "Z1 · récupération"
  },
  "Z2 · base aeróbica": {
   "en": "Z2 · aerobic base",
   "pt-BR": "Z2 · base aeróbica",
   "fr": "Z2 · base aérobie"
  },
  "Z3 · tempo": {
   "en": "Z3 · tempo",
   "pt-BR": "Z3 · tempo",
   "fr": "Z3 · tempo"
  },
  "Z4 · umbral": {
   "en": "Z4 · threshold",
   "pt-BR": "Z4 · limiar",
   "fr": "Z4 · seuil"
  },
  "Z5 · máximo": {
   "en": "Z5 · max",
   "pt-BR": "Z5 · máximo",
   "fr": "Z5 · maximum"
  },
  "Dieta prehecha": {
   "en": "Ready-made diet",
   "pt-BR": "Dieta pronta",
   "fr": "Régime prêt à l'emploi"
  },
  "Dietas prehechas": {
   "en": "Ready-made diets",
   "pt-BR": "Dietas prontas",
   "fr": "Régimes prêts à l'emploi"
  },
  "Por equivalentes": {
   "en": "By exchanges",
   "pt-BR": "Por equivalentes",
   "fr": "Par équivalents"
  },
  "por equivalentes": {
   "en": "by exchanges",
   "pt-BR": "por equivalentes",
   "fr": "par équivalents"
  },
  "Plan por equivalentes": {
   "en": "Exchange plan",
   "pt-BR": "Plano por equivalentes",
   "fr": "Plan par équivalents"
  },
  "Editar plan por equivalentes": {
   "en": "Edit exchange plan",
   "pt-BR": "Editar plano por equivalentes",
   "fr": "Modifier le plan par équivalents"
  },
  "Menú con alimentos y gramos": {
   "en": "Menu with foods and grams",
   "pt-BR": "Cardápio com alimentos e gramas",
   "fr": "Menu avec aliments et grammes"
  },
  "Elige tipo y calorías; se arma sola con equivalentes y la ajustas.": {
   "en": "Pick type and calories; it builds itself with exchanges and you adjust it.",
   "pt-BR": "Escolha tipo e calorias; monta-se sozinha com equivalentes e você ajusta.",
   "fr": "Choisissez le type et les calories ; il se construit avec des équivalents et vous l'ajustez."
  },
  "Tú defines cuántos equivalentes de cada grupo van en cada comida.": {
   "en": "You set how many exchanges of each group go in each meal.",
   "pt-BR": "Você define quantos equivalentes de cada grupo vão em cada refeição.",
   "fr": "Vous définissez combien d'équivalents de chaque groupe vont à chaque repas."
  },
  "Un menú fijo, alimento por alimento.": {
   "en": "A fixed menu, food by food.",
   "pt-BR": "Um cardápio fixo, alimento por alimento.",
   "fr": "Un menu fixe, aliment par aliment."
  },
  "Elige el tipo de plan y las calorías. Se arma con el sistema de equivalentes y lo puedes ajustar antes de guardarlo.": {
   "en": "Pick the plan type and calories. It is built with the exchange system and you can adjust it before saving.",
   "pt-BR": "Escolha o tipo de plano e as calorias. É montado com o sistema de equivalentes e você pode ajustar antes de salvar.",
   "fr": "Choisissez le type de plan et les calories. Il est construit avec le système d'équivalents et vous pouvez l'ajuster avant d'enregistrer."
  },
  "Equilibrada": {
   "en": "Balanced",
   "pt-BR": "Equilibrada",
   "fr": "Équilibré"
  },
  "Baja en carbohidratos": {
   "en": "Low carb",
   "pt-BR": "Baixa em carboidratos",
   "fr": "Pauvre en glucides"
  },
  "Reparto clásico para mantener o bajar de peso sin extremos.": {
   "en": "Classic split to maintain or lose weight without extremes.",
   "pt-BR": "Divisão clássica para manter ou perder peso sem extremos.",
   "fr": "Répartition classique pour maintenir ou perdre du poids sans excès."
  },
  "Para definición o recomposición con entrenamiento de fuerza.": {
   "en": "For cutting or recomposition with strength training.",
   "pt-BR": "Para definição ou recomposição com treino de força.",
   "fr": "Pour la sèche ou la recomposition avec musculation."
  },
  "Más carbohidrato para subir masa muscular y rendir en el entrenamiento.": {
   "en": "More carbs to gain muscle and perform in training.",
   "pt-BR": "Mais carboidrato para ganhar massa muscular e render no treino.",
   "fr": "Plus de glucides pour prendre du muscle et performer à l'entraînement."
  },
  "Menos cereales y fruta, más grasa y proteína.": {
   "en": "Fewer grains and fruit, more fat and protein.",
   "pt-BR": "Menos cereais e fruta, mais gordura e proteína.",
   "fr": "Moins de céréales et de fruits, plus de lipides et de protéines."
  },
  "Calorías del día": {
   "en": "Daily calories",
   "pt-BR": "Calorias do dia",
   "fr": "Calories du jour"
  },
  "Usar y ajustar": {
   "en": "Use and adjust",
   "pt-BR": "Usar e ajustar",
   "fr": "Utiliser et ajuster"
  },
  "Meta kcal": {
   "en": "Goal kcal",
   "pt-BR": "Meta kcal",
   "fr": "Objectif kcal"
  },
  "% Proteína": {
   "en": "% Protein",
   "pt-BR": "% Proteína",
   "fr": "% Protéines"
  },
  "% Carbos": {
   "en": "% Carbs",
   "pt-BR": "% Carbos",
   "fr": "% Glucides"
  },
  "% Grasa": {
   "en": "% Fat",
   "pt-BR": "% Gordura",
   "fr": "% Lipides"
  },
  "Calcular equivalentes para esta meta": {
   "en": "Calculate exchanges for this goal",
   "pt-BR": "Calcular equivalentes para esta meta",
   "fr": "Calculer les équivalents pour cet objectif"
  },
  "Reparto real:": {
   "en": "Actual split:",
   "pt-BR": "Divisão real:",
   "fr": "Répartition réelle :"
  },
  "adecuación ideal: 95–105%": {
   "en": "ideal adequacy: 95–105%",
   "pt-BR": "adequação ideal: 95–105%",
   "fr": "adéquation idéale : 95–105 %"
  },
  "Grupo": {
   "en": "Group",
   "pt-BR": "Grupo",
   "fr": "Groupe"
  },
  "Des": {
   "en": "Bkf",
   "pt-BR": "Café",
   "fr": "P-déj"
  },
  "Com": {
   "en": "Lun",
   "pt-BR": "Alm",
   "fr": "Déj"
  },
  "Col": {
   "en": "Snk",
   "pt-BR": "Lan",
   "fr": "Coll"
  },
  "Colaciones": {
   "en": "Snacks",
   "pt-BR": "Lanches",
   "fr": "Collations"
  },
  "Agregar otro grupo": {
   "en": "Add another group",
   "pt-BR": "Adicionar outro grupo",
   "fr": "Ajouter un autre groupe"
  },
  "Elige…": {
   "en": "Choose…",
   "pt-BR": "Escolha…",
   "fr": "Choisir…"
  },
  "Indicaciones para el atleta (opcional)": {
   "en": "Notes for the athlete (optional)",
   "pt-BR": "Orientações para o atleta (opcional)",
   "fr": "Consignes pour l'athlète (facultatif)"
  },
  "Ponle nombre al plan.": {
   "en": "Give the plan a name.",
   "pt-BR": "Dê um nome ao plano.",
   "fr": "Donnez un nom au plan."
  },
  "Agrega al menos un equivalente.": {
   "en": "Add at least one exchange.",
   "pt-BR": "Adicione ao menos um equivalente.",
   "fr": "Ajoutez au moins un équivalent."
  },
  "Los porcentajes de macros deben sumar 100.": {
   "en": "Macro percentages must add up to 100.",
   "pt-BR": "As porcentagens de macros devem somar 100.",
   "fr": "Les pourcentages de macros doivent totaliser 100."
  },
  "Toca un grupo para ver qué puedes comer y registrarlo.": {
   "en": "Tap a group to see what you can eat and log it.",
   "pt-BR": "Toque em um grupo para ver o que pode comer e registrar.",
   "fr": "Touchez un groupe pour voir ce que vous pouvez manger et l'enregistrer."
  },
  "equivalente": {
   "en": "exchange",
   "pt-BR": "equivalente",
   "fr": "équivalent"
  },
  "equivalentes": {
   "en": "exchanges",
   "pt-BR": "equivalentes",
   "fr": "équivalents"
  },
  "1 equivalente =": {
   "en": "1 exchange =",
   "pt-BR": "1 equivalente =",
   "fr": "1 équivalent ="
  },
  "Cada equivalente aporta cerca de": {
   "en": "Each exchange provides about",
   "pt-BR": "Cada equivalente fornece cerca de",
   "fr": "Chaque équivalent apporte environ"
  },
  "Elige cualquiera de la lista; puedes combinar.": {
   "en": "Pick any from the list; you can combine.",
   "pt-BR": "Escolha qualquer um da lista; pode combinar.",
   "fr": "Choisissez dans la liste ; vous pouvez combiner."
  },
  "Porciones de referencia del Sistema Mexicano de Alimentos Equivalentes. Tu nutriólogo puede indicarte otras.": {
   "en": "Reference portions from the Mexican Food Exchange System. Your nutritionist may give you others.",
   "pt-BR": "Porções de referência do Sistema Mexicano de Alimentos Equivalentes. Seu nutricionista pode indicar outras.",
   "fr": "Portions de référence du Système mexicain d'équivalents alimentaires. Votre nutritionniste peut en indiquer d'autres."
  },
  "Verduras": {
   "en": "Vegetables",
   "pt-BR": "Verduras",
   "fr": "Légumes"
  },
  "Frutas": {
   "en": "Fruit",
   "pt-BR": "Frutas",
   "fr": "Fruits"
  },
  "Cereales": {
   "en": "Grains",
   "pt-BR": "Cereais",
   "fr": "Céréales"
  },
  "Cereales sin grasa": {
   "en": "Grains without fat",
   "pt-BR": "Cereais sem gordura",
   "fr": "Céréales sans graisse"
  },
  "Cereales con grasa": {
   "en": "Grains with fat",
   "pt-BR": "Cereais com gordura",
   "fr": "Céréales avec graisse"
  },
  "Cereales c/grasa": {
   "en": "Grains w/ fat",
   "pt-BR": "Cereais c/ gordura",
   "fr": "Céréales gras"
  },
  "Leguminosas": {
   "en": "Legumes",
   "pt-BR": "Leguminosas",
   "fr": "Légumineuses"
  },
  "Origen animal · muy bajo en grasa": {
   "en": "Animal protein · very low fat",
   "pt-BR": "Origem animal · muito baixo em gordura",
   "fr": "Origine animale · très maigre"
  },
  "Origen animal · bajo en grasa": {
   "en": "Animal protein · low fat",
   "pt-BR": "Origem animal · baixo em gordura",
   "fr": "Origine animale · maigre"
  },
  "Origen animal · moderado en grasa": {
   "en": "Animal protein · medium fat",
   "pt-BR": "Origem animal · moderado em gordura",
   "fr": "Origine animale · mi-gras"
  },
  "Origen animal · alto en grasa": {
   "en": "Animal protein · high fat",
   "pt-BR": "Origem animal · alto em gordura",
   "fr": "Origine animale · gras"
  },
  "AOA muy magro": {
   "en": "Very lean protein",
   "pt-BR": "Proteína muito magra",
   "fr": "Protéine très maigre"
  },
  "AOA magro": {
   "en": "Lean protein",
   "pt-BR": "Proteína magra",
   "fr": "Protéine maigre"
  },
  "AOA moderado": {
   "en": "Medium-fat protein",
   "pt-BR": "Proteína moderada",
   "fr": "Protéine mi-grasse"
  },
  "AOA alto": {
   "en": "High-fat protein",
   "pt-BR": "Proteína gorda",
   "fr": "Protéine grasse"
  },
  "Leche descremada": {
   "en": "Skim milk",
   "pt-BR": "Leite desnatado",
   "fr": "Lait écrémé"
  },
  "Leche semidescremada": {
   "en": "Low-fat milk",
   "pt-BR": "Leite semidesnatado",
   "fr": "Lait demi-écrémé"
  },
  "Leche entera": {
   "en": "Whole milk",
   "pt-BR": "Leite integral",
   "fr": "Lait entier"
  },
  "Leche con azúcar": {
   "en": "Sweetened milk",
   "pt-BR": "Leite com açúcar",
   "fr": "Lait sucré"
  },
  "Leche descr.": {
   "en": "Skim milk",
   "pt-BR": "Leite desn.",
   "fr": "Lait écr."
  },
  "Leche semi": {
   "en": "Low-fat milk",
   "pt-BR": "Leite semi",
   "fr": "Lait demi"
  },
  "Leche c/azúcar": {
   "en": "Sweet milk",
   "pt-BR": "Leite c/ açúcar",
   "fr": "Lait sucré"
  },
  "Grasas": {
   "en": "Fats",
   "pt-BR": "Gorduras",
   "fr": "Lipides"
  },
  "Grasas sin proteína": {
   "en": "Fats without protein",
   "pt-BR": "Gorduras sem proteína",
   "fr": "Lipides sans protéines"
  },
  "Grasas con proteína": {
   "en": "Fats with protein",
   "pt-BR": "Gorduras com proteína",
   "fr": "Lipides avec protéines"
  },
  "Grasas c/prot.": {
   "en": "Fats w/ protein",
   "pt-BR": "Gorduras c/ prot.",
   "fr": "Lipides + prot."
  },
  "Azúcares sin grasa": {
   "en": "Sugars without fat",
   "pt-BR": "Açúcares sem gordura",
   "fr": "Sucres sans graisse"
  },
  "Azúcares con grasa": {
   "en": "Sugars with fat",
   "pt-BR": "Açúcares com gordura",
   "fr": "Sucres avec graisse"
  },
  "Azúcares c/grasa": {
   "en": "Sugars w/ fat",
   "pt-BR": "Açúcares c/ gordura",
   "fr": "Sucres gras"
  },
  "elige qué servicio termina": {
   "en": "choose which service ends",
   "pt-BR": "escolha qual serviço termina",
   "fr": "choisissez le service à arrêter"
  },
  "Dejará de ver:": {
   "en": "Will no longer see:",
   "pt-BR": "Deixará de ver:",
   "fr": "Ne verra plus :"
  },
  "Dejarás de ver:": {
   "en": "You will no longer see:",
   "pt-BR": "Você deixará de ver:",
   "fr": "Vous ne verrez plus :"
  },
  "Terminar todos los servicios": {
   "en": "End all services",
   "pt-BR": "Encerrar todos os serviços",
   "fr": "Arrêter tous les services"
  },
  "Peso de hoy (lb)": {
   "en": "Today's weight (lb)",
   "pt-BR": "Peso de hoje (lb)",
   "fr": "Poids du jour (lb)"
  },
  "y": {
   "en": "and",
   "pt-BR": "e",
   "fr": "et"
  },
  "Si la persona ya es tu atleta, este código le suma los servicios nuevos a la misma relación.": {
   "en": "If the person is already your athlete, this code adds the new services to the same relationship.",
   "pt-BR": "Se a pessoa já é seu atleta, este código soma os novos serviços à mesma relação.",
   "fr": "Si la personne est déjà votre athlète, ce code ajoute les nouveaux services à la même relation."
  },
  "¿Qué servicios le vas a dar? Puedes elegir varios; será una sola relación.": {
   "en": "Which services will you provide? You can pick several; it will be a single relationship.",
   "pt-BR": "Quais serviços você vai oferecer? Pode escolher vários; será uma única relação.",
   "fr": "Quels services allez-vous proposer ? Vous pouvez en choisir plusieurs ; ce sera une seule relation."
  },
  "Elige al menos un servicio.": {
   "en": "Choose at least one service.",
   "pt-BR": "Escolha pelo menos um serviço.",
   "fr": "Choisissez au moins un service."
  },
  "Crear código": {
   "en": "Create code",
   "pt-BR": "Criar código",
   "fr": "Créer le code"
  },
  "Unidades": {
   "en": "Units",
   "pt-BR": "Unidades",
   "fr": "Unités"
  },
  "Cargas del gym": {
   "en": "Gym loads",
   "pt-BR": "Cargas da academia",
   "fr": "Charges de musculation"
  },
  "El perfil de nutrición y las tendencias de comida siguen mostrando el peso en kg.": {
   "en": "The nutrition profile and food trends still show weight in kg.",
   "pt-BR": "O perfil de nutrição e as tendências de alimentação continuam mostrando o peso em kg.",
   "fr": "Le profil nutritionnel et les tendances alimentaires affichent toujours le poids en kg."
  },
  "Peso del día en lb (escribe 0 para borrarlo):": {
   "en": "Weight for the day in lb (type 0 to clear it):",
   "pt-BR": "Peso do dia em lb (digite 0 para apagar):",
   "fr": "Poids du jour en lb (tapez 0 pour l'effacer) :"
  },
  "Cita en 30 minutos": {
   "en": "Appointment in 30 minutes",
   "pt-BR": "Consulta em 30 minutos",
   "fr": "Rendez-vous dans 30 minutes"
  },
  "Crear rutina nueva": {
   "en": "Create new routine",
   "pt-BR": "Criar rotina nova",
   "fr": "Créer une nouvelle routine"
  },
  "O usa una de tu Gym": {
   "en": "Or use one from your Gym",
   "pt-BR": "Ou use uma do seu Gym",
   "fr": "Ou utilisez une de votre Gym"
  },
  "Todavía no tienes rutinas en tu pestaña Gym.": {
   "en": "You don't have routines in your Gym tab yet.",
   "pt-BR": "Você ainda não tem rotinas na aba Gym.",
   "fr": "Vous n'avez pas encore de routines dans l'onglet Gym."
  },
  "Editar plantilla": {
   "en": "Edit template",
   "pt-BR": "Editar modelo",
   "fr": "Modifier le modèle"
  },
  "Rutina de": {
   "en": "Routine for",
   "pt-BR": "Rotina de",
   "fr": "Routine de"
  },
  "Actualicé tu rutina.": {
   "en": "I updated your routine.",
   "pt-BR": "Atualizei sua rotina.",
   "fr": "J'ai mis à jour votre routine."
  },
  "Tu semana": {
   "en": "Your week",
   "pt-BR": "Sua semana",
   "fr": "Votre semaine"
  },
  "Agenda": {
   "en": "Schedule",
   "pt-BR": "Agenda",
   "fr": "Agenda"
  },
  "Citas con tus especialistas o atletas": {
   "en": "Appointments with your specialists or athletes",
   "pt-BR": "Consultas com seus especialistas ou atletas",
   "fr": "Rendez-vous avec vos spécialistes ou athlètes"
  },
  "Fotos de progreso": {
   "en": "Progress photos",
   "pt-BR": "Fotos de progresso",
   "fr": "Photos de progression"
  },
  "Próxima cita": {
   "en": "Next appointment",
   "pt-BR": "Próxima consulta",
   "fr": "Prochain rendez-vous"
  },
  "Próximas citas": {
   "en": "Upcoming appointments",
   "pt-BR": "Próximas consultas",
   "fr": "Prochains rendez-vous"
  },
  "Próximas": {
   "en": "Upcoming",
   "pt-BR": "Próximas",
   "fr": "À venir"
  },
  "No tienes citas próximas.": {
   "en": "You have no upcoming appointments.",
   "pt-BR": "Você não tem consultas próximas.",
   "fr": "Aucun rendez-vous à venir."
  },
  "Abrir agenda": {
   "en": "Open schedule",
   "pt-BR": "Abrir agenda",
   "fr": "Ouvrir l'agenda"
  },
  "Cita": {
   "en": "Appointment",
   "pt-BR": "Consulta",
   "fr": "Rendez-vous"
  },
  "cita": {
   "en": "appointment",
   "pt-BR": "consulta",
   "fr": "rendez-vous"
  },
  "citas": {
   "en": "appointments",
   "pt-BR": "consultas",
   "fr": "rendez-vous"
  },
  "Sin citas este día": {
   "en": "No appointments this day",
   "pt-BR": "Sem consultas neste dia",
   "fr": "Aucun rendez-vous ce jour"
  },
  "Cancelada": {
   "en": "Cancelled",
   "pt-BR": "Cancelada",
   "fr": "Annulé"
  },
  "Nueva cita": {
   "en": "New appointment",
   "pt-BR": "Nova consulta",
   "fr": "Nouveau rendez-vous"
  },
  "Editar cita": {
   "en": "Edit appointment",
   "pt-BR": "Editar consulta",
   "fr": "Modifier le rendez-vous"
  },
  "Con": {
   "en": "With",
   "pt-BR": "Com",
   "fr": "Avec"
  },
  "Motivo": {
   "en": "Reason",
   "pt-BR": "Motivo",
   "fr": "Motif"
  },
  "Hora": {
   "en": "Time",
   "pt-BR": "Hora",
   "fr": "Heure"
  },
  "Duración": {
   "en": "Duration",
   "pt-BR": "Duração",
   "fr": "Durée"
  },
  "Ej. Revisión mensual": {
   "en": "E.g. Monthly check-in",
   "pt-BR": "Ex.: Revisão mensal",
   "fr": "Ex. : Bilan mensuel"
  },
  "Cancelar cita": {
   "en": "Cancel appointment",
   "pt-BR": "Cancelar consulta",
   "fr": "Annuler le rendez-vous"
  },
  "Escribe el motivo de la cita.": {
   "en": "Enter the reason for the appointment.",
   "pt-BR": "Escreva o motivo da consulta.",
   "fr": "Indiquez le motif du rendez-vous."
  },
  "Elige fecha y hora.": {
   "en": "Choose date and time.",
   "pt-BR": "Escolha data e hora.",
   "fr": "Choisissez la date et l'heure."
  },
  "Cambié la cita": {
   "en": "I changed the appointment",
   "pt-BR": "Mudei a consulta",
   "fr": "J'ai modifié le rendez-vous"
  },
  "Agendé una cita": {
   "en": "I scheduled an appointment",
   "pt-BR": "Agendei uma consulta",
   "fr": "J'ai fixé un rendez-vous"
  },
  "Cancelé la cita": {
   "en": "I cancelled the appointment",
   "pt-BR": "Cancelei a consulta",
   "fr": "J'ai annulé le rendez-vous"
  },
  "¿Cancelar esta cita?": {
   "en": "Cancel this appointment?",
   "pt-BR": "Cancelar esta consulta?",
   "fr": "Annuler ce rendez-vous ?"
  },
  "Para agendar necesitas un vínculo activo con un especialista o un atleta.": {
   "en": "To schedule you need an active link with a specialist or an athlete.",
   "pt-BR": "Para agendar você precisa de um vínculo ativo com um especialista ou atleta.",
   "fr": "Pour planifier, il faut un lien actif avec un spécialiste ou un athlète."
  },
  "Tus fotos se guardan en el servidor de Rutinal y solo tú las ves. Tus especialistas solo ven las que marques para compartir.": {
   "en": "Your photos are stored on Rutinal's server and only you can see them. Your specialists only see the ones you mark to share.",
   "pt-BR": "Suas fotos ficam no servidor do Rutinal e só você as vê. Seus especialistas só veem as que você marcar para compartilhar.",
   "fr": "Vos photos sont stockées sur le serveur de Rutinal et vous seul les voyez. Vos spécialistes ne voient que celles que vous partagez."
  },
  "Compartir las fotos nuevas con mis especialistas": {
   "en": "Share new photos with my specialists",
   "pt-BR": "Compartilhar as fotos novas com meus especialistas",
   "fr": "Partager les nouvelles photos avec mes spécialistes"
  },
  "Compartir con mis especialistas": {
   "en": "Share with my specialists",
   "pt-BR": "Compartilhar com meus especialistas",
   "fr": "Partager avec mes spécialistes"
  },
  "Antes y ahora": {
   "en": "Before and now",
   "pt-BR": "Antes e agora",
   "fr": "Avant et maintenant"
  },
  "Todas": {
   "en": "All",
   "pt-BR": "Todas",
   "fr": "Toutes"
  },
  "Aún no tienes fotos. Toma la primera para ver tu cambio con el tiempo.": {
   "en": "You have no photos yet. Take the first one to see your change over time.",
   "pt-BR": "Você ainda não tem fotos. Tire a primeira para ver sua mudança com o tempo.",
   "fr": "Pas encore de photos. Prenez la première pour voir votre évolution."
  },
  "Subiendo…": {
   "en": "Uploading…",
   "pt-BR": "Enviando…",
   "fr": "Envoi…"
  },
  "No se pudo leer la imagen.": {
   "en": "The image could not be read.",
   "pt-BR": "Não foi possível ler a imagem.",
   "fr": "Impossible de lire l'image."
  },
  "Eliminar foto": {
   "en": "Delete photo",
   "pt-BR": "Excluir foto",
   "fr": "Supprimer la photo"
  },
  "¿Eliminar esta foto? No se puede recuperar.": {
   "en": "Delete this photo? It cannot be recovered.",
   "pt-BR": "Excluir esta foto? Não dá para recuperar.",
   "fr": "Supprimer cette photo ? Elle ne pourra pas être récupérée."
  },
  "No ha compartido fotos contigo.": {
   "en": "They haven't shared photos with you.",
   "pt-BR": "Não compartilhou fotos com você.",
   "fr": "Aucune photo partagée avec vous."
  },
  "Total del día": {
   "en": "Day total",
   "pt-BR": "Total do dia",
   "fr": "Total du jour"
  },
  "Plan de": {
   "en": "Plan for",
   "pt-BR": "Plano de",
   "fr": "Plan de"
  },
  "los cambios solo aplican a esta persona": {
   "en": "changes only apply to this person",
   "pt-BR": "as mudanças só valem para esta pessoa",
   "fr": "les changements ne concernent que cette personne"
  },
  "Nombre del plan": {
   "en": "Plan name",
   "pt-BR": "Nome do plano",
   "fr": "Nom du plan"
  },
  "Busca un alimento…": {
   "en": "Search for a food…",
   "pt-BR": "Busque um alimento…",
   "fr": "Cherchez un aliment…"
  },
  "Copiar de un día de mi registro": {
   "en": "Copy from a day in my log",
   "pt-BR": "Copiar de um dia do meu registro",
   "fr": "Copier depuis un jour de mon journal"
  },
  "Editar plan": {
   "en": "Edit plan",
   "pt-BR": "Editar plano",
   "fr": "Modifier le plan"
  },
  "Editar dieta": {
   "en": "Edit diet",
   "pt-BR": "Editar dieta",
   "fr": "Modifier le régime"
  },
  "Nueva dieta": {
   "en": "New diet",
   "pt-BR": "Nova dieta",
   "fr": "Nouveau régime"
  },
  "Agrega al menos un alimento.": {
   "en": "Add at least one food.",
   "pt-BR": "Adicione pelo menos um alimento.",
   "fr": "Ajoutez au moins un aliment."
  },
  "Actualicé tu plan de alimentación.": {
   "en": "I updated your meal plan.",
   "pt-BR": "Atualizei seu plano alimentar.",
   "fr": "J'ai mis à jour votre plan alimentaire."
  },
  "Sin resultados. Prueba con otro nombre.": {
   "en": "No results. Try another name.",
   "pt-BR": "Sem resultados. Tente outro nome.",
   "fr": "Aucun résultat. Essayez un autre nom."
  },
  "Avisos de mensajes": {
   "en": "Message alerts",
   "pt-BR": "Avisos de mensagens",
   "fr": "Alertes de messages"
  },
  "Recibe una notificación cuando te escriban, aunque la app esté cerrada. Rutinal revisa cada 15 minutos, así que el aviso puede tardar un poco.": {
   "en": "Get a notification when someone writes to you, even with the app closed. Rutinal checks every 15 minutes, so the alert may take a little while.",
   "pt-BR": "Receba uma notificação quando te escreverem, mesmo com o app fechado. O Rutinal verifica a cada 15 minutos, então o aviso pode demorar um pouco.",
   "fr": "Recevez une notification quand on vous écrit, même si l'appli est fermée. Rutinal vérifie toutes les 15 minutes, l'alerte peut donc tarder un peu."
  },
  "Activados": {
   "en": "On",
   "pt-BR": "Ativados",
   "fr": "Activées"
  },
  "Desactivados": {
   "en": "Off",
   "pt-BR": "Desativados",
   "fr": "Désactivées"
  },
  "Activar avisos": {
   "en": "Turn alerts on",
   "pt-BR": "Ativar avisos",
   "fr": "Activer les alertes"
  },
  "Desactivar avisos": {
   "en": "Turn alerts off",
   "pt-BR": "Desativar avisos",
   "fr": "Désactiver les alertes"
  },
  "Para avisarte con la app cerrada, Rutinal guarda en este teléfono una sesión aparte que solo revisa si tienes mensajes nuevos. Escribe tu contraseña para activarla.": {
   "en": "To alert you with the app closed, Rutinal keeps a separate session on this phone that only checks whether you have new messages. Enter your password to turn it on.",
   "pt-BR": "Para te avisar com o app fechado, o Rutinal guarda neste telefone uma sessão separada que só verifica se você tem mensagens novas. Digite sua senha para ativá-la.",
   "fr": "Pour vous alerter quand l'appli est fermée, Rutinal garde sur ce téléphone une session distincte qui vérifie seulement si vous avez de nouveaux messages. Saisissez votre mot de passe pour l'activer."
  },
  "La contraseña no es correcta.": {
   "en": "The password is not correct.",
   "pt-BR": "A senha não está correta.",
   "fr": "Le mot de passe est incorrect."
  },
  "Mensaje nuevo": {
   "en": "New message",
   "pt-BR": "Nova mensagem",
   "fr": "Nouveau message"
  },
  "mensajes nuevos": {
   "en": "new messages",
   "pt-BR": "novas mensagens",
   "fr": "nouveaux messages"
  },
  "Mensajes": {
   "en": "Messages",
   "pt-BR": "Mensagens",
   "fr": "Messages"
  },
  "Conversaciones con tus atletas": {
   "en": "Conversations with your athletes",
   "pt-BR": "Conversas com seus atletas",
   "fr": "Conversations avec vos athlètes"
  },
  "Sin mensajes todavía": {
   "en": "No messages yet",
   "pt-BR": "Sem mensagens ainda",
   "fr": "Pas encore de messages"
  },
  "Escribe un mensaje…": {
   "en": "Write a message…",
   "pt-BR": "Escreva uma mensagem…",
   "fr": "Écrivez un message…"
  },
  "Aún no hay mensajes. Escribe el primero.": {
   "en": "No messages yet. Write the first one.",
   "pt-BR": "Ainda não há mensagens. Escreva a primeira.",
   "fr": "Pas encore de messages. Écrivez le premier."
  },
  "Eso ya no está asignado.": {
   "en": "That is no longer assigned.",
   "pt-BR": "Isso não está mais atribuído.",
   "fr": "Ce n'est plus attribué."
  },
  "Pregunta sobre algo que te dejaron": {
   "en": "Ask about something you were given",
   "pt-BR": "Pergunte sobre algo que te deixaram",
   "fr": "Posez une question sur ce qu'on vous a donné"
  },
  "Todavía no tienes rutinas ni planes de este especialista.": {
   "en": "You don't have routines or plans from this specialist yet.",
   "pt-BR": "Você ainda não tem rotinas nem planos deste especialista.",
   "fr": "Vous n'avez pas encore de routines ni de plans de ce spécialiste."
  },
  "Te dejé esto en tu app.": {
   "en": "I left this for you in your app.",
   "pt-BR": "Deixei isto para você no app.",
   "fr": "Je vous ai laissé ceci dans l'appli."
  },
  "Actualicé tus cargas recomendadas.": {
   "en": "I updated your recommended loads.",
   "pt-BR": "Atualizei suas cargas recomendadas.",
   "fr": "J'ai mis à jour vos charges recommandées."
  },
  "Escríbele": {
   "en": "Send a message",
   "pt-BR": "Escreva para ele",
   "fr": "Écrivez-lui"
  },
  "Adjuntar": {
   "en": "Attach",
   "pt-BR": "Anexar",
   "fr": "Joindre"
  },
  "Plan": {
   "en": "Plan",
   "pt-BR": "Plano",
   "fr": "Plan"
  },
  "Copiar resumen": {
   "en": "Copy summary",
   "pt-BR": "Copiar resumo",
   "fr": "Copier le résumé"
  },
  "Resumen de la semana": {
   "en": "Weekly summary",
   "pt-BR": "Resumo da semana",
   "fr": "Résumé de la semaine"
  },
  "Últimos 14 días": {
   "en": "Last 14 days",
   "pt-BR": "Últimos 14 dias",
   "fr": "14 derniers jours"
  },
  "Sin registros en los últimos 7 días.": {
   "en": "No records in the last 7 days.",
   "pt-BR": "Sem registros nos últimos 7 dias.",
   "fr": "Aucune donnée sur les 7 derniers jours."
  },
  "Días con comidas": {
   "en": "Days with meals",
   "pt-BR": "Dias com refeições",
   "fr": "Jours avec repas"
  },
  "semana anterior": {
   "en": "previous week",
   "pt-BR": "semana anterior",
   "fr": "semaine précédente"
  },
  "de la meta": {
   "en": "of target",
   "pt-BR": "da meta",
   "fr": "de l'objectif"
  },
  "Proteína promedio": {
   "en": "Average protein",
   "pt-BR": "Proteína média",
   "fr": "Protéines moyennes"
  },
  "Calorías por día": {
   "en": "Calories per day",
   "pt-BR": "Calorias por dia",
   "fr": "Calories par jour"
  },
  "la línea es la meta": {
   "en": "the line is the target",
   "pt-BR": "a linha é a meta",
   "fr": "la ligne est l'objectif"
  },
  "Proteína por día (g)": {
   "en": "Protein per day (g)",
   "pt-BR": "Proteína por dia (g)",
   "fr": "Protéines par jour (g)"
  },
  "Entrenamientos por semana": {
   "en": "Workouts per week",
   "pt-BR": "Treinos por semana",
   "fr": "Entraînements par semaine"
  },
  "Volumen por semana": {
   "en": "Volume per week",
   "pt-BR": "Volume por semana",
   "fr": "Volume par semaine"
  },
  "Volumen": {
   "en": "Volume",
   "pt-BR": "Volume",
   "fr": "Volume"
  },
  "Dolor máximo": {
   "en": "Max pain",
   "pt-BR": "Dor máxima",
   "fr": "Douleur max"
  },
  "RPE promedio": {
   "en": "Average RPE",
   "pt-BR": "RPE médio",
   "fr": "RPE moyen"
  },
  "Dolor y esfuerzo por sesión": {
   "en": "Pain and effort per session",
   "pt-BR": "Dor e esforço por sessão",
   "fr": "Douleur et effort par séance"
  },
  "Herramientas": {
   "en": "Tools",
   "pt-BR": "Ferramentas",
   "fr": "Outils"
  },
  "Tu contenido": {
   "en": "Your content",
   "pt-BR": "Seu conteúdo",
   "fr": "Votre contenu"
  },
  "Cuenta y app": {
   "en": "Account and app",
   "pt-BR": "Conta e app",
   "fr": "Compte et appli"
  },
  "Tu día, semana y mes": {
   "en": "Your day, week and month",
   "pt-BR": "Seu dia, semana e mês",
   "fr": "Votre jour, semaine et mois"
  },
  "Tu horario del día": {
   "en": "Your daily schedule",
   "pt-BR": "Seu horário do dia",
   "fr": "Votre emploi du temps"
  },
  "Crea y ordena tus hábitos": {
   "en": "Create and reorder your habits",
   "pt-BR": "Crie e ordene seus hábitos",
   "fr": "Créez et ordonnez vos habitudes"
  },
  "Perfil y metas de comida": {
   "en": "Profile and food targets",
   "pt-BR": "Perfil e metas de alimentação",
   "fr": "Profil et objectifs alimentaires"
  },
  "Tema, idioma y recordatorios": {
   "en": "Theme, language and reminders",
   "pt-BR": "Tema, idioma e lembretes",
   "fr": "Thème, langue et rappels"
  },
  "alimento": {
   "en": "food",
   "pt-BR": "alimento",
   "fr": "aliment"
  },
  "alimentos": {
   "en": "foods",
   "pt-BR": "alimentos",
   "fr": "aliments"
  },
  "Sin registrar": {
   "en": "Not logged yet",
   "pt-BR": "Sem registro",
   "fr": "Pas encore enregistré"
  },
  "+ Registrar": {
   "en": "+ Log",
   "pt-BR": "+ Registrar",
   "fr": "+ Enregistrer"
  },
  "Plan de tu especialista": {
   "en": "Your specialist's plan",
   "pt-BR": "Plano do seu especialista",
   "fr": "Plan de votre spécialiste"
  },
  "Registrar el plan": {
   "en": "Log the plan",
   "pt-BR": "Registrar o plano",
   "fr": "Enregistrer le plan"
  },
  "Meta sugerida": {
   "en": "Suggested target",
   "pt-BR": "Meta sugerida",
   "fr": "Objectif suggéré"
  },
  "Meta diaria": {
   "en": "Daily target",
   "pt-BR": "Meta diária",
   "fr": "Objectif quotidien"
  },
  "consumidas": {
   "en": "eaten",
   "pt-BR": "consumidas",
   "fr": "consommées"
  },
  "meta de tu especialista": {
   "en": "target set by your specialist",
   "pt-BR": "meta do seu especialista",
   "fr": "objectif fixé par votre spécialiste"
  },
  "Calcular mi meta": {
   "en": "Calculate my target",
   "pt-BR": "Calcular minha meta",
   "fr": "Calculer mon objectif"
  },
  "Agua": {
   "en": "Water",
   "pt-BR": "Água",
   "fr": "Eau"
  },
  "vasos": {
   "en": "glasses",
   "pt-BR": "copos",
   "fr": "verres"
  },
  "Editar metas": {
   "en": "Edit targets",
   "pt-BR": "Editar metas",
   "fr": "Modifier les objectifs"
  },
  "Carga recomendada por serie": {
   "en": "Recommended load per set",
   "pt-BR": "Carga recomendada por série",
   "fr": "Charge recommandée par série"
  },
  "Carga recomendada": {
   "en": "Recommended load",
   "pt-BR": "Carga recomendada",
   "fr": "Charge recommandée"
  },
  "Cargas por serie": {
   "en": "Loads per set",
   "pt-BR": "Cargas por série",
   "fr": "Charges par série"
  },
  "Escribe la carga de cada serie separada por comas, en": {
   "en": "Type the load for each set separated by commas, in",
   "pt-BR": "Escreva a carga de cada série separada por vírgulas, em",
   "fr": "Saisissez la charge de chaque série séparée par des virgules, en"
  },
  "Si pones menos cargas que series, la última se repite. Déjalo vacío para no recomendar carga.": {
   "en": "If you enter fewer loads than sets, the last one repeats. Leave it empty to recommend no load.",
   "pt-BR": "Se você colocar menos cargas que séries, a última se repete. Deixe vazio para não recomendar carga.",
   "fr": "S'il y a moins de charges que de séries, la dernière se répète. Laissez vide pour ne rien recommander."
  },
  "Esta rutina no tiene ejercicios.": {
   "en": "This routine has no exercises.",
   "pt-BR": "Esta rotina não tem exercícios.",
   "fr": "Cette routine n'a pas d'exercices."
  },
  "Serie": {
   "en": "Set",
   "pt-BR": "Série",
   "fr": "Série"
  },
  "Reps": {
   "en": "Reps",
   "pt-BR": "Reps",
   "fr": "Rép."
  },
  "Hecho": {
   "en": "Done",
   "pt-BR": "Feito",
   "fr": "Fait"
  },
  "+ Agregar serie": {
   "en": "+ Add set",
   "pt-BR": "+ Adicionar série",
   "fr": "+ Ajouter une série"
  },
  "Quitar serie": {
   "en": "Remove set",
   "pt-BR": "Remover série",
   "fr": "Retirer la série"
  },
  "Temporizador de descanso": {
   "en": "Rest timer",
   "pt-BR": "Temporizador de descanso",
   "fr": "Minuteur de repos"
  },
  "Toca para iniciar el descanso": {
   "en": "Tap to start the rest",
   "pt-BR": "Toque para iniciar o descanso",
   "fr": "Touchez pour lancer le repos"
  },
  "lb de volumen": {
   "en": "lb of volume",
   "pt-BR": "lb de volume",
   "fr": "lb de volume"
  },
  "lb/min (densidad)": {
   "en": "lb/min (density)",
   "pt-BR": "lb/min (densidade)",
   "fr": "lb/min (densité)"
  },
  "Volumen por semana (lb)": {
   "en": "Volume per week (lb)",
   "pt-BR": "Volume por semana (lb)",
   "fr": "Volume par semaine (lb)"
  },
  "lb totales": {
   "en": "total lb",
   "pt-BR": "lb totais",
   "fr": "lb au total"
  },
  "restantes": {
   "en": "remaining",
   "pt-BR": "restantes",
   "fr": "restantes"
  },
  "Buenos días": {
   "en": "Good morning",
   "pt-BR": "Bom dia",
   "fr": "Bonjour"
  },
  "Buenas tardes": {
   "en": "Good afternoon",
   "pt-BR": "Boa tarde",
   "fr": "Bon après-midi"
  },
  "Buenas noches": {
   "en": "Good evening",
   "pt-BR": "Boa noite",
   "fr": "Bonsoir"
  },
  "Entrenamiento de hoy": {
   "en": "Today's workout",
   "pt-BR": "Treino de hoje",
   "fr": "Entraînement du jour"
  },
  "Completado": {
   "en": "Completed",
   "pt-BR": "Concluído",
   "fr": "Terminé"
  },
  "En curso": {
   "en": "In progress",
   "pt-BR": "Em andamento",
   "fr": "En cours"
  },
  "Programado": {
   "en": "Scheduled",
   "pt-BR": "Programado",
   "fr": "Prévu"
  },
  "Ver detalle": {
   "en": "View details",
   "pt-BR": "Ver detalhes",
   "fr": "Voir le détail"
  },
  "Ver rutinas": {
   "en": "View routines",
   "pt-BR": "Ver rotinas",
   "fr": "Voir les routines"
  },
  "Comida de hoy": {
   "en": "Today's food",
   "pt-BR": "Alimentação de hoje",
   "fr": "Repas du jour"
  },
  "Te pasaste por": {
   "en": "You're over by",
   "pt-BR": "Você passou em",
   "fr": "Dépassement de"
  },
  "Peso de hoy": {
   "en": "Today's weight",
   "pt-BR": "Peso de hoje",
   "fr": "Poids du jour"
  },
  "Escribe un peso válido.": {
   "en": "Enter a valid weight.",
   "pt-BR": "Digite um peso válido.",
   "fr": "Saisissez un poids valide."
  },
  "Registrado hoy": {
   "en": "Logged today",
   "pt-BR": "Registrado hoje",
   "fr": "Enregistré aujourd'hui"
  },
  "Registrado ayer": {
   "en": "Logged yesterday",
   "pt-BR": "Registrado ontem",
   "fr": "Enregistré hier"
  },
  "Buen trabajo. Ya quedó registrado.": {
   "en": "Nice work. It's logged.",
   "pt-BR": "Bom trabalho. Já ficou registrado.",
   "fr": "Beau travail. C'est enregistré."
  },
  "Hoy no tienes rutina programada.": {
   "en": "No routine scheduled for today.",
   "pt-BR": "Hoje você não tem rotina programada.",
   "fr": "Aucune routine prévue aujourd'hui."
  },
  "Toca para registrar tu peso.": {
   "en": "Tap to log your weight.",
   "pt-BR": "Toque para registrar seu peso.",
   "fr": "Touchez pour enregistrer votre poids."
  },
  "activo": {
   "en": "active",
   "pt-BR": "ativo",
   "fr": "actif"
  },
  "Inicio": {
   "en": "Home",
   "pt-BR": "Início",
   "fr": "Accueil"
  },
  "Abrir modo especialista": {
   "en": "Open specialist mode",
   "pt-BR": "Abrir modo especialista",
   "fr": "Ouvrir le mode spécialiste"
  },
  "Tus atletas, plantillas y notas están en el modo especialista.": {
   "en": "Your athletes, templates and notes are in specialist mode.",
   "pt-BR": "Seus atletas, modelos e notas estão no modo especialista.",
   "fr": "Vos athlètes, modèles et notes sont dans le mode spécialiste."
  },
  "¿Quién eres hoy?": {
   "en": "Who are you today?",
   "pt-BR": "Quem é você hoje?",
   "fr": "Qui êtes-vous aujourd'hui ?"
  },
  "Elige con qué quieres empezar. Puedes cambiar cuando quieras desde arriba.": {
   "en": "Choose where to start. You can switch any time from the top.",
   "pt-BR": "Escolha por onde começar. Você pode trocar quando quiser no topo.",
   "fr": "Choisissez par où commencer. Vous pouvez changer à tout moment en haut."
  },
  "Revisa a tus atletas, arma plantillas y deja rutinas, planes e indicaciones.": {
   "en": "Check on your athletes, build templates and hand out routines, plans and instructions.",
   "pt-BR": "Acompanhe seus atletas, monte modelos e deixe rotinas, planos e orientações.",
   "fr": "Suivez vos athlètes, créez des modèles et donnez routines, plans et consignes."
  },
  "Registra tus comidas, entrenamientos y hábitos, y revisa lo que te dejaron.": {
   "en": "Log your meals, workouts and habits, and check what was assigned to you.",
   "pt-BR": "Registre suas refeições, treinos e hábitos, e veja o que deixaram para você.",
   "fr": "Enregistrez vos repas, entraînements et habitudes, et consultez ce qu'on vous a attribué."
  },
  "Invitar atleta": {
   "en": "Invite athlete",
   "pt-BR": "Convidar atleta",
   "fr": "Inviter un athlète"
  },
  "¿Con qué especialidad lo vas a acompañar?": {
   "en": "Which specialty will you work with them as?",
   "pt-BR": "Com qual especialidade você vai acompanhá-lo?",
   "fr": "Avec quelle spécialité allez-vous l'accompagner ?"
  },
  "Hola": {
   "en": "Hi",
   "pt-BR": "Olá",
   "fr": "Bonjour"
  },
  "Tu resumen de hoy": {
   "en": "Your overview for today",
   "pt-BR": "Seu resumo de hoje",
   "fr": "Votre résumé du jour"
  },
  "Atletas activos": {
   "en": "Active athletes",
   "pt-BR": "Atletas ativos",
   "fr": "Athlètes actifs"
  },
  "Invitaciones pendientes": {
   "en": "Pending invitations",
   "pt-BR": "Convites pendentes",
   "fr": "Invitations en attente"
  },
  "Avisos": {
   "en": "Alerts",
   "pt-BR": "Avisos",
   "fr": "Alertes"
  },
  "Sin registrar:": {
   "en": "Not logging:",
   "pt-BR": "Sem registrar:",
   "fr": "Sans saisie :"
  },
  "Dolor alto esta semana:": {
   "en": "High pain this week:",
   "pt-BR": "Dor alta esta semana:",
   "fr": "Douleur élevée cette semaine :"
  },
  "Todo en orden": {
   "en": "All good",
   "pt-BR": "Tudo em ordem",
   "fr": "Tout va bien"
  },
  "Aún no tienes atletas": {
   "en": "You don't have athletes yet",
   "pt-BR": "Você ainda não tem atletas",
   "fr": "Vous n'avez pas encore d'athlètes"
  },
  "Nadie lleva más de 2 días sin registrar ni reportó dolor alto.": {
   "en": "Nobody has gone more than 2 days without logging or reported high pain.",
   "pt-BR": "Ninguém está há mais de 2 dias sem registrar nem relatou dor alta.",
   "fr": "Personne n'a passé plus de 2 jours sans saisie ni signalé de douleur élevée."
  },
  "Invita a tu primer atleta con un código.": {
   "en": "Invite your first athlete with a code.",
   "pt-BR": "Convide seu primeiro atleta com um código.",
   "fr": "Invitez votre premier athlète avec un code."
  },
  "Actividad reciente": {
   "en": "Recent activity",
   "pt-BR": "Atividade recente",
   "fr": "Activité récente"
  },
  "Las personas que acompañas": {
   "en": "The people you work with",
   "pt-BR": "As pessoas que você acompanha",
   "fr": "Les personnes que vous accompagnez"
  },
  "Buscar por nombre…": {
   "en": "Search by name…",
   "pt-BR": "Buscar por nome…",
   "fr": "Rechercher par nom…"
  },
  "activos": {
   "en": "active",
   "pt-BR": "ativos",
   "fr": "actifs"
  },
  "Nadie coincide con la búsqueda.": {
   "en": "Nobody matches the search.",
   "pt-BR": "Ninguém corresponde à busca.",
   "fr": "Personne ne correspond à la recherche."
  },
  "Aún no tienes atletas. Invita al primero con un código.": {
   "en": "You don't have athletes yet. Invite the first one with a code.",
   "pt-BR": "Você ainda não tem atletas. Convide o primeiro com um código.",
   "fr": "Vous n'avez pas encore d'athlètes. Invitez le premier avec un code."
  },
  "Invitaciones sin usar": {
   "en": "Unused invitations",
   "pt-BR": "Convites não usados",
   "fr": "Invitations non utilisées"
  },
  "Días con comidas (7)": {
   "en": "Days with meals (7)",
   "pt-BR": "Dias com refeições (7)",
   "fr": "Jours avec repas (7)"
  },
  "Promedio diario": {
   "en": "Daily average",
   "pt-BR": "Média diária",
   "fr": "Moyenne quotidienne"
  },
  "Entrenamientos (7 días)": {
   "en": "Workouts (7 days)",
   "pt-BR": "Treinos (7 dias)",
   "fr": "Entraînements (7 jours)"
  },
  "Dolor máximo (7 días)": {
   "en": "Max pain (7 days)",
   "pt-BR": "Dor máxima (7 dias)",
   "fr": "Douleur max (7 jours)"
  },
  "Sin registros de peso en este periodo.": {
   "en": "No weight records in this period.",
   "pt-BR": "Sem registros de peso neste período.",
   "fr": "Aucune pesée sur cette période."
  },
  "Planes": {
   "en": "Plans",
   "pt-BR": "Planos",
   "fr": "Plans"
  },
  "Registros": {
   "en": "Logs",
   "pt-BR": "Registros",
   "fr": "Journal"
  },
  "Terminar vínculo": {
   "en": "End link",
   "pt-BR": "Encerrar vínculo",
   "fr": "Mettre fin au lien"
  },
  "Lo que dejas a tus atletas": {
   "en": "What you hand to your athletes",
   "pt-BR": "O que você deixa para seus atletas",
   "fr": "Ce que vous donnez à vos athlètes"
  },
  "Buscar plantillas…": {
   "en": "Search templates…",
   "pt-BR": "Buscar modelos…",
   "fr": "Rechercher des modèles…"
  },
  "Ninguna plantilla coincide con la búsqueda.": {
   "en": "No template matches the search.",
   "pt-BR": "Nenhum modelo corresponde à busca.",
   "fr": "Aucun modèle ne correspond à la recherche."
  },
  "Aún no tienes plantillas. Crea la primera aquí abajo.": {
   "en": "You don't have templates yet. Create the first one below.",
   "pt-BR": "Você ainda não tem modelos. Crie o primeiro aqui embaixo.",
   "fr": "Vous n'avez pas encore de modèles. Créez le premier ci-dessous."
  },
  "Mensajes con tus atletas": {
   "en": "Messages with your athletes",
   "pt-BR": "Mensagens com seus atletas",
   "fr": "Messages avec vos athlètes"
  },
  "Tú": {
   "en": "You",
   "pt-BR": "Você",
   "fr": "Vous"
  },
  "Sin notas todavía": {
   "en": "No notes yet",
   "pt-BR": "Ainda sem notas",
   "fr": "Pas encore de notes"
  },
  "Cuando tengas atletas, aquí aparecen sus conversaciones.": {
   "en": "Once you have athletes, their conversations show up here.",
   "pt-BR": "Quando você tiver atletas, as conversas aparecem aqui.",
   "fr": "Quand vous aurez des athlètes, leurs conversations apparaîtront ici."
  },
  "Rutina": {
   "en": "Routine",
   "pt-BR": "Rotina",
   "fr": "Routine"
  },
  "Plan de alimentación": {
   "en": "Meal plan",
   "pt-BR": "Plano alimentar",
   "fr": "Plan alimentaire"
  },
  "Metas de nutrición": {
   "en": "Nutrition targets",
   "pt-BR": "Metas de nutrição",
   "fr": "Objectifs de nutrition"
  },
  "Mis plantillas": {
   "en": "My templates",
   "pt-BR": "Meus modelos",
   "fr": "Mes modèles"
  },
  "Para:": {
   "en": "For:",
   "pt-BR": "Para:",
   "fr": "Pour :"
  },
  "Aún no tienes plantillas de este tipo.": {
   "en": "You don't have templates of this kind yet.",
   "pt-BR": "Você ainda não tem modelos deste tipo.",
   "fr": "Vous n'avez pas encore de modèles de ce type."
  },
  "Nueva plantilla": {
   "en": "New template",
   "pt-BR": "Novo modelo",
   "fr": "Nouveau modèle"
  },
  "Asignar": {
   "en": "Assign",
   "pt-BR": "Atribuir",
   "fr": "Attribuer"
  },
  "Eliminar": {
   "en": "Delete",
   "pt-BR": "Excluir",
   "fr": "Supprimer"
  },
  "¿Eliminar esta plantilla? Lo que ya asignaste no cambia.": {
   "en": "Delete this template? What you already assigned doesn't change.",
   "pt-BR": "Excluir este modelo? O que você já atribuiu não muda.",
   "fr": "Supprimer ce modèle ? Ce que vous avez déjà attribué ne change pas."
  },
  "Rutina de tu pestaña Gym": {
   "en": "Routine from your Gym tab",
   "pt-BR": "Rotina da sua aba Gym",
   "fr": "Routine de votre onglet Gym"
  },
  "Primero arma la rutina en tu pestaña Gym; aquí la guardas como plantilla.": {
   "en": "First build the routine in your Gym tab; here you save it as a template.",
   "pt-BR": "Primeiro monte a rotina na sua aba Gym; aqui você a salva como modelo.",
   "fr": "Créez d'abord la routine dans votre onglet Gym ; ici vous l'enregistrez comme modèle."
  },
  "Registra en tu pestaña Comida el menú de un día y guárdalo aquí como plan.": {
   "en": "Log one day's menu in your Meal tab and save it here as a plan.",
   "pt-BR": "Registre na sua aba Refeição o cardápio de um dia e salve aqui como plano.",
   "fr": "Enregistrez le menu d'une journée dans votre onglet Repas et sauvegardez-le ici comme plan."
  },
  "Día de tu registro": {
   "en": "Day from your log",
   "pt-BR": "Dia do seu registro",
   "fr": "Jour de votre journal"
  },
  "Proteína (g)": {
   "en": "Protein (g)",
   "pt-BR": "Proteína (g)",
   "fr": "Protéines (g)"
  },
  "Carbohidratos (g)": {
   "en": "Carbs (g)",
   "pt-BR": "Carboidratos (g)",
   "fr": "Glucides (g)"
  },
  "Grasa (g)": {
   "en": "Fat (g)",
   "pt-BR": "Gordura (g)",
   "fr": "Lipides (g)"
  },
  "Nombre de la plantilla": {
   "en": "Template name",
   "pt-BR": "Nome do modelo",
   "fr": "Nom du modèle"
  },
  "Ese día no tiene comidas registradas.": {
   "en": "That day has no meals logged.",
   "pt-BR": "Esse dia não tem refeições registradas.",
   "fr": "Ce jour n'a aucun repas enregistré."
  },
  "Escribe las calorías diarias (mínimo 800).": {
   "en": "Enter the daily calories (minimum 800).",
   "pt-BR": "Informe as calorias diárias (mínimo 800).",
   "fr": "Saisissez les calories quotidiennes (minimum 800)."
  },
  "Escribe las indicaciones.": {
   "en": "Write the instructions.",
   "pt-BR": "Escreva as orientações.",
   "fr": "Rédigez les consignes."
  },
  "Ponle un nombre a la plantilla.": {
   "en": "Give the template a name.",
   "pt-BR": "Dê um nome ao modelo.",
   "fr": "Donnez un nom au modèle."
  },
  "Atletas": {
   "en": "Athletes",
   "pt-BR": "Atletas",
   "fr": "Athlètes"
  },
  "No tienes atletas a los que puedas asignar este tipo de plantilla.": {
   "en": "You have no athletes you can assign this kind of template to.",
   "pt-BR": "Você não tem atletas a quem atribuir este tipo de modelo.",
   "fr": "Vous n'avez aucun athlète à qui attribuer ce type de modèle."
  },
  "Nota para el atleta (opcional)": {
   "en": "Note for the athlete (optional)",
   "pt-BR": "Nota para o atleta (opcional)",
   "fr": "Note pour l'athlète (facultatif)"
  },
  "Reemplaza lo que ya le hayas asignado de este mismo tipo.": {
   "en": "It replaces what you already assigned of this same kind.",
   "pt-BR": "Substitui o que você já atribuiu deste mesmo tipo.",
   "fr": "Cela remplace ce que vous avez déjà attribué du même type."
  },
  "Elige al menos un atleta.": {
   "en": "Choose at least one athlete.",
   "pt-BR": "Escolha pelo menos um atleta.",
   "fr": "Choisissez au moins un athlète."
  },
  "Aún no hay notas.": {
   "en": "No notes yet.",
   "pt-BR": "Ainda não há notas.",
   "fr": "Pas encore de notes."
  },
  "Escribe una nota…": {
   "en": "Write a note…",
   "pt-BR": "Escreva uma nota…",
   "fr": "Écrivez une note…"
  },
  "Enviar": {
   "en": "Send",
   "pt-BR": "Enviar",
   "fr": "Envoyer"
  },
  "De tus especialistas": {
   "en": "From your specialists",
   "pt-BR": "Dos seus especialistas",
   "fr": "De vos spécialistes"
  },
  "De tu especialista": {
   "en": "From your specialist",
   "pt-BR": "Do seu especialista",
   "fr": "De votre spécialiste"
  },
  "Ya está en tu pestaña Gym, lista para registrar.": {
   "en": "It's already in your Gym tab, ready to log.",
   "pt-BR": "Já está na sua aba Gym, pronta para registrar.",
   "fr": "Elle est déjà dans votre onglet Gym, prête à être enregistrée."
  },
  "Ir a Gym": {
   "en": "Go to Gym",
   "pt-BR": "Ir para Gym",
   "fr": "Aller à Gym"
  },
  "Registrar en hoy": {
   "en": "Log for today",
   "pt-BR": "Registrar hoje",
   "fr": "Enregistrer aujourd'hui"
  },
  "Registrado": {
   "en": "Logged",
   "pt-BR": "Registrado",
   "fr": "Enregistré"
  },
  "Ya se usan como tu meta diaria en Comida.": {
   "en": "They are already used as your daily target in Meal.",
   "pt-BR": "Já são usadas como sua meta diária em Refeição.",
   "fr": "Ils servent déjà d'objectif quotidien dans Repas."
  },
  "Asignado": {
   "en": "Assigned",
   "pt-BR": "Atribuído",
   "fr": "Attribué"
  },
  "Nada asignado todavía.": {
   "en": "Nothing assigned yet.",
   "pt-BR": "Nada atribuído ainda.",
   "fr": "Rien d'attribué pour l'instant."
  },
  "Asignar plantilla": {
   "en": "Assign template",
   "pt-BR": "Atribuir modelo",
   "fr": "Attribuer un modèle"
  },
  "¿Quitar esta asignación? Dejará de aparecerle al atleta.": {
   "en": "Remove this assignment? The athlete will stop seeing it.",
   "pt-BR": "Remover esta atribuição? O atleta deixará de vê-la.",
   "fr": "Retirer cette attribution ? L'athlète ne la verra plus."
  },
  "Especialistas y atletas": {
   "en": "Specialists and athletes",
   "pt-BR": "Especialistas e atletas",
   "fr": "Spécialistes et athlètes"
  },
  "entrenamientos": {
   "en": "workouts",
   "pt-BR": "treinos",
   "fr": "entraînements"
  },
  "rutinas": {
   "en": "routines",
   "pt-BR": "rotinas",
   "fr": "routines"
  },
  "peso": {
   "en": "weight",
   "pt-BR": "peso",
   "fr": "poids"
  },
  "comidas": {
   "en": "meals",
   "pt-BR": "refeições",
   "fr": "repas"
  },
  "metas de nutrición": {
   "en": "nutrition targets",
   "pt-BR": "metas de nutrição",
   "fr": "objectifs de nutrition"
  },
  "agua": {
   "en": "water",
   "pt-BR": "água",
   "fr": "eau"
  },
  "Ese código no existe o ya venció.": {
   "en": "That code doesn't exist or has expired.",
   "pt-BR": "Esse código não existe ou já expirou.",
   "fr": "Ce code n'existe pas ou a expiré."
  },
  "Ese código es tuyo; compártelo con tu atleta.": {
   "en": "That code is yours; share it with your athlete.",
   "pt-BR": "Esse código é seu; compartilhe com seu atleta.",
   "fr": "Ce code est le vôtre ; partagez-le avec votre athlète."
  },
  "Tienes demasiadas invitaciones pendientes. Cancela alguna.": {
   "en": "You have too many pending invitations. Cancel one.",
   "pt-BR": "Você tem convites pendentes demais. Cancele algum.",
   "fr": "Vous avez trop d'invitations en attente. Annulez-en une."
  },
  "Tu cuenta no tiene esa especialidad.": {
   "en": "Your account doesn't have that specialty.",
   "pt-BR": "Sua conta não tem essa especialidade.",
   "fr": "Votre compte n'a pas cette spécialité."
  },
  "Puede ver:": {
   "en": "Can see:",
   "pt-BR": "Pode ver:",
   "fr": "Peut voir :"
  },
  "Podrá ver:": {
   "en": "Will be able to see:",
   "pt-BR": "Poderá ver:",
   "fr": "Pourra voir :"
  },
  "Dejar de compartir": {
   "en": "Stop sharing",
   "pt-BR": "Parar de compartilhar",
   "fr": "Arrêter le partage"
  },
  "Sin registros todavía": {
   "en": "No records yet",
   "pt-BR": "Ainda sem registros",
   "fr": "Aucune donnée pour l'instant"
  },
  "Registró hoy": {
   "en": "Logged today",
   "pt-BR": "Registrou hoje",
   "fr": "A enregistré aujourd'hui"
  },
  "Invitación sin usar": {
   "en": "Unused invitation",
   "pt-BR": "Convite não usado",
   "fr": "Invitation non utilisée"
  },
  "Cancelar invitación": {
   "en": "Cancel invitation",
   "pt-BR": "Cancelar convite",
   "fr": "Annuler l'invitation"
  },
  "Mis atletas": {
   "en": "My athletes",
   "pt-BR": "Meus atletas",
   "fr": "Mes athlètes"
  },
  "Aún no tienes atletas vinculados.": {
   "en": "You don't have any linked athletes yet.",
   "pt-BR": "Você ainda não tem atletas vinculados.",
   "fr": "Vous n'avez pas encore d'athlètes liés."
  },
  "Invitar como": {
   "en": "Invite as",
   "pt-BR": "Convidar como",
   "fr": "Inviter comme"
  },
  "Mis especialistas": {
   "en": "My specialists",
   "pt-BR": "Meus especialistas",
   "fr": "Mes spécialistes"
  },
  "Nadie más ve tus datos.": {
   "en": "Nobody else sees your data.",
   "pt-BR": "Ninguém mais vê seus dados.",
   "fr": "Personne d'autre ne voit vos données."
  },
  "Código de invitación": {
   "en": "Invitation code",
   "pt-BR": "Código do convite",
   "fr": "Code d'invitation"
  },
  "¿Terminar este vínculo? La otra persona dejará de ver los datos.": {
   "en": "End this link? The other person will stop seeing the data.",
   "pt-BR": "Encerrar este vínculo? A outra pessoa deixará de ver os dados.",
   "fr": "Mettre fin à ce lien ? L'autre personne ne verra plus les données."
  },
  "Invitación": {
   "en": "Invitation",
   "pt-BR": "Convite",
   "fr": "Invitation"
  },
  "Comparte este código con tu atleta. Lo escribe en Más → Especialistas y atletas. Vence en 14 días.": {
   "en": "Share this code with your athlete. They enter it in More → Specialists and athletes. It expires in 14 days.",
   "pt-BR": "Compartilhe este código com seu atleta. Ele o digita em Mais → Especialistas e atletas. Expira em 14 dias.",
   "fr": "Partagez ce code avec votre athlète. Il le saisit dans Plus → Spécialistes et athlètes. Il expire dans 14 jours."
  },
  "Volver": {
   "en": "Back",
   "pt-BR": "Voltar",
   "fr": "Retour"
  },
  "Activa primero el respaldo en la nube; sin él no hay datos que compartir.": {
   "en": "Turn on cloud backup first; without it there is no data to share.",
   "pt-BR": "Ative primeiro o backup na nuvem; sem ele não há dados para compartilhar.",
   "fr": "Activez d'abord la sauvegarde dans le cloud ; sans elle, il n'y a rien à partager."
  },
  "Aceptar invitación": {
   "en": "Accept invitation",
   "pt-BR": "Aceitar convite",
   "fr": "Accepter l'invitation"
  },
  "quiere acompañarte como": {
   "en": "wants to work with you as",
   "pt-BR": "quer acompanhar você como",
   "fr": "souhaite vous accompagner comme"
  },
  "No podrá cambiar tus registros. Puedes dejar de compartir cuando quieras desde esta misma pantalla.": {
   "en": "They won't be able to change your records. You can stop sharing any time from this same screen.",
   "pt-BR": "Ele não poderá alterar seus registros. Você pode parar de compartilhar quando quiser nesta mesma tela.",
   "fr": "Il ne pourra pas modifier vos données. Vous pouvez arrêter le partage à tout moment depuis cet écran."
  },
  "Aceptar y compartir": {
   "en": "Accept and share",
   "pt-BR": "Aceitar e compartilhar",
   "fr": "Accepter et partager"
  },
  "Últimos 30 días": {
   "en": "Last 30 days",
   "pt-BR": "Últimos 30 dias",
   "fr": "30 derniers jours"
  },
  "Solo lectura": {
   "en": "Read-only",
   "pt-BR": "Somente leitura",
   "fr": "Lecture seule"
  },
  "Comidas": {
   "en": "Meals",
   "pt-BR": "Refeições",
   "fr": "Repas"
  },
  "Meta diaria:": {
   "en": "Daily target:",
   "pt-BR": "Meta diária:",
   "fr": "Objectif quotidien :"
  },
  "Sin comidas registradas en este periodo.": {
   "en": "No meals logged in this period.",
   "pt-BR": "Sem refeições registradas neste período.",
   "fr": "Aucun repas enregistré sur cette période."
  },
  "Entrenamientos": {
   "en": "Workouts",
   "pt-BR": "Treinos",
   "fr": "Entraînements"
  },
  "Sin series registradas": {
   "en": "No sets logged",
   "pt-BR": "Sem séries registradas",
   "fr": "Aucune série enregistrée"
  },
  "Sin entrenamientos registrados en este periodo.": {
   "en": "No workouts logged in this period.",
   "pt-BR": "Sem treinos registrados neste período.",
   "fr": "Aucun entraînement enregistré sur cette période."
  },
  "Respaldo en la nube": {
   "en": "Cloud backup",
   "pt-BR": "Backup na nuvem",
   "fr": "Sauvegarde dans le cloud"
  },
  "activado": {
   "en": "on",
   "pt-BR": "ativado",
   "fr": "activée"
  },
  "desactivado": {
   "en": "off",
   "pt-BR": "desativado",
   "fr": "désactivée"
  },
  "Con el respaldo activado, tus registros (comidas, entrenamientos, hábitos, peso, rutinas y ajustes de nutrición) se guardan también en el servidor de Rutinal.": {
   "en": "With backup on, your records (meals, workouts, habits, weight, routines and nutrition settings) are also saved on Rutinal's server.",
   "pt-BR": "Com o backup ativado, seus registros (refeições, treinos, hábitos, peso, rotinas e ajustes de nutrição) também são salvos no servidor do Rutinal.",
   "fr": "Avec la sauvegarde activée, vos données (repas, entraînements, habitudes, poids, routines et réglages de nutrition) sont aussi enregistrées sur le serveur de Rutinal."
  },
  "No pierdes nada si cambias de celular o reinstalas la app.": {
   "en": "You lose nothing if you change phones or reinstall the app.",
   "pt-BR": "Você não perde nada se trocar de celular ou reinstalar o app.",
   "fr": "Vous ne perdez rien si vous changez de téléphone ou réinstallez l'app."
  },
  "Solo tú los ves, hasta que aceptes la invitación de un especialista; él verá solo lo de su área.": {
   "en": "Only you can see them, until you accept a specialist's invitation; they will see only their own area.",
   "pt-BR": "Só você os vê, até aceitar o convite de um especialista; ele verá apenas a área dele.",
   "fr": "Vous seul les voyez, jusqu'à ce que vous acceptiez l'invitation d'un spécialiste ; il ne verra que son domaine."
  },
  "Las fotos de alimentos se quedan en tu dispositivo.": {
   "en": "Food photos stay on your device.",
   "pt-BR": "As fotos de alimentos ficam no seu dispositivo.",
   "fr": "Les photos d'aliments restent sur votre appareil."
  },
  "Estado: activado.": {
   "en": "Status: on.",
   "pt-BR": "Status: ativado.",
   "fr": "État : activée."
  },
  "Última sincronización:": {
   "en": "Last sync:",
   "pt-BR": "Última sincronização:",
   "fr": "Dernière synchronisation :"
  },
  "Sincronizar ahora": {
   "en": "Sync now",
   "pt-BR": "Sincronizar agora",
   "fr": "Synchroniser maintenant"
  },
  "Desactivar respaldo": {
   "en": "Turn off backup",
   "pt-BR": "Desativar backup",
   "fr": "Désactiver la sauvegarde"
  },
  "Al desactivarlo, lo que ya se guardó en el servidor se conserva; para borrarlo, pídeselo a quien administra tu cuenta.": {
   "en": "When you turn it off, what was already saved on the server is kept; to delete it, ask whoever manages your account.",
   "pt-BR": "Ao desativar, o que já foi salvo no servidor é mantido; para apagar, peça a quem administra sua conta.",
   "fr": "Si vous la désactivez, ce qui est déjà sur le serveur est conservé ; pour le supprimer, demandez à la personne qui gère votre compte."
  },
  "Activar respaldo": {
   "en": "Turn on backup",
   "pt-BR": "Ativar backup",
   "fr": "Activer la sauvegarde"
  },
  "Ahora no": {
   "en": "Not now",
   "pt-BR": "Agora não",
   "fr": "Pas maintenant"
  },
  "Puedes cambiarlo cuando quieras en Más → Respaldo en la nube.": {
   "en": "You can change this any time in More → Cloud backup.",
   "pt-BR": "Você pode mudar isso quando quiser em Mais → Backup na nuvem.",
   "fr": "Vous pouvez changer cela à tout moment dans Plus → Sauvegarde dans le cloud."
  },
  "Sincronizando...": {
   "en": "Syncing...",
   "pt-BR": "Sincronizando...",
   "fr": "Synchronisation..."
  },
  "Quedó activado, pero no se pudo conectar. Se sincronizará cuando haya internet.": {
   "en": "It's on, but we couldn't connect. It will sync when you're online.",
   "pt-BR": "Ficou ativado, mas não foi possível conectar. Vai sincronizar quando houver internet.",
   "fr": "C'est activé, mais la connexion a échoué. La synchronisation se fera dès que vous serez en ligne."
  },
  "Listo, todo está al día.": {
   "en": "Done, everything is up to date.",
   "pt-BR": "Pronto, está tudo em dia.",
   "fr": "C'est fait, tout est à jour."
  },
  "No se pudo conectar. Inténtalo más tarde.": {
   "en": "Couldn't connect. Try again later.",
   "pt-BR": "Não foi possível conectar. Tente mais tarde.",
   "fr": "Connexion impossible. Réessayez plus tard."
  },
  "¿Desactivar el respaldo en la nube? Tus datos se quedan en este dispositivo.": {
   "en": "Turn off cloud backup? Your data stays on this device.",
   "pt-BR": "Desativar o backup na nuvem? Seus dados ficam neste dispositivo.",
   "fr": "Désactiver la sauvegarde dans le cloud ? Vos données restent sur cet appareil."
  },
  "Este dispositivo tiene datos de otra cuenta": {
   "en": "This device has data from another account",
   "pt-BR": "Este dispositivo tem dados de outra conta",
   "fr": "Cet appareil contient les données d'un autre compte"
  },
  "Para usar la tuya hay que borrarlos de este dispositivo.": {
   "en": "To use yours, they must be deleted from this device.",
   "pt-BR": "Para usar a sua, é preciso apagá-los deste dispositivo.",
   "fr": "Pour utiliser le vôtre, il faut les supprimer de cet appareil."
  },
  "Esos datos no están respaldados en la nube y se perderán.": {
   "en": "That data is not backed up to the cloud and will be lost.",
   "pt-BR": "Esses dados não têm backup na nuvem e serão perdidos.",
   "fr": "Ces données ne sont pas sauvegardées dans le cloud et seront perdues."
  },
  "Esos datos ya están respaldados en la nube.": {
   "en": "That data is already backed up to the cloud.",
   "pt-BR": "Esses dados já têm backup na nuvem.",
   "fr": "Ces données sont déjà sauvegardées dans le cloud."
  },
  "¿Borrarlos y continuar?": {
   "en": "Delete them and continue?",
   "pt-BR": "Apagá-los e continuar?",
   "fr": "Les supprimer et continuer ?"
  },
  "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.": {
   "en": "Too many attempts. Wait a few minutes and try again.",
   "pt-BR": "Muitas tentativas. Espere alguns minutos e tente de novo.",
   "fr": "Trop de tentatives. Attendez quelques minutes et réessayez."
  },
  "La contraseña nueva debe ser distinta a la actual.": {
   "en": "The new password must be different from the current one.",
   "pt-BR": "A nova senha deve ser diferente da atual.",
   "fr": "Le nouveau mot de passe doit être différent de l'actuel."
  },
  "No se pudo crear el usuario.": {
   "en": "Couldn't create the user.",
   "pt-BR": "Não foi possível criar o usuário.",
   "fr": "Impossible de créer l'utilisateur."
  },
  "Actualizamos el inicio de sesión. Entra de nuevo con tu misma contraseña.": {
   "en": "We updated sign-in. Sign in again with your same password.",
   "pt-BR": "Atualizamos o login. Entre de novo com a mesma senha.",
   "fr": "Nous avons mis à jour la connexion. Reconnectez-vous avec le même mot de passe."
  },
  "Especialista": {
   "en": "Specialist",
   "pt-BR": "Especialista",
   "fr": "Spécialiste"
  },
  "Administrador": {
   "en": "Admin",
   "pt-BR": "Administrador",
   "fr": "Administrateur"
  },
  "Coach": {
   "en": "Coach",
   "pt-BR": "Coach",
   "fr": "Coach"
  },
  "Nutriólogo": {
   "en": "Nutritionist",
   "pt-BR": "Nutricionista",
   "fr": "Nutritionniste"
  },
  "Fisioterapeuta": {
   "en": "Physiotherapist",
   "pt-BR": "Fisioterapeuta",
   "fr": "Kinésithérapeute"
  },
  "Nombre (opcional)": {
   "en": "Name (optional)",
   "pt-BR": "Nome (opcional)",
   "fr": "Nom (facultatif)"
  },
  "Teléfono, plan, etc.": {
   "en": "Phone, plan, etc.",
   "pt-BR": "Telefone, plano, etc.",
   "fr": "Téléphone, formule, etc."
  },
  "Especialista en": {
   "en": "Specialist in",
   "pt-BR": "Especialista em",
   "fr": "Spécialiste en"
  },
  "Sin marcar ninguna, la cuenta es solo de atleta.": {
   "en": "With none checked, the account is athlete only.",
   "pt-BR": "Sem marcar nenhuma, a conta é só de atleta.",
   "fr": "Sans aucune case cochée, le compte est seulement athlète."
  },
  "Acceso": {
   "en": "Access",
   "pt-BR": "Acesso",
   "fr": "Accès"
  },
  "Inicia sesión para continuar": {
   "en": "Sign in to continue",
   "pt-BR": "Entre para continuar",
   "fr": "Connectez-vous pour continuer"
  },
  "Usuario": {
   "en": "Username",
   "pt-BR": "Usuário",
   "fr": "Identifiant"
  },
  "Contraseña": {
   "en": "Password",
   "pt-BR": "Senha",
   "fr": "Mot de passe"
  },
  "Ver": {
   "en": "Show",
   "pt-BR": "Ver",
   "fr": "Voir"
  },
  "Ocultar": {
   "en": "Hide",
   "pt-BR": "Ocultar",
   "fr": "Masquer"
  },
  "Entrar": {
   "en": "Sign in",
   "pt-BR": "Entrar",
   "fr": "Se connecter"
  },
  "Entrando...": {
   "en": "Signing in...",
   "pt-BR": "Entrando...",
   "fr": "Connexion..."
  },
  "¿No tienes cuenta? Pídele tu usuario y contraseña a quien te compartió la app.": {
   "en": "No account? Ask whoever shared the app with you for your username and password.",
   "pt-BR": "Não tem conta? Peça seu usuário e senha a quem compartilhou o app com você.",
   "fr": "Pas de compte ? Demandez votre identifiant et votre mot de passe à la personne qui vous a partagé l'app."
  },
  "Usuario o contraseña incorrectos.": {
   "en": "Wrong username or password.",
   "pt-BR": "Usuário ou senha incorretos.",
   "fr": "Identifiant ou mot de passe incorrect."
  },
  "Demasiados intentos. Espera 15 minutos e inténtalo de nuevo.": {
   "en": "Too many attempts. Wait 15 minutes and try again.",
   "pt-BR": "Muitas tentativas. Espere 15 minutos e tente de novo.",
   "fr": "Trop de tentatives. Attendez 15 minutes et réessayez."
  },
  "Tu acceso está desactivado. Contacta a quien te dio la cuenta.": {
   "en": "Your access is disabled. Contact whoever gave you the account.",
   "pt-BR": "Seu acesso está desativado. Fale com quem te deu a conta.",
   "fr": "Votre accès est désactivé. Contactez la personne qui vous a donné le compte."
  },
  "No se pudo conectar. Revisa tu internet e inténtalo de nuevo.": {
   "en": "Couldn't connect. Check your internet and try again.",
   "pt-BR": "Não foi possível conectar. Verifique sua internet e tente de novo.",
   "fr": "Connexion impossible. Vérifiez votre connexion internet et réessayez."
  },
  "La contraseña debe tener al menos 6 caracteres.": {
   "en": "The password must be at least 6 characters long.",
   "pt-BR": "A senha deve ter pelo menos 6 caracteres.",
   "fr": "Le mot de passe doit contenir au moins 6 caractères."
  },
  "El usuario debe tener de 3 a 32 caracteres: letras, números, punto, guion o guion bajo.": {
   "en": "The username must be 3 to 32 characters: letters, numbers, dot, hyphen or underscore.",
   "pt-BR": "O usuário deve ter de 3 a 32 caracteres: letras, números, ponto, hífen ou sublinhado.",
   "fr": "L'identifiant doit contenir de 3 à 32 caractères : lettres, chiffres, point, tiret ou tiret bas."
  },
  "No puedes quitarte tu propio acceso de administrador.": {
   "en": "You can't remove your own admin access.",
   "pt-BR": "Você não pode remover seu próprio acesso de administrador.",
   "fr": "Vous ne pouvez pas retirer votre propre accès administrateur."
  },
  "Tu cuenta no tiene permiso para administrar usuarios.": {
   "en": "Your account isn't allowed to manage users.",
   "pt-BR": "Sua conta não tem permissão para gerenciar usuários.",
   "fr": "Votre compte n'est pas autorisé à gérer les utilisateurs."
  },
  "Tu sesión ya no es válida. Vuelve a iniciar sesión.": {
   "en": "Your session is no longer valid. Sign in again.",
   "pt-BR": "Sua sessão não é mais válida. Entre de novo.",
   "fr": "Votre session n'est plus valide. Reconnectez-vous."
  },
  "Tu acceso ya no está activo. Vuelve a iniciar sesión o contacta a quien te dio la cuenta.": {
   "en": "Your access is no longer active. Sign in again or contact whoever gave you the account.",
   "pt-BR": "Seu acesso não está mais ativo. Entre de novo ou fale com quem te deu a conta.",
   "fr": "Votre accès n'est plus actif. Reconnectez-vous ou contactez la personne qui vous a donné le compte."
  },
  "Conéctate a internet para verificar tu acceso.": {
   "en": "Connect to the internet to verify your access.",
   "pt-BR": "Conecte-se à internet para verificar seu acesso.",
   "fr": "Connectez-vous à internet pour vérifier votre accès."
  },
  "Cuenta": {
   "en": "Account",
   "pt-BR": "Conta",
   "fr": "Compte"
  },
  "Sesión iniciada como": {
   "en": "Signed in as",
   "pt-BR": "Sessão iniciada como",
   "fr": "Connecté en tant que"
  },
  "Administrar usuarios": {
   "en": "Manage users",
   "pt-BR": "Gerenciar usuários",
   "fr": "Gérer les utilisateurs"
  },
  "Cambiar contraseña": {
   "en": "Change password",
   "pt-BR": "Alterar senha",
   "fr": "Changer le mot de passe"
  },
  "Cerrar sesión": {
   "en": "Sign out",
   "pt-BR": "Sair",
   "fr": "Se déconnecter"
  },
  "¿Cerrar sesión? Tus datos se quedan guardados en este dispositivo.": {
   "en": "Sign out? Your data stays saved on this device.",
   "pt-BR": "Sair? Seus dados continuam salvos neste dispositivo.",
   "fr": "Se déconnecter ? Vos données restent enregistrées sur cet appareil."
  },
  "Contraseña actual": {
   "en": "Current password",
   "pt-BR": "Senha atual",
   "fr": "Mot de passe actuel"
  },
  "Repite la contraseña nueva": {
   "en": "Repeat the new password",
   "pt-BR": "Repita a nova senha",
   "fr": "Répétez le nouveau mot de passe"
  },
  "Las contraseñas nuevas no coinciden.": {
   "en": "The new passwords don't match.",
   "pt-BR": "As novas senhas não coincidem.",
   "fr": "Les nouveaux mots de passe ne correspondent pas."
  },
  "La contraseña actual no es correcta.": {
   "en": "The current password is wrong.",
   "pt-BR": "A senha atual está incorreta.",
   "fr": "Le mot de passe actuel est incorrect."
  },
  "Contraseña actualizada.": {
   "en": "Password updated.",
   "pt-BR": "Senha atualizada.",
   "fr": "Mot de passe mis à jour."
  },
  "Contraseña actualizada": {
   "en": "Password updated",
   "pt-BR": "Senha atualizada",
   "fr": "Mot de passe mis à jour"
  },
  "Usuarios": {
   "en": "Users",
   "pt-BR": "Usuários",
   "fr": "Utilisateurs"
  },
  "Cargando...": {
   "en": "Loading...",
   "pt-BR": "Carregando...",
   "fr": "Chargement..."
  },
  "Nuevo usuario": {
   "en": "New user",
   "pt-BR": "Novo usuário",
   "fr": "Nouvel utilisateur"
  },
  "Editar usuario": {
   "en": "Edit user",
   "pt-BR": "Editar usuário",
   "fr": "Modifier l'utilisateur"
  },
  "Aún no ha entrado": {
   "en": "Hasn't signed in yet",
   "pt-BR": "Ainda não entrou",
   "fr": "Ne s'est pas encore connecté"
  },
  "tú": {
   "en": "you",
   "pt-BR": "você",
   "fr": "vous"
  },
  "Admin": {
   "en": "Admin",
   "pt-BR": "Admin",
   "fr": "Admin"
  },
  "Activo": {
   "en": "Active",
   "pt-BR": "Ativo",
   "fr": "Actif"
  },
  "Al desactivar o eliminar un usuario, pierde el acceso la próxima vez que su app tenga internet.": {
   "en": "When you disable or delete a user, they lose access the next time their app is online.",
   "pt-BR": "Ao desativar ou excluir um usuário, ele perde o acesso na próxima vez que o app dele tiver internet.",
   "fr": "Lorsque vous désactivez ou supprimez un utilisateur, il perd l'accès dès que son app est de nouveau en ligne."
  },
  "Contraseña nueva (opcional)": {
   "en": "New password (optional)",
   "pt-BR": "Nova senha (opcional)",
   "fr": "Nouveau mot de passe (facultatif)"
  },
  "Generar": {
   "en": "Generate",
   "pt-BR": "Gerar",
   "fr": "Générer"
  },
  "Nota (opcional)": {
   "en": "Note (optional)",
   "pt-BR": "Nota (opcional)",
   "fr": "Note (facultatif)"
  },
  "Nombre, teléfono, etc.": {
   "en": "Name, phone, etc.",
   "pt-BR": "Nome, telefone, etc.",
   "fr": "Nom, téléphone, etc."
  },
  "Acceso activo": {
   "en": "Access enabled",
   "pt-BR": "Acesso ativo",
   "fr": "Accès actif"
  },
  "Administrador (puede dar de alta usuarios)": {
   "en": "Admin (can create users)",
   "pt-BR": "Administrador (pode criar usuários)",
   "fr": "Administrateur (peut créer des utilisateurs)"
  },
  "Eliminar usuario": {
   "en": "Delete user",
   "pt-BR": "Excluir usuário",
   "fr": "Supprimer l'utilisateur"
  },
  "Ese usuario ya existe.": {
   "en": "That username already exists.",
   "pt-BR": "Esse usuário já existe.",
   "fr": "Cet identifiant existe déjà."
  },
  "Usuario creado": {
   "en": "User created",
   "pt-BR": "Usuário criado",
   "fr": "Utilisateur créé"
  },
  "Comparte estos datos con la persona. La contraseña no se podrá volver a ver.": {
   "en": "Share these details with the person. The password can't be shown again.",
   "pt-BR": "Compartilhe estes dados com a pessoa. A senha não poderá ser vista de novo.",
   "fr": "Partagez ces informations avec la personne. Le mot de passe ne pourra plus être affiché."
  },
  "Usuario:": {
   "en": "Username:",
   "pt-BR": "Usuário:",
   "fr": "Identifiant :"
  },
  "Contraseña:": {
   "en": "Password:",
   "pt-BR": "Senha:",
   "fr": "Mot de passe :"
  },
  "Copiar": {
   "en": "Copy",
   "pt-BR": "Copiar",
   "fr": "Copier"
  },
  "No se pudo copiar": {
   "en": "Couldn't copy",
   "pt-BR": "Não foi possível copiar",
   "fr": "Copie impossible"
  },
  "Volver a usuarios": {
   "en": "Back to users",
   "pt-BR": "Voltar para usuários",
   "fr": "Retour aux utilisateurs"
  },
  "¿Eliminar este usuario? Perderá el acceso a la app.": {
   "en": "Delete this user? They will lose access to the app.",
   "pt-BR": "Excluir este usuário? Ele perderá o acesso ao app.",
   "fr": "Supprimer cet utilisateur ? Il perdra l'accès à l'app."
  }
 },
 "tpl": {
  "Registrado hace {{n}} días": {
   "en": "Logged {{n}} days ago",
   "pt-BR": "Registrado há {{n}} dias",
   "fr": "Enregistré il y a {{n}} jours"
  },
  "Sin registros desde hace {{n}} días": {
   "en": "No records for {{n}} days",
   "pt-BR": "Sem registros há {{n}} dias",
   "fr": "Aucune donnée depuis {{n}} jours"
  },
  "Último registro hace {{n}} días": {
   "en": "Last record {{n}} days ago",
   "pt-BR": "Último registro há {{n}} dias",
   "fr": "Dernière donnée il y a {{n}} jours"
  },
  "Comidas registradas: {{n}} de 7 días": {
   "en": "Meals logged: {{n}} of 7 days",
   "pt-BR": "Refeições registradas: {{n}} de 7 dias",
   "fr": "Repas enregistrés : {{n}} jours sur 7"
  },
  "Entrenamientos en 7 días: {{n}}": {
   "en": "Workouts in 7 days: {{n}}",
   "pt-BR": "Treinos em 7 dias: {{n}}",
   "fr": "Entraînements sur 7 jours : {{n}}"
  },
  "Dolor máximo: {{n}}/10": {
   "en": "Max pain: {{n}}/10",
   "pt-BR": "Dor máxima: {{n}}/10",
   "fr": "Douleur max : {{n}}/10"
  },
  "Último acceso: {{x}}": {
   "en": "Last sign-in: {{x}}",
   "pt-BR": "Último acesso: {{x}}",
   "fr": "Dernière connexion : {{x}}"
  },
  "{{n}} de {{n2}} hábitos hoy": {
   "en": "{{n}} of {{n2}} habits today",
   "pt-BR": "{{n}} de {{n2}} hábitos hoje",
   "fr": "{{n}} sur {{n2}} habitudes aujourd'hui"
  },
  "{{n}} de {{n2}} tareas": {
   "en": "{{n}} of {{n2}} tasks",
   "pt-BR": "{{n}} de {{n2}} tarefas",
   "fr": "{{n}} sur {{n2}} tâches"
  },
  "{{n}} de {{n2}} conseguidos": {
   "en": "{{n}} of {{n2}} achieved",
   "pt-BR": "{{n}} de {{n2}} conquistados",
   "fr": "{{n}} sur {{n2}} obtenus"
  },
  "{{n}} de {{n2}}": {
   "en": "{{n}} of {{n2}}",
   "pt-BR": "{{n}} de {{n2}}",
   "fr": "{{n}} sur {{n2}}"
  },
  "racha {{n}}": {
   "en": "streak {{n}}",
   "pt-BR": "sequência {{n}}",
   "fr": "série {{n}}"
  },
  "Ciclo {{n}} de {{n2}}": {
   "en": "Cycle {{n}} of {{n2}}",
   "pt-BR": "Ciclo {{n}} de {{n2}}",
   "fr": "Cycle {{n}} sur {{n2}}"
  },
  "Ciclo {{n}} de {{n2}} · descanso": {
   "en": "Cycle {{n}} of {{n2}} · break",
   "pt-BR": "Ciclo {{n}} de {{n2}} · descanso",
   "fr": "Cycle {{n}} sur {{n2}} · pause"
  },
  "Te faltan {{n}} para el día perfecto": {
   "en": "{{n}} to go for a perfect day",
   "pt-BR": "Faltam {{n}} para o dia perfeito",
   "fr": "Plus que {{n}} pour une journée parfaite"
  },
  "Racha activa. Te faltan {{n}} hábitos para no perderla hoy": {
   "en": "Streak active. {{n}} habits left so you don't lose it today",
   "pt-BR": "Sequência ativa. Faltam {{n}} hábitos para não perdê-la hoje",
   "fr": "Série active. Plus que {{n}} habitudes pour ne pas la perdre aujourd'hui"
  },
  "{{x}} kcal · {{y}}g proteína · no cuenta para la racha": {
   "en": "{{x}} kcal · {{y}}g protein · doesn't count toward the streak",
   "pt-BR": "{{x}} kcal · {{y}}g proteína · não conta para a sequência",
   "fr": "{{x}} kcal · {{y}} g protéines · ne compte pas pour la série"
  },
  "{{n}}% hoy": {
   "en": "{{n}}% today",
   "pt-BR": "{{n}}% hoje",
   "fr": "{{n}} % aujourd'hui"
  },
  "racha {{n}}d · mejor {{n2}}d": {
   "en": "streak {{n}}d · best {{n2}}d",
   "pt-BR": "sequência {{n}}d · melhor {{n2}}d",
   "fr": "série {{n}} j · record {{n2}} j"
  },
  "{{x}} · {{n}}/{{n2}} hábitos": {
   "en": "{{x}} · {{n}}/{{n2}} habits",
   "pt-BR": "{{x}} · {{n}}/{{n2}} hábitos",
   "fr": "{{x}} · {{n}}/{{n2}} habitudes"
  },
  "({{x}} vs días sin gym).": {
   "en": "({{x}} vs non-gym days).",
   "pt-BR": "({{x}} vs dias sem academia).",
   "fr": "({{x}} par rapport aux jours sans salle)."
  },
  "los días que entrenas ({{x}}g vs {{y}}g).": {
   "en": "on training days ({{x}}g vs {{y}}g).",
   "pt-BR": "nos dias em que você treina ({{x}}g vs {{y}}g).",
   "fr": "les jours d'entraînement ({{x}} g contre {{y}} g)."
  },
  "({{n}}% de las veces).": {
   "en": "({{n}}% of the time).",
   "pt-BR": "({{n}}% das vezes).",
   "fr": "({{n}} % du temps)."
  },
  "Empieza a las {{x}}": {
   "en": "Starts at {{x}}",
   "pt-BR": "Começa às {{x}}",
   "fr": "Commence à {{x}}"
  },
  "Tienes un plan de {{n}} semana(s) listo. ¿Cuándo empieza?": {
   "en": "You have a {{n}}-week plan ready. When does it start?",
   "pt-BR": "Você tem um plano de {{n}} semana(s) pronto. Quando começa?",
   "fr": "Vous avez un plan de {{n}} semaine(s) prêt. Quand commence-t-il ?"
  },
  "El plan empieza la semana del {{x}}.": {
   "en": "The plan starts the week of {{x}}.",
   "pt-BR": "O plano começa na semana de {{x}}.",
   "fr": "Le plan commence la semaine du {{x}}."
  },
  "Completaste {{n}} de {{n2}} tareas del plan. ¡Define el siguiente ciclo en Editar → Metas semanales!": {
   "en": "You completed {{n}} of {{n2}} plan tasks. Set up the next cycle in Edit → Weekly goals!",
   "pt-BR": "Você concluiu {{n}} de {{n2}} tarefas do plano. Defina o próximo ciclo em Editar → Metas semanais!",
   "fr": "Vous avez terminé {{n}} tâches du plan sur {{n2}}. Définissez le prochain cycle dans Modifier → Objectifs hebdomadaires !"
  },
  "Metas · Semana {{n}}": {
   "en": "Goals · Week {{n}}",
   "pt-BR": "Metas · Semana {{n}}",
   "fr": "Objectifs · Semaine {{n}}"
  },
  "Metas · Semana {{n}}: {{x}}": {
   "en": "Goals · Week {{n}}: {{x}}",
   "pt-BR": "Metas · Semana {{n}}: {{x}}",
   "fr": "Objectifs · Semaine {{n}} : {{x}}"
  },
  "Semana {{n}}": {
   "en": "Week {{n}}",
   "pt-BR": "Semana {{n}}",
   "fr": "Semaine {{n}}"
  },
  "¿Eliminar Semana {{n}}?": {
   "en": "Delete Week {{n}}?",
   "pt-BR": "Excluir Semana {{n}}?",
   "fr": "Supprimer la semaine {{n}} ?"
  },
  "{{n}} sesión · {{n2}} min de enfoque": {
   "en": "{{n}} session · {{n2}} min of focus",
   "pt-BR": "{{n}} sessão · {{n2}} min de foco",
   "fr": "{{n}} session · {{n2}} min de concentration"
  },
  "{{n}} sesiones · {{n2}} min de enfoque": {
   "en": "{{n}} sessions · {{n2}} min of focus",
   "pt-BR": "{{n}} sessões · {{n2}} min de foco",
   "fr": "{{n}} sessions · {{n2}} min de concentration"
  },
  "{{n}} sesión": {
   "en": "{{n}} session",
   "pt-BR": "{{n}} sessão",
   "fr": "{{n}} session"
  },
  "{{n}} sesiones": {
   "en": "{{n}} sessions",
   "pt-BR": "{{n}} sessões",
   "fr": "{{n}} sessions"
  },
  "Activo a las {{x}} cada día.": {
   "en": "Active at {{x}} every day.",
   "pt-BR": "Ativo às {{x}} todos os dias.",
   "fr": "Actif à {{x}} chaque jour."
  },
  "Activo a las {{x}}: solo avisa si no has registrado comida.": {
   "en": "Active at {{x}}: only notifies if you haven't logged food.",
   "pt-BR": "Ativo às {{x}}: só avisa se você não registrou alimentação.",
   "fr": "Actif à {{x}} : ne prévient que si vous n'avez rien enregistré."
  },
  "Último respaldo automático: {{x}}": {
   "en": "Last automatic backup: {{x}}",
   "pt-BR": "Último backup automático: {{x}}",
   "fr": "Dernière sauvegarde automatique : {{x}}"
  },
  "Hoy aplica el horario de {{x}}.": {
   "en": "Today follows the {{x}} schedule.",
   "pt-BR": "Hoje vale o horário de {{x}}.",
   "fr": "Aujourd'hui, c'est l'horaire « {{x}} » qui s'applique."
  },
  "Alimentos importados: {{n}} nuevos, {{n2}} actualizados.": {
   "en": "Foods imported: {{n}} new, {{n2}} updated.",
   "pt-BR": "Alimentos importados: {{n}} novos, {{n2}} atualizados.",
   "fr": "Aliments importés : {{n}} nouveaux, {{n2}} mis à jour."
  },
  "Importados: {{n}} nuevos, {{n2}} actualizados.": {
   "en": "Imported: {{n}} new, {{n2}} updated.",
   "pt-BR": "Importados: {{n}} novos, {{n2}} atualizados.",
   "fr": "Importés : {{n}} nouveaux, {{n2}} mis à jour."
  },
  "Importados: {{n}} nuevos, {{n2}} actualizados, {{n3}} inválidos omitidos.": {
   "en": "Imported: {{n}} new, {{n2}} updated, {{n3}} invalid skipped.",
   "pt-BR": "Importados: {{n}} novos, {{n2}} atualizados, {{n3}} inválidos ignorados.",
   "fr": "Importés : {{n}} nouveaux, {{n2}} mis à jour, {{n3}} non valides ignorés."
  },
  "No se pudo importar: {{x}}": {
   "en": "Couldn't import: {{x}}",
   "pt-BR": "Não foi possível importar: {{x}}",
   "fr": "Importation impossible : {{x}}"
  },
  "Respaldo guardado en Descargas: {{x}}": {
   "en": "Backup saved to Downloads: {{x}}",
   "pt-BR": "Backup salvo em Downloads: {{x}}",
   "fr": "Sauvegarde enregistrée dans Téléchargements : {{x}}"
  },
  "Reemplazar tus datos actuales con este backup? Backup: {{x}} Campos: {{n}} Esta acción no se puede deshacer.": {
   "en": "Replace your current data with this backup?\n\nBackup: {{x}}\nFields: {{n}}\n\nThis can't be undone.",
   "pt-BR": "Substituir seus dados atuais por este backup?\n\nBackup: {{x}}\nCampos: {{n}}\n\nEsta ação não pode ser desfeita.",
   "fr": "Remplacer vos données actuelles par cette sauvegarde ?\n\nSauvegarde : {{x}}\nChamps : {{n}}\n\nCette action est irréversible."
  },
  "El archivo no es válido: {{x}}": {
   "en": "The file isn't valid: {{x}}",
   "pt-BR": "O arquivo não é válido: {{x}}",
   "fr": "Le fichier n'est pas valide : {{x}}"
  },
  "Deshacer importación ({{x}})": {
   "en": "Undo import ({{x}})",
   "pt-BR": "Desfazer importação ({{x}})",
   "fr": "Annuler l'importation ({{x}})"
  },
  "¿Eliminar \"{{x}}\"?": {
   "en": "Delete \"{{x}}\"?",
   "pt-BR": "Excluir \"{{x}}\"?",
   "fr": "Supprimer « {{x}} » ?"
  },
  "¿Eliminar hábito \"{{x}}\"? El historial se conserva.": {
   "en": "Delete habit \"{{x}}\"? Its history is kept.",
   "pt-BR": "Excluir o hábito \"{{x}}\"? O histórico é mantido.",
   "fr": "Supprimer l'habitude « {{x}} » ? L'historique est conservé."
  },
  "¿Eliminar la categoría \"{{x}}\"?": {
   "en": "Delete the category \"{{x}}\"?",
   "pt-BR": "Excluir a categoria \"{{x}}\"?",
   "fr": "Supprimer la catégorie « {{x}} » ?"
  },
  "¿Eliminar \"{{x}}\" de tus alimentos?": {
   "en": "Delete \"{{x}}\" from your foods?",
   "pt-BR": "Excluir \"{{x}}\" dos seus alimentos?",
   "fr": "Supprimer « {{x}} » de vos aliments ?"
  },
  "Hay {{n}} bloque(s) con esta categoría. Al eliminarla pasarán a Personal. ¿Continuar?": {
   "en": "There are {{n}} block(s) in this category. If you delete it they'll move to Personal. Continue?",
   "pt-BR": "Há {{n}} bloco(s) com esta categoria. Ao excluí-la, eles passarão para Pessoal. Continuar?",
   "fr": "{{n}} bloc(s) utilisent cette catégorie. En la supprimant, ils passeront dans Personnel. Continuer ?"
  },
  "Esto borrará tus {{n}} hábitos actuales y abrirá la entrevista para crear nuevos. ¿Continuar?": {
   "en": "This will delete your {{n}} current habits and open the interview to create new ones.\n\nContinue?",
   "pt-BR": "Isso vai apagar seus {{n}} hábitos atuais e abrir a entrevista para criar novos.\n\nContinuar?",
   "fr": "Cela supprimera vos {{n}} habitudes actuelles et ouvrira le questionnaire pour en créer de nouvelles.\n\nContinuer ?"
  },
  "{{x}} · {{n}} hábitos": {
   "en": "{{x}} · {{n}} habits",
   "pt-BR": "{{x}} · {{n}} hábitos",
   "fr": "{{x}} · {{n}} habitudes"
  },
  "Paso {{n}} de {{n2}}": {
   "en": "Step {{n}} of {{n2}}",
   "pt-BR": "Passo {{n}} de {{n2}}",
   "fr": "Étape {{n}} sur {{n2}}"
  },
  "{{n}} días": {
   "en": "{{n}} days",
   "pt-BR": "{{n}} dias",
   "fr": "{{n}} jours"
  },
  "{{n}} días / sem": {
   "en": "{{n}} days / wk",
   "pt-BR": "{{n}} dias / sem",
   "fr": "{{n}} jours / sem"
  },
  "{{x}} · 60–90 min": {
   "en": "{{x}} · 60–90 min",
   "pt-BR": "{{x}} · 60–90 min",
   "fr": "{{x}} · 60–90 min"
  },
  "{{x}} · sin interrupciones": {
   "en": "{{x}} · no interruptions",
   "pt-BR": "{{x}} · sem interrupções",
   "fr": "{{x}} · sans interruptions"
  },
  "{{x}} · al despertar": {
   "en": "{{x}} · on waking up",
   "pt-BR": "{{x}} · ao acordar",
   "fr": "{{x}} · au réveil"
  },
  "{{x}} · {{y}}": {
   "en": "{{x}} · {{y}}",
   "pt-BR": "{{x}} · {{y}}",
   "fr": "{{x}} · {{y}}"
  },
  "Gym {{x}}": {
   "en": "Gym {{x}}",
   "pt-BR": "Academia {{x}}",
   "fr": "Salle {{x}}"
  },
  "Dormir {{x}}": {
   "en": "Sleep {{x}}",
   "pt-BR": "Dormir {{x}}",
   "fr": "Dormir {{x}}"
  },
  "Despertar {{x}}": {
   "en": "Wake up {{x}}",
   "pt-BR": "Acordar {{x}}",
   "fr": "Réveil {{x}}"
  },
  "Desde {{x}}": {
   "en": "From {{x}}",
   "pt-BR": "A partir de {{x}}",
   "fr": "Dès {{x}}"
  },
  "Todos los días · {{x}}": {
   "en": "Every day · {{x}}",
   "pt-BR": "Todos os dias · {{x}}",
   "fr": "Tous les jours · {{x}}"
  },
  "Todas las mañanas · {{x}}": {
   "en": "Every morning · {{x}}",
   "pt-BR": "Todas as manhãs · {{x}}",
   "fr": "Tous les matins · {{x}}"
  },
  "Todas las noches · {{x}}": {
   "en": "Every night · {{x}}",
   "pt-BR": "Todas as noites · {{x}}",
   "fr": "Tous les soirs · {{x}}"
  },
  "Lun – Vie · {{x}}": {
   "en": "Mon – Fri · {{x}}",
   "pt-BR": "Seg – Sex · {{x}}",
   "fr": "Lun – Ven · {{x}}"
  },
  "Lun–Vie · {{x}}": {
   "en": "Mon–Fri · {{x}}",
   "pt-BR": "Seg–Sex · {{x}}",
   "fr": "Lun–Ven · {{x}}"
  },
  "Solo {{x}}": {
   "en": "Only {{x}}",
   "pt-BR": "Só {{x}}",
   "fr": "Seulement {{x}}"
  },
  "{{n}} años": {
   "en": "{{n}} years",
   "pt-BR": "{{n}} anos",
   "fr": "{{n}} ans"
  },
  "Proteína ≈ {{x}} g/kg": {
   "en": "Protein ≈ {{x}} g/kg",
   "pt-BR": "Proteína ≈ {{x}} g/kg",
   "fr": "Protéines ≈ {{x}} g/kg"
  },
  "kcal ±{{n}}% · proteína ≥{{n2}}% · max exceso {{n3}}%": {
   "en": "kcal ±{{n}}% · protein ≥{{n2}}% · max excess {{n3}}%",
   "pt-BR": "kcal ±{{n}}% · proteína ≥{{n2}}% · excesso máx. {{n3}}%",
   "fr": "kcal ±{{n}} % · protéines ≥{{n2}} % · excès max {{n3}} %"
  },
  "Categoría: {{x}}": {
   "en": "Category: {{x}}",
   "pt-BR": "Categoria: {{x}}",
   "fr": "Catégorie : {{x}}"
  },
  "de {{n}} (sugerido)": {
   "en": "of {{n}} (suggested)",
   "pt-BR": "de {{n}} (sugerido)",
   "fr": "sur {{n}} (suggéré)"
  },
  "de {{n}} meta": {
   "en": "of {{n}} goal",
   "pt-BR": "de {{n}} de meta",
   "fr": "sur {{n}} visées"
  },
  "meta {{n}}": {
   "en": "goal {{n}}",
   "pt-BR": "meta {{n}}",
   "fr": "objectif {{n}}"
  },
  "Promedio últimos 7 días ({{n}} con registro)": {
   "en": "Average of the last 7 days ({{n}} logged)",
   "pt-BR": "Média dos últimos 7 dias ({{n}} com registro)",
   "fr": "Moyenne des 7 derniers jours ({{n}} enregistrés)"
  },
  "{{n}} {{x}} · {{n2}} kcal / {{y}}": {
   "en": "{{n}} {{x}} · {{n2}} kcal / {{y}}",
   "pt-BR": "{{n}} {{x}} · {{n2}} kcal / {{y}}",
   "fr": "{{n}} {{x}} · {{n2}} kcal / {{y}}"
  },
  "{{n}} {{x}} · {{y}}g P · {{z}}g C · {{w}}g G": {
   "en": "{{n}} {{x}} · {{y}}g P · {{z}}g C · {{w}}g F",
   "pt-BR": "{{n}} {{x}} · {{y}}g P · {{z}}g C · {{w}}g G",
   "fr": "{{n}} {{x}} · {{y}} g P · {{z}} g G · {{w}} g L"
  },
  "{{x}} ({{n}}g)": {
   "en": "{{x}} ({{n}}g)",
   "pt-BR": "{{x}} ({{n}}g)",
   "fr": "{{x}} ({{n}} g)"
  },
  "{{x}} kcal · P {{y}} · C {{z}} · G {{w}}": {
   "en": "{{x}} kcal · P {{y}} · C {{z}} · F {{w}}",
   "pt-BR": "{{x}} kcal · P {{y}} · C {{z}} · G {{w}}",
   "fr": "{{x}} kcal · P {{y}} · G {{z}} · L {{w}}"
  },
  "Sin resultados para “{{x}}”. Prueba con otro término, o créalo con \"+ Crear alimento\".": {
   "en": "No results for “{{x}}”. Try another term, or create it with \"+ Create food\".",
   "pt-BR": "Nenhum resultado para “{{x}}”. Tente outro termo ou crie com \"+ Criar alimento\".",
   "fr": "Aucun résultat pour « {{x}} ». Essayez un autre terme ou créez-le avec « + Créer un aliment »."
  },
  "Mis alimentos de Rutinal ({{n}})": {
   "en": "My Rutinal foods ({{n}})",
   "pt-BR": "Meus alimentos do Rutinal ({{n}})",
   "fr": "Mes aliments Rutinal ({{n}})"
  },
  "Alimento Rutinal: {{x}}": {
   "en": "Rutinal food: {{x}}",
   "pt-BR": "Alimento Rutinal: {{x}}",
   "fr": "Aliment Rutinal : {{x}}"
  },
  "kcal · P{{x}} C{{y}} G{{z}}": {
   "en": "kcal · P{{x}} C{{y}} F{{z}}",
   "pt-BR": "kcal · P{{x}} C{{y}} G{{z}}",
   "fr": "kcal · P{{x}} G{{y}} L{{z}}"
  },
  "{{x}}g · {{y}} kcal · P{{z}} C{{w}} G{{v}}": {
   "en": "{{x}}g · {{y}} kcal · P{{z}} C{{w}} F{{v}}",
   "pt-BR": "{{x}}g · {{y}} kcal · P{{z}} C{{w}} G{{v}}",
   "fr": "{{x}} g · {{y}} kcal · P{{z}} G{{w}} L{{v}}"
  },
  "{{x}} · P{{y}} C{{z}} G{{w}}": {
   "en": "{{x}} · P{{y}} C{{z}} F{{w}}",
   "pt-BR": "{{x}} · P{{y}} C{{z}} G{{w}}",
   "fr": "{{x}} · P{{y}} G{{z}} L{{w}}"
  },
  "{{n}} kcal · P{{n2}} C{{n3}} G{{n4}}": {
   "en": "{{n}} kcal · P{{n2}} C{{n3}} F{{n4}}",
   "pt-BR": "{{n}} kcal · P{{n2}} C{{n3}} G{{n4}}",
   "fr": "{{n}} kcal · P{{n2}} G{{n3}} L{{n4}}"
  },
  "{{n}} kcal · P{{n2}} C{{n3}} G{{n4}} · ✓": {
   "en": "{{n}} kcal · P{{n2}} C{{n3}} F{{n4}} · ✓",
   "pt-BR": "{{n}} kcal · P{{n2}} C{{n3}} G{{n4}} · ✓",
   "fr": "{{n}} kcal · P{{n2}} G{{n3}} L{{n4}} · ✓"
  },
  "Rutinal - Review de comidas - {{x}}": {
   "en": "Rutinal - Meal review - {{x}}",
   "pt-BR": "Rutinal - Revisão de refeições - {{x}}",
   "fr": "Rutinal - Bilan des repas - {{x}}"
  },
  "{{n}} ejercicios": {
   "en": "{{n}} exercises",
   "pt-BR": "{{n}} exercícios",
   "fr": "{{n}} exercices"
  },
  "{{x}} · {{n}} ejercicios": {
   "en": "{{x}} · {{n}} exercises",
   "pt-BR": "{{x}} · {{n}} exercícios",
   "fr": "{{x}} · {{n}} exercices"
  },
  "{{n}} ejercicios · {{x}}": {
   "en": "{{n}} exercises · {{x}}",
   "pt-BR": "{{n}} exercícios · {{x}}",
   "fr": "{{n}} exercices · {{x}}"
  },
  "{{x}} · {{n}} ejercicios · ✓": {
   "en": "{{x}} · {{n}} exercises · ✓",
   "pt-BR": "{{x}} · {{n}} exercícios · ✓",
   "fr": "{{x}} · {{n}} exercices · ✓"
  },
  "{{n}} ejercicios · ✓": {
   "en": "{{n}} exercises · ✓",
   "pt-BR": "{{n}} exercícios · ✓",
   "fr": "{{n}} exercices · ✓"
  },
  "{{n}} series": {
   "en": "{{n}} sets",
   "pt-BR": "{{n}} séries",
   "fr": "{{n}} séries"
  },
  "{{n}} series · {{x}} {{u}}": {
   "en": "{{n}} sets · {{x}} {{u}}",
   "pt-BR": "{{n}} séries · {{x}} {{u}}",
   "fr": "{{n}} séries · {{x}} {{u}}"
  },
  "{{x}}: ¿qué rutina toca?": {
   "en": "{{x}}: which routine?",
   "pt-BR": "{{x}}: qual rotina?",
   "fr": "{{x}} : quelle routine ?"
  },
  "({{x}}): {{y}}": {
   "en": "({{x}}): {{y}}",
   "pt-BR": "({{x}}): {{y}}",
   "fr": "({{x}}) : {{y}}"
  },
  "Día {{n}}": {
   "en": "Day {{n}}",
   "pt-BR": "Dia {{n}}",
   "fr": "Jour {{n}}"
  },
  "{{x}} (copia)": {
   "en": "{{x}} (copy)",
   "pt-BR": "{{x}} (cópia)",
   "fr": "{{x}} (copie)"
  },
  "· {{x}} · alternar ejercicios": {
   "en": "· {{x}} · alternate exercises",
   "pt-BR": "· {{x}} · alternar exercícios",
   "fr": "· {{x}} · alterner les exercices"
  },
  "Ejercicios ({{n}})": {
   "en": "Exercises ({{n}})",
   "pt-BR": "Exercícios ({{n}})",
   "fr": "Exercices ({{n}})"
  },
  "Hoy · {{x}}": {
   "en": "Today · {{x}}",
   "pt-BR": "Hoje · {{x}}",
   "fr": "Aujourd'hui · {{x}}"
  },
  "Hoy · {{x}} ·": {
   "en": "Today · {{x}} ·",
   "pt-BR": "Hoje · {{x}} ·",
   "fr": "Aujourd'hui · {{x}} ·"
  },
  "{{n}} / {{n2}} series": {
   "en": "{{n}} / {{n2}} sets",
   "pt-BR": "{{n}} / {{n2}} séries",
   "fr": "{{n}} / {{n2}} séries"
  },
  "Dolor {{n}}/10 la última vez: baja ~10% la carga (≈ {{x}} {{u}}) o quita 1 serie. Cambia solo una cosa.": {
   "en": "Pain {{n}}/10 last time: lower the load ~10% (≈ {{x}} {{u}}) or drop 1 set. Change only one thing.",
   "pt-BR": "Dor {{n}}/10 na última vez: reduza ~10% a carga (≈ {{x}} {{u}}) ou tire 1 série. Mude só uma coisa.",
   "fr": "Douleur {{n}}/10 la dernière fois : baissez la charge d'~10 % (≈ {{x}} {{u}}) ou retirez 1 série. Ne changez qu'une chose."
  },
  "El dolor subió de {{n}} a {{n2}}/10: baja ~10% la carga o el volumen.": {
   "en": "Pain went up from {{n}} to {{n2}}/10: lower the load or volume ~10%.",
   "pt-BR": "A dor subiu de {{n}} para {{n2}}/10: reduza ~10% a carga ou o volume.",
   "fr": "La douleur est passée de {{n}} à {{n2}}/10 : baissez la charge ou le volume d'~10 %."
  },
  "Semana {{n}} con esta prescripción: progresa a las 2–3 semanas.": {
   "en": "Week {{n}} on this prescription: progress at 2–3 weeks.",
   "pt-BR": "Semana {{n}} com esta prescrição: progrida em 2–3 semanas.",
   "fr": "Semaine {{n}} avec cette prescription : progressez au bout de 2–3 semaines."
  },
  "Cumpliste el tope de reps: sube solo 1 variable, ej. +{{x}} {{u}} (≈ {{y}} {{u}}).": {
   "en": "You hit the top of the rep range: raise only 1 variable, e.g. +{{x}} {{u}} (≈ {{y}} {{u}}).",
   "pt-BR": "Você atingiu o máximo de reps: suba só 1 variável, ex. +{{x}} {{u}} (≈ {{y}} {{u}}).",
   "fr": "Haut de la fourchette atteint : augmentez une seule variable, ex. +{{x}} {{u}} (≈ {{y}} {{u}})."
  },
  "Mantén la carga hasta llegar a {{n}} reps en todas las series.": {
   "en": "Keep the load until you reach {{n}} reps on every set.",
   "pt-BR": "Mantenha a carga até chegar a {{n}} reps em todas as séries.",
   "fr": "Gardez la charge jusqu'à {{n}} rép. sur toutes les séries."
  },
  "{{n}}×/sem": {
   "en": "{{n}}×/wk",
   "pt-BR": "{{n}}×/sem",
   "fr": "{{n}}×/sem"
  },
  "Usar {{n}} g": {
   "en": "Use {{n}} g",
   "pt-BR": "Usar {{n}} g",
   "fr": "Utiliser {{n}} g"
  },
  "(≈ {{x}} × {{y}})": {
   "en": "(≈ {{x}} × {{y}})",
   "pt-BR": "(≈ {{x}} × {{y}})",
   "fr": "(≈ {{x}} × {{y}})"
  },
  "Te faltan {{n}} g de proteína hoy · esta porción te da {{n2}} g ({{n3}}%)": {
   "en": "You still need {{n}} g of protein today · this serving gives you {{n2}} g ({{n3}}%)",
   "pt-BR": "Faltam {{n}} g de proteína hoje · esta porção dá {{n2}} g ({{n3}}%)",
   "fr": "Il vous manque {{n}} g de protéines aujourd'hui · cette portion en apporte {{n2}} g ({{n3}} %)"
  },
  "Te faltan {{n}} g de proteína hoy y esta porción solo te da {{n2}} g": {
   "en": "You still need {{n}} g of protein today and this serving only gives you {{n2}} g",
   "pt-BR": "Faltam {{n}} g de proteína hoje e esta porção só dá {{n2}} g",
   "fr": "Il vous manque {{n}} g de protéines aujourd'hui et cette portion n'en apporte que {{n2}} g"
  },
  "Te faltan {{n}} kcal para tu meta · esta porción te da {{n2}}": {
   "en": "You still need {{n}} kcal to reach your goal · this serving gives you {{n2}}",
   "pt-BR": "Faltam {{n}} kcal para sua meta · esta porção dá {{n2}}",
   "fr": "Il vous manque {{n}} kcal pour votre objectif · cette portion en apporte {{n2}}"
  },
  "Con {{n}} g cubres {{n2}} g de proteína de los {{n3}} g que te faltan hoy.": {
   "en": "With {{n}} g you cover {{n2}} g of the {{n3}} g of protein you still need today.",
   "pt-BR": "Com {{n}} g você cobre {{n2}} g de proteína dos {{n3}} g que faltam hoje.",
   "fr": "Avec {{n}} g, vous couvrez {{n2}} g des {{n3}} g de protéines qu'il vous manque aujourd'hui."
  },
  "{{n}} kcal/100 g · hasta {{n2}} g": {
   "en": "{{n}} kcal/100 g · up to {{n2}} g",
   "pt-BR": "{{n}} kcal/100 g · até {{n2}} g",
   "fr": "{{n}} kcal/100 g · jusqu'à {{n2}} g"
  },
  "{{n}} kcal/100 g · sin problema": {
   "en": "{{n}} kcal/100 g · eat freely",
   "pt-BR": "{{n}} kcal/100 g · sem problema",
   "fr": "{{n}} kcal/100 g · sans souci"
  }
 },
 "ctx": {
  "nav:Comida": {
   "en": "Meal",
   "pt-BR": "Refeição",
   "fr": "Repas"
  },
  "macro:P": {
   "en": "P",
   "pt-BR": "P",
   "fr": "P"
  },
  "macro:C": {
   "en": "C",
   "pt-BR": "C",
   "fr": "G"
  },
  "macro:G": {
   "en": "F",
   "pt-BR": "G",
   "fr": "L"
  },
  "set:Objetivo": {
   "en": "Target",
   "pt-BR": "Alvo",
   "fr": "Cible"
  }
 }
};
