import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { pressureLesson } from './src/data/lessons';
import { HomeScreen } from './src/screens/HomeScreen';
import { LessonScreen } from './src/screens/LessonScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';

type Screen = 'home' | 'lesson' | 'results';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lessonComplete, setLessonComplete] = useState(false);

  const start = () => { setIndex(0); setSelected(null); setScore(0); setStreak(0); setBestStreak(0); setScreen('lesson'); };
  const select = (answer: string) => {
    if (selected) return;
    setSelected(answer);
    if (answer === pressureLesson.questions[index].correctAnswer) {
      const nextStreak = streak + 1;
      setScore(value => value + 1); setStreak(nextStreak); setBestStreak(value => Math.max(value, nextStreak));
    } else setStreak(0);
  };
  const next = () => {
    if (index + 1 >= pressureLesson.questions.length) { setLessonComplete(true); setScreen('results'); return; }
    setIndex(value => value + 1); setSelected(null);
  };

  return <>
    <StatusBar style="light" />
    {screen === 'home' && <HomeScreen onStart={start} lessonComplete={lessonComplete} />}
    {screen === 'lesson' && <LessonScreen question={pressureLesson.questions[index]} index={index} total={pressureLesson.questions.length} selected={selected} onSelect={select} onNext={next} onExit={() => setScreen('home')} />}
    {screen === 'results' && <ResultsScreen score={score} total={pressureLesson.questions.length} bestStreak={bestStreak} onRetry={start} onHome={() => setScreen('home')} />}
  </>;
}
