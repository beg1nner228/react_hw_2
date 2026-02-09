import './App.css'
import NextHomeTask from './NextHomeTask.jsx'

function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>
}

const Message = (props) => {
  return <p>{props.text}</p>
}
function App() {

  return (
     <>
      <Greeting name="Alice" />
      <Greeting name="Bob" />
      <Greeting name="Charlie" />
      <Message text="Welcome to our app!" />
    </>
  )
}

export default App
