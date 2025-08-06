import { ExamApiObject, ExamApiRequest } from "../models/Exam";
import { api } from "./index";

export const examAPI = {
    generateExam: (examRequest: ExamApiRequest): Promise<ExamApiObject> =>
        api.postExamFormData("/v1/exams/generate", examRequest),

    downloadExam: (
        examApiObject: ExamApiObject,
        fileType: string
    ): Promise<Blob> =>
        api.postBlob(`/v1/exams/download?file_type=${fileType}`, examApiObject),
};
