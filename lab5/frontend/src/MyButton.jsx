import { useState } from 'react'

const MyButton = () => {
  const [click, setClick] = useState(0)

  const handleClick = () => {
    setClick((count) => count + 1)
  }
  return (
    <div>
      <p>Click on the button</p>
      <h2>Button clicked {click} times</h2>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}

export default MyButton