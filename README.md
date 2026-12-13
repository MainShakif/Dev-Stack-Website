# Tech Stack Builder

## About The Project

Tech Stack Builder is a simple web application. Here, users can see different web development technologies and choose the technologies they like.

Users can add technologies to their stack and remove them when they want.

## Technologies I Used

- React
- JavaScript
- Tailwind CSS
- DaisyUI
- React-Toastify
- HTML

## Main Features

1. **Explore Technologies:** Users can see different technologies with their names, images, and details.

2. **Add and Remove:** Users can add technologies to their stack. They can also remove one item or remove all items.

3. **Show Notifications:** The app shows a message when users add, remove, or try to add the same technology again.

---

# React Questions and Answers:

### 1. What is JSX, and why is it used in React?

JSX is a way to write HTML-like code inside JavaScript. It helps us write React components easily.

### 2. What is the difference between props and state?

Props are used to send data from one component to another. State is used to store data that can change in a component.

### 3. What does the useState hook do, and where did you use it in this project?

useState helps us store and change data in a component.

I used useState to store the selected technologies in my stack.

### 4. What does the useEffect hook do, and why did you need it to load the JSON data?

useEffect is used to do some work after a component is rendered. For example, we can use it to load data from a server.

In my project, I did not use useEffect. I used useMemo, use(), and Suspense to load the JSON data.

### 5. Why does every item in a .map() list need a unique key prop?

A key helps React identify each item in a list. It helps React update the list correctly.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means showing something based on a condition.

I used it to show "Your stack is empty" when there are no technologies in the stack.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

We can pass data from a parent component to a child component using props.

A child component can send information back by calling a function from the parent.

In my project, I used props to send technology data and functions between components.
