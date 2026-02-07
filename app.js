class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.form = document.getElementById('todo-form');
        this.input = document.getElementById('todo-input');
        this.list = document.getElementById('todo-list');
        this.countEl = document.getElementById('todo-count');
        this.clearBtn = document.getElementById('clear-completed');

        this.bindEvents();
        this.render();
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTodo();
        });

        this.clearBtn.addEventListener('click', () => {
            this.clearCompleted();
        });
    }

    loadTodos() {
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : [];
    }

    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    addTodo() {
        const text = this.input.value.trim();
        if (!text) return;

        const todo = {
            id: Date.now(),
            text: text,
            completed: false
        };

        this.todos.unshift(todo);
        this.saveTodos();
        this.render();
        this.input.value = '';
        this.input.focus();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.render();
    }

    clearCompleted() {
        this.todos = this.todos.filter(t => !t.completed);
        this.saveTodos();
        this.render();
    }

    updateCount() {
        const remaining = this.todos.filter(t => !t.completed).length;
        const total = this.todos.length;
        if (total === 0) {
            this.countEl.textContent = 'タスクはありません';
        } else {
            this.countEl.textContent = `${remaining} / ${total} 件 未完了`;
        }
    }

    render() {
        this.list.innerHTML = '';

        if (this.todos.length === 0) {
            const emptyMsg = document.createElement('li');
            emptyMsg.className = 'empty-message';
            emptyMsg.textContent = 'タスクを追加してください';
            this.list.appendChild(emptyMsg);
        } else {
            this.todos.forEach(todo => {
                const li = document.createElement('li');
                li.className = `todo-item${todo.completed ? ' completed' : ''}`;

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'todo-checkbox';
                checkbox.checked = todo.completed;
                checkbox.addEventListener('change', () => this.toggleTodo(todo.id));

                const text = document.createElement('span');
                text.className = 'todo-text';
                text.textContent = todo.text;

                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-btn';
                deleteBtn.textContent = '×';
                deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));

                li.appendChild(checkbox);
                li.appendChild(text);
                li.appendChild(deleteBtn);
                this.list.appendChild(li);
            });
        }

        this.updateCount();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
