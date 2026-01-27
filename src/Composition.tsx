import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { useState, useEffect } from "react";

// Componente para texto animado
type AnimatedTextProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

const AnimatedText: React.FC<AnimatedTextProps> = ({ 
  children, 
  delay = 0,
  className = ""
}) => {
  const frame = useCurrentFrame();
  const videoConfig = useVideoConfig();
  
  const progress = spring({
    fps: videoConfig.fps,
    frame: frame - delay,
    config: {
      damping: 200,
    },
  });
  
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const y = interpolate(progress, [0, 1], [20, 0]);
  
  return (
    <div 
      className={`transition-all duration-500 ${className}`}
      style={{
        opacity,
        transform: `translateY(${y}px)`
      }}
    >
      {children}
    </div>
  );
};

// Cena de Introdução
const IntroScene = () => {
  const frame = useCurrentFrame();
  const videoConfig = useVideoConfig();
  
  const scale = spring({
    fps: videoConfig.fps,
    frame: frame,
    config: {
      damping: 200,
    },
  });
  
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-900 to-purple-900 text-white p-12">
      <AnimatedText delay={15} className="mb-8">
        <h1 className="text-6xl font-bold text-center mb-4">Fórmula de Bhaskara</h1>
      </AnimatedText>
      
      <AnimatedText delay={45} className="mb-8">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <p className="text-2xl text-center max-w-3xl">
            Aprenda a resolver equações do 2º grau de forma simples e prática
          </p>
        </div>
      </AnimatedText>
      
      <AnimatedText delay={75}>
        <div className="flex space-x-4 mt-8">
          <div className="text-4xl font-mono bg-yellow-500 text-black px-6 py-3 rounded-lg">
            ax² + bx + c = 0
          </div>
        </div>
      </AnimatedText>
    </div>
  );
};

// Cena da Fórmula Completa
const FormulaScene = () => {
  const frame = useCurrentFrame();
  const videoConfig = useVideoConfig();
  
  const parts = [
    { delay: 0, text: "x =", size: "text-5xl" },
    { delay: 30, text: "-b ± √", size: "text-4xl" },
    { delay: 60, text: "b² - 4ac", size: "text-3xl bg-blue-500 px-4 py-2 rounded" },
    { delay: 90, text: "2a", size: "text-4xl bg-green-500 px-4 py-2 rounded" }
  ];
  
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-indigo-900 to-gray-900 text-white p-12">
      <AnimatedText delay={0} className="mb-12">
        <h2 className="text-4xl font-bold mb-4">A Fórmula Completa</h2>
      </AnimatedText>
      
      <div className="flex items-center space-x-4 mb-12 bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
        {parts.map((part, index) => (
          <AnimatedText key={index} delay={part.delay}>
            <span className={`${part.size} font-bold`}>
              {part.text}
            </span>
          </AnimatedText>
        ))}
      </div>
      
      <AnimatedText delay={120}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
          <div className="bg-red-500/20 border border-red-400/30 rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-2 text-red-300">Coeficiente a</h3>
            <p className="text-lg">Termo quadrático</p>
          </div>
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-2 text-blue-300">Coeficiente b</h3>
            <p className="text-lg">Termo linear</p>
          </div>
          <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-2 text-green-300">Coeficiente c</h3>
            <p className="text-lg">Termo constante</p>
          </div>
        </div>
      </AnimatedText>
    </div>
  );
};

// Cena de Exemplo Prático
const ExampleScene = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const frame = useCurrentFrame();
  
  // Avança etapas a cada 90 frames
  useEffect(() => {
    const step = Math.floor(frame / 90);
    setCurrentStep(Math.min(step, 4));
  }, [frame]);
  
  const equation = "2x² + 5x - 3 = 0";
  const steps = [
    { title: "Identificar coeficientes", content: "a = 2, b = 5, c = -3" },
    { title: "Calcular o delta", content: "Δ = b² - 4ac = 25 - 4(2)(-3) = 25 + 24 = 49" },
    { title: "Aplicar a fórmula", content: "x = (-5 ± √49) / (2×2) = (-5 ± 7) / 4" },
    { title: "Encontrar as raízes", content: "x₁ = 2/4 = 1/2  e  x₂ = -12/4 = -3" }
  ];
  
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-emerald-900 to-teal-900 text-white p-12">
      <AnimatedText delay={0} className="mb-8">
        <h2 className="text-4xl font-bold">Exemplo Prático</h2>
      </AnimatedText>
      
      <AnimatedText delay={30} className="mb-8">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <p className="text-3xl font-mono">{equation}</p>
        </div>
      </AnimatedText>
      
      <div className="w-full max-w-4xl space-y-4">
        {steps.map((step, index) => (
          <AnimatedText 
            key={index} 
            delay={60 + index * 45}
            className={`p-6 rounded-xl transition-all duration-500 ${
              index <= currentStep 
                ? 'bg-white/20 border border-white/30 scale-100' 
                : 'bg-white/5 border border-white/10 scale-95 opacity-50'
            }`}
          >
            <h3 className="text-xl font-bold mb-2 text-yellow-300">Passo {index + 1}: {step.title}</h3>
            <p className="text-lg">{step.content}</p>
          </AnimatedText>
        ))}
      </div>
    </div>
  );
};

