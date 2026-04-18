import Counter from './Counter'
import Batsman from './Batsman'
import './App.css'

function App() {
  function handleClick(){
    alert('I am clicked')
  }

  const handleClick2 = () => {
    alert('2 is clicked')
  }
  const addNumber = (number) =>{
    const newNumber = number + 5;
    alert(newNumber);
  }

  return (
    <>
      <section id="center">
        <Batsman></Batsman>
        <Counter></Counter>
        <h1>Get started</h1>
        <button onClick={handleClick}>Click me</button>
        <button onClick={handleClick2}>Click me 2</button>
        <button onClick={() => {alert('Clicked 3')}}>Click me 3</button>
        <button onClick={() => addNumber(25)}>Add Number</button>
      </section>
    </>
  )
}

export default App