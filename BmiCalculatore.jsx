import { useState } from 'react'

function BmiCalculatore() {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [bmi, setBmi] = useState('')
  const [msg, setMsg] = useState('')

  const calc = () => {
    let h = height / 100
    let value = (weight / (h * h)).toFixed(1)
    setBmi(value)

    if (value < 18.5) setMsg('Underweight 😟')
    else if (value < 24.9) setMsg('Normal - Super ! 😍')
    else if (value < 29.9) setMsg('Overweight 🙂')
    else setMsg('Obese 😟')
  }

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ backgroundColor: 'White', minHeight: '100vh' }}>
      <div className="card p-4 shadow" style={{ width: '400px' }}>
        <h4 className="text-center">BMI Calculator</h4>

        <input className="form-control mb-2" placeholder="Weight (kg)" onChange={e => setWeight(e.target.value)} />
        <input className="form-control mb-2" placeholder="Height (cm)" onChange={e => setHeight(e.target.value)} />

        <button className="btn btn-success w-100" onClick={calc}>Calculate</button>

        {bmi && (
          <div className="text-center mt-3">
            <h5>Your BMI: {bmi}</h5>
            <p>{msg}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default BmiCalculatore;