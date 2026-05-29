import React, { useEffect, useState } from 'react';

export default function CricketWebsite() {
  const [activeSection, setActiveSection] = useState('Batting');
  const [score, setScore] = useState(0);
  const [ballPosition, setBallPosition] = useState(50);
  const [gameMessage, setGameMessage] = useState('Hit the moving cricket ball!');
  const [keeperScore, setKeeperScore] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizMessage, setQuizMessage] = useState('Choose the correct answer!');
  const [reactionScore, setReactionScore] = useState(0);
  const [targetPosition, setTargetPosition] = useState({ top: 40, left: 40 });

  useEffect(() => {
    const interval = setInterval(() => {
      setBallPosition(Math.floor(Math.random() * 80) + 5);
    }, 450);

    return () => clearInterval(interval);
  }, []);

  const hitBall = () => {
    setScore(score + 1);
    setGameMessage('🔥 Amazing Shot!');

    setTimeout(() => {
      setGameMessage('Hit the moving cricket ball!');
    }, 1000);
  };

  const catchBall = () => {
    setKeeperScore(keeperScore + 1);
  };

  const answerQuiz = (correct) => {
    if (correct) {
      setQuizScore(quizScore + 1);
      setQuizMessage('✅ Correct Answer! Amazing Cricket Knowledge!');
    } else {
      setQuizMessage('❌ Wrong Answer! Try Again Champion!');
    }

    setTimeout(() => {
      setQuizMessage('Choose the correct answer!');
    }, 2000);
  };

  const hitTarget = () => {
    setReactionScore(reactionScore + 1);

    setTargetPosition({
      top: Math.floor(Math.random() * 80) + 2,
      left: Math.floor(Math.random() * 80) + 2
    });
  };

  useEffect(() => {
    const fastTarget = setInterval(() => {
      setTargetPosition({
        top: Math.floor(Math.random() * 80) + 2,
        left: Math.floor(Math.random() * 80) + 2
      });
    }, 500);

    return () => clearInterval(fastTarget);
  }, []);

  const sections = [
    {
      title: 'Batting',
      icon: '🏏',
      image:
        'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200&auto=format&fit=crop',
      content:
        'Batting is the art of timing, balance, power, and confidence. A great batsman knows how to control the innings, rotate strike, and play attacking shots at the right moment.',
      tips: [
        'Practice cover drives and pull shots daily',
        'Improve footwork against spin bowlers',
        'Focus on timing instead of only power',
        'Train hand-eye coordination regularly',
        'Watch professional batting techniques'
      ]
    },
    {
      title: 'Spin Bowling',
      icon: '🌀',
      image:
        'https://images.unsplash.com/photo-1624880357913-a8539238245b?q=80&w=1200&auto=format&fit=crop',
      content:
        'Spin bowling requires control, patience, and smart variations. A spin bowler confuses batsmen using turn, flight, and bounce.',
      tips: [
        'Strengthen fingers and wrists',
        'Practice googly and doosra variations',
        'Focus on line and length',
        'Use flight to trick batsmen',
        'Learn match situations carefully'
      ]
    },
    {
      title: 'Pace Bowling',
      icon: '⚡',
      image:
        'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?q=80&w=1200&auto=format&fit=crop',
      content:
        'Fast bowling is about speed, aggression, stamina, and precision. Pace bowlers use swing, yorkers, and bouncers to dominate batsmen.',
      tips: [
        'Practice yorkers regularly',
        'Improve run-up rhythm',
        'Develop leg and core strength',
        'Train sprint speed and stamina',
        'Maintain proper seam position'
      ]
    },
    {
      title: 'Fielding',
      icon: '🧤',
      image:
        'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1200&auto=format&fit=crop',
      content:
        'Fielding can completely change a match. Quick reflexes, diving stops, and accurate throws make a player a complete cricketer.',
      tips: [
        'Practice catching drills daily',
        'Improve reaction speed',
        'Train agility and fitness',
        'Stay alert every ball',
        'Master direct-hit throws'
      ]
    },
    {
      title: 'Wicket Keeping',
      icon: '🥅',
      image:
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1200&auto=format&fit=crop',
      content:
        'Wicket keeping needs fast reactions, balance, glove work, and concentration. Great keepers guide the team and support bowlers.',
      tips: [
        'Practice edge catches',
        'Improve glove speed',
        'Stay balanced on toes',
        'Observe batsman movement carefully',
        'Develop quick reflexes'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-900 to-green-950 text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1600&auto=format&fit=crop')"
          }}
        />

        <div className="relative z-10 animate-pulse">
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-wide text-green-400 drop-shadow-[0_0_20px_rgba(74,222,128,0.8)]">
            KHILDIYON KE KHILADI
          </h1>

          <p className="mt-6 text-xl md:text-3xl text-slate-200 font-semibold">
            Practice Hard • Play Smart • Become a Khiladi 🏆
          </p>

          <div className="mt-8 inline-block px-8 py-4 rounded-3xl bg-white/10 backdrop-blur-lg border border-green-400 shadow-2xl animate-bounce">
            <p className="text-2xl md:text-4xl font-extrabold text-yellow-300 tracking-wide drop-shadow-[0_0_15px_rgba(250,204,21,0.9)]">
              Created By Dhruv Gehlaut 🚀
            </p>
          </div>

          <button className="mt-10 px-8 py-4 bg-green-500 hover:bg-green-400 rounded-full text-black font-bold text-lg shadow-2xl transition-all duration-300 hover:scale-110">
            Explore Cricket Skills
          </button>
        </div>

        <div className="absolute bottom-10 animate-bounce text-5xl">
          🏏
        </div>
      </section>

      {/* Navigation Buttons */}
      <section className="py-16 px-6 md:px-16">
        <h2 className="text-5xl font-bold text-center mb-14 text-green-300">
          Choose Your Cricket Skill
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {sections.map((section, index) => (
            <button
              key={index}
              onClick={() => setActiveSection(section.title)}
              className={`rounded-3xl p-6 text-xl font-bold transition-all duration-300 shadow-2xl hover:scale-105 ${
                activeSection === section.title
                  ? 'bg-green-500 text-black'
                  : 'bg-white/10 text-white hover:bg-green-500/30'
              }`}
            >
              <div className="text-4xl mb-3">{section.icon}</div>
              {section.title}
            </button>
          ))}
        </div>
      </section>

      {/* Dynamic Content */}
      <section className="px-6 md:px-16 pb-20">
        {sections
          .filter((section) => section.title === activeSection)
          .map((section, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            >
              <div className="relative h-[400px] overflow-hidden">
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                <h3 className="absolute bottom-8 left-8 text-5xl font-extrabold text-white">
                  {section.icon} {section.title}
                </h3>
              </div>

              <div className="p-10">
                <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                  {section.content}
                </p>

                <div className="mt-10 grid md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="text-3xl font-bold text-green-300 mb-6">
                      Training Strategies
                    </h4>

                    <ul className="space-y-4">
                      {section.tips.map((tip, idx) => (
                        <li
                          key={idx}
                          className="bg-black/30 rounded-xl px-5 py-4 hover:bg-green-500/20 transition text-lg"
                        >
                          ✅ {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-3xl font-bold text-green-300 mb-6">
                      How to Improve Faster
                    </h4>

                    <div className="space-y-5 text-lg text-slate-200 leading-relaxed">
                      <p>🏏 Practice daily with discipline and consistency.</p>
                      <p>⚡ Improve fitness, stamina, and mental strength.</p>
                      <p>🎯 Watch professional matches to learn techniques.</p>
                      <p>🔥 Build confidence and positive mindset.</p>
                      <p>🚀 Record practice sessions and analyze mistakes.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 bg-gradient-to-r from-green-500/20 to-emerald-700/20 rounded-3xl p-8 border border-green-400/30">
                  <h4 className="text-3xl font-bold text-green-300 mb-5">
                    Advanced Cricket Knowledge
                  </h4>

                  <p className="text-lg text-slate-200 leading-relaxed">
                    Great cricketers are made through smart practice, patience,
                    teamwork, and dedication. Whether you are a batsman,
                    bowler, fielder, or wicket keeper, success comes from
                    continuous hard work and learning from every game.
                  </p>
                </div>
              </div>
            </div>
          ))}
      </section>

      {/* Cricket Mini Games */}
      <section className="py-20 px-6 md:px-16 bg-gradient-to-b from-green-950 to-black">
        <h2 className="text-5xl font-bold text-center text-green-300 mb-16">
          Cricket Training Games 🎮
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Batting Game */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-green-400/20 shadow-2xl overflow-hidden">
            <h3 className="text-4xl font-bold text-green-400 mb-6 text-center">
              🏏 Batting Challenge
            </h3>

            <p className="text-center text-slate-300 mb-6 text-lg">
              Click the super fast moving cricket ball to score runs before it escapes!
            </p>

            <div className="relative h-48 bg-black/40 rounded-3xl overflow-hidden border border-white/10">
              <button
                onClick={hitBall}
                className="absolute top-1/2 -translate-y-1/2 text-5xl transition-all duration-200 hover:scale-150 animate-bounce"
                style={{ left: `${ballPosition}%` }}
              >
                🏏
              </button>
            </div>

            <div className="mt-6 text-center">
              <h4 className="text-3xl font-bold text-green-300">
                Score: {score}
              </h4>

              <p className="mt-4 text-xl text-yellow-300 font-semibold animate-pulse">
                {gameMessage}
              </p>
            </div>
          </div>

          {/* Wicket Keeping Game */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-green-400/20 shadow-2xl">
            <h3 className="text-4xl font-bold text-green-400 mb-6 text-center">
              🧤 Wicket Keeper Reflex Game
            </h3>

            <p className="text-center text-slate-300 mb-6 text-lg">
              Test your reflexes by catching fast cricket balls!
            </p>

            <div className="grid grid-cols-3 gap-4">
              {[1,2,3,4,5,6,7,8,9].map((box) => (
                <button
                  key={box}
                  onClick={catchBall}
                  className="h-24 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-800 hover:scale-105 transition-all duration-300 text-4xl"
                >
                  ⚾
                </button>
              ))}
            </div>

            <div className="mt-6 text-center">
              <h4 className="text-3xl font-bold text-green-300">
                Catches: {keeperScore}
              </h4>
            </div>
          </div>
        </div>

        {/* Advanced Reaction Game */}
        <div className="mt-16 grid md:grid-cols-2 gap-10">
          <div className="bg-white/10 rounded-3xl p-8 border border-green-400/20 shadow-2xl">
            <h3 className="text-4xl font-bold text-green-400 mb-6 text-center">
              ⚡ Super Reflex Challenge
            </h3>

            <p className="text-center text-slate-300 mb-6 text-lg">
              Hit the ultra-fast moving target before it changes position!
            </p>

            <div className="relative h-80 bg-black/40 rounded-3xl overflow-hidden border border-white/10">
              <button
                onClick={hitTarget}
                className="absolute text-5xl hover:scale-150 transition-all duration-150 animate-pulse"
                style={{
                  top: `${targetPosition.top}%`,
                  left: `${targetPosition.left}%`
                }}
              >
                🎯
              </button>
            </div>

            <div className="mt-6 text-center">
              <h4 className="text-3xl font-bold text-green-300">
                Hits: {reactionScore}
              </h4>
            </div>
          </div>

          <div className="bg-white/10 rounded-3xl p-8 border border-green-400/20 shadow-2xl">
            <h3 className="text-4xl font-bold text-green-400 mb-6 text-center">
              🏆 Cricket Trivia Master
            </h3>

            <div className="space-y-8 text-center">
              <div>
                <p className="text-xl text-slate-300 mb-5">
                  Which player is known as Captain Cool?
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <button
                    onClick={() => answerQuiz(false)}
                    className="px-6 py-3 rounded-2xl bg-red-500 hover:scale-105 transition font-bold"
                  >
                    Virat Kohli
                  </button>

                  <button
                    onClick={() => answerQuiz(true)}
                    className="px-6 py-3 rounded-2xl bg-green-500 hover:scale-105 transition font-bold"
                  >
                    MS Dhoni
                  </button>

                  <button
                    onClick={() => answerQuiz(false)}
                    className="px-6 py-3 rounded-2xl bg-blue-500 hover:scale-105 transition font-bold"
                  >
                    Rohit Sharma
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xl text-slate-300 mb-5">
                  What is the maximum score possible on one legal ball?
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <button
                    onClick={() => answerQuiz(false)}
                    className="px-6 py-3 rounded-2xl bg-yellow-500 hover:scale-105 transition font-bold"
                  >
                    4
                  </button>

                  <button
                    onClick={() => answerQuiz(true)}
                    className="px-6 py-3 rounded-2xl bg-green-500 hover:scale-105 transition font-bold"
                  >
                    6
                  </button>

                  <button
                    onClick={() => answerQuiz(false)}
                    className="px-6 py-3 rounded-2xl bg-pink-500 hover:scale-105 transition font-bold"
                  >
                    2
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xl text-slate-300 mb-5">
                  Which bowling style uses spin variations?
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <button
                    onClick={() => answerQuiz(true)}
                    className="px-6 py-3 rounded-2xl bg-green-500 hover:scale-105 transition font-bold"
                  >
                    Spin Bowling
                  </button>

                  <button
                    onClick={() => answerQuiz(false)}
                    className="px-6 py-3 rounded-2xl bg-red-500 hover:scale-105 transition font-bold"
                  >
                    Goal Keeping
                  </button>

                  <button
                    onClick={() => answerQuiz(false)}
                    className="px-6 py-3 rounded-2xl bg-blue-500 hover:scale-105 transition font-bold"
                  >
                    Running
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center space-y-4">
              <h4 className="text-3xl font-bold text-yellow-300 animate-pulse">
                Quiz Score: {quizScore}
              </h4>

              <p className="text-2xl font-bold text-white animate-bounce">
                {quizMessage}
              </p>
            </div>
          </div>
        </div>

        {/* Quiz Game */}
        <div className="mt-16 bg-white/10 rounded-3xl p-10 border border-green-400/20 shadow-2xl text-center">
          <h3 className="text-4xl font-bold text-green-400 mb-6">
            🧠 Cricket IQ Quiz
          </h3>

          <p className="text-xl text-slate-300 mb-8">
            Which skill is most important for a fast bowler?
          </p>

          <div className="flex flex-wrap justify-center gap-5 mb-6">
            <button className="px-8 py-4 rounded-2xl bg-red-500 hover:scale-105 transition font-bold text-lg">
              Slow Footwork
            </button>

            <button className="px-8 py-4 rounded-2xl bg-green-500 hover:scale-105 transition font-bold text-lg">
              Speed & Accuracy ✅
            </button>

            <button className="px-8 py-4 rounded-2xl bg-blue-500 hover:scale-105 transition font-bold text-lg">
              Weak Stamina
            </button>
          </div>

          <p className="text-2xl text-yellow-300 font-bold animate-pulse">
            Click an option to check your answer instantly!
          </p>
        </div>
      </section>

      {/* Motivation Section */}
      <section className="py-20 px-6 text-center bg-black/40">
        <h2 className="text-5xl font-bold text-green-400 mb-8">
          Become the Next Cricket Star ⭐
        </h2>

        <p className="max-w-4xl mx-auto text-xl text-slate-300 leading-relaxed">
          Cricket is not just a game — it is discipline, teamwork, passion,
          and dedication. Keep practicing every day, stay fit, and believe in
          yourself.
        </p>

        <div className="mt-12 flex justify-center gap-6 flex-wrap">
          <div className="bg-green-500/20 px-8 py-6 rounded-2xl border border-green-400 hover:scale-110 transition">
            <h3 className="text-3xl font-bold">100+</h3>
            <p>Practice Drills</p>
          </div>

          <div className="bg-green-500/20 px-8 py-6 rounded-2xl border border-green-400 hover:scale-110 transition">
            <h3 className="text-3xl font-bold">24/7</h3>
            <p>Motivation</p>
          </div>

          <div className="bg-green-500/20 px-8 py-6 rounded-2xl border border-green-400 hover:scale-110 transition">
            <h3 className="text-3xl font-bold">∞</h3>
            <p>Passion for Cricket</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center border-t border-white/10 bg-black/60">
        <h3 className="text-3xl font-bold text-green-400">
          KHILDIYON KE KHILADI
        </h3>

        <p className="mt-4 text-slate-300 text-lg">
          Designed & Created by Dhruv Gehlaut 🚀
        </p>
      </footer>
    </div>
  );
}
