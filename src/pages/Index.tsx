import ExamResults from "@/components/ExamResults";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import UploadZone from "@/components/UploadZone";
import { toast } from "@/hooks/use-toast";
import { useExam } from "@/hooks/useExam";
import { ExamApiRequest } from "@/models/Exam";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";

const Index = () => {
    const { exam, generating, generateExam, clearExam } = useExam();
    const [examGuide, setExamGuide] = useState("");
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [totalQuestions, setTotalQuestions] = useState("");
    const [difficulty, setDifficulty] = useState("");
    const [additionalInfo, setAdditionalInfo] = useState("");
    const [questionTypes, setQuestionTypes] = useState<string[]>([]);

    const handleQuestionTypeChange = (type: string, checked: boolean) => {
        if (checked) {
            setQuestionTypes([...questionTypes, type]);
        } else {
            setQuestionTypes(questionTypes.filter((t) => t !== type));
        }
    };

    const handleGenerateExam = async () => {
        if (!examGuide && !uploadedFile) {
            toast({
                title: "Missing Exam Guide",
                description:
                    "Please provide an exam guide either by typing or uploading a file.",
                variant: "destructive",
            });
            return;
        }

        if (!totalQuestions || questionTypes.length === 0) {
            toast({
                title: "Missing Configuration",
                description:
                    "Please specify the number of questions and select at least one question type.",
                variant: "destructive",
            });
            return;
        }

        const examRequest: ExamApiRequest = {
            num_questions: parseInt(totalQuestions),
            difficulty,
            question_types: questionTypes,
            exam_guide_content: examGuide,
            exam_guide_file: uploadedFile,
            additional_info: additionalInfo,
        };

        await generateExam(examRequest);

        if (exam) {
            toast({
                title: "Exam Generated Successfully!",
                description: `Generated ${totalQuestions} questions based on your specifications.`,
            });
        }
    };

    if (exam) {
        return <ExamResults exam={exam} onBack={() => clearExam()} />;
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 font-urbanist'>
            <div className='container mx-auto px-4 py-8'>
                {/* Header */}
                <div className='text-center mb-8'>
                    <div className='flex items-center justify-center gap-2 mb-4'>
                        {/* <Sparkles className='h-8 w-8 text-blue-600' /> */}
                        <h1 className='text-4xl font-bold bg-gradient-to-l from-violet-500 to-cyan-600 bg-clip-text text-transparent'>
                            AI Exam Generator
                        </h1>
                    </div>
                    <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
                        Transform your study materials into comprehensive mock
                        exams with the power of AI
                    </p>
                </div>

                <div className='max-w-4xl mx-auto space-y-8'>
                    {/* Step 1: Upload/Input Exam Guide */}
                    <Card className='border-2 border-violet-100 shadow-lg hover:shadow-xl transition-shadow pt-2 pb-2'>
                        <CardHeader>
                            <div className='flex items-center gap-4'>
                                <div className='w-8 h-8 bg-violet-200 text-violet-700 rounded-full flex items-center justify-center text-sm font-bold'>
                                    1
                                </div>
                                <div>
                                    <CardTitle className='flex items-center gap-2'>
                                        {/* <FileText className='h-5 w-5' /> */}
                                        Exam Guide Input
                                    </CardTitle>
                                    <CardDescription>
                                        Upload your study materials or paste
                                        content directly
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                            <UploadZone
                                onFileUpload={setUploadedFile}
                                uploadedFile={uploadedFile}
                            />

                            <div className='relative'>
                                <div className='absolute inset-0 flex items-center'>
                                    <span className='w-full border-t' />
                                </div>
                                <div className='relative flex justify-center text-xs uppercase'>
                                    <span className='bg-white px-2 text-gray-500'>
                                        Or paste content
                                    </span>
                                </div>
                            </div>

                            <div className='space-y-2'>
                                <Label
                                    htmlFor='examGuide'
                                    className='font-semibold'
                                >
                                    Exam Guide Content
                                </Label>
                                <Textarea
                                    id='examGuide'
                                    placeholder='Paste your exam guide, study notes, or course materials here...'
                                    value={examGuide}
                                    onChange={(e) =>
                                        setExamGuide(e.target.value)
                                    }
                                    className='min-h-32 resize-none'
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Step 2: Configure Exam Parameters */}
                    <Card className='border-2 border-violet-100 shadow-lg hover:shadow-xl transition-shadow pt-2 pb-2'>
                        <CardHeader>
                            <div className='flex items-center gap-4'>
                                <div className='w-8 h-8 bg-violet-200 text-violet-700 rounded-full flex items-center justify-center text-sm font-bold'>
                                    2
                                </div>
                                <div>
                                    <CardTitle className='flex items-center gap-2'>
                                        {/* <Settings className='h-5 w-5' /> */}
                                        Exam Configuration
                                    </CardTitle>
                                    <CardDescription>
                                        Set up your exam parameters and
                                        preferences
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className='space-y-6'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                <div className='space-y-2'>
                                    <Label
                                        htmlFor='totalQuestions'
                                        className='font-semibold'
                                    >
                                        Total Number of Questions (Max. 100)
                                    </Label>
                                    <Input
                                        id='totalQuestions'
                                        type='number'
                                        placeholder='e.g., 20'
                                        value={totalQuestions}
                                        onChange={(e) =>
                                            setTotalQuestions(e.target.value)
                                        }
                                        min='1'
                                        max='100'
                                    />
                                </div>

                                <div className='space-y-2'>
                                    <Label
                                        htmlFor='difficulty'
                                        className='font-semibold'
                                    >
                                        Difficulty Level
                                    </Label>
                                    <Select
                                        value={difficulty}
                                        onValueChange={setDifficulty}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder='Select difficulty' />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value='Easy'>
                                                Easy
                                            </SelectItem>
                                            <SelectItem value='Medium'>
                                                Medium
                                            </SelectItem>
                                            <SelectItem value='Hard'>
                                                Hard
                                            </SelectItem>
                                            <SelectItem value='Mixed'>
                                                Mixed
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className='space-y-3'>
                                <Label className='font-semibold'>
                                    Question Types
                                </Label>
                                <div className='grid grid-cols-2 md:grid-cols-4 gap-3'>
                                    {[
                                        "Multiple Choice",
                                        "True/False",
                                        "Short Answer",
                                        "Essay",
                                    ].map((type) => (
                                        <div
                                            key={type}
                                            className='flex items-center space-x-2'
                                        >
                                            <Checkbox
                                                id={type}
                                                checked={questionTypes.includes(
                                                    type
                                                )}
                                                onCheckedChange={(checked) =>
                                                    handleQuestionTypeChange(
                                                        type,
                                                        checked as boolean
                                                    )
                                                }
                                            />
                                            <Label
                                                htmlFor={type}
                                                className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
                                            >
                                                {type}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className='space-y-2'>
                                <Label
                                    htmlFor='additionalInfo'
                                    className='font-semibold'
                                >
                                    Additional Instructions (Optional)
                                </Label>
                                <Textarea
                                    id='additionalInfo'
                                    placeholder='Any specific requirements, topics to focus on, or special instructions...'
                                    value={additionalInfo}
                                    onChange={(e) =>
                                        setAdditionalInfo(e.target.value)
                                    }
                                    className='resize-none'
                                    rows={3}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Generate Button */}
                    <div className='flex justify-center'>
                        <Button
                            onClick={handleGenerateExam}
                            disabled={generating}
                            size='lg'
                            className='bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200'
                        >
                            {generating ? (
                                <>
                                    <LoaderCircle className='mr-2 h-5 w-5 animate-spin' />
                                    <span>Generating...</span>
                                </>
                            ) : (
                                <span>Generate Mock Exam</span>
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Index;
