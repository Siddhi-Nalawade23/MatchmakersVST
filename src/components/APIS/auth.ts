export const sendOtp = async (
 phoneNumber: string
) => {
    const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/Auth/send-otp`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                phoneNumber,
            }),
        }
    );
    if (!response.ok) {
        throw new Error("Failed to send OTP");
    }
    return response.json();
};

export const login = async (
    phoneNumber: string,
    otp: string
) => {

    const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/Auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                phoneNumber,
                otp,
            }),
        }
    );
    if (!response.ok) {
        throw new Error("Login failed");
    }
    return response.json();
};