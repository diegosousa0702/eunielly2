import { Question } from './types';

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    topic: 'Sinais Vitais',
    text: 'Durante a aferição da pressão arterial de um paciente adulto em repouso, o técnico de enfermagem observa um valor de 145/95 mmHg. De acordo com as diretrizes atuais de saúde, como este achado deve ser classificado e qual a conduta imediata recomendada?',
    options: [
      { id: 'A', text: 'Pressão arterial normal; não requer intervenção ou registro adicional no prontuário.' },
      { id: 'B', text: 'Hipertensão Estágio 1; o técnico deve comunicar o enfermeiro e realizar uma nova medição após repouso.' },
      { id: 'C', text: 'Hipotensão ortostática; elevar os membros inferiores do paciente imediatamente para estabilização.' },
      { id: 'D', text: 'Crise hipertensiva de emergência; encaminhar o paciente diretamente para a unidade de terapia intensiva.' }
    ],
    correctOptionId: 'B',
    explanation: 'De acordo com as diretrizes da Sociedade Brasileira de Cardiologia, valores entre 140-159/90-99 mmHg são classificados como Hipertensão Estágio 1. A conduta inicial envolve confirmação e comunicação à equipe de enfermagem superior.'
  },
  {
    id: 4,
    topic: 'Emergência',
    text: 'Qual o principal sinal clínico de choque hipovolêmico em estágio inicial no atendimento de emergência?',
    options: [
      { id: 'A', text: 'Bradicardia e Hipertensão' },
      { id: 'B', text: 'Taquicardia e Taquipneia compensatória' },
      { id: 'C', text: 'Pele quente e seca' },
      { id: 'D', text: 'Aumento do débito urinário' }
    ],
    correctOptionId: 'B',
    explanation: 'No choque hipovolêmico inicial, o organismo ativa o sistema nervoso simpático como mecanismo compensatório, resultando em aumento da frequência cardíaca e respiratória para manter o débito cardíaco e a perfusão tecidual. A queda da pressão arterial costuma ser um sinal tardio.'
  },
  {
    id: 8,
    topic: 'Administração de Medicamentos',
    text: 'Na técnica de administração de medicamentos via intramuscular na região ventro-glútea, qual o principal ponto de referência anatômico?',
    options: [
      { id: 'A', text: 'Região do Deltóide médio' },
      { id: 'B', text: 'Espinha ilíaca anterior superior e crista ilíaca' },
      { id: 'C', text: 'Músculo vasto lateral da coxa' },
      { id: 'D', text: 'Região dorsoglútea superior' }
    ],
    correctOptionId: 'B',
    explanation: 'A técnica de Hochstetter (ventro-glútea) utiliza o trocanter maior, a espinha ilíaca anterior superior e a crista ilíaca para delimitar o triângulo de aplicação, sendo considerada a via mais segura por estar livre de grandes vasos e nervos.'
  }
];
