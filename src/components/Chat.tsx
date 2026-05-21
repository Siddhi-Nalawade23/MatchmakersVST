import { useState } from "react";
import NavbarM from "./NavbarM";
import { IoIosSend } from "react-icons/io";

interface Message {
    role: "user" | "assistant";
    content: string;
}

function Chat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [streamingText, setStreamingText] = useState("");
    const [isStreaming, setIsStreaming] = useState(false);
    const userData = localStorage.getItem("user");
    const parsedUser = userData ? JSON.parse(userData) : null;
    const phone = parsedUser?.phone;
    const userId = parsedUser?.id;

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            role: "user",
            content: input,
        };
        setMessages((prev) => [...prev, userMessage]);
        const currentInput = input;
        setInput("");
        try {
            setIsStreaming(true);
            setStreamingText("");
            const response = await fetch(
                `${import.meta.env.VITE_PYTHON_URL}/ui/chat`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        message: currentInput,
                        phone: phone,
                        user_id: userId,
                    }),
                }
            );
            const reader = response.body?.getReader();

            if (!reader) return;

            const decoder = new TextDecoder();

            let accumulated = "";
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split("\n");
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    const jsonString = trimmed.replace(/^data:\s*/, "");
                    try {

                        const parsed = JSON.parse(jsonString);
                        if (parsed.token) {
                            accumulated += parsed.token;
                            setStreamingText(accumulated);
                        }
                        if (parsed.done) {
                            break;
                        }
                    } catch (error) {
                        console.log("JSON parse error", error);
                    }
                }
            }
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: accumulated,
                },
            ]);

            setStreamingText("");
            setIsStreaming(false);

        } catch (error) {

            console.log("Error:", error);

            setIsStreaming(false);
            setStreamingText("");
        }
    };
    return (
        <>
            <NavbarM />

            <div className="chat-container">
                <div className="messages-area">
                    {messages.map((msg, index) => (

                        <div
                            key={index}
                            className={
                                msg.role === "user"
                                    ? "user-message"
                                    : "assistant-message"
                            }
                        >
                            {msg.content}
                        </div>
                    ))}
                    {isStreaming && (
                        <div className="assistant-message">
                            {streamingText}
                        </div>
                    )}

                </div>

                {/* input */}
                <div className="chat-input-container">

                    <input
                        type="text"
                        className="msgbar"
                        placeholder="Type your message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                sendMessage();
                            }
                        }}
                    />

                    <button
                        className="send-btn"
                        onClick={sendMessage}
                    >
                        <IoIosSend size={22} color="white" />
                    </button>

                </div>
            </div>
        </>
    );
}

export default Chat;