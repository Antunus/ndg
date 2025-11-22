import { useState } from 'react';

export default function FibonacciGenerator() {
  const [n, setN] = useState('');
  const [series, setSeries] = useState([]);
  const [error, setError] = useState('');

  const generateFibonacci = () => {
    const num = parseInt(n);
    
    if (isNaN(num) || num <= 0) {
      setError('Please enter a positive number');
      setSeries([]);
      return;
    }
    
    if (num > 1000) {
      setError('Please enter a number less than or equal to 1000');
      setSeries([]);
      return;
    }
    
    setError('');
    const fib = [];
    
    for (let i = 0; i < num; i++) {
      if (i === 0) {
        fib.push(0);
      } else if (i === 1) {
        fib.push(1);
      } else {
        fib.push(fib[i - 1] + fib[i - 2]);
      }
    }
    
    setSeries(fib);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      generateFibonacci();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Fibonacci Series Generator</h1>
          <p className="text-gray-600 mb-6">Enter the number of terms to generate the Fibonacci sequence</p>
          
          <div className="flex gap-4 mb-6">
            <input
              type="number"
              value={n}
              onChange={(e) => setN(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter number of terms"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              min="1"
            />
            <button
              onClick={generateFibonacci}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Generate
            </button>
          </div>
          
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg">
              {error}
            </div>
          )}
          
          {series.length > 0 && (
            <div>
              <div className="mb-4 p-4 bg-indigo-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Showing {series.length} terms:
                </p>
                <div className="flex flex-wrap gap-2">
                  {series.map((num, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-white border border-indigo-200 rounded-full text-sm font-mono"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-xs font-medium text-gray-600 mb-2">Information:</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• First term: {series[0]}</li>
                  <li>• Last term: {series[series.length - 1]}</li>
                  <li>• Sum: {series.reduce((a, b) => a + b, 0)}</li>
                </ul>
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">About Fibonacci Series</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones. 
            It typically starts with 0 and 1. The sequence appears in many natural phenomena, including the 
            arrangement of leaves on a stem, the pattern of sunflower seeds, and the spiral of shells.
          </p>
        </div>
      </div>
    </div>
  );
}