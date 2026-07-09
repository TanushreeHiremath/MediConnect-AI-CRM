import Button from "@mui/material/Button";
import type { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
}

export default function PrimaryButton({
  children,
  onClick,
  fullWidth = false,
}: PrimaryButtonProps) {
  return (
    <Button
      variant="contained"
      fullWidth={fullWidth}
      onClick={onClick}
      sx={{
        textTransform: "none",
        borderRadius: "10px",
        px: 4,
        py: 1.2,
        fontWeight: 600,
        fontSize: "15px",
        boxShadow: "none",

        "&:hover": {
          boxShadow: "none",
        },
      }}
    >
      {children}
    </Button>
  );
}