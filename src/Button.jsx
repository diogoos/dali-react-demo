import { useState } from 'react';

function Button() {
    const [counter, setCounter] = useState(0);
    return (
        <button onClick={() => setCounter((c) => c + 1 )}>
            My value is {counter}
        </button>
    )
}

export default Button;