// Cena de Análise do Delta
const DeltaAnalysisScene = () => {
  const frame = useCurrentFrame();
  const videoConfig = useVideoConfig();
  
  const cases = [
    { condition: "Δ > 0", description: "Duas raízes reais diferentes", color: "from-green-600 to-emerald-600", example: "x² - 5x + 6 = 0" },
    { condition: "Δ = 0", description: "Uma raiz real (raiz dupla)", color: "from-yellow-600 to-orange-600", example: "x² - 4x + 4 = 0" },
    { condition: "Δ < 0", description: "Nenhuma raiz real (complexas)", color: "from-red-600 to-pink-600", example: "x² + x + 1 = 0" }
  ];
  
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-slate-900 to-gray-900 text-white p-12">
      <AnimatedText delay={0} className="mb-12">
        <h2 className="text-4xl font-bold">Análise do Discriminante (Δ)</h2>
      </AnimatedText>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {cases.map((caseData, index) => (
          <AnimatedText key={index} delay={30 + index * 30}>
            <div className={`bg-gradient-to-br ${caseData.color} rounded-2xl p-8 h-full border border-white/20 shadow-2xl`}>
              <div className="text-center mb-6">
                <div className="text-5xl font-bold mb-4">{caseData.condition}</div>
                <div className="h-1 w-16 bg-white/50 mx-auto rounded"></div>
              </div>
              <p className="text-xl text-center mb-6 min-h-[60px] flex items-center justify-center">
                {caseData.description}
              </p>
              <div className="bg-black/20 rounded-lg p-4 border border-white/10">
                <p className="text-center font-mono text-lg">{caseData.example}</p>
              </div>
            </div>
          </AnimatedText>
        ))}
      </div>
      
      <AnimatedText delay={150} className="mt-12">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 max-w-2xl">
          <p className="text-center text-xl">
            O valor de Δ determina a natureza das raízes da equação
          </p>
        </div>
      </AnimatedText>
    </div>
  );
};

// Cena de Conclusão
const ConclusionScene = () => {
  const frame = useCurrentFrame();
  const videoConfig = useVideoConfig();
  
  const tips = [
    "Identifique corretamente os coeficientes a, b e c",
    "Calcule primeiro o discriminante (Δ)",
    "Atenção ao sinal ± na fórmula",
    "Simplifique as frações quando possível"
  ];
  
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-purple-900 to-fuchsia-900 text-white p-12">
      <AnimatedText delay={0} className="mb-12 text-center">
        <h2 className="text-5xl font-bold mb-6">Resumo Importante</h2>
        <div className="w-32 h-1 bg-yellow-400 mx-auto rounded"></div>
      </AnimatedText>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full mb-12">
        {tips.map((tip, index) => (
          <AnimatedText key={index} delay={30 + index * 20}>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="text-2xl font-bold text-yellow-400 mt-1">{index + 1}.</div>
                <p className="text-lg">{tip}</p>
              </div>
            </div>
          </AnimatedText>
        ))}
      </div>
      
      <AnimatedText delay={150}>
        <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-10 border border-white/20 max-w-2xl">
          <div className="text-3xl font-bold mb-4">Fórmula de Bhaskara</div>
          <div className="text-2xl font-mono bg-black/30 rounded-lg p-4 inline-block">
            x = (-b ± √(b² - 4ac)) / (2a)
          </div>
          <div className="mt-6 text-xl">
            Pratique bastante e domine essa ferramenta poderosa!
          </div>
        </div>
      </AnimatedText>
    </div>
  );
};

// Componente Principal
export const MyComposition = () => {
  return (
    <>
      {/* Cena 1: Introdução (0-120 frames) */}
      <Sequence durationInFrames={120}>
        <IntroScene />
      </Sequence>
      
      {/* Cena 2: Fórmula Completa (120-240 frames) */}
      <Sequence from={120} durationInFrames={120}>
        <FormulaScene />
      </Sequence>
      
      {/* Cena 3: Exemplo Prático (240-420 frames) */}
      <Sequence from={240} durationInFrames={180}>
        <ExampleScene />
      </Sequence>
      
      {/* Cena 4: Análise do Delta (420-540 frames) */}
      <Sequence from={420} durationInFrames={120}>
        <DeltaAnalysisScene />
      </Sequence>
      
      {/* Cena 5: Conclusão (540-660 frames) */}
      <Sequence from={540} durationInFrames={120}>
        <ConclusionScene />
      </Sequence>
    </>
  );
};