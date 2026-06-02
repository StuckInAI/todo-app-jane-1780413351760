import { useTodos } from '@/hooks/useTodos';
import Header from '@/components/Header';
import AddTodoForm from '@/components/AddTodoForm';
import FilterBar from '@/components/FilterBar';
import TodoList from '@/components/TodoList';
import StatsBar from '@/components/StatsBar';

export default function TodoPage() {
  const hook = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Header />
        <StatsBar stats={hook.stats} />
        <AddTodoForm onAdd={hook.addTodo} />
        <FilterBar
          filter={hook.filter}
          setFilter={hook.setFilter}
          search={hook.search}
          setSearch={hook.setSearch}
          categoryFilter={hook.categoryFilter}
          setCategoryFilter={hook.setCategoryFilter}
          categories={hook.categories}
          onClearCompleted={hook.clearCompleted}
          completedCount={hook.stats.completed}
        />
        <TodoList
          todos={hook.filteredTodos}
          onToggle={hook.toggleTodo}
          onDelete={hook.deleteTodo}
          onEdit={hook.editTodo}
        />
      </div>
    </div>
  );
}
