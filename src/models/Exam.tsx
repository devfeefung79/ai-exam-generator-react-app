// Define the types for the exam request and response
interface ExamApiRequest {
    num_questions: number;
    difficulty: string;
    question_types: string[];
    exam_guide_file: File | null;
    exam_guide_content: string | null;
    additional_info: string;
}

interface Question {
    id: number;
    type: string;
    difficulty: string;
    question: string;
}

interface MultipleChoiceQuestion extends Question {
    options: string[];
    correctAnswer: string;
    explanation: string;
}

interface TrueFalseQuestion extends Question {
    correctAnswer: string;
    explanation: string;
}

interface ShortAnswerQuestion extends Question {
    correctAnswer: string;
    sampleAnswer: string;
}

interface EssayQuestion extends Question {
    guidelines: string;
}

interface QuestionApiResponse {
    id: number;
    type: string;
    difficulty: string;
    question: string;
    options?: string[];
    correct_answer?: string;
    explanation?: string;
    sample_answer?: string;
    guidelines?: string;
}

interface ExamApiObject {
    id?: number;
    exam_title: string;
    total_questions: number;
    difficulty: string;
    estimated_completion_minutes: number;
    question_types: string[];
    questions: QuestionApiResponse[];
}

interface Exam {
    id?: number;
    examTitle: string;
    totalQuestions: number;
    difficulty: string;
    estimatedCompletionMinutes: number;
    questionTypes: string[];
    questions: (
        | MultipleChoiceQuestion
        | TrueFalseQuestion
        | ShortAnswerQuestion
        | EssayQuestion
    )[];
}

export type { Exam, ExamApiObject, ExamApiRequest, Question };
