//ищем элементы
const form = document.querySelector('#form');
const taskInput = document.querySelector('#taskInput');
const tasksList = document.querySelector('#tasksList');
const emptyList = document.querySelector('#emptyList');


let tasks = [];//новая задача будет добавляться\при удалении удаляться\отмечаться при отмеченности в пустой массив tasks


// добавление задачи в список
form.addEventListener('submit', addTask);//функция вызывается когда отправляется форма(добавляется задача)

// удаление задачи // слушаем клик запускается функция удаления
tasksList.addEventListener('click', deleteTask);

// отмечание выполненной задачи // слушаем клик запускается функция отмечающая выполнение задач
tasksList.addEventListener('click', doneTask);


// ФУНКЦИИ
function addTask(event) {

    // отмена отправки формы
event.preventDefault();

// достаем текст из поля ввода
const taskText = taskInput.value;

// описываем задачу в виде объекта
const newTask = {
  id: Date.now(),// создается для каждого объекта id в текущих милисекундах в 1970года
  text: taskText,
  done: false,
};

// добавляем задачу в массив с задачами
tasks.push(newTask);

console.log(tasks);

// формируем css класс
const cssClass = newTask.done ? "task-title task-title--done" : "task-title";


// формируем разметку новой задачи
const taskHTML = `<li id = "${newTask.id}" class="list-group-item d-flex justify-content-between task-item">
					<span class="${cssClass}">${newTask.text}</span> <!--вместо константы taskText-->
					<div class="task-item__buttons">
						<button type="button" data-action="done" class="btn-action">
							<img src="./img/tick.svg" alt="Done" width="18" height="18">
						</button>
						<button type="button" data-action="delete" class="btn-action">
							<img src="./img/cross.svg" alt="Done" width="18" height="18">
						</button>
					</div>
				</li>`;
        
        tasksList.insertAdjacentHTML('beforeend', taskHTML);

 //очищаем поле ввода и возвращаем на него фокус
 taskInput.value = '';
 taskInput.focus();

 // 'список дел пуст' - скрытие
 if(tasksList.children.length > 1) {// children - возвращает коллекцию эл-ов, length - кол-во эл-ов внутри списка
  emptyList.classList.add('none');
 }


}

function deleteTask(event) {

  // если клик был НЕ по кнопке удалить
  if (event.target.dataset.action !== 'delete') return ; // чтоб попасть в data-action (у кнопки есть атрибут data-action = 'delete') только через .dataset.

  // если клик был по кнопке удалить
    const parenNode = event.target.closest('.list-group-item'); // ищем элемент 'li' к которому привязана кнопка

    parenNode.remove() 

      // 'список дел пуст' - открытие
  if (tasksList.children.length === 1) {
    emptyList.classList.remove('none');
   }


}

function doneTask(event) {
// проверяем что клик был сделан НЕ по кнопке 'выполнено'
    if (event.target.dataset.action !== 'done') return;
    
    const parentNode = event.target.closest('.list-group-item');
  
    const taskTitle = parentNode.querySelector('.task-title')

    taskTitle.classList.toggle('task-title--done');// toggle - убирает и добавляет класс на первый и ворой клик(чтоб вернуть обратно)



  }

