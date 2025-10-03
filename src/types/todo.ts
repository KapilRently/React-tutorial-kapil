export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

//interface is like a blue print for an object. (Like an class, but only for types)
// It defines the structure that the object should follow.
// In this case, any object of type Todo must have three properties: id (a number), title (a string), and completed (a boolean).
//  This helps ensure that when you create or use a Todo object, it has the expected properties and types, 
// which can prevent errors and improve code readability.