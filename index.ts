import axios from 'axios';

const url = 'https://jsonplaceholder.typicode.com/todos/1';

// Interface in typescript its use to define the structure of the object 
interface Todo {
	id: number;
	title: string;
	completed: boolean; 
}

axios.get(url).then(response => {
	const todo = response.data as Todo; // set the interface 
	const id = todo.id; // Now Ts shows wrong in code 
	const title = todo.title; // Wrong 
	const completed = todo.completed; // Wrong
	
    logTodo(id, title, completed);
});

const logTodo = (id: number, title: string, completed: boolean) => {
    	console.log(
		`The todo with ID: ${id},`, 
		`Has a title of: ${title},`, 
		`Is it finished? ${completed},` 
    );
}