import React, { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState(1)
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('INR')
  const [currencies, setCurrencies] = useState([])
  const [finalAmt, setFinalAmt] = useState(null)
  const [loading, setLoading] = useState(false)

  const API_URL = `https://v6.exchangerate-api.com/v6/ead13f725d4b8c88afc4edf6/latest/${fromCurrency}`

  useEffect(() => {
    fetch('https://v6.exchangerate-api.com/v6/ead13f725d4b8c88afc4edf6/latest/USD')
      .then(res => res.json())
      .then(data => setCurrencies(Object.keys(data.conversion_rates)))
  }, [])

  const convertCurrency = async () => {
    setLoading(true)
    setFinalAmt(null)

    try {
      const res = await fetch(API_URL)
      const data = await res.json()
      const rate = data.conversion_rates[toCurrency]
      const result = (amount * rate).toFixed(2)

      setTimeout(() => {
        setFinalAmt(result)
        setLoading(false)
      }, 500)
    } catch (err) {
      console.error(err)
      setLoading(false)
    }
  }

  const swapCurrencies = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setFinalAmt(null)
  }

  return (
    <div>
      <h1>Currency Converter</h1>

      <div>
        {/* Amount */}
        <div>
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
          <p>You entered {amount}</p>
        </div>

        {/* From / Swap / To */}
        <div>
          <div>
            <label>From</label>
            <select
              value={fromCurrency}
              onChange={e => setFromCurrency(e.target.value)}
            >
              {currencies.map(cur => (
                <option key={cur} value={cur}>{cur}</option>
              ))}
            </select>
          </div>

          <button className="swap-btn" onClick={swapCurrencies}>
            ↔️
          </button>

          <div>
            <label>To</label>
            <select
              value={toCurrency}
              onChange={e => setToCurrency(e.target.value)}
            >
              {currencies.map(cur => (
                <option key={cur} value={cur}>{cur}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Convert Button */}
        <button
          onClick={convertCurrency}
          className={loading ? 'loading' : ''}
        >
          Convert
        </button>

        {/* Result */}
        {finalAmt && (
          <div>
            <p>
              {amount} {fromCurrency} =
              <strong> {finalAmt} {toCurrency}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
