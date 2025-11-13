import quotes from './quotes.json'

function App() {
  // Split quotes into packs of 6
  const quotePacks = []
  for (let i = 0; i < quotes.length; i += 6) {
    quotePacks.push(quotes.slice(i, i + 6))
  }

  return (
    <div>
      {quotePacks.map((pack, packIndex) => (
        <div key={packIndex} className='quote-pack p-8 grid grid-cols-3 gap-8 min-h-screen'>
          {pack.map((quote, index) => (
            <div key={index} className='quote-item flex flex-col items-center justify-end'>
              <img src="/logo.svg" className='w-12' />
              <div className='mt-6'>
                <p className='italic'>" {quote.quote} "</p>
                <p className='mt-2 text-right font-semibold'>{quote.author}</p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default App
