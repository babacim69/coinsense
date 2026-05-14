import React, { useState, useEffect } from 'react';
import { Play, Star, TrendingUp, BookOpen, Shield, CheckCircle, Menu, X, MessageCircle, BarChart3, Wallet, GraduationCap, ChevronRight, Lock, Unlock } from 'lucide-react';

const CoinSenseApp = () => {
  const [currentPage, setCurrentPage] = useState('quiz');
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [isSpinning, setIsSpinning] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState('4week');
  const [userName, setUserName] = useState('');
  const [telegramLinked, setTelegramLinked] = useState(false);
  const telegramPairCode = '0ac8c7';

  // Quiz questions based on Finelo's structure
  const quizQuestions = [
    {
      question: "What's your age?",
      options: ["18-25", "26-35", "36-45", "46-55", "55+"]
    },
    {
      question: "What's your goal?",
      options: ["Build wealth", "Extra income", "Financial freedom", "Retire early", "Learn investing"]
    },
    {
      question: "How much can you invest monthly?",
      options: ["$100-500", "$500-1,000", "$1,000-2,500", "$2,500-5,000", "$5,000+"]
    },
    {
      question: "What's your crypto experience?",
      options: ["Complete beginner", "Some knowledge", "Intermediate", "Advanced", "Expert trader"]
    },
    {
      question: "What's your biggest challenge?",
      options: ["Don't know where to start", "Too many options", "Fear of losing money", "Lack of time", "Understanding markets"]
    },
    {
      question: "What interests you most about crypto?",
      options: ["High returns potential", "Future of money", "Diversification", "Technology", "Financial independence"]
    }
  ];

  // Crypto education chapters (15 videos, 3 per chapter)
  const learningChapters = [
    {
      title: "Crypto Fundamentals",
      videos: [
        { title: "What is Cryptocurrency?", duration: "8 min", locked: false },
        { title: "Bitcoin vs Altcoins Explained", duration: "12 min", locked: true },
        { title: "How Blockchain Technology Works", duration: "15 min", locked: true }
      ]
    },
    {
      title: "Market Analysis",
      videos: [
        { title: "Reading Crypto Charts Like a Pro", duration: "18 min", locked: true },
        { title: "Technical Indicators That Matter", duration: "22 min", locked: true },
        { title: "Market Cycles and Timing", duration: "16 min", locked: true }
      ]
    },
    {
      title: "Risk Management",
      videos: [
        { title: "Position Sizing and Portfolio Balance", duration: "14 min", locked: true },
        { title: "Stop Losses and Risk Controls", duration: "19 min", locked: true },
        { title: "Psychology of Crypto Trading", duration: "25 min", locked: true }
      ]
    },
    {
      title: "Advanced Strategies",
      videos: [
        { title: "DeFi and Yield Farming", duration: "28 min", locked: true },
        { title: "NFTs and Digital Assets", duration: "20 min", locked: true },
        { title: "Building Long-term Wealth", duration: "32 min", locked: true }
      ]
    },
    {
      title: "Expert Insights",
      videos: [
        { title: "Institutional Crypto Adoption", duration: "24 min", locked: true },
        { title: "Regulatory Landscape", duration: "18 min", locked: true },
        { title: "Future of Cryptocurrency", duration: "30 min", locked: true }
      ]
    }
  ];

  const spinWheel = () => {
    setIsSpinning(true);
    setTimeout(() => {
      setDiscount(50); // Always lands on 50%
      setIsSpinning(false);
      setTimeout(() => setCurrentPage('paywall'), 1500);
    }, 3000);
  };

  const Quiz = () => {
    const currentQ = quizQuestions[quizStep];
    
    const handleAnswer = (answer) => {
      setQuizAnswers({...quizAnswers, [quizStep]: answer});
      if (quizStep < quizQuestions.length - 1) {
        setQuizStep(quizStep + 1);
      } else {
        setCurrentPage('spinner');
      }
    };

    return (
      <div className="min-h-screen bg-black text-white flex flex-col">
        <div className="flex-1 flex flex-col justify-between p-6">
          <div>
            <div className="text-center mb-8">
              <div className="text-sm text-green-400 mb-2">Question {quizStep + 1} of {quizQuestions.length}</div>
              <div className="w-full bg-gray-800 h-2 rounded-full mb-6">
                <div 
                  className="bg-green-400 h-2 rounded-full transition-all duration-300"
                  style={{width: `${((quizStep + 1) / quizQuestions.length) * 100}%`}}
                ></div>
              </div>
              <h1 className="text-2xl font-bold mb-8">{currentQ.question}</h1>
            </div>
            
            <div className="space-y-4">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="w-full p-4 bg-gray-900 border border-gray-700 rounded-lg text-left hover:border-green-400 transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const SpinnerPage = () => (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">🎉 Congratulations!</h1>
        <p className="text-lg text-gray-300">You qualify for our exclusive crypto mastery program!</p>
        <p className="text-sm text-gray-400 mt-2">Spin the wheel to reveal your discount...</p>
      </div>
      
      <div className="relative mb-8">
        <div 
          className={`w-64 h-64 rounded-full border-8 border-green-400 relative ${isSpinning ? 'animate-spin' : ''}`}
          style={{background: 'conic-gradient(from 0deg, #ef4444 0deg 36deg, #10b981 36deg 72deg, #3b82f6 72deg 108deg, #f59e0b 108deg 144deg, #8b5cf6 144deg 180deg, #ef4444 180deg 216deg, #10b981 216deg 252deg, #3b82f6 252deg 288deg, #f59e0b 288deg 324deg, #10b981 324deg 360deg)'}}
        >
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-white z-10"></div>
          
          {/* Discount labels */}
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
            <div className="text-center">
              {!isSpinning && discount === 50 && (
                <div className="text-2xl">50% OFF!</div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {!isSpinning && discount === 0 && (
        <button
          onClick={spinWheel}
          className="bg-green-500 text-black px-8 py-4 rounded-lg font-bold text-lg animate-pulse"
        >
          SPIN TO WIN!
        </button>
      )}
      
      {discount === 50 && !isSpinning && (
        <div className="text-center">
          <div className="text-4xl font-bold text-green-400 mb-2">50% OFF!</div>
          <p className="text-gray-300">Redirecting to your exclusive offer...</p>
        </div>
      )}
    </div>
  );

  const Paywall = () => (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-green-500 text-black text-center py-3 font-bold">
        🔥 LIMITED TIME: 50% OFF ENDS SOON
      </div>
      
      <div className="p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Your Crypto Success Plan Is Ready!</h1>
          <div className="w-24 h-24 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <CheckCircle size={48} className="text-black" />
          </div>
          <p className="text-gray-300">Join 47,000+ students already building wealth with crypto</p>
        </div>

        {/* Social Proof */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
            <span className="ml-2 text-gray-300">4.9/5 (2,847 reviews)</span>
          </div>
          
          {/* Testimonials */}
          <div className="space-y-4 mb-8">
            <div className="bg-gray-900 p-4 rounded-lg">
              <p className="text-sm mb-2">"Made $8,500 in my first month following the strategies!"</p>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-400">Sarah M. - Verified Student</span>
              </div>
            </div>
            <div className="bg-gray-900 p-4 rounded-lg">
              <p className="text-sm mb-2">"Finally understand crypto. The lessons are incredible!"</p>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-400">Mike R. - Verified Student</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="space-y-4 mb-8">
          <div 
            className={`border-2 rounded-lg p-4 cursor-pointer ${selectedPlan === '1week' ? 'border-green-400' : 'border-gray-700'}`}
            onClick={() => setSelectedPlan('1week')}
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold">1-Week Trial</div>
                <div className="text-sm text-gray-400">Then $39.99/month</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400 line-through">$13.86</div>
                <div className="text-xl font-bold text-green-400">$6.93</div>
              </div>
            </div>
          </div>
          
          <div 
            className={`border-2 rounded-lg p-4 cursor-pointer relative ${selectedPlan === '4week' ? 'border-green-400' : 'border-gray-700'}`}
            onClick={() => setSelectedPlan('4week')}
          >
            <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">MOST POPULAR</div>
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold">4-Week Plan</div>
                <div className="text-sm text-gray-400">Then $39.99/month</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400 line-through">$39.99</div>
                <div className="text-xl font-bold text-green-400">$19.99</div>
              </div>
            </div>
          </div>
          
          <div 
            className={`border-2 rounded-lg p-4 cursor-pointer ${selectedPlan === '12week' ? 'border-green-400' : 'border-gray-700'}`}
            onClick={() => setSelectedPlan('12week')}
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold">12-Week Plan</div>
                <div className="text-sm text-gray-400">Then $39.99/month</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400 line-through">$79.99</div>
                <div className="text-xl font-bold text-green-400">$39.99</div>
              </div>
            </div>
          </div>
        </div>

        {/* What's Included */}
        <div className="bg-gray-900 p-4 rounded-lg mb-6">
          <h3 className="font-bold mb-3">What's Included:</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>15 Step-by-Step Video Lessons</span>
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>Live Crypto Charts & Analysis</span>
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>AI Investment Mentor</span>
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>Practice Portfolio Simulator</span>
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>24/7 Expert Support</span>
            </div>
          </div>
        </div>

        <div className="text-xs text-gray-400 text-center mb-4">
          Subscription renews at $39.99/month. Cancel anytime.<br/>
          100% Money-Back Guarantee
        </div>

        <button
          onClick={() => setCurrentPage('checkout')}
          className="w-full bg-green-500 text-black py-4 rounded-lg font-bold text-lg mb-4"
        >
          GET MY PLAN
        </button>

        <div className="text-center">
          <div className="text-xs text-gray-400">🔒 Secure Payment • 256-bit SSL Encryption</div>
        </div>
      </div>
    </div>
  );

  const Checkout = () => (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold mb-2">Complete Your Order</h1>
        <p className="text-gray-400">You're seconds away from crypto mastery!</p>
      </div>

      <div className="bg-gray-900 p-4 rounded-lg mb-6">
        <div className="flex justify-between items-center mb-2">
          <span>Crypto Success Program</span>
          <span className="line-through text-gray-400">$39.99</span>
        </div>
        <div className="flex justify-between items-center mb-2">
          <span>50% Discount Applied</span>
          <span className="text-green-400">-$20.00</span>
        </div>
        <hr className="border-gray-700 my-2" />
        <div className="flex justify-between items-center font-bold text-lg">
          <span>Total</span>
          <span className="text-green-400">$19.99</span>
        </div>
        <div className="text-xs text-gray-400 mt-1">You saved $20.00 (50% off)</div>
      </div>

      {/* Payment Form */}
      <div className="space-y-4 mb-6">
        <input
          type="email"
          placeholder="Email address"
          className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white"
        />
        <input
          type="text"
          placeholder="Full name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white"
        />
        
        {/* Card Details */}
        <div className="bg-gray-800 p-3 rounded-lg">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm">Payment Method</span>
            <div className="flex space-x-2">
              <span className="text-xs bg-gray-700 px-2 py-1 rounded">VISA</span>
              <span className="text-xs bg-gray-700 px-2 py-1 rounded">MC</span>
              <span className="text-xs bg-gray-700 px-2 py-1 rounded">PP</span>
            </div>
          </div>
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white mb-3"
          />
          <div className="flex space-x-3">
            <input
              type="text"
              placeholder="MM/YY"
              className="flex-1 p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
            />
            <input
              type="text"
              placeholder="CVV"
              className="flex-1 p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
            />
          </div>
        </div>
      </div>

      <button
        onClick={() => setCurrentPage('upsell1')}
        className="w-full bg-green-500 text-black py-4 rounded-lg font-bold text-lg mb-4"
      >
        COMPLETE PAYMENT
      </button>

      <div className="text-center text-xs text-gray-400">
        🔒 Your payment info is secure and encrypted
      </div>
    </div>
  );

  const Upsell1 = () => (
    <div className="min-h-screen bg-black text-white">
      {/* Video Placeholder */}
      <div className="aspect-[4/5] bg-gray-800 flex items-center justify-center mb-6">
        <div className="text-center">
          <Play size={48} className="mx-auto mb-2 text-green-400" />
          <p className="text-sm text-gray-400">Video: Why 90% of Crypto Investors Fail</p>
        </div>
      </div>

      <div className="p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">🎉 Order Confirmed!</h1>
          <p className="text-lg text-gray-300 mb-4">But wait... there's one more thing</p>
          
          <div className="bg-green-900/30 border border-green-400 rounded-lg p-4 mb-6">
            <h2 className="text-xl font-bold text-green-400 mb-2">FREE Personal Consultation</h2>
            <p className="text-sm text-gray-300">
              Get a custom crypto investment plan designed specifically for your goals by an accredited financial advisor.
            </p>
          </div>
        </div>

        <div className="bg-gray-900 p-4 rounded-lg mb-6">
          <h3 className="font-bold mb-3">What you'll get in your FREE call:</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>Personalized investment strategy</span>
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>Risk assessment & portfolio recommendations</span>
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>Top 3 crypto picks for your situation</span>
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-400 mr-2" />
              <span>Questions answered by certified experts</span>
            </div>
          </div>
        </div>

        <div className="text-center mb-6">
          <p className="text-sm text-gray-400">
            ⏰ Next available slot: <span className="text-green-400 font-bold">In 8 minutes</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Usually $197 - FREE for new students only
          </p>
        </div>

        <button
          onClick={() => setCurrentPage('app')}
          className="w-full bg-green-500 text-black py-4 rounded-lg font-bold text-lg mb-4"
        >
          YES, I WANT IT! (FREE)
        </button>

        <button
          onClick={() => setCurrentPage('app')}
          className="w-full bg-gray-700 text-white py-3 rounded-lg text-sm"
        >
          No thanks, take me to the app
        </button>
      </div>
    </div>
  );

  const AppDashboard = () => {
    const [activeTab, setActiveTab] = useState('portfolio');

    const Portfolio = () => (
      <div className="p-6">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <MessageCircle size={18} className={`mr-2 ${telegramLinked ? 'text-green-400' : 'text-gray-400'}`} />
              <h3 className="font-bold">Telegram</h3>
            </div>
            {telegramLinked ? (
              <span className="text-xs bg-green-900/40 text-green-400 px-2 py-1 rounded">Linked</span>
            ) : (
              <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">Not linked</span>
            )}
          </div>
          {telegramLinked ? (
            <div className="text-sm text-gray-300">
              Alerts and AI mentor replies will be delivered to your Telegram.
              <button
                onClick={() => setTelegramLinked(false)}
                className="block mt-3 text-xs text-gray-400 underline"
              >
                Unlink
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-400 mb-3">
                Send this pair code to <span className="text-green-400">@CoinSenseBot</span> on Telegram to link your account.
              </p>
              <div className="flex items-center justify-between bg-black border border-gray-700 rounded-lg p-3 mb-3">
                <span className="font-mono text-lg tracking-widest text-green-400">{telegramPairCode}</span>
                <button
                  onClick={() => navigator.clipboard?.writeText(telegramPairCode)}
                  className="text-xs text-gray-400 hover:text-green-400"
                >
                  Copy
                </button>
              </div>
              <button
                onClick={() => setTelegramLinked(true)}
                className="w-full bg-green-500 text-black py-2 rounded-lg font-bold text-sm"
              >
                I've sent the code
              </button>
            </>
          )}
        </div>

        <div className="bg-green-900/30 border border-green-400 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-green-400 mb-2">Practice Portfolio</h3>
          <div className="text-2xl font-bold mb-1">$10,000.00</div>
          <div className="text-green-400 text-sm">+$1,247.50 (+12.48%) this month</div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold">Bitcoin (BTC)</div>
                <div className="text-sm text-gray-400">0.1247 BTC</div>
              </div>
              <div className="text-right">
                <div className="font-bold">$8,420.50</div>
                <div className="text-green-400 text-sm">+5.2%</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold">Ethereum (ETH)</div>
                <div className="text-sm text-gray-400">1.456 ETH</div>
              </div>
              <div className="text-right">
                <div className="font-bold">$5,027.84</div>
                <div className="text-green-400 text-sm">+3.1%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    const Charts = () => (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Live Charts</h2>
        <div className="space-y-4">
          {['Bitcoin', 'Ethereum', 'Solana', 'Cardano'].map((coin, index) => (
            <div key={index} className="bg-gray-900 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold">{coin}</span>
                <span className="text-green-400">+2.5%</span>
              </div>
              <div className="h-20 bg-gray-800 rounded flex items-end justify-center">
                <div className="text-xs text-gray-500">Chart placeholder</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );

    const Learn = () => (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Learn Crypto</h2>
        <div className="space-y-6">
          {learningChapters.map((chapter, chapterIndex) => (
            <div key={chapterIndex}>
              <h3 className="font-bold text-lg mb-3 text-green-400">{chapter.title}</h3>
              <div className="space-y-2">
                {chapter.videos.map((video, videoIndex) => (
                  <div key={videoIndex} className={`bg-gray-900 p-3 rounded-lg flex items-center justify-between ${video.locked ? 'opacity-50' : ''}`}>
                    <div className="flex items-center">
                      {video.locked ? <Lock size={16} className="mr-3 text-gray-500" /> : <Unlock size={16} className="mr-3 text-green-400" />}
                      <div>
                        <div className="font-medium">{video.title}</div>
                        <div className="text-xs text-gray-400">{video.duration}</div>
                      </div>
                    </div>
                    {!video.locked && <Play size={20} className="text-green-400" />}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );

    const AIChat = () => (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">AI Investment Mentor</h2>
        <div className="bg-gray-900 rounded-lg p-4 mb-4 h-64 overflow-y-auto">
          <div className="space-y-4">
            <div className="bg-blue-600 p-3 rounded-lg">
              <p className="text-sm">Hi! I'm your AI crypto mentor. Ask me anything about cryptocurrency investing!</p>
            </div>
            <div className="bg-gray-700 p-3 rounded-lg">
              <p className="text-sm">What's the best crypto for beginners?</p>
            </div>
            <div className="bg-blue-600 p-3 rounded-lg">
              <p className="text-sm">For beginners, I recommend starting with Bitcoin (BTC) and Ethereum (ETH). They're the most established cryptocurrencies with strong track records...</p>
            </div>
          </div>
        </div>
        <div className="flex">
          <input
            type="text"
            placeholder="Ask your AI mentor..."
            className="flex-1 p-3 bg-gray-800 border border-gray-600 rounded-l-lg text-white"
          />
          <button className="bg-green-500 text-black px-4 rounded-r-lg">
            <MessageCircle size={20} />
          </button>
        </div>
      </div>
    );

    return (
      <div className="min-h-screen bg-black text-white">
        {/* Header */}
        <div className="bg-gray-900 p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">CoinSense</h1>
          <div className="text-sm text-green-400">
            Welcome, {userName || 'Student'}!
          </div>
        </div>

        {/* Content */}
        <div className="pb-20">
          {activeTab === 'portfolio' && <Portfolio />}
          {activeTab === 'charts' && <Charts />}
          {activeTab === 'learn' && <Learn />}
          {activeTab === 'chat' && <AIChat />}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700">
          <div className="flex">
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`flex-1 py-3 text-center ${activeTab === 'portfolio' ? 'text-green-400' : 'text-gray-400'}`}
            >
              <Wallet size={20} className="mx-auto mb-1" />
              <div className="text-xs">Portfolio</div>
            </button>
            <button
              onClick={() => setActiveTab('charts')}
              className={`flex-1 py-3 text-center ${activeTab === 'charts' ? 'text-green-400' : 'text-gray-400'}`}
            >
              <BarChart3 size={20} className="mx-auto mb-1" />
              <div className="text-xs">Charts</div>
            </button>
            <button
              onClick={() => setActiveTab('learn')}
              className={`flex-1 py-3 text-center ${activeTab === 'learn' ? 'text-green-400' : 'text-gray-400'}`}
            >
              <GraduationCap size={20} className="mx-auto mb-1" />
              <div className="text-xs">Learn</div>
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-3 text-center ${activeTab === 'chat' ? 'text-green-400' : 'text-gray-400'}`}
            >
              <MessageCircle size={20} className="mx-auto mb-1" />
              <div className="text-xs">AI Mentor</div>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="font-sans">
      {currentPage === 'quiz' && <Quiz />}
      {currentPage === 'spinner' && <SpinnerPage />}
      {currentPage === 'paywall' && <Paywall />}
      {currentPage === 'checkout' && <Checkout />}
      {currentPage === 'upsell1' && <Upsell1 />}
      {currentPage === 'app' && <AppDashboard />}
    </div>
  );
};

export default CoinSenseApp;
