export type SlideId =
  | 'cover'
  | 'apersepsi'
  | 'asesmen-awal'
  | 'tujuan'
  | 'materi'
  | 'simulasi'
  | 'zep-quiz'
  | 'asesmen-akhir'
  | 'refleksi';

export interface SlideItem {
  id: SlideId;
  title: string;
  subtitle: string;
  badge: string;
  iconName: string;
}

export interface DiagnosticQuestion {
  id: number;
  question: string;
  context?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string; // Explains why it is right or why it is wrong!
  }[];
  hint?: string;
}

export interface AssessmentQuestion {
  id: number;
  question: string;
  context?: string;
  numberVisual?: string;
  options: {
    id: string;
    text: string;
  }[];
  correctAnswer: string;
  explanation: string;
  subMaterial: 'membaca' | 'nilai-tempat' | 'membandingkan' | 'mengurutkan';
}

export interface ReflectionData {
  studentName: string;
  mood: 'sangat-senang' | 'senang' | 'penasaran' | 'bingung' | 'butuh-bantuan' | '';
  competencies: {
    reading: boolean;
    placeValue: boolean;
    comparing: boolean;
    ordering: boolean;
  };
  notes: string;
  commitment: string;
}
