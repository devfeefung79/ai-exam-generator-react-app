import { DependencyList, useEffect, useState } from "react";

interface UseApiState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

export const useApi = <T>(
    apiFunction: () => Promise<T>,
    dependencies: DependencyList = []
) => {
    const [state, setState] = useState<UseApiState<T>>({
        data: null,
        loading: true,
        error: null,
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                setState((prev) => ({ ...prev, loading: true, error: null }));
                const result = await apiFunction();
                setState({ data: result, loading: false, error: null });
            } catch (err) {
                const errorMessage =
                    err instanceof Error ? err.message : "An error occurred";
                setState({ data: null, loading: false, error: errorMessage });
            }
        };

        fetchData();
    }, dependencies);

    const refetch = async (): Promise<void> => {
        try {
            setState((prev) => ({ ...prev, loading: true, error: null }));
            const result = await apiFunction();
            setState({ data: result, loading: false, error: null });
        } catch (err) {
            const errorMessage =
                err instanceof Error ? err.message : "An error occurred";
            setState((prev) => ({
                ...prev,
                loading: false,
                error: errorMessage,
            }));
        }
    };

    return { ...state, refetch };
};
