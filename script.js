document.addEventListener("DOMContentLoaded", function () {
  const taskForm = document.getElementById("task-form");
  const taskList = document.getElementById("task-list");
  const filterCategory = document.getElementById("filter-category");
  const filterPriority = document.getElementById("filter-priority");
  const filterStatus = document.getElementById("filter-status");

  let tasks = JSON.parse(localStorage.getItem("churchTasks")) || [];

  function renderTasks() {
    const category = filterCategory.value;
    const priority = filterPriority.value;
    const status = filterStatus.value;

    const filteredTasks = tasks.filter((task) => {
      return (
        (category === "todos" || task.category === category) &&
        (priority === "todos" || task.priority === priority) &&
        (status === "todos" ||
          (status === "concluido" && task.completed) ||
          (status === "pendente" && !task.completed))
      );
    });

    taskList.innerHTML = "";

    filteredTasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = `task-item priority-${task.priority} ${
        task.completed ? "completed" : ""
      }`;

      const deadlineDate = task.deadline
        ? new Date(task.deadline).toLocaleDateString("pt-BR")
        : "Sem prazo";

      li.innerHTML = `
                        <div class="task-info">
                            <div class="task-title">${task.title}</div>
                            <div class="task-details">
                                <span>Responsável: ${
                                  task.responsible || "Não definido"
                                }</span>
                                <span>Categoria: ${getCategoryLabel(
                                  task.category
                                )}</span>
                                <span>Prioridade: ${getPriorityLabel(
                                  task.priority
                                )}</span>
                                <span>Prazo: ${deadlineDate}</span>
                            </div>
                            ${
                              task.description
                                ? `<p>${task.description}</p>`
                                : ""
                            }
                        </div>
                        <div class="task-actions">
                            <button onclick="toggleTask(${index})" class="${
        task.completed ? "" : "btn-success"
      }">
                                ${task.completed ? "Reabrir" : "Concluir"}
                            </button>
                            <button onclick="deleteTask(${index})" class="btn-danger">Excluir</button>
                        </div>
                    `;

      taskList.appendChild(li);
    });

    saveTasks();
  }

  taskForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const newTask = {
      title: document.getElementById("task-title").value,
      description: document.getElementById("task-description").value,
      responsible: document.getElementById("task-responsible").value,
      category: document.getElementById("task-category").value,
      priority: document.getElementById("task-priority").value,
      deadline: document.getElementById("task-deadline").value,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    renderTasks();

    taskForm.reset();
  });

  filterCategory.addEventListener("change", renderTasks);
  filterPriority.addEventListener("change", renderTasks);
  filterStatus.addEventListener("change", renderTasks);

  window.toggleTask = function (index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
  };

  window.deleteTask = function (index) {
    if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
      tasks.splice(index, 1);
      renderTasks();
    }
  };

  function saveTasks() {
    localStorage.setItem("churchTasks", JSON.stringify(tasks));
  }

  function getCategoryLabel(category) {
    const labels = {
      evento: "Evento",
      manutencao: "Manutenção",
      comunidade: "Atividade Comunitária",
      administrativo: "Administrativo",
      outro: "Outro",
    };
    return labels[category] || category;
  }

  function getPriorityLabel(priority) {
    const labels = {
      alta: "Alta",
      media: "Média",
      baixa: "Baixa",
    };
    return labels[priority] || priority;
  }

  renderTasks();
});
