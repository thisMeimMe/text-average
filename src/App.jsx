import { useState } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import { Button, Form, Card, Carousel, FloatingLabel, Table, Modal } from 'react-bootstrap';
import './App.css'

function App() {

const letterFrequencies = {
  "a": 0.082, "b": 0.015, "c": 0.028, "d": 0.043,
  "e": 0.127, "f": 0.022, "g": 0.020, "h": 0.061,
  "i": 0.070, "j": 0.0016, "k": 0.0077, "l": 0.040,
  "m": 0.024, "n": 0.067, "o": 0.075, "p": 0.019,
  "q": 0.0012, "r": 0.060, "s": 0.063, "t": 0.091,
  "u": 0.028, "v": 0.0098, "w": 0.024, "x": 0.0015,
  "y": 0.020, "z": 0.00074
};

  const [essay, setEssay] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

    const handleClose = () => setShowResults(false);
  const handleShow = () => setShowResults(true);

  const calculate = (event) =>
  {
    event.preventDefault();
    const { charCounts, totalLetters } = charCount(essay);
    if (totalLetters === 0) return;
    const charPercentages = charPercentage(charCounts, totalLetters)
    const variances = calculateVariance(charPercentages, letterFrequencies);
    console.log(variances)
    handleShow()
    const dataForTable = Object.keys(letterFrequencies).map(letter => {
    return {
      letter: letter.toUpperCase(),
      global: (letterFrequencies[letter] * 100).toFixed(2) + "%",
      yours: (charPercentages[letter] * 100).toFixed(2) + "%",
      diff: variances[letter]
    };
  });

  setResults(dataForTable);
  }

  const charCount = (text) =>
    {
      const charCounts = {};
      for (let i = 97; i <= 122; i++) {
        charCounts[String.fromCharCode(i)] = 0;
      }
      let totalLetters = 0;

      const lowercaseText = text.toLowerCase();
      
      for (const char of lowercaseText) {
        if (charCounts[char] !== undefined) {
          charCounts[char]++;
          totalLetters++;
        }
      }
      return { charCounts, totalLetters }
    }

  const charPercentage = (charCounts, totalLetters) =>
    {
      const charPercentages = {}
      Object.entries(charCounts).forEach(([letter, count]) => {
        charPercentages[letter] = (count / totalLetters);
      });

      return charPercentages
    }
  
  const calculateVariance = (recordedPercentages, baseline) => {
    const variances = {};

    Object.entries(baseline).forEach(([letter, standardValue]) => {
      const recordedValue = recordedPercentages[letter] || 0;

      const difference = recordedValue - standardValue;
      const percentChange = (difference / standardValue) * 100;

      variances[letter] = parseFloat(percentChange.toFixed(2));
    });

    return variances;
  };
  
  return (
    <>
      <section id="center">
        <h1>Essay Averageness Calculator</h1>
        <h5 style={{width: "50%"}}>The Essay Averageness Calculator calculates how much the composition of letters in your essay deviates from the global average. The calculator works best for writings a 100 words or more.</h5>
            <Form onSubmit={calculate} style={{width: "50%"}}>
              <Form.Group className="mb-3">
                <FloatingLabel label="Paste your essay in here...">
                <Form.Control onChange={(e) => setEssay(e.target.value)} as="textarea" placeholder="Paste your essay in here" style={{height: "300px"}}/>
                </FloatingLabel>
              </Form.Group>
              <Button variant="dark" type="submit">
              Calculate
              </Button>
            </Form>

              <Modal show={showResults} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Calculation Results</Modal.Title>
                  </Modal.Header>
          <Modal.Body>
        <div style={{ 
  maxHeight: "450px",
  overflowY: "auto",
  border: "1px solid #dee2e6",
  borderRadius: "4px",
}}>
          <Table striped bordered hover size="m">
                  <thead style={{ 
      position: "sticky", 
      top: -1, 
      backgroundColor: "white", 
      zIndex: 1,
      boxShadow: "0 1px 0 #dee2e6"
    }}>
        <tr>
          <th>Letter</th>
          <th>Global Makeup</th>
          <th>Your Makeup</th>
          <th>Percentage Difference</th>
        </tr>
      </thead>
      <tbody>
        {results.map((row) => (
      <tr key={row.letter}>
        <td><strong>{row.letter}</strong></td>
        <td>{row.global}</td>
        <td>{row.yours}</td>
        <td style={{ color: row.diff >= 0 ? '#198754' : '#dc3545' }}>
          {row.diff > 0 ? `+${row.diff}` : row.diff}%
        </td>
      </tr>
    ))}
      </tbody>
          </Table>
          </div>
          </Modal.Body>
                  <Modal.Footer>
          <Button variant="dark" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
        </Modal>

          
    </section>
    </>
  )
}

export default App
