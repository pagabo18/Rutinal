// Entrada del paquete que Rutinal carga con <script> solo al abrir un ejercicio en 3D.
// El reproductor (player/) es el de TalktoFit 3D Exercises, sin cambios.
import { ExercisePlayer } from './player'

;(window as unknown as { Ex3D: unknown }).Ex3D = { ExercisePlayer }
