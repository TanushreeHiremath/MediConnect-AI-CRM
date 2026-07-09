import { useEffect, useRef } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { useAppSelector } from "../../store/hooks";

export default function ChatMessages() {
  const messages = useAppSelector((state) => state.chat.messages);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        overflowX: "hidden",
        p: 2,
        bgcolor: "#F9FAFB",
        borderRadius: 2,
      }}
    >
      {messages.map((msg, index) => (
        <Box
          key={index}
          sx={{
            display: "flex",
            justifyContent:
              msg.sender === "user"
                ? "flex-end"
                : "flex-start",
            mb: 2,
          }}
        >
          <Box
            sx={{
              maxWidth: "78%",
              bgcolor:
                msg.sender === "user"
                  ? "#1976D2"
                  : "#FFFFFF",

              color:
                msg.sender === "user"
                  ? "#FFFFFF"
                  : "#111827",

              border:
                msg.sender === "user"
                  ? "none"
                  : "1px solid #E5E7EB",

              borderRadius: 3,

              px: 2.5,
              py: 2,

              boxShadow:
                "0 2px 8px rgba(0,0,0,0.05)",
            }}
          >
            <Typography
              fontWeight={700}
              mb={1}
              color={
                msg.sender === "user"
                  ? "#FFFFFF"
                  : "#374151"
              }
            >
              {msg.sender === "user"
                ? "You"
                : "🤖 AI Assistant"}
            </Typography>

            <Typography
              whiteSpace="pre-line"
              lineHeight={1.7}
            >
              {msg.text}
            </Typography>
          </Box>
        </Box>
      ))}

      <div ref={bottomRef} />
    </Box>
  );
}