import { useState } from "react";
import { examAPI } from "../apis/exams";
import type { Exam, ExamApiObject, ExamApiRequest } from "../models/Exam";

interface UseExamGenerateState {
    exam: Exam | null;
    loading: boolean;
    error: string | null;
}

interface UseExamDownloadState {
    downloading: boolean;
    downloadError: string | null;
}

export const useExamGenerate = () => {
    const [state, setState] = useState<UseExamGenerateState>({
        exam: null,
        loading: false,
        error: null,
    });

    const generateExam = async (
        examRequest: ExamApiRequest
    ): Promise<Exam | null> => {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        try {
            const examResponse = await examAPI.generateExam(examRequest);
            const exam: Exam = {
                examTitle: examResponse.exam_title,
                generatedDateTime:
                    new Date(examResponse.generated_date_time) || new Date(),
                generatedBy: examResponse.generated_by,
                totalQuestions: examResponse.total_questions,
                difficulty: examResponse.difficulty,
                estimatedCompletionMinutes:
                    examResponse.estimated_completion_minutes,
                questionTypes: examResponse.question_types,
                questions: examResponse.questions.map((q) => {
                    return {
                        id: q.id,
                        type: q.type,
                        difficulty: q.difficulty,
                        question: q.question,
                        ...((q as any).options && {
                            options: (q as any).options,
                        }),
                        ...((q as any).correct_answer && {
                            correctAnswer: (q as any).correct_answer,
                        }),
                        ...((q as any).explanation && {
                            explanation: (q as any).explanation,
                        }),
                        ...((q as any).sample_answer && {
                            sampleAnswer: (q as any).sample_answer,
                        }),
                        ...((q as any).guidelines && {
                            guidelines: (q as any).guidelines,
                        }),
                    };
                }),
            };
            setState({ exam, loading: false, error: null });
            return exam;
        } catch (err) {
            const errorMessage =
                err instanceof Error ? err.message : "Failed to generate exam";
            setState({ exam: null, loading: false, error: errorMessage });
            return null;
        }
    };

    const clearExam = () => {
        setState({ exam: null, loading: false, error: null });
    };

    return {
        ...state,
        generateExam,
        clearExam,
    };
};

export const useExamDownload = () => {
    const [state, setState] = useState<UseExamDownloadState>({
        downloading: false,
        downloadError: null,
    });

    const downloadExam = async (
        exam: Exam,
        fileType: "doc" | "txt"
    ): Promise<void> => {
        setState({ downloading: true, downloadError: null });

        const examApiObject: ExamApiObject = {
            exam_title: exam.examTitle,
            total_questions: exam.totalQuestions,
            difficulty: exam.difficulty,
            estimated_completion_minutes: exam.estimatedCompletionMinutes,
            question_types: exam.questionTypes,
            questions: exam.questions.map((q) => {
                if (q.type === "Multiple Choice") {
                    return {
                        id: q.id,
                        type: q.type,
                        difficulty: q.difficulty,
                        question: q.question,
                        options: (q as any).options || [],
                        correct_answer: (q as any).correctAnswer || "",
                        explanation: (q as any).explanation || "",
                    };
                } else if (q.type === "True/False") {
                    return {
                        id: q.id,
                        type: q.type,
                        difficulty: q.difficulty,
                        question: q.question,
                        correct_answer: (q as any).correctAnswer || "",
                        explanation: (q as any).explanation || "",
                    };
                } else if (q.type === "Short Answer") {
                    return {
                        id: q.id,
                        type: q.type,
                        difficulty: q.difficulty,
                        question: q.question,
                        correct_answer: (q as any).correctAnswer || "",
                        sample_answer: (q as any).sampleAnswer || "",
                    };
                } else if (q.type === "Essay") {
                    return {
                        id: q.id,
                        type: q.type,
                        difficulty: q.difficulty,
                        question: q.question,
                        guidelines: (q as any).guidelines || "",
                    };
                }
            }),
        };

        try {
            const blob = await examAPI.downloadExam(examApiObject, fileType);

            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${exam.examTitle.replace(
                /\s+/g,
                "_"
            )}_${Date.now()}.${fileType}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            setState({ downloading: false, downloadError: null });
        } catch (err) {
            const errorMessage =
                err instanceof Error ? err.message : "Failed to download exam";
            setState({ downloading: false, downloadError: errorMessage });
        }
    };

    return {
        ...state,
        downloadExam,
    };
};

// Combined hook for full exam workflow
export const useExam = () => {
    const examGenerate = useExamGenerate();
    const examDownload = useExamDownload();

    return {
        // Generation
        exam: examGenerate.exam,
        generating: examGenerate.loading,
        generateError: examGenerate.error,
        generateExam: examGenerate.generateExam,
        clearExam: examGenerate.clearExam,

        // Download
        downloading: examDownload.downloading,
        downloadError: examDownload.downloadError,
        downloadExam: examDownload.downloadExam,
    };
};
