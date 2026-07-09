import Paper from "@mui/material/Paper";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

export default function Card({ children }: CardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        border: "1px solid #E5E7EB",
        p: 3,
        height: "100%",
        display: "flex",
flexDirection: "column",
      }}
    >
      {children}
    </Paper>
  );
}