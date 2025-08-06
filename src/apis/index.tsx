interface ApiOptions extends RequestInit {
    headers?: Record<string, string>;
}

const API_BASE_URL: string =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

// Generic API call function
export const apiCall = async <T = any,>(
    endpoint: string,
    options: ApiOptions = {}
): Promise<T> => {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
        ...options,
    };

    try {
        const response = await fetch(url, config);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: T = await response.json();
        return data;
    } catch (error) {
        console.error("API call failed:", error);
        throw error;
    }
};

// FormData API call function (for file uploads)
export const apiFormDataCall = async <T = any,>(
    endpoint: string,
    formData: FormData,
    options: Omit<ApiOptions, "body"> = {}
): Promise<T> => {
    const url = `${API_BASE_URL}${endpoint}`;

    const { headers, ...restOptions } = options;
    const config: RequestInit = {
        method: "POST",
        body: formData,
        headers: {
            ...headers,
        },
        ...restOptions,
    };

    try {
        const response = await fetch(url, config);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: T = await response.json();
        return data;
    } catch (error) {
        console.error("FormData API call failed:", error);
        throw error;
    }
};

//  For blob responses (file downloads)
export const apiBlobCall = async (
    endpoint: string,
    options: ApiOptions = {}
): Promise<Blob> => {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
        ...options,
    };

    try {
        const response = await fetch(url, config);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const blob = await response.blob();
        return new Blob([await blob.arrayBuffer()], {
            type: blob.type,
        });
    } catch (error) {
        console.error("API blob call failed:", error);
        throw error;
    }
};

export const api = {
    // Blob-specific methods for file downloads
    postBlob: (
        endpoint: string,
        data?: any,
        options: ApiOptions = {}
    ): Promise<Blob> =>
        apiBlobCall(endpoint, {
            method: "POST",
            body: JSON.stringify(data),
            ...options,
        }),

    // Simple exam form data helper
    postExamFormData: <T = any,>(
        endpoint: string,
        examRequest: {
            num_questions: number;
            difficulty: string;
            question_types: string[];
            exam_guide_file: File | null;
            exam_guide_content: string | null;
            additional_info: string;
        }
    ): Promise<T> => {
        const formData = new FormData();

        formData.append("num_questions", examRequest.num_questions.toString());
        formData.append("difficulty", examRequest.difficulty);
        formData.append(
            "question_types",
            JSON.stringify(examRequest.question_types)
        );
        formData.append("additional_info", examRequest.additional_info);

        if (examRequest.exam_guide_file) {
            formData.append("exam_guide_file", examRequest.exam_guide_file);
        }

        if (examRequest.exam_guide_content) {
            formData.append(
                "exam_guide_content",
                examRequest.exam_guide_content
            );
        }

        return apiFormDataCall<T>(endpoint, formData);
    },
};

export { API_BASE_URL };
