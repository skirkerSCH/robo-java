import React, { useState, useEffect, useRef } from 'react'
import {
  Terminal,
  Cpu,
  Zap,
  RotateCw,
  Box,
  Code,
  Play,
  CheckCircle,
  ChevronRight,
  Battery,
  Activity,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Layers,
  GitBranch,
  Trash2,
} from 'lucide-react'

// --- Curriculum Data Structure ---

const CURRICULUM = [
  {
    id: 'intro',
    phase: 'Phase 1: Foundations',
    title: 'Welcome to RoboJava',
    icon: <Terminal className="w-5 h-5" />,
    description:
      "Programmers don't just type code; they translate logic into action. In robotics, your code controls massive machines. Let's learn the language of the machine.",
    type: 'intro',
  },
  {
    id: 'variables',
    phase: 'Phase 1: Foundations',
    title: 'Variables & Data Types',
    icon: <Cpu className="w-5 h-5" />,
    description:
      'A variable is just a storage container. In robotics, we use them to store sensor readings, motor speeds, and port numbers.',
    keyTerms: ['int', 'double', 'boolean', 'String', 'final'],
    bridge: 'Variables = Robot Status',
    type: 'interactive-variables',
  },
  {
    id: 'control-flow',
    phase: 'Phase 1: Foundations',
    title: 'Control Flow (If/Else)',
    icon: <GitBranch className="w-5 h-5" />,
    description:
      'Robots need to make decisions. We use logic statements to tell the robot what to do based on joystick inputs or sensor limits.',
    keyTerms: ['if', 'else if', 'else', '>', '==', '!='],
    bridge: 'Logic = Driver Control',
    type: 'interactive-logic',
  },
  {
    id: 'loops',
    phase: 'Phase 1: Foundations',
    title: 'Loops & Iteration',
    icon: <RotateCw className="w-5 h-5" />,
    description:
      'Robots operate in a constant loop, checking sensors every few milliseconds. We also use loops for timed autonomous routines.',
    keyTerms: ['while', 'for', 'break'],
    bridge: 'Loops = Autonomous Routines',
    type: 'interactive-loops',
  },
  {
    id: 'objects',
    phase: 'Phase 2: Object-Oriented',
    title: 'Classes & Objects',
    icon: <Box className="w-5 h-5" />,
    description:
      "A Class is a blueprint. An Object is the physical part. You write the 'Motor' class once, then create four 'Motor' objects for your wheels.",
    keyTerms: ['class', 'new', 'public', 'private'],
    bridge: 'Objects = Physical Mechanisms',
    type: 'interactive-objects',
  },
  {
    id: 'statemachine',
    phase: 'Phase 3: Architecture',
    title: 'State Machines',
    icon: <Layers className="w-5 h-5" />,
    description:
      "Robots are always in a 'state' (Idle, Shooting, Climbing). We use logic to switch between these states cleanly.",
    keyTerms: ['enum', 'switch', 'case'],
    bridge: 'States = Robot Behavior',
    type: 'interactive-states',
  },
]

// --- Sub-Components ---

const CodeBlock = ({ code, language = 'java' }) => (
  <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-700 shadow-lg font-mono text-sm my-4">
    <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
      </div>
      <span className="text-slate-400 text-xs ml-2">RobotController.java</span>
    </div>
    <pre className="p-4 text-slate-300 overflow-x-auto">
      <code>{code}</code>
    </pre>
  </div>
)

const SimulatorPanel = ({ title, children }) => (
  <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-2xl">
    <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-3">
      <Activity className="text-emerald-400 w-5 h-5" />
      <h3 className="text-lg font-semibold text-white">{title}</h3>
    </div>
    {children}
  </div>
)

// --- Interactive Lessons ---

