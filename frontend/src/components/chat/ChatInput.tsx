import { useState } from "react";

import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import PrimaryButton from "../common/PrimaryButton";

import api from "../../services/api";

import { useAppDispatch } from "../../store/hooks";
import {
  setInteraction,
  updateInteraction,
} from "../../store/interactionSlice";
import { addMessage } from "../../store/chatSlice";

export default function ChatInput() {
  const [message, setMessage] = useState("");

  const dispatch = useAppDispatch();

  const sendMessage = async () => {
    if (!message.trim()) return;

    // Save user message
    dispatch(
      addMessage({
        sender: "user",
        text: message,
      })
    );

    try {
      const response = await api.post("/chat", {
        message,
      });

      console.log(response.data);

      // ----------------------------
      // Update Interaction Form
      // ----------------------------
      switch (response.data.intent) {

        case "log_interaction":
          dispatch(
            setInteraction(response.data.tool_result)
          );
          break;

        case "edit_interaction":
        case "schedule_followup":
          dispatch(
            updateInteraction(response.data.tool_result)
          );
          break;

        // Do not modify the form
        case "retrieve_history":
        case "draft_email":
        case "greeting":
        case "unknown":
          break;

        default:
          break;
      }

      // ----------------------------
      // Build AI Message
      // ----------------------------
      let aiMessage = response.data.response;

      switch (response.data.intent) {

        case "log_interaction": {

          const data = response.data.tool_result;

          aiMessage = `✅ Interaction Logged Successfully

👨‍⚕️ Doctor: ${data.doctor_name ?? ""}

📅 Date: ${data.interaction_date ?? ""}

💊 Topic: ${data.topics ?? ""}

😊 Sentiment: ${data.sentiment ?? ""}`;

          break;
        }

        case "edit_interaction": {

          const updatedFields = Object.entries(
            response.data.tool_result
          )
            .map(
              ([key, value]) =>
                `• ${key}: ${String(value)}`
            )
            .join("\n");

          aiMessage = `✏️ Interaction Updated

${updatedFields}`;

          break;
        }

        case "schedule_followup": {

          const data = response.data.tool_result;

          aiMessage = `📅 Follow-up Scheduled

📅 Date: ${data.followup_date ?? ""}

🕒 Time: ${data.followup_time ?? ""}`;

          break;
        }

        case "retrieve_history":

          aiMessage = response.data.response;

          break;

        case "draft_email":

          aiMessage =
            response.data.tool_result.email;

          break;

        case "greeting":

          aiMessage =
            "👋 Hi! Tell me about your interaction with the HCP, and I'll automatically extract the details.";

          break;

        case "unknown":

          aiMessage =
            "🤔 I couldn't understand that.\n\nPlease describe your interaction with the HCP, or ask me to edit an interaction, schedule a follow-up, retrieve history, or generate a follow-up email.";

          break;

        default:

          aiMessage = response.data.response;
      }

      // ----------------------------
      // Save AI Message
      // ----------------------------
      dispatch(
        addMessage({
          sender: "ai",
          text: aiMessage,
        })
      );

      setMessage("");

    } catch (error) {

      console.error(error);

      dispatch(
        addMessage({
          sender: "ai",
          text: "❌ Unable to connect to the backend.",
        })
      );

      alert("Backend Error");
    }
  };

  return (
    <Stack
      direction="row"
      spacing={2}
      mt={2}
    >
      <TextField
        fullWidth
        placeholder="Describe your interaction with the HCP..."
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <PrimaryButton
        onClick={sendMessage}
      >
        Send
      </PrimaryButton>
    </Stack>
  );
}