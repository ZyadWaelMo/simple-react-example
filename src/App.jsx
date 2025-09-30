import MainElements from "./components/mainElements/mainElements"
import './App.css'

import { EXAMPLES, MAIN_ELEMENTS } from "./data"
import Button from "./components/Button/Button"
import { useState } from "react"


function App() {

    const [selectedTopic, setSelectedTopic] = useState(null)
    function handleSelect(selectedButton) {
        setSelectedTopic(selectedButton)
        console.log(selectedTopic);
    }

    return (
        <>
            <main>
                <section className="mainElements">
                    <h2>Cars</h2>
                    <MainElements />
                    <ul>
                        {MAIN_ELEMENTS.map((element, index) => (
                            <MainElements key={index}{...element} />
                        ))}
                    </ul>
                </section>
                <section id="examples">
                    <h2>Examples</h2>
                    <container>
                        <Button isSelected={selectedTopic === 'ex1'} onSelect={() => handleSelect('ex1')}>Example 1</Button>
                        <Button isSelected={selectedTopic === 'ex2'} onSelect={() => handleSelect('ex2')}>Example 2</Button>
                        <Button isSelected={selectedTopic === 'ex3'} onSelect={() => handleSelect('ex3')}>Example 3</Button>
                        <Button isSelected={selectedTopic === 'ex4'} onSelect={() => handleSelect('ex4')}>Example 4</Button>
                    </container>
                    {
                        !selectedTopic ? (
                            <p>Please select any example</p>
                        ) : (
                            <div>
                            <h3>{EXAMPLES[selectedTopic].title}</h3>
                            <img src={EXAMPLES[selectedTopic].image} alt={EXAMPLES[selectedTopic].image} />
                            <p>{EXAMPLES[selectedTopic].description}</p>
                            </div>
                        )
                    }
                </section>
            </main>

        </>
    )


}
export default App
