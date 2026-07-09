import Stack from "@mui/material/Stack";

import Card from "../common/Card";

import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

export default function ChatPanel() {
  return (
    <Card>

      <Stack
        sx={{
          height: "78vh",
        }}
      >

        <ChatHeader />

        <ChatMessages />

        <ChatInput />

      </Stack>

    </Card>
  );
}