const LessonIntro = ({ onNext }) => (
  <div className="space-y-6 animate-fadeIn">
    <h2 className="text-3xl font-bold text-white mb-4">Welcome to the Team.</h2>
    <p className="text-slate-300 text-lg leading-relaxed">
      You've been handling the wrench. Now it's time to handle the logic. This curriculum is designed to take you from
      "I don't know code" to "I programmed the autonomous mode."
    </p>
    <div className="grid md:grid-cols-2 gap-4 mt-8">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h3 className="text-xl font-bold text-emerald-400 mb-2">The Goal</h3>
        <p className="text-slate-400">Master the basics of Java specifically for FRC/FTC robotics.</p>
      </div>
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h3 className="text-xl font-bold text-blue-400 mb-2">The Method</h3>
        <p className="text-slate-400">
          We don't do "Hello World." We do "Hello Motor." Every concept is tied to hardware.
        </p>
      </div>
    </div>
    <button
      onClick={onNext}
      className="mt-8 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2"
    >
      Start Phase 1 <ChevronRight size={20} />
    </button>
  </div>
)

const LessonVariables = () => {
  const [speed, setSpeed] = useState(0.5)
  const [isEnabled, setIsEnabled] = useState(true)
  const [teamName, setTeamName] = useState('RoboWarriors')

  return (
    <div className="grid lg:grid-cols-2 gap-8 animate-fadeIn">
      <div className="space-y-4">
        <div className="prose prose-invert">
          <p className="text-slate-300">
            In Java, we declare variables to hold data. The <code>type</code> tells the computer how much memory to use.
          </p>
          <ul className="text-slate-400 list-disc pl-5 space-y-2">
            <li>
              <code>double</code>: Decimal numbers (Motor Speed: -1.0 to 1.0)
            </li>
            <li>
              <code>boolean</code>: True/False (Is the robot enabled?)
            </li>
            <li>
              <code>String</code>: Text (Team Name)
            </li>
          </ul>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg border border-slate-600 mt-4">
          <h4 className="text-blue-300 font-mono mb-2 text-sm">// Java Variables Playground</h4>
          <div className="space-y-4 font-mono text-sm">
            <div className="flex items-center gap-2">
              <span className="text-purple-400">double</span>
              <span className="text-white">motorSpeed</span>
              <span className="text-slate-400">=</span>
              <input
                type="number"
                value={speed}
                step="0.1"
                min="-1"
                max="1"
                onChange={e => setSpeed(parseFloat(e.target.value))}
                className="bg-slate-900 border border-slate-600 text-yellow-300 rounded px-2 py-1 w-20"
              />
              <span className="text-slate-400">;</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-purple-400">boolean</span>
              <span className="text-white">isEnabled</span>
              <span className="text-slate-400">=</span>
              <select
                value={isEnabled}
                onChange={e => setIsEnabled(e.target.value === 'true')}
                className="bg-slate-900 border border-slate-600 text-yellow-300 rounded px-2 py-1"
              >
                <option value="true">true</option>
                <option value="false">false</option>
              </select>
              <span className="text-slate-400">;</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-purple-400">String</span>
              <span className="text-white">teamName</span>
              <span className="text-slate-400">=</span>
              <span className="text-green-400">"</span>
              <input
                type="text"
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                className="bg-slate-900 border border-slate-600 text-green-400 rounded px-2 py-1 w-32"
              />
              <span className="text-green-400">"</span>
              <span className="text-slate-400">;</span>
            </div>
          </div>
        </div>
      </div>

      <SimulatorPanel title="Robot Dashboard Simulator">
        <div className="flex flex-col gap-6">
          <div className="bg-black p-4 rounded border border-slate-800 font-mono text-green-500 shadow-inner min-h-[100px]">
            <div className="border-b border-green-900 pb-2 mb-2 flex justify-between">
              <span>DRIVER STATION LOG</span>
              <span className={isEnabled ? 'text-green-500' : 'text-red-500'}>
                {isEnabled ? '● CONNECTED' : '● DISABLED'}
              </span>
            </div>
            <div>[INFO] Team: {teamName}</div>
            <div>[INFO] Battery: 12.4V</div>
            <div>[STATUS] Motor Output: {isEnabled ? speed.toFixed(2) : '0.00 (Disabled)'}</div>
          </div>

          <div className="flex justify-center items-center gap-8 bg-slate-800/50 p-6 rounded-xl">
            {/* Visual Motor Representation */}
            <div className="relative">
              <div
                className={`w-24 h-24 rounded-full border-4 border-slate-500 flex items-center justify-center transition-all duration-300 ${
                  isEnabled && speed !== 0 ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]' : ''
                }`}
              >
                <div
                  className="w-2 h-10 bg-slate-400 rounded-full absolute"
                  style={{
                    transform: `rotate(${Date.now() / 1000}deg)`, // Static fallback
                    animation:
                      isEnabled && speed !== 0
                        ? `spin ${1.1 - Math.abs(speed)}s linear infinite ${speed < 0 ? 'reverse' : ''}`
                        : 'none',
                  }}
                />
                <div className="w-4 h-4 bg-slate-300 rounded-full z-10" />
              </div>
              <p className="text-center mt-2 text-xs text-slate-400 uppercase tracking-widest">Left Motor</p>
            </div>
          </div>
        </div>
      </SimulatorPanel>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

const LessonControlFlow = () => {
  const [joystickY, setJoystickY] = useState(0)

  // Logic Helper
  const getLogicStatus = val => {
    if (val > 0.1) return { color: 'text-green-400', action: 'Move Forward', java: 'motor.set(1.0);' }
    if (val < -0.1) return { color: 'text-red-400', action: 'Move Backward', java: 'motor.set(-1.0);' }
    return { color: 'text-slate-400', action: 'Stop', java: 'motor.set(0.0);' }
  }

  const status = getLogicStatus(joystickY)

  return (
    <div className="grid lg:grid-cols-2 gap-8 animate-fadeIn">
      <div className="space-y-6">
        <p className="text-slate-300">
          The robot's brain is just a series of questions. We check sensors or inputs (like a joystick) and execute code
          blocks based on the answer.
        </p>

        <CodeBlock
          code={`// The Teleop Loop checks this 50 times/sec
double joystickY = gamepad.getY();

if (joystickY > 0.1) {
    // Go Forward
    motor.set(1.0);
} else if (joystickY < -0.1) {
    // Go Backward
    motor.set(-1.0);
} else {
    // Deadzone (Stop)
    motor.set(0.0);
}`}
        />
      </div>

      <SimulatorPanel title="Teleop Logic Simulator">
        <div className="flex flex-col items-center gap-8 py-4">
          <div className="relative h-64 w-16 bg-slate-800 rounded-full border border-slate-600 flex justify-center">
            {/* Joystick Track */}
            <div className="absolute top-1/2 w-full border-t border-slate-600 border-dashed"></div>

            {/* Joystick Handle */}
            <div
              className="absolute w-12 h-12 bg-blue-500 rounded-full shadow-lg cursor-grab active:cursor-grabbing hover:bg-blue-400 transition-colors z-10 flex items-center justify-center"
              style={{ top: `${50 - joystickY * 50}%`, transform: 'translateY(-50%)' }}
            >
              <div className="w-2 h-2 bg-blue-200 rounded-full" />
            </div>

            {/* Input Slider (Hidden but functional) */}
            <input
              type="range"
              min="-1"
              max="1"
              step="0.1"
              value={joystickY}
              onChange={e => setJoystickY(parseFloat(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          <div className="text-center space-y-2">
            <div className="text-sm text-slate-400">Joystick Y-Value</div>
            <div className="font-mono text-2xl font-bold">{joystickY.toFixed(1)}</div>
          </div>

          <div className="w-full bg-black p-4 rounded border border-slate-700 font-mono text-sm">
            <span className="text-slate-500">{`>`}</span> Logic Decision:{' '}
            <span className={`${status.color} font-bold`}>{status.action}</span>
            <br />
            <span className="text-slate-500">{`>`}</span> Executing:{' '}
            <span className="text-yellow-300">{status.java}</span>
          </div>
        </div>
      </SimulatorPanel>
    </div>
  )
}

const LessonLoops = () => {
  const [count, setCount] = useState(15)
  const [isRunning, setIsRunning] = useState(false)
  const [outputLog, setOutputLog] = useState([])

  const runLoop = () => {
    if (isRunning) return
    setIsRunning(true)
    setCount(15)
    setOutputLog([])

    let current = 15
    const interval = setInterval(() => {
      current--
      setCount(current)
      setOutputLog(prev => [...prev, `Checking Timer: ${current}s remaining...`])

      if (current <= 0) {
        clearInterval(interval)
        setIsRunning(false)
        setOutputLog(prev => [...prev, 'AUTONOMOUS FINISHED. MOTORS STOPPED.'])
      }
    }, 500) // 500ms simulated tick
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 animate-fadeIn">
      <div className="space-y-6">
        <p className="text-slate-300">
          Loops allow us to repeat actions. A <code>for</code> loop is perfect for things like a countdown or checking a
          specific number of items.
        </p>
        <CodeBlock
          code={`// Autonomous Period Countdown
for (int i = 15; i > 0; i--) {
    System.out.println("Time: " + i);
    
    // Keep robot active
    robot.drive(0.5);
    
    // Wait 1 second (simulated)
    Timer.delay(1.0); 
}
robot.stop();`}
        />
        <button
          onClick={runLoop}
          disabled={isRunning}
          className={`w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
            isRunning
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/50'
          }`}
        >
          {isRunning ? <RotateCw className="animate-spin" /> : <Play />}
          {isRunning ? 'Running Loop...' : 'Run Autonomous Mode'}
        </button>
      </div>

      <SimulatorPanel title="Autonomous Output">
        <div className="flex flex-col h-full gap-4">
          <div className="flex justify-center items-center py-6">
            <div
              className={`text-6xl font-black font-mono tracking-tighter ${count <= 5 ? 'text-red-500' : 'text-white'}`}
            >
              00:{count.toString().padStart(2, '0')}
            </div>
          </div>
          <div className="flex-1 bg-black rounded p-3 font-mono text-xs text-green-400 overflow-y-auto h-48 border border-slate-800">
            {outputLog.length === 0 ? (
              <span className="text-slate-600 opacity-50">// Console waiting for output...</span>
            ) : (
              outputLog.map((log, i) => <div key={i}>{`> ${log}`}</div>)
            )}
            {isRunning && <div className="animate-pulse">_</div>}
          </div>
        </div>
      </SimulatorPanel>
    </div>
  )
}

const LessonObjects = () => {
  const [motors, setMotors] = useState([])
  const [nextId, setNextId] = useState(1)
  const [motorType, setMotorType] = useState('TalonFX')

  const addMotor = () => {
    if (motors.length >= 4) return
    setMotors([...motors, { id: nextId, type: motorType }])
    setNextId(nextId + 1)
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <p className="text-slate-300">
            This is the most important concept in Java. A <code>Class</code> is a blueprint. An <code>Object</code> is
            the thing we build from it. We don't rewrite code for every motor; we just make new instances of the Motor
            class.
          </p>

          <div className="bg-slate-800 p-4 rounded-lg border border-slate-600">
            <h4 className="text-blue-300 font-mono mb-4 text-sm">// Constructor Playground</h4>
            <div className="flex flex-col gap-4 font-mono text-sm">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-purple-400">MotorController</span>
                <span className="text-white">myMotor</span>
                <span className="text-slate-400">=</span>
                <span className="text-purple-400">new</span>
                <select
                  value={motorType}
                  onChange={e => setMotorType(e.target.value)}
                  className="bg-slate-900 border border-slate-600 text-yellow-300 rounded px-2 py-1"
                >
                  <option>TalonFX</option>
                  <option>SparkMax</option>
                  <option>VictorSPX</option>
                </select>
                <span className="text-slate-400">(</span>
                <span className="text-orange-400">{nextId}</span>
                <span className="text-slate-400">);</span>
              </div>
              <button
                onClick={addMotor}
                disabled={motors.length >= 4}
                className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded flex items-center justify-center gap-2 transition-colors"
              >
                <Zap size={16} /> Instantiate Object
              </button>
              {motors.length >= 4 && <span className="text-red-400 text-xs">Max motors reached for this demo.</span>}
            </div>
          </div>
        </div>

        <SimulatorPanel title="Object Heap (Memory)">
          <div className="grid grid-cols-2 gap-4">
            {motors.length === 0 && (
              <div className="col-span-2 h-32 flex items-center justify-center text-slate-500 border-2 border-dashed border-slate-700 rounded-lg">
                No Objects Created Yet
              </div>
            )}
            {motors.map(m => (
              <div key={m.id} className="bg-slate-800 p-3 rounded border border-slate-600 shadow-lg animate-scaleIn">
                <div className="flex justify-between items-start mb-2">
                  <Box className="text-blue-400 w-5 h-5" />
                  <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">ID: {m.id}</span>
                </div>
                <div className="font-mono text-sm text-white font-bold">{m.type}</div>
                <div className="mt-2 text-xs text-slate-400">
                  <div>.setSpeed(0.0)</div>
                  <div>.getTemp()</div>
                </div>
              </div>
            ))}
          </div>
        </SimulatorPanel>
      </div>
    </div>
  )
}

const LessonStates = () => {
  const [activeState, setActiveState] = useState('IDLE')

  const states = {
    IDLE: { color: 'bg-slate-600', text: 'Waiting for input...', next: 'INTAKE' },
    INTAKE: { color: 'bg-blue-600', text: 'Rollers spinning inward.', next: 'SHOOT' },
    SHOOT: { color: 'bg-red-600', text: 'Flywheel at 5000 RPM.', next: 'IDLE' },
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 animate-fadeIn">
      <div className="space-y-6">
        <div className="prose prose-invert">
          <p className="text-slate-300">
            Complex robots use "State Machines." The robot can only be doing one main thing at a time. We use{' '}
            <code>switch</code> cases to organize this.
          </p>
        </div>
        <CodeBlock
          code={`switch (currentState) {
    case IDLE:
        motor.stop();
        if (buttonPressed) currentState = INTAKE;
        break;
    case INTAKE:
        intake.run();
        if (hasBall) currentState = SHOOT;
        break;
    case SHOOT:
        shooter.fire();
        currentState = IDLE;
        break;
}`}
        />
      </div>

      <SimulatorPanel title="State Logic visualizer">
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <div className="flex gap-4">
            {Object.keys(states).map(stateKey => (
              <button
                key={stateKey}
                onClick={() => setActiveState(stateKey)}
                className={`px-4 py-2 rounded font-mono text-sm font-bold border-2 transition-all ${
                  activeState === stateKey
                    ? 'border-white bg-slate-700 text-white scale-110'
                    : 'border-slate-700 text-slate-500 hover:border-slate-500'
                }`}
              >
                {stateKey}
              </button>
            ))}
          </div>

          <div
            className={`w-64 h-64 rounded-full flex flex-col items-center justify-center text-center p-6 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.5)] ${states[activeState].color}`}
          >
            <h3 className="text-2xl font-black text-white mb-2">{activeState}</h3>
            <p className="text-white/80 text-sm">{states[activeState].text}</p>
          </div>

          <p className="text-xs text-slate-500">Click the buttons above to force a state transition.</p>
        </div>
      </SimulatorPanel>
    </div>
  )
}

// --- Main App Component ---

const App = () => {
  // Initialize state from localStorage if available
  const [currentModuleIndex, setCurrentModuleIndex] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('robojava_progress')
        if (saved !== null) {
          const index = parseInt(saved, 10)
          // Ensure index is valid within current curriculum bounds
          if (!isNaN(index) && index >= 0 && index < CURRICULUM.length) {
            return index
          }
        }
      } catch (e) {
        console.warn('Failed to read progress from local storage')
      }
    }
    return 0
  })

  const currentModule = CURRICULUM[currentModuleIndex]

  // Save to localStorage whenever index changes
  useEffect(() => {
    localStorage.setItem('robojava_progress', currentModuleIndex.toString())
  }, [currentModuleIndex])

  const handleNext = () => {
    if (currentModuleIndex < CURRICULUM.length - 1) {
      setCurrentModuleIndex(prev => prev + 1)
    }
  }

  const resetProgress = () => {
    if (window.confirm('Are you sure you want to reset your progress? This will return you to the Introduction.')) {
      setCurrentModuleIndex(0)
      localStorage.removeItem('robojava_progress')
    }
  }

  const renderContent = () => {
    switch (currentModule.type) {
      case 'intro':
        return <LessonIntro onNext={handleNext} />
      case 'interactive-variables':
        return <LessonVariables />
      case 'interactive-logic':
        return <LessonControlFlow />
      case 'interactive-loops':
        return <LessonLoops />
      case 'interactive-objects':
        return <LessonObjects />
      case 'interactive-states':
        return <LessonStates />
      default:
        return <div>Coming Soon</div>
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Mobile Header */}
      <div className="lg:hidden bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-white">
          <Terminal className="text-blue-500" /> RoboJava
        </div>
        <span className="text-xs font-mono text-slate-500">{currentModule.phase}</span>
      </div>

      <div className="flex max-w-7xl mx-auto min-h-screen border-x border-slate-900 shadow-2xl">
        {/* Sidebar Navigation */}
        <aside className="hidden lg:block w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
          <div className="flex-shrink-0">
            <div className="flex items-center gap-3 mb-8 text-white font-bold text-xl tracking-tight">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Code size={20} />
              </div>
              RoboJava Academy
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-6">
            {['Phase 1: Foundations', 'Phase 2: Object-Oriented', 'Phase 3: Architecture'].map((phase, pIdx) => (
              <div key={phase}>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 ml-2">{phase}</h3>
                <div className="space-y-1">
                  {CURRICULUM.filter(m => m.phase === phase).map(module => {
                    const isCurrent = module.id === currentModule.id
                    const modIndex = CURRICULUM.findIndex(c => c.id === module.id)
                    const isPast = modIndex < currentModuleIndex

                    return (
                      <button
                        key={module.id}
                        onClick={() => setCurrentModuleIndex(modIndex)}
                        className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 transition-all ${
                          isCurrent
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {isPast ? <CheckCircle size={16} className="text-emerald-500" /> : module.icon}
                        <span className="text-sm font-medium truncate">{module.title}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar Footer with Reset */}
          <div className="flex-shrink-0 mt-6 pt-6 border-t border-slate-800">
            <button
              onClick={resetProgress}
              className="w-full flex items-center gap-2 text-slate-500 hover:text-red-400 hover:bg-red-900/10 px-3 py-2 rounded-lg transition-colors text-xs font-medium"
            >
              <Trash2 size={14} /> Reset Progress
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
          {/* Header */}
          <header className="mb-8 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-2 text-blue-500 font-mono text-sm mb-2">
              <span className="bg-blue-500/10 px-2 py-1 rounded">{currentModule.phase}</span>
              <span className="text-slate-600">/</span>
              <span>Module {currentModuleIndex + 1}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">{currentModule.title}</h1>
            <p className="text-lg text-slate-400 max-w-3xl">{currentModule.description}</p>

            {currentModule.bridge && (
              <div className="mt-6 inline-flex items-center gap-3 bg-slate-900 px-4 py-2 rounded-full border border-slate-700 text-sm font-mono text-emerald-400">
                <Zap size={16} />
                <span className="font-bold">BRIDGE:</span>
                <span>{currentModule.bridge}</span>
              </div>
            )}
          </header>

          {/* Interactive Lesson View */}
          <div className="min-h-[400px]">{renderContent()}</div>

          {/* Navigation Footer */}
          <div className="mt-12 flex justify-between items-center pt-8 border-t border-slate-800">
            <button
              onClick={() => setCurrentModuleIndex(Math.max(0, currentModuleIndex - 1))}
              disabled={currentModuleIndex === 0}
              className="px-6 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-0 transition-all font-medium"
            >
              Previous Module
            </button>

            {currentModuleIndex < CURRICULUM.length - 1 && (
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-900/20"
              >
                Next Lesson <ChevronRight size={18} />
              </button>
            )}
          </div>
        </main>
      </div>

      {/* Global CSS for Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
        .animate-scaleIn { animation: scaleIn 0.3s ease-out forwards; }
      `}</style>
    </div>
  )
}

export default App
