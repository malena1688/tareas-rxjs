# Gestor de tareas con Angular y RxJS

Proyecto académico de programación reactiva desarrollado con Angular y RxJS. La aplicación permite crear tareas, consultar su estado y mostrar automáticamente el número de tareas pendientes mediante un servicio centralizado.

## Funcionalidades

- Añadir nuevas tareas desde un formulario.
- Evitar la creación de tareas vacías.
- Visualizar las tareas pendientes y realizadas.
- Cambiar el estado de una tarea en ambos sentidos.
- Actualizar el contador de tareas pendientes sin recargar la página.
- Diferenciar visualmente las tareas realizadas mediante texto tachado.

## Tecnologías utilizadas

- **Angular:** desarrollo de la aplicación mediante componentes.
- **Angular CLI:** generación del proyecto, componentes y servicio.
- **TypeScript:** definición de los modelos y la lógica.
- **RxJS:** gestión de observables y comunicación reactiva.
- **HTML y CSS:** estructura y estilos globales.

## Instalación y ejecución

### Requisitos

- Node.js y npm instalados.
- Una versión de Node.js compatible con la versión de Angular indicada en el archivo `package.json` del proyecto.
- El código fuente del proyecto `tareas-rxjs`.

### Pasos

1. Abrir la terminal y acceder a la carpeta del proyecto:

   ```bash
   cd tareas-rxjs
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Iniciar el servidor local de desarrollo mediante Angular CLI:

   ```bash
   npx ng serve -o
   ```

4. Acceder a [http://localhost:4200](http://localhost:4200) si el navegador no se abre automáticamente.

Para generar una compilación del proyecto:

```bash
npx ng build
```

## Estructura principal

```text
tareas-rxjs/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── task-form/
│   │   │   │   ├── task-form.ts
│   │   │   │   └── task-form.html
│   │   │   ├── task-list/
│   │   │   │   ├── task-list.ts
│   │   │   │   └── task-list.html
│   │   │   └── top-bar/
│   │   │       ├── top-bar.ts
│   │   │       └── top-bar.html
│   │   ├── services/
│   │   │   └── task.ts
│   │   ├── app.ts
│   │   └── app.html
│   └── styles.css
├── angular.json
├── package.json
└── README.md
```

Se muestran los archivos principales de la práctica, no todos los archivos generados por Angular CLI.

## Componentes y servicio

| Elemento | Responsabilidad |
| --- | --- |
| `TaskForm` | Recoge el texto del formulario y envía la nueva tarea al servicio. |
| `TaskList` | Muestra las tareas y permite cambiar su estado. |
| `TopBar` | Muestra el número de tareas pendientes. |
| `TaskService` | Almacena las tareas en memoria, gestiona sus cambios y expone observables. |
| `app.ts` y `app.html` | Integran los tres componentes en la aplicación principal. |
| `styles.css` | Define los estilos globales, la distribución mediante Flexbox y el estado visual de las tareas. |

## Programación reactiva con RxJS

El servicio utiliza un único `BehaviorSubject<Task[]>` para almacenar la lista de tareas, conservar el último valor y emitir las actualizaciones.

- `getTasks()` devuelve un observable con la lista de tareas.
- `addTask()` añade una nueva tarea pendiente.
- `toggleTask()` invierte el estado de la tarea seleccionada.
- `next()` emite la lista actualizada.
- `getPendingCount()` transforma la lista en un observable con el número de tareas pendientes.

El contador se calcula en el propio servicio:

```typescript
getPendingCount(): Observable<number> {
  return this.tasksSubject.pipe(
    map(tasks => tasks.filter(task => !task.completed).length)
  );
}
```

La barra superior obtiene directamente el observable del servicio:

```typescript
constructor(private taskService: TaskService) {
  this.pendingCount$ = this.taskService.getPendingCount();
}
```

En la plantilla HTML, la tubería `async` gestiona la suscripción automáticamente:

```html
<span>Tareas pendientes: {{ pendingCount$ | async }}</span>
```

La lista de tareas también utiliza `AsyncPipe`. De este modo, los componentes reciben las actualizaciones del servicio sin tener que gestionar manualmente las suscripciones ni duplicar la lógica del contador.

## Comprobaciones recomendadas

| Acción | Resultado esperado |
| --- | --- |
| Abrir la aplicación con la lista vacía. | El contador indica 0 tareas pendientes. |
| Añadir tres tareas. | Se muestran las tres tareas y el contador indica 3. |
| Marcar dos tareas como realizadas. | Se muestran tachadas y el contador disminuye a 1. |
| Volver a marcar una tarea realizada como pendiente. | El contador aumenta a 2. |
| Intentar añadir un texto vacío o compuesto solo por espacios. | No se añade ninguna tarea. |

## Almacenamiento

Las tareas se almacenan en memoria mediante el servicio. No se utiliza una base de datos ni almacenamiento persistente, por lo que la lista se reinicia al recargar la aplicación.

## Conclusión

Esta práctica demuestra cómo desarrollar una aplicación Angular utilizando componentes, servicios, estilos CSS globales y programación reactiva con RxJS. La gestión centralizada de los datos permite mantener sincronizados el formulario, la lista de tareas y el contador de la barra superior.
