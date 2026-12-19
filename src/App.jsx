import { useState, useEffect } from 'react'
import './App.css'

function App() {

  // Initial ATM balance
  const [balance, setBalance] = useState(5000)

  // User द्वारा enter की गई amount
  const [amount, setAmount] = useState('')

  // ATM screen पर message दिखाने के लिए
  const [message, setMessage] = useState('Welcome! Please select an option.')

  // Exit होने पर ATM operations बंद करने के लिए
  const [isExited, setIsExited] = useState(false)

  // Message को 5 seconds बाद automatically हटाना
  useEffect(() => {

    if (!message) return

    const timer = setTimeout(() => {
      setMessage('')
    }, 5000)

    // पुराना timer clear करना
    return () => clearTimeout(timer)

  }, [message])

  // Check Balance Function
  const handleCheckBalance = () => {

    if (isExited) return

    setMessage(
      `Your available balance is ₹${balance.toLocaleString('en-IN')}`
    )
  }

  // Deposit Function
  const handleDeposit = () => {

    if (isExited) return

    const depositAmount = Number(amount)

    // Amount validation
    if (!amount || !Number.isFinite(depositAmount) || depositAmount <= 0) {
      setMessage('Please enter a valid deposit amount.')
      return
    }

    // Balance में deposit amount जोड़ना
    setBalance(prevBalance => prevBalance + depositAmount)

    setMessage(`₹${depositAmount.toLocaleString('en-IN')} deposited successfully!`)

    // Input field खाली करना
    setAmount('')
  }

  // Credit Function
  const handleCredit = () => {

    if (isExited) return

    const creditAmount = Number(amount)

    // Amount validation
    if (!amount || !Number.isFinite(creditAmount) || creditAmount <= 0) {
      setMessage('Please enter a valid credit amount.')
      return
    }

    // Balance में credit amount जोड़ना
    setBalance(prevBalance => prevBalance + creditAmount)

    setMessage(`₹${creditAmount.toLocaleString('en-IN')} credited successfully!`)

    // Input field खाली करना
    setAmount('')
  }

  // Withdraw Function
  const handleWithdraw = () => {

    if (isExited) return

    const withdrawAmount = Number(amount)

    // Amount validation
    if (!amount || !Number.isFinite(withdrawAmount) || withdrawAmount <= 0) {
      setMessage('Please enter a valid withdrawal amount.')
      return
    }

    // Check करना कि balance पर्याप्त है या नहीं
    if (withdrawAmount > balance) {
      setMessage('Insufficient balance!')
      return
    }

    // Balance से withdrawal amount घटाना
    setBalance(prevBalance => prevBalance - withdrawAmount)

    setMessage(`₹${withdrawAmount.toLocaleString('en-IN')} withdrawn successfully!`)

    // Input field खाली करना
    setAmount('')
  }

  // Update Balance Function
  const handleUpdateBalance = () => {

    if (isExited) return

    setMessage(
      `Your updated balance is ₹${balance.toLocaleString('en-IN')}`
    )
  }

  // Exit ATM Function
  const handleExit = () => {

    setIsExited(true)
    setAmount('')

    setMessage('Thank you for using ATM System. Have a nice day!')
  }

  // Restart ATM Function
  const handleRestart = () => {

    setIsExited(false)
    setAmount('')
    setMessage('Welcome back! Please select an option.')
  }

  return (

    <main className="atm-page">

      <div className="atm-container">

        {/* ATM Main Heading */}
        <header className="atm-header">

          {/* ATM Symbol और Heading */}
          <h1>
            🏧 ATM SYSTEM
          </h1>
          {/* Subtitle */}
          <p>Secure Banking Experience</p>

        </header>

        {/* Main ATM Screen */}
        <section className="atm-screen">

          {/* Screen Status */}
          <div className="screen-top">

            <span>WELCOME</span>

            <span className="online-status">
              ● {isExited ? 'OFFLINE' : 'ONLINE'}
            </span>

          </div>

          {/* Welcome Heading */}
          <h2 className="welcome-title">
            Welcome to ATM
          </h2>

          <p className="screen-description">
            Please select your transaction
          </p>

          {/* Current Balance */}
          <div className="balance-card">

            <p>Available Balance</p>

            <h2>
              ₹ {balance.toLocaleString('en-IN')}
            </h2>

          </div>

          {/* Amount Input */}
          <div className="amount-section">

            <label htmlFor="amount">
              Enter Amount
            </label>

            <input
              id="amount"
              type="number"
              min="1"
              step="any"
              placeholder="Enter amount in ₹"
              value={amount}
              disabled={isExited}
              onChange={(e) => setAmount(e.target.value)}
            />

          </div>

          {/* ATM Operation Buttons */}
          <div className="atm-options">

            {/* Check Balance Button */}
            <button
              onClick={handleCheckBalance}
              disabled={isExited}
            >
              <span>💰</span>
              Check Balance
            </button>

            {/* Credit Button */}
            <button
              onClick={handleCredit}
              disabled={isExited}
            >
              <span>💳</span>
              Credit
            </button>

            {/* Withdraw Button */}
            <button
              onClick={handleWithdraw}
              disabled={isExited}
            >
              <span>💸</span>
              Withdraw
            </button>

            {/* Update Balance Button */}
            <button
              onClick={handleUpdateBalance}
              disabled={isExited}
            >
              <span>🔄</span>
              Update Balance
            </button>

          </div>

          {/* Operation Result Message */}
          <div className="atm-message" role="status">
            {message}
          </div>

          {/* Exit and Restart Buttons */}
          {!isExited ? (

            <button
              className="exit-button"
              onClick={handleExit}
            >
              Exit ATM System
            </button>

          ) : (

            <button
              className="exit-button"
              onClick={handleRestart}
            >
              Restart ATM System
            </button>

          )}

        </section>

        {/* Footer */}
        <footer className="atm-footer">

          © 2026 ATM System | Demo Project

        </footer>

      </div>

    </main>

  )
}

export default App