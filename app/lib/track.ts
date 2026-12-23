declare global {
    interface Window {
        gtag?: (
            command: string,
            eventName: string,
            params?: Record<string, string | number>
        ) => void;
    }
}

export function trackEvent(
    name: string,
    params: Record<string, string | number> = {}
): void {
    if (typeof window !== "undefined" && typeof window.gtag === "function"){
        window.gtag("event", name, params);
    }
}