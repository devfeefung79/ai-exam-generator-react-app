import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuPortal,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { useExam } from "@/hooks/useExam";
import { cn } from "@/lib/utils";
import {
    ArrowLeft,
    Clock,
    Download,
    Eye,
    FileText,
    Hash,
    LoaderCircle,
    Target,
} from "lucide-react";
import { useState } from "react";
import { Exam } from "../models/Exam";

interface ExamResultsProps {
    exam: Exam;
    onBack: () => void;
}

const ExamResults = ({ exam, onBack }: ExamResultsProps) => {
    const { downloadExam, downloading, downloadError } = useExam();
    const [viewMode, setViewMode] = useState<"preview" | "full">("preview");

    const handleDownloadExam = async (fileType: "doc" | "txt") => {
        await downloadExam(exam, fileType);
        if (downloadError) {
            toast({
                title: "Download Failed",
                description:
                    "There was an error downloading your exam: " +
                    downloadError,
                variant: "destructive",
            });
            return;
        }
        toast({
            title: "Download Started",
            description: "Your exam has been downloaded successfully.",
        });
    };

    const getQuestionInstruction = (type: string) => {
        switch (type.toLowerCase()) {
            case "multiple choice":
                return "Choose the correct option:\n";
            case "true/false":
                return "Indicate whether the statement is True or False:\n";
            case "short answer":
                return "Provide a brief answer:\n";
            case "essay":
                return "Write a detailed response:\n";
            default:
                return "";
        }
    };

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty.toLowerCase()) {
            case "easy":
                return "bg-green-100 text-green-800";
            case "medium":
                return "bg-yellow-100 text-yellow-800";
            case "hard":
                return "bg-red-100 text-red-800";
            default:
                return "bg-blue-100 text-blue-800";
        }
    };

    const getTypeColor = (type: string) => {
        switch (type.toLowerCase()) {
            case "multiple choice":
                return "bg-blue-100 text-blue-800";
            case "true/false":
                return "bg-purple-100 text-purple-800";
            case "short answer":
                return "bg-orange-100 text-orange-800";
            case "essay":
                return "bg-pink-100 text-pink-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 font-urbanist'>
            <div className='container mx-auto px-4 py-8'>
                {/* Header */}
                <div className='flex items-center gap-4 mb-6'>
                    <Button variant='ghost' onClick={onBack} className='p-2'>
                        <ArrowLeft className='h-5 w-5' />
                    </Button>
                    <div className='flex-1'>
                        <h1 className='text-3xl font-bold text-gray-900'>
                            {exam.examTitle}
                        </h1>
                        <p className='text-gray-600'>
                            Generated on{" "}
                            {new Date().toLocaleString("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                            })}
                        </p>
                    </div>
                </div>

                {/* Exam Summary */}
                <Card className='mb-6 border-2 border-violet-100 shadow-lg'>
                    <CardHeader>
                        <CardTitle className='flex items-center gap-2'>
                            <FileText className='h-5 w-5 text-violet-400' />
                            Exam Summary
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className='grid grid-cols-2 md:grid-cols-4 gap-2'>
                            <div className='flex items-center gap-2'>
                                <Hash className='h-4 w-4 text-violet-400' />
                                <div>
                                    <p className='text-sm text-gray-800'>
                                        Total Questions
                                    </p>
                                    <p className='font-semibold'>
                                        {exam.totalQuestions}
                                    </p>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <Target className='h-4 w-4 text-violet-400' />
                                <div>
                                    <p className='text-sm text-gray-800'>
                                        Difficulty
                                    </p>
                                    <Badge
                                        className={getDifficultyColor(
                                            exam.difficulty
                                        )}
                                    >
                                        {exam.difficulty}
                                    </Badge>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <Clock className='h-4 w-4 text-violet-400' />
                                <div>
                                    <p className='text-sm text-gray-800'>
                                        Estimated Time
                                    </p>
                                    <p className='font-semibold'>
                                        {exam.estimatedCompletionMinutes}{" "}
                                        minute(s)
                                    </p>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <div>
                                    <p className='text-sm text-gray-800 mb-1'>
                                        Question Types
                                    </p>
                                    <div className='flex flex-wrap gap-1'>
                                        {exam.questionTypes.map((type) => (
                                            <Badge
                                                key={type}
                                                variant='outline'
                                                className={getTypeColor(type)}
                                            >
                                                {type}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className='flex gap-4 mb-6'>
                    <Button
                        onClick={() =>
                            setViewMode(
                                viewMode === "preview" ? "full" : "preview"
                            )
                        }
                        variant='outline'
                        className='flex items-center gap-2 font-semibold'
                    >
                        <Eye className='h-4 w-4' />
                        {viewMode === "preview"
                            ? "View Full Exam"
                            : "View Preview"}
                    </Button>
                    {downloading ? (
                        <Button
                            disabled
                            className='bg-violet-600 hover:bg-violet-700 flex items-center gap-2 font-semibold'
                        >
                            <LoaderCircle className='h-4 w-4 animate-spin' />
                            Downloading...
                        </Button>
                    ) : (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button className='bg-violet-600 hover:bg-violet-700 flex items-center gap-2 font-semibold'>
                                    <Download className='h-4 w-4' />
                                    Download Exam
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuContent>
                                    <DropdownMenuItem
                                        onClick={() =>
                                            handleDownloadExam("doc")
                                        }
                                        className='flex items-center gap-2'
                                    >
                                        Download as DOC
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() =>
                                            handleDownloadExam("txt")
                                        }
                                        className='flex items-center gap-2'
                                    >
                                        Download as Text File
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenuPortal>
                        </DropdownMenu>
                    )}
                </div>

                {/* Questions Display */}
                <div className='space-y-6'>
                    {exam.questions
                        .slice(
                            0,
                            viewMode === "preview" ? 3 : exam.questions.length
                        )
                        .map((question, index) => (
                            <Card
                                key={question.id}
                                className='border border-violet-100 shadow-sm hover:shadow-md transition-shadow'
                            >
                                <CardHeader className='pb-3'>
                                    <div className='flex items-center justify-between'>
                                        <CardTitle className='text-lg'>
                                            Question {index + 1}
                                        </CardTitle>
                                        <div className='flex gap-2'>
                                            <Badge
                                                variant='outline'
                                                className={getTypeColor(
                                                    question.type
                                                )}
                                            >
                                                {question.type}
                                            </Badge>
                                            <Badge
                                                className={getDifficultyColor(
                                                    question.difficulty
                                                )}
                                            >
                                                {question.difficulty}
                                            </Badge>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className='text-gray-800 mb-2'>
                                        {getQuestionInstruction(question.type)}
                                    </p>
                                    <p className='text-gray-800 mb-4 leading-relaxed'>
                                        {question.question}
                                    </p>

                                    {"options" in question &&
                                        question.options && (
                                            <div className='space-y-2 mb-4'>
                                                {question.options.map(
                                                    (option, optIndex) => (
                                                        <div
                                                            key={optIndex}
                                                            className={cn(
                                                                "flex items-center gap-2 p-2 bg-gray-50 rounded",
                                                                viewMode ===
                                                                    "full" &&
                                                                    option &&
                                                                    option ===
                                                                        question.correctAnswer &&
                                                                    "font-bold text-green-600"
                                                            )}
                                                        >
                                                            <span>
                                                                {String.fromCharCode(
                                                                    65 +
                                                                        optIndex
                                                                )}
                                                                .
                                                            </span>
                                                            <span>
                                                                {option}
                                                            </span>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}

                                    {"guidelines" in question &&
                                        question.guidelines && (
                                            <div className='bg-blue-50 p-3 rounded border-l-4 border-blue-400'>
                                                <p className='text-sm text-blue-800'>
                                                    <strong>Guidelines:</strong>{" "}
                                                    {question.guidelines}
                                                </p>
                                            </div>
                                        )}

                                    {viewMode === "full" && (
                                        <>
                                            <Separator className='my-4' />
                                            <div className='bg-green-50 p-3 rounded border-l-4 border-green-400'>
                                                <p className='text-sm text-green-800'>
                                                    <strong>Answer:</strong>{" "}
                                                    {("correctAnswer" in
                                                        question &&
                                                        question.correctAnswer) ||
                                                        ("sampleAnswer" in
                                                            question &&
                                                            question.sampleAnswer) ||
                                                        "Answer will vary based on student response"}
                                                </p>
                                                {"explanation" in question &&
                                                    question.explanation && (
                                                        <p className='text-sm text-green-700 mt-1'>
                                                            <strong>
                                                                Explanation:
                                                            </strong>{" "}
                                                            {
                                                                question.explanation
                                                            }
                                                        </p>
                                                    )}
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        ))}

                    {viewMode === "preview" && exam.questions.length > 3 && (
                        <Card className='border-2 border-dashed border-gray-300 bg-gray-50 hover:border-violet-200 hover:bg-violet-50'>
                            <CardContent className='text-center py-8'>
                                <p className='text-gray-600 mb-4'>
                                    And {exam.questions.length - 3} more
                                    questions...
                                </p>
                                <Button
                                    onClick={() => setViewMode("full")}
                                    variant='outline'
                                    className='font-semibold'
                                >
                                    View All Questions
                                </Button>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExamResults;
