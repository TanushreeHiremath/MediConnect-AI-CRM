import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function ChatHeader() {
  return (
    <Box
      sx={{
        pb: 2,
        borderBottom: "1px solid #E5E7EB",
        mb: 2,
      }}
    >
      <Typography
        variant="h6"
        fontWeight={700}
      >
        🤖 AI Assistant
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
      >
        Describe your HCP interaction naturally.
      </Typography>
    </Box>
  );
}