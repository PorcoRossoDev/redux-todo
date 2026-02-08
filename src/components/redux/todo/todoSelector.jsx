export const selectTodoList = (state) => {
    console.log(state.filters);
    const todoRemmaing = state.todo.todoList.filter((todo) => {
        //return todo.name.includes(state.filters.search)
    })
    return todoRemmaing;
}